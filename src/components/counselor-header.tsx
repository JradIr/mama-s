"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { PRACTICE_NAME } from "@/lib/config";
import { signOut } from "@/app/dashboard/actions";

export function CounselorHeader({
  name,
  pendingCount,
}: {
  name: string;
  pendingCount: number;
}) {
  const firstName = name.trim().split(/\s+/)[0] || name;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onResize() {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setOpen(false);
      }
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("resize", onResize);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 shrink-0 border-b border-stone-200 bg-white">
      <div className="mx-auto hidden max-w-5xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-3 lg:grid">
        <Link href="/dashboard" className="min-w-0">
          <p className="truncate text-[15px] font-medium tracking-tight text-stone-900">
            {PRACTICE_NAME}
          </p>
          <p className="text-xs tracking-wide text-stone-400 uppercase">Practice</p>
        </Link>

        <nav className="flex items-center justify-center">
          <Link
            href="/dashboard"
            className="rounded-full bg-stone-100 px-3 py-1.5 text-[15px] text-stone-900"
          >
            Requests
            {pendingCount > 0 ? (
              <span className="ml-1.5 text-stone-500">{pendingCount}</span>
            ) : null}
          </Link>
        </nav>

        <div className="flex items-center justify-end gap-3">
          <div className="text-right">
            <p className="text-[15px] text-stone-800">{firstName}</p>
            <Link href="/" className="text-xs text-stone-400 hover:text-stone-600">
              Client site
            </Link>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-full border border-stone-200 px-3 py-1.5 text-[13px] text-stone-600 hover:bg-stone-50"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 lg:hidden">
        <Link href="/dashboard" className="min-w-0" onClick={() => setOpen(false)}>
          <p className="truncate text-[15px] font-medium tracking-tight text-stone-900">
            {PRACTICE_NAME}
          </p>
          <p className="text-xs tracking-wide text-stone-400 uppercase">Practice</p>
        </Link>
        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-stone-800 hover:bg-stone-100"
          aria-expanded={open}
          aria-controls="counselor-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav
          id="counselor-mobile-nav"
          className="border-t border-stone-200 bg-white lg:hidden"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-4">
            <p className="text-sm text-stone-500">{firstName}</p>
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center text-base text-stone-800"
            >
              Requests
              {pendingCount > 0 ? (
                <span className="ml-2 text-stone-500">{pendingCount}</span>
              ) : null}
            </Link>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center text-base text-stone-800"
            >
              Client site
            </Link>
            <form action={signOut}>
              <button
                type="submit"
                className="flex min-h-12 w-full items-center text-left text-base text-stone-800"
              >
                Sign out
              </button>
            </form>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
