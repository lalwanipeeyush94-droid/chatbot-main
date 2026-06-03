import { config } from "dotenv";
config({ path: ".env.local" });

import { and, eq, gte, count } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import { chat, message } from "./lib/db/schema";

const client = postgres(process.env.POSTGRES_URL ?? "");
const db = drizzle(client);

async function main() {
  try {
    const id = "00000000-0000-0000-0000-000000000000";
    const cutoffTime = new Date(Date.now() - 60 * 60 * 1000);

    const [stats] = await db
      .select({ count: count(message.id) })
      .from(message)
      .innerJoin(chat, eq(message.chatId, chat.id))
      .where(
        and(
          eq(chat.userId, id),
          gte(message.createdAt, cutoffTime),
          eq(message.role, "user")
        )
      )
      .execute();

    console.log("Count:", stats?.count ?? 0);
  } catch (e) {
    console.error("Test Error:", e);
  }
}

main().then(() => process.exit(0)).catch((e) => {
  console.error(e);
  process.exit(1);
});
