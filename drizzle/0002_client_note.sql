CREATE TABLE IF NOT EXISTS "client_note" (
	"id" text PRIMARY KEY NOT NULL,
	"client_email" text NOT NULL,
	"client_name" text NOT NULL,
	"body" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
