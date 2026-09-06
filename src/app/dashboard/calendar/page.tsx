import { listBlockedDates } from "@/lib/blocked-dates";
import { AvailabilityCalendar } from "./availability-calendar";

export const dynamic = "force-dynamic";

export default async function CalendarPage() {
  const blockedDates = await listBlockedDates();

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="[font-family:var(--font-bebas)] text-4xl tracking-wide text-stone-900 uppercase sm:text-5xl">
        Calendar
      </h1>
      <p className="mt-2 text-sm text-stone-500">
        Tap a date to mark it unavailable. Gray dates are closed on the public booking page.
      </p>
      <div className="mt-8">
        <AvailabilityCalendar blockedDates={blockedDates} />
      </div>
    </main>
  );
}
