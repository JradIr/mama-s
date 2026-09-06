import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { ChangePasswordForm, UpdateNameForm } from "./profile-forms";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="[font-family:var(--font-bebas)] text-4xl tracking-wide text-stone-900 uppercase sm:text-5xl">
        Profile
      </h1>
      <p className="mt-2 text-sm text-stone-500">Your name and sign-in details.</p>

      <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
        <h2 className="[font-family:var(--font-bebas)] text-2xl tracking-wide text-stone-900 uppercase">
          Account
        </h2>
        <p className="mt-1 text-sm text-stone-500">Shown in the practice header.</p>
        <div className="mt-5">
          <UpdateNameForm name={session.user.name} email={session.user.email} />
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
        <h2 className="[font-family:var(--font-bebas)] text-2xl tracking-wide text-stone-900 uppercase">
          Password
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          Change the password used to open this workspace.
        </p>
        <div className="mt-5">
          <ChangePasswordForm />
        </div>
      </section>
    </main>
  );
}
