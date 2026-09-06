import { listNotebookPeople } from "@/lib/notebook";
import { NotebookList } from "./notebook-list";

export const dynamic = "force-dynamic";

export default async function NotebookPage() {
  const people = await listNotebookPeople();
  const recurringCount = people.filter((person) => person.recurring).length;

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="[font-family:var(--font-bebas)] text-4xl tracking-wide text-stone-900 uppercase sm:text-5xl">
        Notebook
      </h1>
      <p className="mt-2 text-sm text-stone-500">
        Private notes for each person, grouped by email.
        {recurringCount > 0 ? ` ${recurringCount} recurring.` : ""}
      </p>
      <NotebookList people={people} />
    </main>
  );
}
