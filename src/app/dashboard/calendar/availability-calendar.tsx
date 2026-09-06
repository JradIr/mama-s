"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TIMEZONE } from "@/lib/config";
import { toggleBlockedDate } from "./actions";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const bebas = "[font-family:var(--font-bebas)]";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function manilaToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE }).format(new Date());
}

function toDateString(year: number, month: number, day: number) {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

function parseYearMonth(date: string) {
  const [year, month] = date.split("-").map(Number);
  return { year, month: month - 1 };
}

function weekdayOf(year: number, month: number, day: number) {
  return new Date(`${toDateString(year, month, day)}T12:00:00+08:00`).getUTCDay();
}

function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function monthLabel(year: number, month: number) {
  return new Intl.DateTimeFormat("en-PH", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month, 1));
}

export function AvailabilityCalendar({ blockedDates }: { blockedDates: string[] }) {
  const router = useRouter();
  const today = manilaToday();
  const todayParts = parseYearMonth(today);
  const [view, setView] = useState(() => parseYearMonth(today));
  const [pending, startTransition] = useTransition();
  const blocked = useMemo(() => new Set(blockedDates), [blockedDates]);

  const cells = useMemo(() => {
    const firstWeekday = weekdayOf(view.year, view.month, 1);
    const totalDays = daysInMonth(view.year, view.month);
    const blanks = Array.from({ length: firstWeekday }, () => null);
    const days = Array.from({ length: totalDays }, (_, index) => index + 1);
    return [...blanks, ...days];
  }, [view]);

  const canGoPrev =
    view.year > todayParts.year ||
    (view.year === todayParts.year && view.month > todayParts.month);

  function shiftMonth(delta: number) {
    const next = new Date(view.year, view.month + delta, 1);
    setView({ year: next.getFullYear(), month: next.getMonth() });
  }

  function toggle(date: string) {
    startTransition(async () => {
      await toggleBlockedDate(date);
      router.refresh();
    });
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          disabled={!canGoPrev}
          className="rounded-full p-1 text-stone-600 hover:bg-stone-100 disabled:text-stone-300 disabled:hover:bg-transparent"
          aria-label="Previous month"
        >
          <ChevronLeft className="size-5" />
        </button>
        <p className={`${bebas} text-2xl tracking-wide text-stone-900 uppercase`}>
          {monthLabel(view.year, view.month)}
        </p>
        <button
          type="button"
          onClick={() => shiftMonth(1)}
          className="rounded-full p-1 text-stone-600 hover:bg-stone-100"
          aria-label="Next month"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-stone-400">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-1">
            {day}
          </div>
        ))}
      </div>

      <div className={`mt-1 grid grid-cols-7 gap-1 ${pending ? "opacity-70" : ""}`}>
        {cells.map((day, index) => {
          if (!day) {
            return <div key={`empty-${index}`} />;
          }

          const date = toDateString(view.year, view.month, day);
          const isPast = date < today;
          const isBlocked = blocked.has(date);
          const isToday = date === today;

          return (
            <button
              key={date}
              type="button"
              disabled={isPast || pending}
              onClick={() => toggle(date)}
              className={[
                "flex h-10 w-full items-center justify-center rounded-full text-sm sm:h-9",
                isPast
                  ? "cursor-not-allowed text-stone-300"
                  : isBlocked
                    ? "bg-stone-200 text-stone-400 hover:bg-stone-300"
                    : "text-stone-800 hover:bg-stone-100",
                !isBlocked && isToday ? "ring-1 ring-stone-400" : "",
              ].join(" ")}
              aria-pressed={isBlocked}
              aria-label={
                isBlocked ? `${date} unavailable, click to open` : `${date} available, click to close`
              }
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
