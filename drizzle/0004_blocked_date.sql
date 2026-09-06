CREATE TABLE IF NOT EXISTS "blocked_date" (
	"id" text PRIMARY KEY NOT NULL,
	"date" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "blocked_date_date_unique" UNIQUE("date")
);
