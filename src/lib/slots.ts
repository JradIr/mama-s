import { and, eq, gt, lt, ne } from "drizzle-orm";
import { db } from "@/db";
import { booking, sessionType, weeklyAvailability } from "@/db/schema";
import { MANILA_OFFSET, TIMEZONE } from "@/lib/config";

const SLOT_STEP_MINUTES = 60;
const DAYS_AHEAD = 14;

export type OpenSlot = {
  startsAt: Date;
  endsAt: Date;
  startsAtIso: string;
  timeLabel: string;
};

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function toManilaDateString(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;
  return `${year}-${month}-${day}`;
}

export function manilaWeekday(date: string) {
  return new Date(`${date}T12:00:00${MANILA_OFFSET}`).getUTCDay();
}

function minutesFromTime(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function timeFromMinutes(total: number) {
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

export function manilaDateTime(date: string, time: string) {
  return new Date(`${date}T${time}:00${MANILA_OFFSET}`);
}

export function formatManila(date: Date) {
  return new Intl.DateTimeFormat("en-PH", {
    timeZone: TIMEZONE,
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function upcomingDates(count = DAYS_AHEAD) {
  const dates: string[] = [];
  const now = new Date();

  for (let offset = 0; offset < count; offset += 1) {
    const day = new Date(now.getTime() + offset * 24 * 60 * 60 * 1000);
    const date = toManilaDateString(day);
    if (!dates.includes(date)) {
      dates.push(date);
    }
  }

  return dates;
}

export function rangesOverlap(
  startsAt: Date,
  endsAt: Date,
  otherStartsAt: Date,
  otherEndsAt: Date,
) {
  return startsAt < otherEndsAt && otherStartsAt < endsAt;
}

export async function getOpenSlots(date: string, durationMinutes: number) {
  const weekday = manilaWeekday(date);
  const dayStart = manilaDateTime(date, "00:00");
  const nextDay = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);

  const windows = await db
    .select()
    .from(weeklyAvailability)
    .where(eq(weeklyAvailability.weekday, weekday));

  const taken = await db
    .select({
      startsAt: booking.startsAt,
      endsAt: booking.endsAt,
    })
    .from(booking)
    .where(
      and(
        ne(booking.status, "cancelled"),
        lt(booking.startsAt, nextDay),
        gt(booking.endsAt, dayStart),
      ),
    );

  const now = new Date();
  const slots: OpenSlot[] = [];

  for (const window of windows) {
    let cursor = minutesFromTime(window.startTime);
    const end = minutesFromTime(window.endTime);

    while (cursor + durationMinutes <= end) {
      const time = timeFromMinutes(cursor);
      const startsAt = manilaDateTime(date, time);
      const endsAt = new Date(startsAt.getTime() + durationMinutes * 60 * 1000);
      const overlaps = taken.some((row) =>
        rangesOverlap(startsAt, endsAt, row.startsAt, row.endsAt),
      );

      if (startsAt > now && !overlaps) {
        slots.push({
          startsAt,
          endsAt,
          startsAtIso: startsAt.toISOString(),
          timeLabel: new Intl.DateTimeFormat("en-PH", {
            timeZone: TIMEZONE,
            hour: "numeric",
            minute: "2-digit",
          }).format(startsAt),
        });
      }

      cursor += SLOT_STEP_MINUTES;
    }
  }

  return slots;
}

export async function getActiveSessionTypes() {
  return db
    .select()
    .from(sessionType)
    .where(eq(sessionType.isActive, true));
}
