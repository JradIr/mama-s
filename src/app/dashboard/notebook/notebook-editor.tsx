"use client";

import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatManila } from "@/lib/time";
import { saveClientNote } from "./actions";

type NoteEntry = {
  id: string;
  body: string;
  createdAt: Date;
};

export function NotebookEditor({
  email,
  name,
  notes,
}: {
  email: string;
  name: string;
  notes: NoteEntry[];
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(saveClientNote, {});

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <div className="space-y-6">
      <form ref={formRef} action={formAction} className="space-y-4">
        <input type="hidden" name="email" value={email} />
        <input type="hidden" name="name" value={name} />
        <div className="space-y-2">
          <Label htmlFor="body">New note</Label>
          <Textarea
            id="body"
            name="body"
            rows={6}
            placeholder="Private notes for this person. They will not see this."
            className="min-h-32 bg-white"
          />
        </div>
        {state.error ? (
          <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {state.error}
          </p>
        ) : null}
        {state.success ? (
          <p className="rounded-lg bg-stone-100 px-3 py-2 text-sm text-stone-700">{state.success}</p>
        ) : null}
        <Button type="submit" disabled={pending} className="h-10 w-full sm:h-8 sm:w-auto">
          {pending ? "Saving…" : "Add note"}
        </Button>
      </form>

      {notes.length === 0 ? (
        <p className="text-sm text-stone-500">No notes yet.</p>
      ) : (
        <ul className="space-y-3">
          {notes.map((note) => (
            <li key={note.id} className="rounded-xl border border-stone-100 bg-stone-50 px-4 py-3">
              <p className="text-xs text-stone-400">{formatManila(note.createdAt)}</p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-stone-800">{note.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
