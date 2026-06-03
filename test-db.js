import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { config } from "dotenv";
import { user } from "./lib/db/schema.js";

config({ path: ".env.local" });

const client = postgres(process.env.POSTGRES_URL ?? "");
const db = drizzle(client);

async function test() {
  try {
    const result = await db.select().from(user).limit(1);
    console.log("Query successful", result);
  } catch (error) {
    console.error("Query failed", error);
  } finally {
    await client.end();
  }
}

test();