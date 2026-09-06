import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PRACTICE_NAME } from "@/lib/config";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

const steps = [
  {
    number: "01",
    title: "Choose a time",
    body: "Pick a session type and an open slot. Weekdays, Manila time.",
  },
  {
    number: "02",
    title: "Send a request",
    body: "Leave your name and email. You do not need an account.",
  },
  {
    number: "03",
    title: "Get confirmation",
    body: "Leah reviews the request and confirms by email.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-[#f7f4ef]">
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto max-w-3xl px-6 pt-20 pb-16 text-center sm:pt-28 sm:pb-20">
          <p className="text-xs font-medium tracking-[0.2em] text-stone-500 uppercase">
            Private counseling
          </p>
          <h1
            className={`${instrumentSerif.className} mt-6 text-[2.5rem] leading-tight text-stone-900 sm:text-6xl sm:leading-[1.1]`}
          >
            {PRACTICE_NAME}
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-8 text-stone-600">
            A calm place to request a session. Share what you need, pick a time,
            and wait for confirmation by email.
          </p>
          <div className="mt-10">
            <Link
              href="/book"
              className="inline-flex rounded-full bg-stone-900 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-800"
            >
              Book a session
            </Link>
          </div>
        </section>

        <section className="border-t border-stone-200/80 bg-white">
          <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 sm:grid-cols-3 sm:gap-8 sm:py-20">
            {steps.map((step) => (
              <div key={step.number} className="text-left">
                <p className="text-xs tracking-[0.18em] text-stone-400">{step.number}</p>
                <h2 className="mt-3 text-lg font-medium text-stone-900">{step.title}</h2>
                <p className="mt-2 text-sm leading-6 text-stone-600">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-20">
          <p className="text-sm leading-7 text-stone-500">
            Sessions are private. Your request is only used to schedule and confirm
            the appointment. Monday to Friday, 9:00–17:00, Asia/Manila.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
