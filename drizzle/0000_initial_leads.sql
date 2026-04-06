CREATE TABLE IF NOT EXISTS "leads" (
  "id" text PRIMARY KEY NOT NULL,
  "domain" text NOT NULL,
  "main_url" text NOT NULL,
  "source" text NOT NULL,
  "score" integer NOT NULL,
  "status" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

INSERT INTO "leads" ("id", "domain", "main_url", "source", "score", "status")
VALUES
  ('lead_001', 'acme.io', 'https://acme.io', 'serper:software-pymes-madrid', 85, 'NEW'),
  ('lead_002', 'globex.dev', 'https://globex.dev', 'serper:agencias-web-valencia', 72, 'DISCOVERED'),
  ('lead_003', 'initech.es', 'https://initech.es', 'serper:consultoras-it-sevilla', 64, 'SCRAPED')
ON CONFLICT ("id") DO NOTHING;
