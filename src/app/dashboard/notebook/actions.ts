"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { clientNote } from "@/db/schema";
import { auth } from "@/lib/auth";
import { normalizeClientEmail } from "@/lib/notebook";
import type { CounselorFormState } from "@/app/dashboard/actions";

async function requireSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return session;
}

export async function saveClientNote(
  _prev: CounselorFormState,
  formData: FormData,
): Promise<CounselorFormState> {
  await requireSession();

  const email = normalizeClientEmail(String(formData.get("email") ?? ""));
  const name = String(formData.get("name") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (!email.includes("@")) {
    return { error: "This person could not be saved." };
  }

  if (!body) {
    return { error: "Write a note before saving." };
  }

  if (body.length > 20000) {
    return { error: "That note is too long." };
  }

  await db.insert(clientNote).values({
    clientEmail: email,
    clientName: name || email,
    body,
  });

  revalidatePath("/dashboard/notebook");
  revalidatePath(`/dashboard/notebook/${encodeURIComponent(email)}`);
  return { success: "Note added." };
}
