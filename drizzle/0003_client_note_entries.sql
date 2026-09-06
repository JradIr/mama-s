ALTER TABLE "client_note" DROP CONSTRAINT IF EXISTS "client_note_client_email_unique";
CREATE INDEX IF NOT EXISTS "client_note_email_idx" ON "client_note" ("client_email");
