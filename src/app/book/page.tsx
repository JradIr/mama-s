import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PRACTICE_NAME } from "@/lib/config";
import { BookingForm } from "./booking-form";
import { DateCalendar } from "./date-calendar";
import { listBlockedDates } from "@/lib/blocked-dates";
import { getActiveSessionTypes, getOpenSlots, toManilaDateString } from "@/lib/slots";
import { addManilaDays } from "@/lib/time";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ date?: string; type?: string }>;

export default async function BookPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const sessionTypes = await getActiveSessionTypes();
  const selectedType = sessionTypes.find((type) => type.id === params.type) ?? sessionTypes[0];
  const today = toManilaDateString(new Date());
  const blockedDates = await listBlockedDates();
  const blocked = new Set(blockedDates);
  const requestedDate = params.date ?? today;
  let selectedDate = requestedDate < today ? today : requestedDate;

  if (blocked.has(selectedDate)) {
    selectedDate = today;
    for (let offset = 0; offset < 60; offset += 1) {
      const candidate = addManilaDays(today, offset);
      if (!blocked.has(candidate)) {
        selectedDate = candidate;
        break;
      }
    }
  }
  const slots = selectedType
    ? await getOpenSlots(selectedDate, selectedType.durationMinutes)
    : [];

  return (
    <div className="flex min-h-full flex-col bg-stone-50">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <p className="text-sm text-stone-500">{PRACTICE_NAME}</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
          Request a session
        </h1>
        <p className="mt-3 max-w-xl text-stone-600">
          Choose a time that works. You do not need an account. The counselor will confirm
          the appointment by email.
        </p>

        {sessionTypes.length === 0 ? (
          <p className="mt-8 rounded-lg border border-stone-200 bg-white p-6 text-sm text-stone-600">
            Booking is not open yet. Ask the counselor to run{" "}
            <code className="rounded bg-stone-100 px-1">npm run db:seed</code> after the
            database is connected.
          </p>
        ) : !selectedType ? (
          <p className="mt-8 text-sm text-stone-600">No session types found.</p>
        ) : (
          <div className="mt-8 space-y-8 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
            <DateCalendar
              selectedDate={selectedDate}
              selectedTypeId={selectedType.id}
              sessionTypes={sessionTypes}
              blockedDates={blockedDates}
            />

            <BookingForm
              sessionTypes={sessionTypes}
              slots={slots}
              selectedTypeId={selectedType.id}
            />
          </div>
        )}

        <p className="mt-6 text-sm text-stone-500">
          <Link href="/" className="underline">
            Back home
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
