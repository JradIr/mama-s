import Link from "next/link";
import { notFound } from "next/navigation";
import { formatManila } from "@/lib/slots";
import { getNotebookPerson } from "@/lib/notebook";
import { NotebookEditor } from "../notebook-editor";

export const dynamic = "force-dynamic";

export default async function NotebookPersonPage({
  params,
}: {
  params: Promise<{ email: string }>;
}) {
  const { email } = await params;
  const decoded = decodeURIComponent(email);
  const record = await getNotebookPerson(decoded);

  if (!record) {
    notFound();
  }

  const { person, sessions } = record;

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <p className="text-sm">
        <Link href="/dashboard/notebook" className="text-stone-500 hover:text-stone-800">
          ← Notebook
        </Link>
      </p>
      <h1 className="mt-3 [font-family:var(--font-bebas)] text-4xl tracking-wide text-stone-900 uppercase sm:text-5xl">
        {person.name}
      </h1>
      <p className="mt-2 break-all text-sm text-stone-500">{person.email}</p>
      <p className="mt-2 text-sm text-stone-500">
        {person.recurring ? "Recurring · " : ""}
        {person.visitCount} {person.visitCount === 1 ? "visit" : "visits"}
      </p>

      <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
        <h2 className="[font-family:var(--font-bebas)] text-2xl tracking-wide text-stone-900 uppercase">
          Notes
        </h2>
        <p className="mt-1 text-sm text-stone-500">Only you can see this.</p>
        <div className="mt-5">
          <NotebookEditor email={person.email} name={person.name} notes={record.notes} />
        </div>
      </section>

      <section className="mt-6 overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <div className="border-b border-stone-100 px-4 py-3 sm:px-6">
          <h2 className="[font-family:var(--font-bebas)] text-2xl tracking-wide text-stone-900 uppercase">
            Sessions
          </h2>
        </div>
        {sessions.length === 0 ? (
          <p className="px-4 py-8 text-sm text-stone-600 sm:px-6">No sessions on file.</p>
        ) : (
          <ul className="divide-y divide-stone-100">
            {sessions.map((session) => (
              <li key={session.id} className="px-4 py-3 text-sm sm:px-6">
                <p className="text-stone-800">{formatManila(session.startsAt)}</p>
                <p className="mt-0.5 capitalize text-stone-500">{session.status}</p>
                {session.notes ? (
                  <p className="mt-1 text-stone-500">They wrote: {session.notes}</p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
