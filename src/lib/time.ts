import { MANILA_OFFSET, TIMEZONE } from "@/lib/config";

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

export function manilaDateTime(date: string, time: string) {
  return new Date(`${date}T${time}:00${MANILA_OFFSET}`);
}

export function addManilaDays(date: string, days: number) {
  const noon = new Date(`${date}T12:00:00${MANILA_OFFSET}`);
  noon.setTime(noon.getTime() + days * 24 * 60 * 60 * 1000);
  return toManilaDateString(noon);
}

export function formatManilaDate(date: Date) {
  return new Intl.DateTimeFormat("en-PH", {
    timeZone: TIMEZONE,
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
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
