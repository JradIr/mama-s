"use server";

import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { booking, sessionType } from "@/db/schema";
import { auth } from "@/lib/auth";
import { sendStatusEmail } from "@/lib/email";
import { formatManila } from "@/lib/slots";

async function requireSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return session;
}

export async function signOut() {
  await auth.api.signOut({
    headers: await headers(),
  });
  redirect("/login");
}

export async function updateBookingStatus(
  bookingId: string,
  status: "confirmed" | "cancelled",
) {
  await requireSession();

  const [row] = await db
    .select({
      booking,
      sessionType,
    })
    .from(booking)
    .innerJoin(sessionType, eq(booking.sessionTypeId, sessionType.id))
    .where(eq(booking.id, bookingId));

  if (!row) {
    return;
  }

  await db.update(booking).set({ status }).where(eq(booking.id, bookingId));

  await sendStatusEmail({
    clientName: row.booking.clientName,
    clientEmail: row.booking.clientEmail,
    sessionTypeName: row.sessionType.name,
    startsAtLabel: formatManila(row.booking.startsAt),
    status,
  });

  revalidatePath("/dashboard");
  revalidatePath("/book");
}
