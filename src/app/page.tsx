import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { PRACTICE_NAME } from "@/lib/config";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-stone-50">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-20">
        <p className="text-sm font-medium tracking-wide text-stone-500 uppercase">
          Private counseling
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
          {PRACTICE_NAME}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-stone-600">
          Request a time that works for you. You do not need to create an account. The
          counselor will confirm the session by email.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/book"
            className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white"
          >
            Book a session
          </Link>
          <Link
            href="/login"
            className="rounded-full border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-700"
          >
            Counselor login
          </Link>
        </div>
      </main>
    </div>
  );
}
