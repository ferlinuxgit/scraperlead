CREATE TABLE IF NOT EXISTS "discovered_urls" (
  "id" text PRIMARY KEY NOT NULL,
  "query" text NOT NULL,
  "url" text NOT NULL,
  "domain" text NOT NULL,
  "title" text NOT NULL,
  "snippet" text NOT NULL,
  "score" integer NOT NULL,
  "status" text NOT NULL,
  "lead_id" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "discovered_urls_score_range_check" CHECK ("score" >= 0 AND "score" <= 100)
);

CREATE UNIQUE INDEX IF NOT EXISTS "discovered_urls_url_unique_idx" ON "discovered_urls" ("url");

CREATE TABLE IF NOT EXISTS "lead_contacts" (
  "id" text PRIMARY KEY NOT NULL,
  "lead_id" text NOT NULL,
  "type" text NOT NULL,
  "value" text NOT NULL,
  "label" text NOT NULL,
  "is_primary" boolean DEFAULT false NOT NULL,
  "evidence_url" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS "lead_contacts_unique_idx" ON "lead_contacts" ("lead_id", "type", "value");

CREATE TABLE IF NOT EXISTS "activities" (
  "id" text PRIMARY KEY NOT NULL,
  "lead_id" text NOT NULL,
  "type" text NOT NULL,
  "message" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
