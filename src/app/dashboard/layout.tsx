import type { ReactNode } from "react";
import { count, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { CounselorHeader } from "@/components/counselor-header";
import { db } from "@/db";
import { booking } from "@/db/schema";
import { auth } from "@/lib/auth";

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
    <div className="flex min-h-full flex-col bg-[#faf8f5]">
      <CounselorHeader
        name={session.user.name}
        pendingCount={pending?.value ?? 0}
      />
      {children}
    </div>
  );
}
