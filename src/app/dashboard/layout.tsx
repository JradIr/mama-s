import type { ReactNode } from "react";
import { count, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Bebas_Neue, Source_Sans_3 } from "next/font/google";
import { CounselorSidebar } from "@/components/counselor-sidebar";
import { db } from "@/db";
import { booking } from "@/db/schema";
import { auth } from "@/lib/auth";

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

  const [pending] = await db
    .select({ value: count() })
    .from(booking)
    .where(eq(booking.status, "pending"));

  return (
    <div
      className={`${sourceSans.variable} ${bebasNeue.variable} ${sourceSans.className} flex min-h-svh flex-col bg-[#faf8f5] laptop:flex-row`}
    >
      <CounselorSidebar
        name={session.user.name}
        pendingCount={pending?.value ?? 0}
      />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
