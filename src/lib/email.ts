import { Resend } from "resend";
import type { ContactFormInput, ProjectEnquiryInput } from "./validation";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

export interface EmailResult {
  sent: boolean;
  skippedReason?: string;
}

export async function sendProjectEnquiryEmails(
  data: ProjectEnquiryInput,
  referenceId?: string
): Promise<EmailResult> {
  const resend = getResendClient();
  if (!resend) {
    return { sent: false, skippedReason: "RESEND_API_KEY not configured" };
  }

  const from =
    process.env.RESEND_FROM_EMAIL || "Magni Digitech UK <uk@magnidigitech.com>";
  const to = process.env.ENQUIRY_NOTIFICATION_EMAIL || "uk@magnidigitech.com";
  const ref = referenceId ? ` (Ref: ${referenceId.slice(0, 8)})` : "";

  await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `New UK project enquiry: ${data.businessName}${ref}`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111110; max-width: 640px; line-height: 1.6;">
        <h2 style="margin-bottom: 16px;">New Project Enquiry — Magni Digitech UK</h2>
        <p><strong>Business:</strong> ${escapeHtml(data.businessName)}</p>
        <p><strong>Website:</strong> ${escapeHtml(data.website || "Not provided")}</p>
        <p><strong>Industry:</strong> ${escapeHtml(data.industry)}</p>
        <p><strong>Location:</strong> ${escapeHtml(data.location)}</p>
        <p><strong>Services:</strong> ${escapeHtml(data.services.join(", "))}</p>
        <p><strong>Budget:</strong> ${escapeHtml(data.budgetRange)} (${escapeHtml(data.budgetType)})</p>
        <p><strong>Timeline:</strong> ${escapeHtml(data.timeline)}</p>
        <hr style="border: none; border-top: 1px solid #e5e4df; margin: 20px 0;" />
        <p><strong>Contact:</strong> ${escapeHtml(data.fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.phone || "Not provided")}</p>
        <p><strong>Marketing consent:</strong> ${data.marketingConsent ? "Yes" : "No"}</p>
        <p><strong>Source:</strong> ${escapeHtml(data.sourcePage)}</p>
        <hr style="border: none; border-top: 1px solid #e5e4df; margin: 20px 0;" />
        <p><strong>Project brief:</strong></p>
        <p style="white-space: pre-line;">${escapeHtml(data.description)}</p>
      </div>
    `,
  });

  await resend.emails.send({
    from,
    to: data.email,
    subject: "We have received your enquiry — Magni Digitech UK",
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111110; max-width: 600px; line-height: 1.65;">
        <h2 style="margin-bottom: 12px;">Thank you, ${escapeHtml(data.fullName)}.</h2>
        <p>We have received your project enquiry for <strong>${escapeHtml(data.businessName)}</strong> and will review the details shortly.</p>
        <p>A member of our team will respond to this email address within one working day with proposed next steps.</p>
        <p style="margin-top: 24px; color: #4a4945; font-size: 14px;">
          Selected services: ${escapeHtml(data.services.join(", "))}<br/>
          Estimated budget: ${escapeHtml(data.budgetRange)} (${escapeHtml(data.budgetType)})<br/>
          Preferred start: ${escapeHtml(data.timeline)}
        </p>
        <p style="margin-top: 28px;">Best regards,<br/><strong>Magni Digitech UK</strong><br/>Edinburgh, Scotland · uk@magnidigitech.com</p>
      </div>
    `,
  });

  return { sent: true };
}

export async function sendContactMessageEmails(
  data: ContactFormInput,
  referenceId?: string
): Promise<EmailResult> {
  const resend = getResendClient();
  if (!resend) {
    return { sent: false, skippedReason: "RESEND_API_KEY not configured" };
  }

  const from =
    process.env.RESEND_FROM_EMAIL || "Magni Digitech UK <uk@magnidigitech.com>";
  const to = process.env.ENQUIRY_NOTIFICATION_EMAIL || "uk@magnidigitech.com";
  const ref = referenceId ? ` (Ref: ${referenceId.slice(0, 8)})` : "";

  await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `New UK contact message: ${data.fullName}${ref}`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111110; max-width: 640px; line-height: 1.6;">
        <h2>New Contact Message — Magni Digitech UK</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.phone || "Not provided")}</p>
        <p><strong>Company:</strong> ${escapeHtml(data.company || "Not provided")}</p>
        <p><strong>Service interest:</strong> ${escapeHtml(data.serviceInterest || "General")}</p>
        <p><strong>Source:</strong> ${escapeHtml(data.sourcePage)}</p>
        <hr style="border: none; border-top: 1px solid #e5e4df; margin: 20px 0;" />
        <p style="white-space: pre-line;">${escapeHtml(data.message)}</p>
      </div>
    `,
  });

  await resend.emails.send({
    from,
    to: data.email,
    subject: "Thanks for getting in touch — Magni Digitech UK",
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111110; max-width: 600px; line-height: 1.65;">
        <h2>Thank you for your message, ${escapeHtml(data.fullName)}.</h2>
        <p>We have received your note and will reply to you within one working day.</p>
        <p style="margin-top: 28px;">Best regards,<br/><strong>Magni Digitech UK</strong><br/>Edinburgh, Scotland · uk@magnidigitech.com</p>
      </div>
    `,
  });

  return { sent: true };
}
