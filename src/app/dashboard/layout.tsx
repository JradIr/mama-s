import type { ReactNode } from "react";
import { desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Bebas_Neue, Source_Sans_3 } from "next/font/google";
import { CounselorSidebar } from "@/components/counselor-sidebar";
import { db } from "@/db";
import { booking, sessionType } from "@/db/schema";
import { auth } from "@/lib/auth";
import { formatManilaDate } from "@/lib/time";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const pendingRows = await db
    .select({
      booking,
      sessionType,
    })
    .from(booking)
    .innerJoin(sessionType, eq(booking.sessionTypeId, sessionType.id))
    .where(eq(booking.status, "pending"))
    .orderBy(desc(booking.createdAt));

  const unreadCount = pendingRows.filter((row) => !row.booking.notificationReadAt).length;
  const notifications = pendingRows.slice(0, 5).map(({ booking: item, sessionType: type }) => ({
    id: item.id,
    clientName: item.clientName,
    summary: `${formatManilaDate(item.startsAt)} · ${type.name}`,
    unread: !item.notificationReadAt,
  }));

  return (
    <div
      className={`${sourceSans.variable} ${bebasNeue.variable} ${sourceSans.className} flex min-h-svh flex-col bg-[#faf8f5] laptop:flex-row`}
    >
      <CounselorSidebar
        name={session.user.name}
        unreadCount={unreadCount}
        notifications={notifications}
      />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
