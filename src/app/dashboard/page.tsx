import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { booking, sessionType } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatManila } from "@/lib/slots";
import { updateBookingStatus } from "./actions";

export const dynamic = "force-dynamic";

function StatusForm({
  bookingId,
  status,
  label,
}: {
  bookingId: string;
  status: "confirmed" | "cancelled";
  label: string;
}) {
  return (
    <form
      action={async () => {
        "use server";
        await updateBookingStatus(bookingId, status);
      }}
    >
      <Button type="submit" variant={status === "cancelled" ? "outline" : "default"} size="sm">
        {label}
      </Button>
    </form>
  );
}

export default async function RequestsPage() {
  const rows = await db
    .select({
      booking,
      sessionType,
    })
    .from(booking)
    .innerJoin(sessionType, eq(booking.sessionTypeId, sessionType.id))
    .orderBy(desc(booking.startsAt));

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="[font-family:var(--font-bebas)] text-4xl tracking-wide text-stone-900 uppercase sm:text-5xl">
        Requests
      </h1>
      <p className="mt-2 text-sm text-stone-500">People who asked for a time.</p>

      <section className="mt-8 overflow-hidden rounded-2xl border border-stone-200 bg-white">
        {rows.length === 0 ? (
          <p className="px-6 py-10 text-sm text-stone-600">No requests yet.</p>
        ) : (
          <ul className="divide-y divide-stone-100">
            {rows.map(({ booking: item, sessionType: type }) => (
              <li
                key={item.id}
                className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="min-w-0">
                  <p className="font-medium text-stone-900">{item.clientName}</p>
                  <p className="text-sm text-stone-600">
                    {formatManila(item.startsAt)} · {type.name}
                  </p>
                  <p className="break-words text-sm text-stone-500">
                    {item.clientEmail}
                    {item.clientPhone ? ` · ${item.clientPhone}` : ""}
                  </p>
                  {item.notes ? (
                    <p className="mt-1 text-sm text-stone-500">{item.notes}</p>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="capitalize">
                    {item.status}
                  </Badge>
                  {item.status === "pending" ? (
                    <StatusForm bookingId={item.id} status="confirmed" label="Confirm" />
                  ) : null}
                  {item.status !== "cancelled" ? (
                    <StatusForm bookingId={item.id} status="cancelled" label="Cancel" />
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
