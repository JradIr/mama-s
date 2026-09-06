import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function ThanksPage() {
  return (
    <div className="flex min-h-full flex-col bg-stone-50">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
          Request received
        </h1>
        <p className="mt-4 text-stone-600">
          Thank you. You will get an email when this time is confirmed. If the slot was
          already taken, you can pick another one.
        </p>
        <Link
          href="/book"
          className="mt-8 w-fit rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white"
        >
          Book another time
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
