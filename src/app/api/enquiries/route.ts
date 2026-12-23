import { NextResponse } from "next/server";
import { projectEnquirySchema } from "@/lib/validation";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { saveProjectEnquiry } from "@/lib/db";
import { sendProjectEnquiryEmails } from "@/lib/email";

export async function POST(request: Request) {
  const clientKey = getClientKey(request.headers);
  const rate = checkRateLimit(clientKey);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = projectEnquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please check your enquiry details.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers without persisting or emailing
  if (parsed.data.companyWebsiteHoneypot) {
    return NextResponse.json({ ok: true, referenceId: "FILTERED" });
  }

  let referenceId = `DEV-${Date.now().toString(36).toUpperCase()}`;
  let dbStored = false;
  let emailSent = false;

  try {
    const persisted = await saveProjectEnquiry(parsed.data, clientKey);
    dbStored = persisted.stored;
    if (persisted.id) {
      referenceId = persisted.id;
    }
  } catch (err) {
    console.error("Failed to store project enquiry:", err);
  }

  try {
    const emailResult = await sendProjectEnquiryEmails(parsed.data, referenceId);
    emailSent = emailResult.sent;
  } catch (err) {
    console.error("Failed to send project enquiry email:", err);
  }

  return NextResponse.json({
    ok: true,
    referenceId,
    delivery: {
      database: dbStored,
      email: emailSent,
    },
  });
}
