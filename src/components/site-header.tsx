import Link from "next/link";
import { PRACTICE_NAME } from "@/lib/config";

export function SiteHeader({ signedIn = false }: { signedIn?: boolean }) {
  return (
    <header className="border-b border-stone-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-medium tracking-tight text-stone-900">
          {PRACTICE_NAME}
        </Link>
        <nav className="flex items-center gap-4 text-sm text-stone-600">
          <Link href="/book" className="hover:text-stone-900">
            Book
          </Link>
          <Link href={signedIn ? "/dashboard" : "/login"} className="hover:text-stone-900">
            {signedIn ? "Dashboard" : "Counselor login"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
