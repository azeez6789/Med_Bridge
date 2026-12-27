import { Pool } from "pg";
import { environment } from "./env.js";

export const database = new Pool({
  connectionString: environment.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30_000,
});

export async function checkDatabase(): Promise<void> {
  await database.query("SELECT 1");
}
