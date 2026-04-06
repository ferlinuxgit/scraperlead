import { integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const leadsTable = pgTable('leads', {
  id: text('id').primaryKey(),
  domain: text('domain').notNull(),
  mainUrl: text('main_url').notNull(),
  source: text('source').notNull(),
  score: integer('score').notNull(),
  status: text('status').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});
