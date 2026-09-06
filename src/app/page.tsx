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
    body: "Ate Leah reviews the request and confirms by email.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-[#f7f4ef]">
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto max-w-3xl px-4 pt-12 pb-10 text-center sm:px-6 sm:pt-20 sm:pb-12 lg:pt-28 lg:pb-14">
          <p className="text-xs font-medium tracking-[0.2em] text-stone-500 uppercase">
            Private counseling
          </p>
          <h1
            className={`${instrumentSerif.className} mt-5 text-[2.15rem] leading-tight text-stone-900 sm:mt-6 sm:text-5xl lg:text-6xl lg:leading-[1.1]`}
          >
            {PRACTICE_NAME}
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-stone-600 sm:mt-6 sm:text-lg sm:leading-8">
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

        <section className="mx-auto max-w-2xl px-4 pb-12 text-center sm:px-6 sm:pb-20">
          <p
            className={`${instrumentSerif.className} text-[1.65rem] leading-snug text-stone-800 sm:text-3xl`}
          >
            Pastoral counseling and companionship with Ate Leah
          </p>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-stone-600">
            A quiet space to talk through what you are carrying — faith, family,
            grief, or the ordinary weight of a week. Sessions are unhurried,
            confidential, and held with care. You do not have to have the right
            words. You only need a time that works.
          </p>
        </section>

        <section className="border-t border-stone-200/80 bg-white">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 md:gap-8 md:py-20">
            {steps.map((step) => (
              <div key={step.number} className="text-left">
                <p className="text-xs tracking-[0.18em] text-stone-400">{step.number}</p>
                <h2 className="mt-3 text-lg font-medium text-stone-900">{step.title}</h2>
                <p className="mt-2 text-sm leading-6 text-stone-600">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-24 border-t border-stone-200/80">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-24">
            <p className="text-xs font-medium tracking-[0.2em] text-stone-500 uppercase">
              About
            </p>
            <h2
              className={`${instrumentSerif.className} mt-4 text-[1.85rem] text-stone-900 sm:text-4xl`}
            >
              A listening presence
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-stone-600">
              <p>
                Ate Leah offers pastoral counseling and companionship for people who
                want a steady, faith-informed space to be heard. This is not a clinic
                and not a lecture. It is time set aside so you can speak honestly,
                pray if you wish, and leave a little less alone with it.
              </p>
              <p>
                Sessions are private. What you share is used only to schedule and
                care for the appointment. If you are in immediate danger or crisis,
                please contact local emergency services. This practice is for
                conversation and spiritual support, offered with gentleness.
              </p>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 border-t border-stone-200/80 bg-white"
        >
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-24">
            <p className="text-xs font-medium tracking-[0.2em] text-stone-500 uppercase">
              Contact
            </p>
            <h2
              className={`${instrumentSerif.className} mt-4 text-[1.85rem] text-stone-900 sm:text-4xl`}
            >
              How to reach Ate Leah
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-stone-600">
              The simplest way is to request a time. After you send a booking, she
              will confirm by email. There is no account to create.
            </p>
            <dl className="mt-10 grid gap-8 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-medium text-stone-900">Hours</dt>
                <dd className="mt-2 leading-7 text-stone-600">
                  Monday to Friday
                  <br />
                  9:00–17:00, Asia/Manila
                </dd>
              </div>
              <div>
                <dt className="font-medium text-stone-900">Place</dt>
                <dd className="mt-2 leading-7 text-stone-600">
                  Private counseling
                  <br />
                  Manila
                </dd>
              </div>
            </dl>
            <Link
              href="/book"
              className="mt-10 inline-flex rounded-full bg-stone-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800"
            >
              Book a session
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
