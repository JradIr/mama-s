import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { booking, sessionType } from "@/db/schema";
import { formatManila } from "@/lib/time";
import { markAllNotificationsRead } from "@/app/dashboard/actions";

export const dynamic = "force-dynamic";

export default async function NotificationsPage() {
  const rows = await db
    .select({
      booking,
      sessionType,
    })
    .from(booking)
    .innerJoin(sessionType, eq(booking.sessionTypeId, sessionType.id))
    .where(eq(booking.status, "pending"))
    .orderBy(desc(booking.createdAt));

  const unreadCount = rows.filter((row) => !row.booking.notificationReadAt).length;

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="[font-family:var(--font-bebas)] text-4xl tracking-wide text-stone-900 uppercase sm:text-5xl">
            Notifications
          </h1>
          <p className="mt-2 text-sm text-stone-500">New booking requests waiting for a reply.</p>
        </div>
        {unreadCount > 0 ? (
          <form action={markAllNotificationsRead}>
            <button
              type="submit"
              className="text-sm text-stone-500 hover:text-stone-800"
            >
              Mark all as read
            </button>
          </form>
        ) : null}
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-stone-200 bg-white">
        {rows.length === 0 ? (
          <p className="px-6 py-10 text-sm text-stone-600">No new notifications.</p>
        ) : (
          <ul className="divide-y divide-stone-100">
            {rows.map(({ booking: item, sessionType: type }) => (
              <li key={item.id} className="px-4 py-4 sm:px-6">
                <p className="flex items-center gap-2 text-sm font-medium text-stone-900">
                  {!item.notificationReadAt ? (
                    <span className="size-1.5 rounded-full bg-[#4a3728]" />
                  ) : null}
                  {item.clientName}
                </p>
                <p className="mt-1 text-sm text-stone-600">
                  {formatManila(item.startsAt)} · {type.name}
                </p>
                <Link
                  href="/dashboard"
                  className="mt-2 inline-block text-sm text-stone-500 underline decoration-stone-300 underline-offset-2 hover:text-stone-800"
                >
                  Open in Requests
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
