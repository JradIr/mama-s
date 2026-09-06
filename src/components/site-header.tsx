import Link from "next/link";
import { PRACTICE_NAME } from "@/lib/config";

export function SiteHeader({ signedIn = false }: { signedIn?: boolean }) {
  return (
    <header className="sticky top-0 z-50 shrink-0 border-b border-[#d9cfc3]/90 bg-[#e9e1d6]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-medium tracking-tight text-stone-900">
          {PRACTICE_NAME}
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/" className="text-stone-700 hover:text-stone-900">
            Home
          </Link>
          <Link href="/book" className="text-stone-700 hover:text-stone-900">
            Book
          </Link>
          <Link
            href={signedIn ? "/dashboard" : "/login"}
            className="text-stone-400 hover:text-stone-700"
          >
            {signedIn ? "Dashboard" : "Login"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
