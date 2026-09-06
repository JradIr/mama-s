"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { NotebookPerson } from "@/lib/notebook";
import { formatManilaDate } from "@/lib/time";

type Filter = "all" | "recurring" | "once" | "notes" | "no-notes";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "recurring", label: "Recurring" },
  { id: "once", label: "One visit" },
  { id: "notes", label: "Has notes" },
  { id: "no-notes", label: "No notes" },
];

function visitLabel(count: number) {
  if (count === 1) {
    return "1 visit";
  }

  return `${count} visits`;
}

export function NotebookList({ people }: { people: NotebookPerson[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return people.filter((person) => {
      if (filter === "recurring" && !person.recurring) {
        return false;
      }

      if (filter === "once" && person.visitCount !== 1) {
        return false;
      }

      if (filter === "notes" && !person.hasNote) {
        return false;
      }

      if (filter === "no-notes" && person.hasNote) {
        return false;
      }

      if (!needle) {
        return true;
      }

      return (
        person.name.toLowerCase().includes(needle) ||
        person.email.includes(needle)
      );
    });
  }, [people, query, filter]);

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-4">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name or email"
          className="h-9 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={[
                "rounded-full px-3 py-1 text-sm",
                filter === item.id
                  ? "bg-[#4a3728] text-[#f7f4ef]"
                  : "bg-white text-stone-600 ring-1 ring-stone-200 hover:text-stone-900",
              ].join(" ")}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-stone-400">
        {filtered.length} {filtered.length === 1 ? "person" : "people"}
      </p>

      <section className="mt-3 overflow-hidden rounded-2xl border border-stone-200 bg-white">
        {filtered.length === 0 ? (
          <p className="px-6 py-10 text-sm text-stone-600">
            {people.length === 0
              ? "People appear here after they request a session."
              : "No matching people."}
          </p>
        ) : (
          <ul className="divide-y divide-stone-100">
            {filtered.map((person) => (
              <li key={person.email}>
                <Link
                  href={`/dashboard/notebook/${encodeURIComponent(person.email)}`}
                  className="flex flex-col gap-1 px-4 py-4 hover:bg-stone-50 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-stone-900">{person.name}</p>
                    <p className="truncate text-sm text-stone-500">{person.email}</p>
                    <p className="mt-1 text-xs text-stone-400">
                      {person.lastVisit
                        ? `Last session ${formatManilaDate(person.lastVisit)}`
                        : "No sessions"}
                      {person.lastNoteAt
                        ? ` · Last note ${formatManilaDate(person.lastNoteAt)}`
                        : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                    {person.recurring ? (
                      <span className="rounded-full bg-stone-100 px-2 py-0.5 text-stone-700">
                        Recurring
                      </span>
                    ) : null}
                    {person.visitCount > 0 ? <span>{visitLabel(person.visitCount)}</span> : null}
                    {person.noteCount > 0 ? (
                      <span>
                        {person.noteCount} {person.noteCount === 1 ? "note" : "notes"}
                      </span>
                    ) : null}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
