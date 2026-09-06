import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { booking, clientNote } from "@/db/schema";

export type NotebookPerson = {
  email: string;
  name: string;
  visitCount: number;
  lastVisit: Date | null;
  lastNoteAt: Date | null;
  noteCount: number;
  recurring: boolean;
  hasNote: boolean;
};

export function normalizeClientEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function listNotebookPeople(): Promise<NotebookPerson[]> {
  const [bookings, notes] = await Promise.all([
    db.select().from(booking).orderBy(desc(booking.startsAt)),
    db.select().from(clientNote).orderBy(desc(clientNote.createdAt)),
  ]);

  const people = new Map<string, NotebookPerson>();

  for (const row of bookings) {
    const email = normalizeClientEmail(row.clientEmail);
    const existing = people.get(email);

    if (!existing) {
      people.set(email, {
        email,
        name: row.clientName,
        visitCount: 1,
        lastVisit: row.startsAt,
        lastNoteAt: null,
        noteCount: 0,
        recurring: false,
        hasNote: false,
      });
      continue;
    }

    existing.visitCount += 1;
    existing.recurring = existing.visitCount > 1;
    if (!existing.lastVisit || row.startsAt > existing.lastVisit) {
      existing.lastVisit = row.startsAt;
      existing.name = row.clientName;
    }
  }

  for (const note of notes) {
    if (!note.body.trim()) {
      continue;
    }

    const email = normalizeClientEmail(note.clientEmail);
    const existing = people.get(email);

    if (!existing) {
      people.set(email, {
        email,
        name: note.clientName,
        visitCount: 0,
        lastVisit: null,
        lastNoteAt: note.createdAt,
        noteCount: 1,
        recurring: false,
        hasNote: true,
      });
      continue;
    }

    existing.hasNote = true;
    existing.noteCount += 1;
    if (!existing.lastNoteAt || note.createdAt > existing.lastNoteAt) {
      existing.lastNoteAt = note.createdAt;
    }
  }

  return [...people.values()].sort((a, b) => {
    if (a.recurring !== b.recurring) {
      return a.recurring ? -1 : 1;
    }

    const aTime = a.lastVisit?.getTime() ?? a.lastNoteAt?.getTime() ?? 0;
    const bTime = b.lastVisit?.getTime() ?? b.lastNoteAt?.getTime() ?? 0;
    return bTime - aTime;
  });
}

export async function getNotebookPerson(email: string) {
  const normalized = normalizeClientEmail(email);
  const people = await listNotebookPeople();
  const person = people.find((item) => item.email === normalized);

  if (!person) {
    return null;
  }

  const notes = await db
    .select()
    .from(clientNote)
    .where(eq(clientNote.clientEmail, normalized))
    .orderBy(desc(clientNote.createdAt));

  const sessions = await db
    .select()
    .from(booking)
    .where(sql`lower(${booking.clientEmail}) = ${normalized}`)
    .orderBy(desc(booking.startsAt));

  return {
    person,
    notes: notes.filter((note) => note.body.trim().length > 0),
    sessions,
  };
}
