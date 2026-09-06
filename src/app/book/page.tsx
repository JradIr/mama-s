import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PRACTICE_NAME } from "@/lib/config";
import { BookingForm } from "./booking-form";
import { getActiveSessionTypes, getOpenSlots, upcomingDates } from "@/lib/slots";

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
  const dates = upcomingDates();
  const selectedDate = dates.includes(params.date ?? "") ? params.date! : dates[0];
  const slots = selectedType
    ? await getOpenSlots(selectedDate, selectedType.durationMinutes)
    : [];

  return (
    <div className="flex min-h-full flex-col bg-stone-50">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-12">
        <p className="text-sm text-stone-500">{PRACTICE_NAME}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900">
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
          <div className="mt-8 space-y-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <form method="get" className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="font-medium text-stone-900">Session type</span>
                <select
                  name="type"
                  defaultValue={selectedType?.id}
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
                >
                  {sessionTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.name} ({type.durationMinutes} min)
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1 text-sm">
                <span className="font-medium text-stone-900">Date</span>
                <select
                  name="date"
                  defaultValue={selectedDate}
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
                >
                  {dates.map((date) => (
                    <option key={date} value={date}>
                      {date}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="rounded-full border border-stone-300 px-4 py-2 text-sm text-stone-700 sm:col-span-2 sm:w-fit"
              >
                Show times
              </button>
            </form>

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
