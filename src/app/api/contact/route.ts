import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { saveContactMessage } from "@/lib/db";
import { sendContactMessageEmails } from "@/lib/email";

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

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please check your message details.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (parsed.data.companyWebsiteHoneypot) {
    return NextResponse.json({ ok: true, referenceId: "FILTERED" });
  }

  let referenceId = `MSG-${Date.now().toString(36).toUpperCase()}`;
  let dbStored = false;
  let emailSent = false;

  try {
    const persisted = await saveContactMessage(parsed.data, clientKey);
    dbStored = persisted.stored;
    if (persisted.id) {
      referenceId = persisted.id;
    }
  } catch (err) {
    console.error("Failed to store contact message:", err);
  }

  try {
    const emailResult = await sendContactMessageEmails(parsed.data, referenceId);
    emailSent = emailResult.sent;
  } catch (err) {
    console.error("Failed to send contact email:", err);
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
