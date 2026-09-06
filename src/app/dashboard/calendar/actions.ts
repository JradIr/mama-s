"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { blockedDate } from "@/db/schema";
import { auth } from "@/lib/auth";
import { toManilaDateString } from "@/lib/time";

async function requireSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return session;
}

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export async function toggleBlockedDate(date: string) {
  await requireSession();

  if (!datePattern.test(date)) {
    return;
  }

  const today = toManilaDateString(new Date());
  if (date < today) {
    return;
  }

  const [existing] = await db
    .select({ id: blockedDate.id })
    .from(blockedDate)
    .where(eq(blockedDate.date, date))
    .limit(1);

  if (existing) {
    await db.delete(blockedDate).where(eq(blockedDate.id, existing.id));
  } else {
    await db.insert(blockedDate).values({ date });
  }

  revalidatePath("/dashboard/calendar");
  revalidatePath("/book");
}
