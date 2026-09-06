import { config } from "dotenv";
import { hashPassword } from "better-auth/crypto";
import { eq } from "drizzle-orm";
import { account, sessionType, user, weeklyAvailability } from "../src/db/schema";

config({ path: ".env.local" });

const WEEKDAYS = [1, 2, 3, 4, 5];

async function seed() {
  const counselorEmail = process.env.COUNSELOR_EMAIL;
  const counselorPassword = process.env.COUNSELOR_PASSWORD;

  if (!counselorEmail || !counselorPassword) {
    throw new Error(
      "Set COUNSELOR_EMAIL and COUNSELOR_PASSWORD in .env.local before seeding.",
    );
  }

  const { db } = await import("../src/db");

  const existingTypes = await db.select().from(sessionType);

  if (existingTypes.length === 0) {
    await db.insert(sessionType).values([
      { name: "Initial consultation", durationMinutes: 50 },
      { name: "Follow-up session", durationMinutes: 50 },
    ]);
    console.log("Seeded session types.");
  }

  const existingHours = await db.select().from(weeklyAvailability);

  if (existingHours.length === 0) {
    await db.insert(weeklyAvailability).values(
      WEEKDAYS.map((weekday) => ({
        weekday,
        startTime: "09:00",
        endTime: "17:00",
      })),
    );
    console.log("Seeded Monday–Friday 9:00–17:00 availability.");
  }

  const [existingUser] = await db
    .select()
    .from(user)
    .where(eq(user.email, counselorEmail));

  if (!existingUser) {
    const userId = crypto.randomUUID();
    await db.insert(user).values({
      id: userId,
      name: process.env.COUNSELOR_NAME ?? "Counselor",
      email: counselorEmail,
      emailVerified: true,
    });

    await db.insert(account).values({
      id: crypto.randomUUID(),
      userId,
      issuer: "local:credential",
      accountId: userId,
      providerId: "credential",
      password: await hashPassword(counselorPassword),
    });

    console.log(`Created counselor login for ${counselorEmail}`);
  } else {
    console.log(`Counselor ${counselorEmail} already exists.`);
  }

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
