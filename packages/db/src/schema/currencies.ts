
import {
  pgTable,
  varchar,
  smallint,
  boolean,
  check,
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const currencies = pgTable(
  'currencies',
  {
    code: varchar('code', { length: 3 })
      .primaryKey(),

    name: varchar('name', { length: 100 })
      .notNull(),

    symbol: varchar('symbol', { length: 10 })
      .notNull(),

    minorUnits: smallint('minor_units')
      .default(2)
      .notNull(),

    isActive: boolean('is_active')
      .default(true)
      .notNull(),
  },
  (table) => [
    check(
      'currency_minor_units_check',
      sql`${table.minorUnits} BETWEEN 0 AND 8`,
    ),
  ],
);

export type Currency = typeof currencies.$inferSelect;