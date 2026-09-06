import Link from "next/link";
import { PRACTICE_NAME } from "@/lib/config";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-stone-200/80 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-stone-900">{PRACTICE_NAME}</p>
          <p className="mt-1 text-sm text-stone-500">
            Private counseling · Manila · {year}
          </p>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm text-stone-600">
          <Link href="/book" className="hover:text-stone-900">
            Book a session
          </Link>
          <Link href="/login" className="hover:text-stone-900">
            Counselor login
          </Link>
        </nav>
      </div>
    </footer>
  );
}
