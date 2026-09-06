"use server";

import { and, eq, isNull } from "drizzle-orm";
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

export async function markAllNotificationsRead() {
  await requireSession();

  await db
    .update(booking)
    .set({ notificationReadAt: new Date() })
    .where(and(eq(booking.status, "pending"), isNull(booking.notificationReadAt)));

  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/notifications");
}

export type CounselorFormState = {
  error?: string;
  success?: string;
};

export async function updateCounselorName(
  _prev: CounselorFormState,
  formData: FormData,
): Promise<CounselorFormState> {
  await requireSession();

  const name = String(formData.get("name") ?? "").trim();

  if (name.length < 2) {
    return { error: "Please enter a name." };
  }

  try {
    await auth.api.updateUser({
      body: { name },
      headers: await headers(),
    });
  } catch {
    return { error: "Could not update the name." };
  }

  revalidatePath("/dashboard", "layout");
  return { success: "Name updated." };
}

export async function changeCounselorPassword(
  _prev: CounselorFormState,
  formData: FormData,
): Promise<CounselorFormState> {
  await requireSession();

  const currentPassword = String(formData.get("currentPassword") ?? "");
  const newPassword = String(formData.get("newPassword") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (newPassword.length < 8) {
    return { error: "Use at least 8 characters for the new password." };
  }

  if (newPassword !== confirmPassword) {
    return { error: "New password and confirmation do not match." };
  }

  if (currentPassword === newPassword) {
    return { error: "Choose a password that is different from the current one." };
  }

  try {
    await auth.api.changePassword({
      body: {
        currentPassword,
        newPassword,
        revokeOtherSessions: true,
      },
      headers: await headers(),
    });
  } catch {
    return { error: "Could not change the password. Check the current password." };
  }

  return { success: "Password updated. Other signed-in sessions were signed out." };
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
