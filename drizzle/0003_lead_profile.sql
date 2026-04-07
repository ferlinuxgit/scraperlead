CREATE TABLE IF NOT EXISTS "lead_profile" (
  "lead_id" text PRIMARY KEY NOT NULL,
  "summary" text NOT NULL,
  "niche" text NOT NULL,
  "language" text NOT NULL,
  "tone" text NOT NULL,
  "suggested_pitch" text NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
