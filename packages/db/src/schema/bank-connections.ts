
import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  timestamp,
  index,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

import { users } from './users.js';
import { banks } from './banks.js';

export const connectionStatusEnum = pgEnum(
  'connection_status',
  [
    'pending',
    'active',
    'expired',
    'disconnected',
    'failed',
  ],
);

export const bankConnections = pgTable(
  'bank_connections',
  {
    id: uuid('id')
      .defaultRandom()
      .primaryKey(),

    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, {
        onDelete: 'restrict',
      }),

    bankId: uuid('bank_id')
      .notNull()
      .references(() => banks.id, {
        onDelete: 'restrict',
      }),

    provider: varchar('provider', { length: 50 })
      .notNull(),

    providerReference: varchar('provider_reference', {
      length: 255,
    }),

    status: connectionStatusEnum('status')
      .default('pending')
      .notNull(),

    lastSyncedAt: timestamp('last_synced_at', {
      withTimezone: true,
    }),

    createdAt: timestamp('created_at', {
      withTimezone: true,
    }).defaultNow().notNull(),

    updatedAt: timestamp('updated_at', {
      withTimezone: true,
    }).defaultNow().notNull(),
  },
  (table) => [
    index('bank_connections_user_idx')
      .on(table.userId),

    index('bank_connections_bank_idx')
      .on(table.bankId),

    uniqueIndex('bank_connections_provider_ref_idx')
      .on(table.provider, table.providerReference),
  ],
);

export type BankConnection =
  typeof bankConnections.$inferSelect;