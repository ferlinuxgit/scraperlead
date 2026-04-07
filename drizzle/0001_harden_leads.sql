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

ALTER TABLE "leads"
  ADD COLUMN IF NOT EXISTS "updated_at" timestamp with time zone DEFAULT now() NOT NULL;

DO $$
BEGIN
  ALTER TABLE "leads"
    ALTER COLUMN "status" TYPE "lead_status" USING "status"::"lead_status";
EXCEPTION
  WHEN undefined_column THEN NULL;
  WHEN datatype_mismatch THEN NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE "leads"
    ADD CONSTRAINT "leads_score_range_check" CHECK ("score" >= 0 AND "score" <= 100);
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DELETE FROM "leads"
WHERE "id" IN (
  SELECT duplicate_id
  FROM (
    SELECT "id" AS duplicate_id,
      row_number() OVER (PARTITION BY "domain" ORDER BY "created_at" ASC, "id" ASC) AS row_num
    FROM "leads"
  ) ranked
  WHERE ranked.row_num > 1
);

CREATE UNIQUE INDEX IF NOT EXISTS "leads_domain_unique_idx" ON "leads" ("domain");
