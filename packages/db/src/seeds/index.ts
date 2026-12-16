import { config } from "dotenv";
import { fileURLToPath } from "node:url";

import { createDatabase } from "../client.js";

import { seedCurrencies } from "./currencies.seed.js";
import { seedBanks } from "./banks.seed.js";
import { seedUsers } from "./users.seed.js";
import { seedBankConnections } from "./bank-connections.seed.js";

config({
  path: fileURLToPath(new URL("../../../../.env", import.meta.url)),
});

async function main() {
  if (process.env.APP_ENV !== "sandbox") {
    throw new Error("Database seeding is restricted to sandbox environments.");
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("Local seed scripts cannot run in production.");
  }

  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }

  const url = new URL(databaseUrl);

  const allowedHosts = ["localhost", "127.0.0.1"];

  if (!allowedHosts.includes(url.hostname) || url.pathname !== "/paysync_dev") {
    throw new Error("Seeding is restricted to the local paysync_dev database.");
  }

  const { db, pool } = createDatabase(databaseUrl);

  try {
    console.log("Starting PaySync database seeding...");

    await db.transaction(async (tx) => {
      await seedCurrencies(tx);
      await seedBanks(tx);
      await seedUsers(tx);
      await seedBankConnections(tx);
    });

    console.log("✓ Database seeding completed");
  } finally {
    await pool.end();
  }
}

main().catch(() => {
  console.error(
    "Database seeding failed. Review the configuration and database logs.",
  );

  process.exitCode = 1;
});
