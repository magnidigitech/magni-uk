import nodemailer from "nodemailer";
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

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.toLowerCase() === "true"
      : port === 465;

  if (!host || !user || !pass) return null;

  return { host, port, secure, user, pass };
}

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return null;
  return new Resend(apiKey);
}

interface OutgoingEmail {
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}

export interface EmailResult {
  sent: boolean;
  provider?: "smtp" | "resend";
  skippedReason?: string;
}

async function deliverEmail(payload: OutgoingEmail): Promise<EmailResult> {
  const smtp = getSmtpConfig();
  if (smtp) {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
    });

    const from =
      process.env.SMTP_FROM_EMAIL?.trim() ||
      `Magni Digitech UK <${smtp.user}>`;

    await transporter.sendMail({
      from,
      to: payload.to,
      replyTo: payload.replyTo,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
    });

    return { sent: true, provider: "smtp" };
  }

  const resend = getResendClient();
  if (resend) {
    const from =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      "Magni Digitech UK <uk@magnidigitech.com>";

    await resend.emails.send({
      from,
      to: payload.to,
      replyTo: payload.replyTo,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
    });

    return { sent: true, provider: "resend" };
  }

  return {
    sent: false,
    skippedReason: "Neither SMTP credentials nor RESEND_API_KEY are configured",
  };
}

function renderEmailLayout(options: {
  preheader: string;
  eyebrow: string;
  heading: string;
  bodyHtml: string;
  referenceId?: string;
}): string {
  const year = new Date().getFullYear();
  const refBadge = options.referenceId
    ? `<span style="display:inline-block;padding:4px 10px;background-color:#F6F5F1;border:1px solid #E4E1D9;border-radius:4px;font-size:11px;font-weight:600;letter-spacing:0.08em;color:#4A4945;text-transform:uppercase;">Ref: ${escapeHtml(options.referenceId.slice(0, 8).toUpperCase())}</span>`
    : "";

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(options.heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F6F5F1;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111110;-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(options.preheader)}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F6F5F1;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;background-color:#FFFFFF;border:1px solid #E5E3DC;border-radius:6px;overflow:hidden;">
          <!-- Brand Accent Bar -->
          <tr>
            <td style="height:4px;background-color:#C2302A;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <!-- Header -->
          <tr>
            <td style="padding:28px 32px 22px 32px;border-bottom:1px solid #ECEAE3;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <span style="font-size:16px;font-weight:700;letter-spacing:-0.02em;color:#111110;">Magni Digitech</span>
                    <span style="font-size:11px;font-weight:600;letter-spacing:0.12em;color:#6E6C66;text-transform:uppercase;margin-left:6px;">UK</span>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    ${refBadge}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 10px 0;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#C2302A;">
                ${escapeHtml(options.eyebrow)}
              </p>
              <h1 style="margin:0 0 22px 0;font-size:26px;line-height:1.2;letter-spacing:-0.03em;font-weight:700;color:#111110;">
                ${escapeHtml(options.heading)}
              </h1>
              ${options.bodyHtml}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="padding:24px 32px;background-color:#111110;color:#FFFFFF;">
              <p style="margin:0 0 6px 0;font-size:13px;font-weight:600;color:#FFFFFF;">
                Magni Digitech UK
              </p>
              <p style="margin:0 0 12px 0;font-size:12px;line-height:1.6;color:rgba(255,255,255,0.68);">
                Edinburgh, Scotland, United Kingdom &middot;
                <a href="mailto:uk@magnidigitech.com" style="color:#FFCC29;text-decoration:none;">uk@magnidigitech.com</a> &middot;
                <a href="https://uk.magnidigitech.com" style="color:#FFFFFF;text-decoration:none;">uk.magnidigitech.com</a>
              </p>
              <p style="margin:0;font-size:11px;color:rgba(255,255,255,0.45);">
                &copy; ${year} Magni Digitech. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function renderDetailRows(rows: Array<{ label: string; value: string }>): string {
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:1px solid #ECEAE3;margin:20px 0;">
    ${rows
      .map(
        (row) => `
      <tr>
        <td style="padding:11px 12px 11px 0;border-bottom:1px solid #ECEAE3;font-size:13px;font-weight:600;color:#6E6C66;width:36%;vertical-align:top;">
          ${escapeHtml(row.label)}
        </td>
        <td style="padding:11px 0;border-bottom:1px solid #ECEAE3;font-size:14px;color:#111110;line-height:1.5;vertical-align:top;">
          ${escapeHtml(row.value)}
        </td>
      </tr>`
      )
      .join("")}
  </table>`;
}

export async function sendProjectEnquiryEmails(
  data: ProjectEnquiryInput,
  referenceId?: string
): Promise<EmailResult> {
  const notificationTo =
    process.env.ENQUIRY_NOTIFICATION_EMAIL?.trim() || "uk@magnidigitech.com";
  const refShort = referenceId ? referenceId.slice(0, 8).toUpperCase() : "";

  const internalRows = [
    { label: "Business", value: data.businessName },
    { label: "Contact", value: data.fullName },
    { label: "Email", value: data.email },
    { label: "Phone", value: data.phone || "Not provided" },
    { label: "Website", value: data.website || "Not provided" },
    { label: "Industry", value: data.industry },
    { label: "Location", value: data.location },
    { label: "Services", value: data.services.join(", ") },
    {
      label: "Budget",
      value: `${data.budgetRange} (${data.budgetType === "monthly" ? "Monthly" : "One-off project"})`,
    },
    { label: "Timeline", value: data.timeline },
    { label: "Marketing consent", value: data.marketingConsent ? "Yes" : "No" },
    { label: "Source page", value: data.sourcePage },
  ];

  const internalBody = `
    <p style="margin:0 0 18px 0;font-size:15px;line-height:1.6;color:#4A4945;">
      A new project brief has been submitted on <strong>uk.magnidigitech.com</strong>.
    </p>
    ${renderDetailRows(internalRows)}
    <div style="margin:24px 0;padding:18px 20px;background-color:#F6F5F1;border-left:3px solid #C2302A;border-radius:0 4px 4px 0;">
      <p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#6E6C66;">Project Brief</p>
      <p style="margin:0;font-size:14px;line-height:1.65;color:#111110;white-space:pre-line;">${escapeHtml(data.description)}</p>
    </div>
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:24px;">
      <tr>
        <td style="border-radius:4px;background-color:#C2302A;">
          <a href="mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(`Re: Your enquiry for ${data.businessName}`)}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;">
            Reply to ${escapeHtml(data.fullName)} &rarr;
          </a>
        </td>
      </tr>
    </table>
  `;

  const internalText = [
    `New Project Enquiry — Magni Digitech UK${refShort ? ` (Ref: ${refShort})` : ""}`,
    "",
    ...internalRows.map((r) => `${r.label}: ${r.value}`),
    "",
    "Project Brief:",
    data.description,
  ].join("\n");

  const internalResult = await deliverEmail({
    to: notificationTo,
    replyTo: data.email,
    subject: `New project enquiry: ${data.businessName}${refShort ? ` (${refShort})` : ""}`,
    html: renderEmailLayout({
      preheader: `${data.fullName} from ${data.businessName} submitted a project enquiry (${data.budgetRange}).`,
      eyebrow: "New Project Enquiry",
      heading: data.businessName,
      bodyHtml: internalBody,
      referenceId,
    }),
    text: internalText,
  });

  if (!internalResult.sent) return internalResult;

  const customerBody = `
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.65;color:#4A4945;">
      Thank you for getting in touch regarding <strong style="color:#111110;">${escapeHtml(data.businessName)}</strong>. We have received your brief and a member of our team will review it and reply within <strong style="color:#111110;">one working day</strong>.
    </p>
    ${renderDetailRows([
      { label: "Services", value: data.services.join(", ") },
      {
        label: "Estimated budget",
        value: `${data.budgetRange} (${data.budgetType === "monthly" ? "Monthly" : "One-off project"})`,
      },
      { label: "Preferred start", value: data.timeline },
    ])}
    <p style="margin:20px 0 0 0;font-size:14px;line-height:1.65;color:#4A4945;">
      If you would like to add anything else, simply reply directly to this email.
    </p>
    <p style="margin:24px 0 0 0;font-size:14px;line-height:1.6;color:#111110;">
      Warm regards,<br />
      <strong>Magni Digitech UK</strong>
    </p>
  `;

  const customerText = [
    `Thank you, ${data.fullName}.`,
    "",
    `We have received your project enquiry for ${data.businessName} and will respond within one working day.`,
    refShort ? `Reference: ${refShort}` : "",
    `Services: ${data.services.join(", ")}`,
    `Estimated budget: ${data.budgetRange} (${data.budgetType})`,
    `Preferred start: ${data.timeline}`,
    "",
    "Warm regards,",
    "Magni Digitech UK",
    "Edinburgh, Scotland · uk@magnidigitech.com",
  ]
    .filter(Boolean)
    .join("\n");

  await deliverEmail({
    to: data.email,
    subject: "We have received your enquiry — Magni Digitech UK",
    html: renderEmailLayout({
      preheader: `Thank you for your enquiry for ${data.businessName}. We will reply within one working day.`,
      eyebrow: "Enquiry Received",
      heading: `Thank you, ${data.fullName}.`,
      bodyHtml: customerBody,
      referenceId,
    }),
    text: customerText,
  });

  return internalResult;
}

export async function sendContactMessageEmails(
  data: ContactFormInput,
  referenceId?: string
): Promise<EmailResult> {
  const notificationTo =
    process.env.ENQUIRY_NOTIFICATION_EMAIL?.trim() || "uk@magnidigitech.com";
  const refShort = referenceId ? referenceId.slice(0, 8).toUpperCase() : "";

  const internalRows = [
    { label: "Name", value: data.fullName },
    { label: "Email", value: data.email },
    { label: "Phone", value: data.phone || "Not provided" },
    { label: "Company", value: data.company || "Not provided" },
    { label: "Area of interest", value: data.serviceInterest || "General" },
    { label: "Source page", value: data.sourcePage },
  ];

  const internalBody = `
    <p style="margin:0 0 18px 0;font-size:15px;line-height:1.6;color:#4A4945;">
      You have received a new contact message from <strong>uk.magnidigitech.com</strong>.
    </p>
    ${renderDetailRows(internalRows)}
    <div style="margin:24px 0;padding:18px 20px;background-color:#F6F5F1;border-left:3px solid #C2302A;border-radius:0 4px 4px 0;">
      <p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#6E6C66;">Message</p>
      <p style="margin:0;font-size:14px;line-height:1.65;color:#111110;white-space:pre-line;">${escapeHtml(data.message)}</p>
    </div>
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:24px;">
      <tr>
        <td style="border-radius:4px;background-color:#C2302A;">
          <a href="mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(`Re: Your message to Magni Digitech UK`)}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;">
            Reply to ${escapeHtml(data.fullName)} &rarr;
          </a>
        </td>
      </tr>
    </table>
  `;

  const internalText = [
    `New Contact Message — Magni Digitech UK${refShort ? ` (Ref: ${refShort})` : ""}`,
    "",
    ...internalRows.map((r) => `${r.label}: ${r.value}`),
    "",
    "Message:",
    data.message,
  ].join("\n");

  const internalResult = await deliverEmail({
    to: notificationTo,
    replyTo: data.email,
    subject: `New contact message: ${data.fullName}${refShort ? ` (${refShort})` : ""}`,
    html: renderEmailLayout({
      preheader: `${data.fullName} sent a message via uk.magnidigitech.com.`,
      eyebrow: "New Contact Message",
      heading: data.fullName,
      bodyHtml: internalBody,
      referenceId,
    }),
    text: internalText,
  });

  if (!internalResult.sent) return internalResult;

  const customerBody = `
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.65;color:#4A4945;">
      Thank you for reaching out to Magni Digitech UK. We have received your message and will reply within <strong style="color:#111110;">one working day</strong>.
    </p>
    <div style="margin:20px 0;padding:16px 18px;background-color:#F6F5F1;border-radius:4px;font-size:14px;line-height:1.6;color:#4A4945;white-space:pre-line;">${escapeHtml(data.message)}</div>
    <p style="margin:20px 0 0 0;font-size:14px;line-height:1.65;color:#4A4945;">
      Need to share additional context? Just reply directly to this email.
    </p>
    <p style="margin:24px 0 0 0;font-size:14px;line-height:1.6;color:#111110;">
      Warm regards,<br />
      <strong>Magni Digitech UK</strong>
    </p>
  `;

  const customerText = [
    `Thank you for your message, ${data.fullName}.`,
    "",
    "We have received your note and will reply within one working day.",
    refShort ? `Reference: ${refShort}` : "",
    "",
    "Warm regards,",
    "Magni Digitech UK",
    "Edinburgh, Scotland · uk@magnidigitech.com",
  ]
    .filter(Boolean)
    .join("\n");

  await deliverEmail({
    to: data.email,
    subject: "Thanks for getting in touch — Magni Digitech UK",
    html: renderEmailLayout({
      preheader: "We have received your message and will reply within one working day.",
      eyebrow: "Message Received",
      heading: `Thanks for getting in touch, ${data.fullName}.`,
      bodyHtml: customerBody,
      referenceId,
    }),
    text: customerText,
  });

  return internalResult;
}
