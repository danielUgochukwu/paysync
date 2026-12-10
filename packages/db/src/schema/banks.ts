import {
  pgTable,
  uuid,
  varchar,
  boolean,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const banks = pgTable(
  "banks",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    name: varchar("name", { length: 150 }).notNull(),

    code: varchar("code", { length: 20 }).notNull(),

    country: varchar("country", { length: 2 }).default("NG").notNull(),

    logoUrl: varchar("logo_url", { length: 500 }),

    isActive: boolean("is_active").default(true).notNull(),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("banks_country_code_idx").on(table.country, table.code),
  ],
);

export type Bank = typeof banks.$inferSelect;
