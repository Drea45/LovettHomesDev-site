import "server-only";
import { Pool } from "pg";

let pool: Pool | undefined;

export function database() {
  const connectionString = process.env.PARTNERS_DATABASE_URL;
  if (!connectionString) {
    throw new Error("PARTNERS_DATABASE_URL is not configured.");
  }
  pool ??= new Pool({ connectionString });
  return pool;
}
