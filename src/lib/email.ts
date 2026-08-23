import { Resend } from "resend";
import { PRACTICE_NAME } from "@/lib/config";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

type BookingEmail = {
  clientName: string;
  clientEmail: string;
  startsAtLabel: string;
  sessionTypeName: string;
};

function fromAddress() {
  return process.env.EMAIL_FROM ?? "Counseling <onboarding@resend.dev>";
}

export async function sendBookingEmails(booking: BookingEmail) {
  if (!resend) {
    console.warn("RESEND_API_KEY is not set. Skipping email.");
    return;
  }

  const counselorEmail = process.env.COUNSELOR_EMAIL;
  const from = fromAddress();

  const clientResult = await resend.emails.send(
    {
      from,
      to: [booking.clientEmail],
      subject: `We received your booking request — ${PRACTICE_NAME}`,
      html: `<p>Hi ${booking.clientName},</p>
<p>Your request for a <strong>${booking.sessionTypeName}</strong> session on <strong>${booking.startsAtLabel}</strong> was received.</p>
<p>You will get another email when it is confirmed.</p>
<p>— ${PRACTICE_NAME}</p>`,
    },
    { idempotencyKey: `booking-client/${booking.clientEmail}/${booking.startsAtLabel}` },
  );

  if (clientResult.error) {
    console.error("Failed to email client:", clientResult.error);
  }

  if (!counselorEmail) {
    return;
  }

  const counselorResult = await resend.emails.send(
    {
      from,
      to: [counselorEmail],
      subject: `New booking request from ${booking.clientName}`,
      html: `<p>${booking.clientName} (${booking.clientEmail}) requested a <strong>${booking.sessionTypeName}</strong> session on <strong>${booking.startsAtLabel}</strong>.</p>
<p>Open the dashboard to confirm or cancel it.</p>`,
    },
    { idempotencyKey: `booking-counselor/${booking.clientEmail}/${booking.startsAtLabel}` },
  );

  if (counselorResult.error) {
    console.error("Failed to email counselor:", counselorResult.error);
  }
}

export async function sendStatusEmail(input: BookingEmail & { status: "confirmed" | "cancelled" }) {
  if (!resend) {
    return;
  }

  const subject =
    input.status === "confirmed"
      ? `Your session is confirmed — ${PRACTICE_NAME}`
      : `Your session was cancelled — ${PRACTICE_NAME}`;

  const html =
    input.status === "confirmed"
      ? `<p>Hi ${input.clientName},</p>
<p>Your <strong>${input.sessionTypeName}</strong> session on <strong>${input.startsAtLabel}</strong> is confirmed. We look forward to seeing you.</p>
<p>— ${PRACTICE_NAME}</p>`
      : `<p>Hi ${input.clientName},</p>
<p>Your <strong>${input.sessionTypeName}</strong> session on <strong>${input.startsAtLabel}</strong> was cancelled. You can request a new time on the booking page.</p>
<p>— ${PRACTICE_NAME}</p>`;

  const { error } = await resend.emails.send(
    {
      from: fromAddress(),
      to: [input.clientEmail],
      subject,
      html,
    },
    { idempotencyKey: `booking-${input.status}/${input.clientEmail}/${input.startsAtLabel}` },
  );

  if (error) {
    console.error("Failed to send status email:", error);
  }
}
