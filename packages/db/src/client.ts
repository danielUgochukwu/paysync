import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema/index.js";

export function createDatabase(connectionString: string) {
  const pool = new pg.Pool({
    connectionString,

    // Connection pool configuration
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,

    // Query execution configuration
    query_timeout: 10_000,
    statement_timeout: 8_000,
  });

  const db = drizzle(pool, { schema });

  return { db, pool };
}

export type DatabaseConnection = ReturnType<typeof createDatabase>;

export type Database = DatabaseConnection["db"];

export type DatabaseTransaction =
  Parameters<
    Parameters<Database['transaction']>[0]
  >[0];

export type DatabaseExecutor =
  Database | DatabaseTransaction;

