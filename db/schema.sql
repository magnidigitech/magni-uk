-- ==============================================================================
-- Magni Digitech UK — PostgreSQL Schema & Initial Migration
-- Run with: psql "$DATABASE_URL" -f db/schema.sql
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS project_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  services JSONB NOT NULL,
  business_name TEXT NOT NULL,
  website TEXT,
  industry TEXT NOT NULL,
  location TEXT NOT NULL,
  budget_range TEXT NOT NULL,
  budget_type TEXT NOT NULL CHECK (budget_type IN ('project', 'monthly')),
  timeline TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  description TEXT NOT NULL,
  privacy_accepted BOOLEAN NOT NULL DEFAULT TRUE,
  marketing_consent BOOLEAN NOT NULL DEFAULT FALSE,
  source_page TEXT NOT NULL DEFAULT '/start-a-project',
  ip_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'replied', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_enquiries_created_at
  ON project_enquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_project_enquiries_email
  ON project_enquiries (email);

CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service_interest TEXT,
  message TEXT NOT NULL,
  privacy_accepted BOOLEAN NOT NULL DEFAULT TRUE,
  source_page TEXT NOT NULL DEFAULT '/contact',
  ip_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'replied', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
  ON contact_messages (created_at DESC);
