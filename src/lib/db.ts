import { Pool } from "pg";
import type { ContactFormInput, ProjectEnquiryInput } from "./validation";

let pool: Pool | null = null;

function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;

  if (!pool) {
    pool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });
  }
  return pool;
}

export interface PersistResult {
  stored: boolean;
  id?: string;
  skippedReason?: string;
}

export async function saveProjectEnquiry(
  data: ProjectEnquiryInput,
  ipHash: string
): Promise<PersistResult> {
  const db = getPool();
  if (!db) {
    return { stored: false, skippedReason: "DATABASE_URL not configured" };
  }

  const result = await db.query<{ id: string }>(
    `INSERT INTO project_enquiries (
      services,
      business_name,
      website,
      industry,
      location,
      budget_range,
      budget_type,
      timeline,
      full_name,
      email,
      phone,
      description,
      privacy_accepted,
      marketing_consent,
      source_page,
      ip_hash
    ) VALUES (
      $1::jsonb, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16
    ) RETURNING id`,
    [
      JSON.stringify(data.services),
      data.businessName,
      data.website || null,
      data.industry,
      data.location,
      data.budgetRange,
      data.budgetType,
      data.timeline,
      data.fullName,
      data.email,
      data.phone || null,
      data.description,
      data.privacyAccepted,
      data.marketingConsent,
      data.sourcePage,
      ipHash,
    ]
  );

  return { stored: true, id: result.rows[0]?.id };
}

export async function saveContactMessage(
  data: ContactFormInput,
  ipHash: string
): Promise<PersistResult> {
  const db = getPool();
  if (!db) {
    return { stored: false, skippedReason: "DATABASE_URL not configured" };
  }

  const result = await db.query<{ id: string }>(
    `INSERT INTO contact_messages (
      full_name,
      email,
      phone,
      company,
      service_interest,
      message,
      privacy_accepted,
      source_page,
      ip_hash
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING id`,
    [
      data.fullName,
      data.email,
      data.phone || null,
      data.company || null,
      data.serviceInterest || null,
      data.message,
      data.privacyAccepted,
      data.sourcePage,
      ipHash,
    ]
  );

  return { stored: true, id: result.rows[0]?.id };
}
