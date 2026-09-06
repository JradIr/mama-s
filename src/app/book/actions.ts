"use server";

import { and, eq, gt, lt, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import { booking, sessionType } from "@/db/schema";
import { sendBookingEmails } from "@/lib/email";
import { formatManila, getOpenSlots, toManilaDateString } from "@/lib/slots";

const gmailAddress = z
  .email()
  .transform((value) => value.trim().toLowerCase())
  .refine((email) => email.endsWith("@gmail.com"), {
    message: "Please use a Gmail address.",
  });

const bookingSchema = z.object({
  sessionTypeId: z.string().min(1),
  startsAt: z.iso.datetime(),
  clientName: z.string().trim().min(2).max(100),
  clientEmail: gmailAddress,
  clientPhone: z.string().trim().max(30).optional(),
  notes: z.string().trim().max(1000).optional(),
});

export type BookingState = {
  error?: string;
};

function postgresCode(error: unknown) {
  if (typeof error === "object" && error !== null && "code" in error) {
    return String((error as { code: string }).code);
  }

  return null;
}

export async function createBooking(
  _prev: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const parsed = bookingSchema.safeParse({
    sessionTypeId: formData.get("sessionTypeId"),
    startsAt: formData.get("startsAt"),
    clientName: formData.get("clientName"),
    clientEmail: formData.get("clientEmail"),
    clientPhone: formData.get("clientPhone") || undefined,
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) {
    const gmailError = parsed.error.issues.some((issue) =>
      issue.path.includes("clientEmail"),
    );

    return {
      error: gmailError
        ? "Please use a Gmail address (@gmail.com)."
        : "Please check your details and pick an open time.",
    };
  }

  const startsAt = new Date(parsed.data.startsAt);
  if (Number.isNaN(startsAt.getTime()) || startsAt <= new Date()) {
    return { error: "That time is no longer available. Please pick another slot." };
  }

  const [type] = await db
    .select()
    .from(sessionType)
    .where(
      and(eq(sessionType.id, parsed.data.sessionTypeId), eq(sessionType.isActive, true)),
    );

  if (!type) {
    return { error: "That session type is not available." };
  }

  const date = toManilaDateString(startsAt);
  const openSlots = await getOpenSlots(date, type.durationMinutes);
  const slot = openSlots.find((item) => item.startsAt.getTime() === startsAt.getTime());

  if (!slot) {
    return { error: "That time was just taken. Please pick another slot." };
  }

  try {
    await db.transaction(async (tx) => {
      const conflicts = await tx
        .select({ id: booking.id })
        .from(booking)
        .where(
          and(
            ne(booking.status, "cancelled"),
            lt(booking.startsAt, slot.endsAt),
            gt(booking.endsAt, slot.startsAt),
          ),
        )
        .limit(1);

      if (conflicts.length > 0) {
        throw Object.assign(new Error("SLOT_TAKEN"), { code: "SLOT_TAKEN" });
      }

      await tx.insert(booking).values({
        sessionTypeId: type.id,
        startsAt: slot.startsAt,
        endsAt: slot.endsAt,
        clientName: parsed.data.clientName,
        clientEmail: parsed.data.clientEmail,
        clientPhone: parsed.data.clientPhone,
        notes: parsed.data.notes,
        status: "pending",
      });
    });
  } catch (error) {
    const code = postgresCode(error);

    if (code === "SLOT_TAKEN" || code === "23505" || code === "23P01") {
      return { error: "That time was just taken. Please pick another slot." };
    }

    throw error;
  }

  await sendBookingEmails({
    clientName: parsed.data.clientName,
    clientEmail: parsed.data.clientEmail,
    sessionTypeName: type.name,
    startsAtLabel: formatManila(slot.startsAt),
  });

  revalidatePath("/book");
  revalidatePath("/dashboard");
  redirect("/book/thanks");
}
