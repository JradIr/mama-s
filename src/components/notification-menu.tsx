"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { markAllNotificationsRead } from "@/app/dashboard/actions";

export type NotificationPreview = {
  id: string;
  clientName: string;
  summary: string;
  unread: boolean;
};

export function NotificationMenu({
  unreadCount,
  items,
  onNavigate,
  align = "start",
}: {
  unreadCount: number;
  items: NotificationPreview[];
  onNavigate?: () => void;
  align?: "start" | "end";
}) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const rootRef = useRef<HTMLDivElement>(null);
  const badge = unreadCount > 9 ? "9+" : String(unreadCount);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function markAllRead() {
    startTransition(async () => {
      await markAllNotificationsRead();
    });
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={
          unreadCount > 0
            ? `Notifications, ${unreadCount} unread`
            : "Notifications"
        }
        className="relative inline-flex size-9 items-center justify-center rounded-md text-stone-600 hover:bg-[#ddd4c8] hover:text-stone-900"
      >
        <Bell className="size-4" />
        {unreadCount > 0 ? (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#4a3728] px-1 text-[10px] leading-none text-[#f7f4ef]">
            {badge}
          </span>
        ) : null}
      </button>

      {open ? (
        <div
          className={[
            "absolute z-50 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-stone-200 bg-white shadow-lg",
            align === "end"
              ? "top-full right-0 mt-2"
              : "top-full left-0 mt-2 laptop:top-0 laptop:left-full laptop:mt-0 laptop:ml-2",
          ].join(" ")}
        >
          <div className="flex items-center justify-between border-b border-stone-100 px-3 py-2">
            <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
              Notifications
            </p>
            <button
              type="button"
              onClick={markAllRead}
              disabled={pending || unreadCount === 0}
              className="text-xs text-stone-500 hover:text-stone-800 disabled:text-stone-300"
            >
              Mark all as read
            </button>
          </div>

          {items.length === 0 ? (
            <p className="px-3 py-6 text-sm text-stone-500">No new notifications.</p>
          ) : (
            <ul className="max-h-72 overflow-y-auto py-1">
              {items.map((item) => (
                <li key={item.id}>
                  <Link
                    href="/dashboard"
                    onClick={() => {
                      setOpen(false);
                      onNavigate?.();
                    }}
                    className="block px-3 py-2.5 hover:bg-stone-50"
                  >
                    <p className="flex items-center gap-2 text-sm text-stone-900">
                      {item.unread ? (
                        <span className="size-1.5 shrink-0 rounded-full bg-[#4a3728]" />
                      ) : null}
                      <span className={item.unread ? "font-medium" : ""}>{item.clientName}</span>
                    </p>
                    <p className="mt-0.5 pl-3.5 text-xs text-stone-500">{item.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <Link
            href="/dashboard/notifications"
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
            className="block border-t border-stone-100 px-3 py-2.5 text-center text-sm text-stone-600 hover:bg-stone-50 hover:text-stone-900"
          >
            View all notifications
          </Link>
        </div>
      ) : null}
    </div>
  );
}
