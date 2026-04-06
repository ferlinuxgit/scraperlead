import { desc } from 'drizzle-orm';
import { db } from '../db/client.js';
import { leadsTable } from '../db/schema.js';

export type LeadSummary = {
  id: string;
  domain: string;
  mainUrl: string;
  source: string;
  score: number;
  status: 'NEW' | 'DISCOVERED' | 'SCRAPED';
};

export type ImportLeadPayload = {
  domain?: string;
  mainUrl?: string;
  source?: string;
  score?: number;
};

function normalizeDomain(value: string) {
  return value.trim().toLowerCase();
}

function toLeadSummary(row: typeof leadsTable.$inferSelect): LeadSummary {
  return {
    id: row.id,
    domain: row.domain,
    mainUrl: row.mainUrl,
    source: row.source,
    score: row.score,
    status: row.status as LeadSummary['status'],
  };
}

function createLeadFromPayload(payload: ImportLeadPayload): typeof leadsTable.$inferInsert {
  const now = Date.now();
  let domainFromUrl: string | undefined;

  if (payload.mainUrl && payload.mainUrl.startsWith('http')) {
    try {
      domainFromUrl = new URL(payload.mainUrl).hostname;
    } catch {
      domainFromUrl = undefined;
    }
  }
  const domain = normalizeDomain(payload.domain ?? domainFromUrl ?? `lead-${now}.local`);
  const mainUrl =
    payload.mainUrl && payload.mainUrl.trim().length > 0 ? payload.mainUrl : `https://${domain}`;
  const score = Number.isFinite(payload.score) ? Math.max(0, Math.min(100, payload.score ?? 0)) : 50;

  return {
    id: `lead_${now}`,
    domain,
    mainUrl,
    source: payload.source?.trim() || 'manual:web-form',
    score,
    status: 'NEW',
  };
}

export async function listLeads(): Promise<LeadSummary[]> {
  const rows = await db.select().from(leadsTable).orderBy(desc(leadsTable.createdAt));
  return rows.map(toLeadSummary);
}

export async function importLead(payload: ImportLeadPayload): Promise<LeadSummary> {
  const newLead = createLeadFromPayload(payload);
  const rows = await db
    .insert(leadsTable)
    .values(newLead)
    .returning();

  return toLeadSummary(rows[0]);
}
