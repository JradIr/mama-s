import Link from "next/link";
import { FACEBOOK_URL, PRACTICE_NAME } from "@/lib/config";

function FacebookLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.91h2.54V9.84c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.91h-2.34V22c4.78-.75 8.44-4.91 8.44-9.93Z" />
    </svg>
  );
}

const visitLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
  { href: "/book", label: "Book a session" },
];

export function SiteFooter({ showCounselorLink = true }: { showCounselorLink?: boolean }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[#d9cfc3]/90 bg-[#f7f4ef]">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 md:gap-8 md:py-14">
        <div>
          <p className="text-[15px] font-medium tracking-tight text-stone-900">
            {PRACTICE_NAME}
          </p>
          <p className="mt-2 max-w-xs text-sm leading-6 text-stone-500">
            Pastoral counseling and companionship with Ate Leah. A quiet space
            in Manila.
          </p>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="mt-5 inline-flex size-10 items-center justify-center rounded-full bg-[#6b5344] text-[#f7f4ef] transition-colors hover:bg-[#5a4538]"
          >
            <FacebookLogo className="size-5" />
          </a>
        </div>

        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-stone-400 uppercase">
            Visit
          </p>
          <nav className="mt-4 flex flex-col gap-2.5 text-sm">
            {visitLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="w-fit text-stone-600 hover:text-stone-900"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-stone-400 uppercase">
            Contact
          </p>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            Monday to Friday
            <br />
            9:00–17:00, Asia/Manila
          </p>
          <Link
            href="/book"
            className="mt-5 inline-flex rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-800"
          >
            Book a session
          </Link>
        </div>
      </div>

      {showCounselorLink ? (
        <div className="border-t border-[#d9cfc3]/80">
          <div className="mx-auto flex max-w-5xl justify-end px-4 py-3 sm:px-6">
            <Link href="/login" className="text-xs text-stone-400 hover:text-stone-600">
              Counselor sign in
            </Link>
          </div>
        </div>
      ) : null}

      <div className="border-t border-[#d9cfc3] bg-[#efe8dc]">
        <p className="mx-auto max-w-5xl px-4 py-4 text-center text-xs tracking-wide text-stone-500 sm:px-6">
          © {year} {PRACTICE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
