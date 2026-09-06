import Link from "next/link";
import { FACEBOOK_URL, PRACTICE_NAME, TIMEZONE } from "@/lib/config";

export default function SettingsPage() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="[font-family:var(--font-bebas)] text-4xl tracking-wide text-stone-900 uppercase sm:text-5xl">
        Settings
      </h1>
      <p className="mt-2 text-sm text-stone-500">Practice details for this workspace.</p>

      <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
        <h2 className="[font-family:var(--font-bebas)] text-2xl tracking-wide text-stone-900 uppercase">
          Practice
        </h2>
        <dl className="mt-5 space-y-4 text-sm">
          <div>
            <dt className="text-stone-500">Name</dt>
            <dd className="mt-1 text-stone-900">{PRACTICE_NAME}</dd>
          </div>
          <div>
            <dt className="text-stone-500">Timezone</dt>
            <dd className="mt-1 text-stone-900">{TIMEZONE}</dd>
          </div>
          <div>
            <dt className="text-stone-500">Hours</dt>
            <dd className="mt-1 text-stone-900">Monday to Friday, 9:00–17:00</dd>
          </div>
          <div>
            <dt className="text-stone-500">Facebook</dt>
            <dd className="mt-1">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all text-stone-900 underline decoration-stone-300 underline-offset-2 hover:decoration-stone-500"
              >
                {FACEBOOK_URL}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <section className="mt-6 rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
        <h2 className="[font-family:var(--font-bebas)] text-2xl tracking-wide text-stone-900 uppercase">
          Account
        </h2>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Change your name or password in Profile.
        </p>
        <Link
          href="/dashboard/profile"
          className="mt-5 inline-flex rounded-full bg-[#4a3728] px-4 py-2 text-sm font-medium text-[#f7f4ef] hover:bg-[#3d2b1f]"
        >
          Open profile
        </Link>
      </section>
    </main>
  );
}
