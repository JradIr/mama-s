"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { PRACTICE_NAME } from "@/lib/config";

const links = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  return (
    <header className="sticky top-0 z-50 shrink-0 border-b border-[#d9cfc3]/90 bg-[#e9e1d6]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="min-w-0 truncate text-[15px] font-medium tracking-tight text-stone-900"
        >
          {PRACTICE_NAME}
        </Link>

        <nav className="hidden items-center gap-6 text-[15px] lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-stone-700 hover:text-stone-900"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            className="rounded-full bg-[#4a3728] px-4 py-1.5 text-[#f7f4ef] transition-colors hover:bg-[#3d2b1f]"
          >
            Book
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-stone-800 hover:bg-[#ddd4c8] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-[#d9cfc3]/90 bg-[#e9e1d6] lg:hidden"
        >
          <ul className="mx-auto flex max-w-5xl flex-col px-4 py-3 sm:px-6">
            {links.map((link) => (
              <li key={link.href} className="border-b border-[#d9cfc3]/70">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center text-base text-stone-800 hover:text-stone-950"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link
                href="/book"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center justify-center rounded-full bg-[#4a3728] text-base text-[#f7f4ef] hover:bg-[#3d2b1f]"
              >
                Book
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
