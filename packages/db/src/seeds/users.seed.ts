import type { DatabaseExecutor } from "../client.js";
import { users, type NewUser } from "../schema/index.js";

export const sandboxUsers: NewUser[] = [
  {
    firstName: "Daniel",
    lastName: "Adewale",
    email: "daniel@example.test",
    status: "active",
    emailVerifiedAt: new Date(),
  },
  {
    firstName: "Amara",
    lastName: "Okafor",
    email: "amara@example.test",
    status: "active",
    emailVerifiedAt: new Date(),
  },
  {
    firstName: "Ibrahim",
    lastName: "Musa",
    email: "ibrahim@example.test",
    status: "pending",
  },
];

export async function seedUsers(db: DatabaseExecutor) {
  await db.insert(users).values(sandboxUsers).onConflictDoNothing({
    target: users.email,
  });

  console.log("✓ Sandbox users seeded");
}
