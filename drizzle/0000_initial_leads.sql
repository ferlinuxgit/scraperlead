DO $$
BEGIN
  CREATE TYPE "lead_status" AS ENUM (
    'NEW',
    'DISCOVERED',
    'SCRAPED',
    'ENRICHED',
    'READY_TO_SEND',
    'EMAIL_SENT',
    'WAITING_REPLY',
    'ENGAGED',
    'MANUAL',
    'WON',
    'LOST'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "leads" (
  "id" text PRIMARY KEY NOT NULL,
  "domain" text NOT NULL,
  "main_url" text NOT NULL,
  "source" text NOT NULL,
  "score" integer NOT NULL,
  "status" "lead_status" NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "leads_score_range_check" CHECK ("score" >= 0 AND "score" <= 100)
);

CREATE UNIQUE INDEX IF NOT EXISTS "leads_domain_unique_idx" ON "leads" ("domain");

INSERT INTO "leads" ("id", "domain", "main_url", "source", "score", "status")
VALUES
  ('lead_001', 'acme.io', 'https://acme.io', 'serper:software-pymes-madrid', 85, 'NEW'),
  ('lead_002', 'globex.dev', 'https://globex.dev', 'serper:agencias-web-valencia', 72, 'DISCOVERED'),
  ('lead_003', 'initech.es', 'https://initech.es', 'serper:consultoras-it-sevilla', 64, 'SCRAPED')
ON CONFLICT ("id") DO NOTHING;
