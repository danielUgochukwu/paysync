import { eq, and } from "drizzle-orm";

import type { DatabaseExecutor } from '../client.js';

import { users, banks, bankConnections } from "../schema/index.js";

const connections = [
  {
    email: "daniel@example.test",
    bankCode: "SANDBOX-GTB",
    reference: "sandbox-connection-001",
    status: "active",
  },
  {
    email: "daniel@example.test",
    bankCode: "SANDBOX-KUDA",
    reference: "sandbox-connection-002",
    status: "active",
  },
  {
    email: "amara@example.test",
    bankCode: "SANDBOX-ACCESS",
    reference: "sandbox-connection-003",
    status: "active",
  },
  {
    email: "amara@example.test",
    bankCode: "SANDBOX-OPAY",
    reference: "sandbox-connection-004",
    status: "pending",
  },
] as const;

export async function seedBankConnections(db: DatabaseExecutor) {
  for (const connection of connections) {
    const [user] = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, connection.email))
      .limit(1);

    const [bank] = await db
      .select({ id: banks.id })
      .from(banks)
      .where(and(eq(banks.code, connection.bankCode), eq(banks.country, "NG")))
      .limit(1);

    if (!user || !bank) {
      throw new Error(`Missing seed dependency: ${connection.reference}`);
    }

    await db
      .insert(bankConnections)
      .values({
        userId: user.id,
        bankId: bank.id,
        provider: "sandbox",
        providerReference: connection.reference,
        status: connection.status,
        lastSyncedAt: connection.status === "active" ? new Date() : null,
      })
      .onConflictDoNothing({
        target: [bankConnections.provider, bankConnections.providerReference],
      });
  }

  console.log("✓ Bank connections seeded");
}
    