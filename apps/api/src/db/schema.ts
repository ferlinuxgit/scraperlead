import { sql } from 'drizzle-orm';
import {
  boolean,
  check,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';
import { LEAD_STATUSES } from '@scraperlead/types';

export const leadStatusEnum = pgEnum('lead_status', LEAD_STATUSES);

export const leadsTable = pgTable('leads', {
  id: text('id').primaryKey(),
  domain: text('domain').notNull(),
  mainUrl: text('main_url').notNull(),
  source: text('source').notNull(),
  score: integer('score').notNull(),
  status: leadStatusEnum('status').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  domainUniqueIdx: uniqueIndex('leads_domain_unique_idx').on(table.domain),
  scoreRangeCheck: check('leads_score_range_check', sql`${table.score} >= 0 AND ${table.score} <= 100`),
}));

export const discoveredUrlsTable = pgTable('discovered_urls', {
  id: text('id').primaryKey(),
  query: text('query').notNull(),
  url: text('url').notNull(),
  domain: text('domain').notNull(),
  title: text('title').notNull(),
  snippet: text('snippet').notNull(),
  score: integer('score').notNull(),
  status: text('status').notNull(),
  leadId: text('lead_id'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  discoveredUrlUniqueIdx: uniqueIndex('discovered_urls_url_unique_idx').on(table.url),
  discoveredUrlScoreRangeCheck: check(
    'discovered_urls_score_range_check',
    sql`${table.score} >= 0 AND ${table.score} <= 100`,
  ),
}));

export const leadContactsTable = pgTable('lead_contacts', {
  id: text('id').primaryKey(),
  leadId: text('lead_id').notNull(),
  type: text('type').notNull(),
  value: text('value').notNull(),
  label: text('label').notNull(),
  isPrimary: boolean('is_primary').default(false).notNull(),
  evidenceUrl: text('evidence_url'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  leadContactUniqueIdx: uniqueIndex('lead_contacts_unique_idx').on(table.leadId, table.type, table.value),
}));

export const activitiesTable = pgTable('activities', {
  id: text('id').primaryKey(),
  leadId: text('lead_id').notNull(),
  type: text('type').notNull(),
  message: text('message').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const leadProfileTable = pgTable('lead_profile', {
  leadId: text('lead_id').primaryKey(),
  summary: text('summary').notNull(),
  niche: text('niche').notNull(),
  language: text('language').notNull(),
  tone: text('tone').notNull(),
  suggestedPitch: text('suggested_pitch').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});
