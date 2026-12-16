import type { DatabaseExecutor } from '../client.js';
import { currencies } from '../schema/index.js';

export async function seedCurrencies(db: DatabaseExecutor) {
  await db
    .insert(currencies)
    .values({
      code: 'NGN',
      name: 'Nigerian Naira',
      symbol: '₦',
      minorUnits: 2,
      isActive: true,
    })
    .onConflictDoNothing({
      target: currencies.code,
    });

  console.log('✓ Currencies seeded');
}
