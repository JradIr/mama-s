import { eq } from "drizzle-orm";
import { db } from "@/db";
import { blockedDate } from "@/db/schema";

export async function listBlockedDates() {
  const rows = await db.select({ date: blockedDate.date }).from(blockedDate);
  return rows.map((row) => row.date);
}

export async function isDateBlocked(date: string) {
  const [row] = await db
    .select({ date: blockedDate.date })
    .from(blockedDate)
    .where(eq(blockedDate.date, date))
    .limit(1);

  return Boolean(row);
}
