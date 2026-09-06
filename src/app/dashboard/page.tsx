import { desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { booking, sessionType } from "@/db/schema";
import { auth } from "@/lib/auth";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatManila } from "@/lib/slots";
import { updateBookingStatus } from "./actions";

export const dynamic = "force-dynamic";

async function signOut() {
  "use server";
  await auth.api.signOut({
    headers: await headers(),
  });
  redirect("/login");
}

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
      <Button type="submit" variant={status === "cancelled" ? "destructive" : "outline"} size="sm">
        {label}
      </Button>
    </form>
  );
}

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const rows = await db
    .select({
      booking,
      sessionType,
    })
    .from(booking)
    .innerJoin(sessionType, eq(booking.sessionTypeId, sessionType.id))
    .orderBy(desc(booking.startsAt));

  return (
    <div className="flex min-h-full flex-col bg-stone-50">
      <SiteHeader signedIn />
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
              Dashboard
            </h1>
            <p className="mt-2 text-sm text-stone-600">
              Signed in as {session.user.email}
            </p>
          </div>
          <form action={signOut}>
            <Button type="submit" variant="outline">
              Sign out
            </Button>
          </form>
        </div>

        <section className="mt-8 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          {rows.length === 0 ? (
            <p className="px-6 py-10 text-sm text-stone-600">No bookings yet.</p>
          ) : (
            <ul className="divide-y divide-stone-100">
              {rows.map(({ booking: item, sessionType: type }) => (
                <li key={item.id} className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-medium text-stone-900">{item.clientName}</p>
                    <p className="text-sm text-stone-600">
                      {formatManila(item.startsAt)} · {type.name}
                    </p>
                    <p className="text-sm text-stone-500">
                      {item.clientEmail}
                      {item.clientPhone ? ` · ${item.clientPhone}` : ""}
                    </p>
                    {item.notes ? (
                      <p className="mt-1 text-sm text-stone-500">{item.notes}</p>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-2">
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
      <SiteFooter />
    </div>
  );
}
