CREATE TABLE IF NOT EXISTS quotation_requests (
  id TEXT PRIMARY KEY,
  reference TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  service_category TEXT NOT NULL,
  project_location TEXT NOT NULL,
  description TEXT NOT NULL,
  budget TEXT,
  attachments JSONB NOT NULL DEFAULT '[]'::jsonb,
  privacy_consent BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'NEW',
  email_status TEXT NOT NULL DEFAULT 'PENDING',
  email_error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS quotation_requests_created_at_idx
  ON quotation_requests (created_at DESC);

CREATE INDEX IF NOT EXISTS quotation_requests_status_idx
  ON quotation_requests (status);

CREATE TABLE IF NOT EXISTS quote_rate_limits (
  id SERIAL PRIMARY KEY,
  ip_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS quote_rate_limits_ip_created_idx
  ON quote_rate_limits (ip_hash, created_at DESC);
