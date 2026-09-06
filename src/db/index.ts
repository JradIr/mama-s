import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as {
  postgres: ReturnType<typeof postgres> | undefined;
};

function getClient() {
  if (globalForDb.postgres) {
    return globalForDb.postgres;
  }

  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and paste your Supabase connection string.",
    );
  }

  // prepare: false is required for Supabase transaction pooler (port 6543).
  // max: 1 keeps serverless instances from opening a pool per request.
  const client = postgres(url, {
    prepare: false,
    max: 1,
    idle_timeout: 20,
    connect_timeout: 10,
  });

  globalForDb.postgres = client;
  return client;
}

export const db = drizzle(getClient(), { schema });
