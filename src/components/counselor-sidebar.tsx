"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Menu, X } from "lucide-react";
import { PRACTICE_NAME } from "@/lib/config";
import { signOut } from "@/app/dashboard/actions";

const bebas = "[font-family:var(--font-bebas)]";

export function CounselorSidebar({
  name,
  pendingCount,
}: {
  name: string;
  pendingCount: number;
}) {
  const pathname = usePathname();
  const firstName = name.trim().split(/\s+/)[0] || name;
  const [open, setOpen] = useState(false);
  const notificationsActive = pathname.startsWith("/dashboard/notifications");

  const tabs = [
    {
      href: "/dashboard",
      label: "Requests",
      active: pathname === "/dashboard",
    },
    {
      href: "/dashboard/notebook",
      label: "Notebook",
      active: pathname.startsWith("/dashboard/notebook"),
    },
    {
      href: "/dashboard/calendar",
      label: "Calendar",
      active: pathname.startsWith("/dashboard/calendar"),
    },
    {
      href: "/dashboard/profile",
      label: "Profile",
      active: pathname.startsWith("/dashboard/profile"),
    },
    {
      href: "/dashboard/settings",
      label: "Settings",
      active: pathname.startsWith("/dashboard/settings"),
    },
  ];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onResize() {
      if (window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) {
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

  useEffect(() => {
    if (!open) {
      return;
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const notificationsLink = (
    <Link
      href="/dashboard/notifications"
      onClick={() => setOpen(false)}
      aria-label={
        pendingCount > 0
          ? `Notifications, ${pendingCount} pending`
          : "Notifications"
      }
      className={[
        "relative inline-flex size-9 items-center justify-center rounded-md text-stone-600 hover:bg-[#ddd4c8] hover:text-stone-900",
        notificationsActive ? "bg-[#ddd4c8] text-stone-900" : "",
      ].join(" ")}
    >
      <Bell className="size-4" />
      {pendingCount > 0 ? (
        <span className="absolute top-1 right-1 size-1.5 rounded-full bg-[#4a3728]" />
      ) : null}
    </Link>
  );

  return (
    <>
      <aside className="sticky top-0 hidden h-svh w-52 shrink-0 flex-col border-r border-[#d9cfc3]/90 bg-[#e9e1d6] laptop:flex">
        <div className="px-4 pt-5 pb-5">
          <Link href="/dashboard" className="block min-w-0">
            <p className={`${bebas} truncate text-lg leading-none tracking-wide text-stone-900 uppercase`}>
              {PRACTICE_NAME}
            </p>
          </Link>
          <p className="mt-2 text-xs text-stone-500">{firstName}</p>
        </div>

        <nav className="flex flex-col gap-0.5 px-3">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={[
                bebas,
                "rounded-md px-2.5 py-1.5 text-[15px] tracking-wide uppercase",
                tab.active
                  ? "bg-[#4a3728] text-[#f7f4ef]"
                  : "text-stone-600 hover:bg-[#ddd4c8] hover:text-stone-900",
              ].join(" ")}
            >
              {tab.label}
            </Link>
          ))}
          <div className="px-1 pt-3">{notificationsLink}</div>
        </nav>

        <div className="mt-auto border-t border-[#d9cfc3]/90 px-3 py-3">
          <Link href="/" className="mb-2 block px-2.5 py-1 text-xs text-stone-500 hover:text-stone-800">
            Client site
          </Link>
          <form action={signOut}>
            <button
              type="submit"
              className={`${bebas} w-full rounded-md bg-[#4a3728] px-2.5 py-1.5 text-[15px] tracking-wide text-[#f7f4ef] uppercase hover:bg-[#3d2b1f]`}
            >
              Log out
            </button>
          </form>
        </div>
      </aside>

      <header className="sticky top-0 z-50 w-full shrink-0 border-b border-[#d9cfc3]/90 bg-[#e9e1d6] laptop:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className={`${bebas} min-w-0 truncate text-lg tracking-wide text-stone-900 uppercase`}
          >
            {PRACTICE_NAME}
          </Link>
          <button
            type="button"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-stone-800 hover:bg-[#ddd4c8]"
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
            className="border-t border-[#d9cfc3]/90 bg-[#e9e1d6]"
          >
            <div className="flex flex-col px-4 py-3 sm:px-6">
              <p className="pb-2 text-xs text-stone-500">{firstName}</p>
              {tabs.map((tab) => (
                <Link
                  key={tab.href}
                  href={tab.href}
                  onClick={() => setOpen(false)}
                  className={[
                    bebas,
                    "border-b border-[#d9cfc3]/70 py-2.5 text-[15px] tracking-wide uppercase",
                    tab.active ? "text-[#4a3728]" : "text-stone-700",
                  ].join(" ")}
                >
                  {tab.label}
                </Link>
              ))}
              <div className="py-3">{notificationsLink}</div>
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="py-2 text-xs text-stone-500 hover:text-stone-800"
              >
                Client site
              </Link>
              <form action={signOut} className="pt-2">
                <button
                  type="submit"
                  className={`${bebas} w-full rounded-md bg-[#4a3728] py-1.5 text-[15px] tracking-wide text-[#f7f4ef] uppercase hover:bg-[#3d2b1f]`}
                >
                  Log out
                </button>
              </form>
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}
