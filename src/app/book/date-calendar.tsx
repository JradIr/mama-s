"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TIMEZONE } from "@/lib/config";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

type SessionTypeOption = {
  id: string;
  name: string;
  durationMinutes: number;
};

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

export function DateCalendar({
  selectedDate,
  selectedTypeId,
  sessionTypes,
  blockedDates = [],
}: {
  selectedDate: string;
  selectedTypeId: string;
  sessionTypes: SessionTypeOption[];
  blockedDates?: string[];
}) {
  const router = useRouter();
  const today = manilaToday();
  const todayParts = parseYearMonth(today);
  const [view, setView] = useState(() => parseYearMonth(selectedDate));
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

  function goTo(date: string, typeId: string) {
    const params = new URLSearchParams({ date, type: typeId });
    router.push(`/book?${params.toString()}`);
  }

  function shiftMonth(delta: number) {
    const next = new Date(view.year, view.month + delta, 1);
    setView({ year: next.getFullYear(), month: next.getMonth() });
  }

  return (
    <div className="space-y-5">
      <label className="block space-y-1 text-sm">
        <span className="font-medium text-stone-900">Session type</span>
        <select
          name="type"
          value={selectedTypeId}
          onChange={(event) => goTo(selectedDate, event.target.value)}
          className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
        >
          {sessionTypes.map((type) => (
            <option key={type.id} value={type.id}>
              {type.name} ({type.durationMinutes} min)
            </option>
          ))}
        </select>
      </label>

      <div>
        <p className="text-sm font-medium text-stone-900">Date</p>
        <div className="mt-2 rounded-xl border border-stone-200 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              disabled={!canGoPrev}
              className="rounded-full p-1 text-stone-600 hover:bg-stone-100 disabled:text-stone-300 disabled:hover:bg-transparent"
              aria-label="Previous month"
            >
              <ChevronLeft className="size-5" />
            </button>
            <p className="text-sm font-medium text-stone-900">{monthLabel(view.year, view.month)}</p>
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

          <div className="mt-1 grid grid-cols-7 gap-1">
            {cells.map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} />;
              }

              const date = toDateString(view.year, view.month, day);
              const isPast = date < today;
              const isBlocked = blocked.has(date);
              const isClosed = isPast || isBlocked;
              const isSelected = date === selectedDate;
              const isToday = date === today;

              return (
                <button
                  key={date}
                  type="button"
                  disabled={isClosed}
                  onClick={() => goTo(date, selectedTypeId)}
                  className={[
                    "flex h-10 w-full items-center justify-center rounded-full text-sm sm:h-9",
                    isClosed
                      ? "cursor-not-allowed text-stone-300"
                      : "text-stone-800 hover:bg-stone-100",
                    isSelected && !isClosed ? "bg-stone-900 text-white hover:bg-stone-900" : "",
                    !isSelected && isToday && !isClosed ? "ring-1 ring-stone-400" : "",
                  ].join(" ")}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
