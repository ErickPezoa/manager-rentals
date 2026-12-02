import { drizzle } from "drizzle-orm/d1";

export function getDb(env: CloudflareEnv) {
  return drizzle(env.manager_rentals_db);
}