import type { DatabaseExecutor } from '../client.js';
import { banks } from '../schema/index.js';

export const sandboxBanks = [
  {
    name: 'Access Bank',
    code: 'SANDBOX-ACCESS',
  },
  {
    name: 'Guaranty Trust Bank',
    code: 'SANDBOX-GTB',
  },
  {
    name: 'Zenith Bank',
    code: 'SANDBOX-ZENITH',
  },
  {
    name: 'First Bank',
    code: 'SANDBOX-FIRST',
  },
  {
    name: 'United Bank for Africa',
    code: 'SANDBOX-UBA',
  },
  {
    name: 'Kuda',
    code: 'SANDBOX-KUDA',
  },
  {
    name: 'OPay',
    code: 'SANDBOX-OPAY',
  },
  {
    name: 'Moniepoint',
    code: 'SANDBOX-MONIEPOINT',
  },
];

export async function seedBanks(db: DatabaseExecutor) {
  await db
    .insert(banks)
    .values(
      sandboxBanks.map((bank) => ({
        ...bank,
        country: 'NG',
        isActive: true,
      })),
    )
    .onConflictDoNothing({
      target: [banks.country, banks.code],
    });

  console.log("✓ Banks seeded");
}
