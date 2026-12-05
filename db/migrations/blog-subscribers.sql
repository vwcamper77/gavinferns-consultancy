BEGIN;
CREATE TABLE IF NOT EXISTS blog_subscribers (
  email text PRIMARY KEY,
  source text NOT NULL,
  placement text NOT NULL CHECK (placement IN ('inline','exit')),
  consent_text text NOT NULL,
  consent_version text NOT NULL,
  subscribed_at timestamptz NOT NULL DEFAULT now(),
  withdrawal_token uuid NOT NULL UNIQUE,
  withdrawn_at timestamptz
);
COMMIT;
