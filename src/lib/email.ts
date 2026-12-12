import { Resend } from "resend";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL;
const OWNER_EMAIL = process.env.OWNER_EMAIL || "Flintlimited.co@gmail.com";

let resend: Resend | null = null;

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (char) => entities[char] || char);
}

function getResend(): Resend | null {
  if (!RESEND_API_KEY && !RESEND_FROM_EMAIL) return null;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL) {
    throw new Error(
      "RESEND_API_KEY and RESEND_FROM_EMAIL must both be configured."
    );
  }

  if (!resend) resend = new Resend(RESEND_API_KEY);
  return resend;
}

async function sendEmail({
  to,
  subject,
  html,
  text,
  replyTo,
}: {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}): Promise<boolean> {
  const client = getResend();
  if (!client) return false;

  const { error } = await client.emails.send({
    from: RESEND_FROM_EMAIL!,
    to,
    subject,
    html,
    text,
    ...(replyTo ? { replyTo } : {}),
  });

  if (error) throw new Error(`Resend failed to send email: ${error.message}`);
  return true;
}

export async function sendPasswordResetEmail(to: string, resetUrl: string) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; background:#111827; color:#f3f4f6; border-radius:12px;">
      <h2 style="color:#f59e0b; margin-top:0;">Reset your password</h2>
      <p>We received a request to reset the password for your Flint LTD account.</p>
      <p>Click the button below to set a new password. This link expires in <strong>1 hour</strong>.</p>
      <p style="text-align:center; margin:32px 0;">
        <a href="${resetUrl}" style="background:#d97706; color:#fff; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:bold;">Set New Password</a>
      </p>
      <p style="font-size:12px; color:#9ca3af;">If the button does not work, copy this link into your browser:<br>${resetUrl}</p>
      <p style="font-size:12px; color:#9ca3af;">If you did not request this, you can safely ignore this email.</p>
    </div>
  `;

  const sent = await sendEmail({
    to,
    subject: "Reset your Flint LTD password",
    html,
    text: `Reset your password using this link, which expires in 1 hour: ${resetUrl}`,
  });

  if (!sent) {
    console.warn("Resend is not configured; not sending a real email.");
    console.log(`Password reset link for ${to}:\n${resetUrl}\n`);
  }
}

export interface QuoteNotification {
  email?: string;
  name: string;
  phone: string;
  message: string;
  service?: string;
  postcode?: string;
  propertyType?: string;
  timeline?: string;
  budget?: string;
  preferredContact?: string;
  createdAt: Date;
}

export async function sendQuoteNotificationEmail(quote: QuoteNotification) {
  const serviceLabel = quote.service?.trim().replace(/[\r\n]/g, " ") || "General Enquiry";
  if (!getResend()) {
    console.warn("Resend is not configured; not sending quote emails.");
    console.log(`New quote request (${serviceLabel}) from ${quote.name} / ${quote.phone}:\n${quote.message}\n`);
    if (quote.email) console.log(`Customer confirmation email would be sent to ${quote.email}`);
    return;
  }

  const submittedAt = quote.createdAt.toLocaleString("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
  });
  const safe = {
    service: escapeHtml(serviceLabel),
    name: escapeHtml(quote.name),
    phone: escapeHtml(quote.phone),
    email: escapeHtml(quote.email || "Not supplied"),
    postcode: escapeHtml(quote.postcode || "Not supplied"),
    propertyType: escapeHtml(quote.propertyType || "Not supplied"),
    timeline: escapeHtml(quote.timeline || "Not supplied"),
    budget: escapeHtml(quote.budget || "Not supplied"),
    preferredContact: escapeHtml(quote.preferredContact || "Not supplied"),
    message: escapeHtml(quote.message),
  };

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; background:#111827; color:#f3f4f6; border-radius:12px;">
      <h2 style="color:#f59e0b; margin-top:0;">New Quote Request</h2>
      <p style="color:#9ca3af; margin-top:0;">A customer has requested a quote via the website.</p>
      <table style="width:100%; border-collapse:collapse; margin-top:16px;">
        <tr><td style="padding:8px 0; color:#9ca3af; width:140px;">Service</td><td style="padding:8px 0; font-weight:bold; color:#f59e0b;">${safe.service}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Name</td><td style="padding:8px 0;">${safe.name}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Phone</td><td style="padding:8px 0;">${safe.phone}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Email</td><td style="padding:8px 0;">${safe.email}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Postcode</td><td style="padding:8px 0;">${safe.postcode}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Property</td><td style="padding:8px 0;">${safe.propertyType}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Timeline</td><td style="padding:8px 0;">${safe.timeline}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Budget</td><td style="padding:8px 0;">${safe.budget}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Preferred contact</td><td style="padding:8px 0;">${safe.preferredContact}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af; vertical-align:top;">Message</td><td style="padding:8px 0; white-space:pre-wrap;">${safe.message}</td></tr>
        <tr><td style="padding:8px 0; color:#9ca3af;">Submitted</td><td style="padding:8px 0;">${submittedAt}</td></tr>
      </table>
    </div>
  `;

  const text = [
    `New Quote Request - ${serviceLabel}`,
    "",
    `Service:   ${serviceLabel}`,
    `Name:      ${quote.name}`,
    `Phone:     ${quote.phone}`,
    `Email:     ${quote.email || "Not supplied"}`,
    `Postcode:  ${quote.postcode || "Not supplied"}`,
    `Property:  ${quote.propertyType || "Not supplied"}`,
    `Timeline:  ${quote.timeline || "Not supplied"}`,
    `Budget:    ${quote.budget || "Not supplied"}`,
    `Contact:   ${quote.preferredContact || "Not supplied"}`,
    `Message:   ${quote.message}`,
    `Submitted: ${submittedAt}`,
  ].join("\n");

  await sendEmail({
    to: OWNER_EMAIL,
    subject: `New Quote Request - ${serviceLabel}`,
    html,
    text,
    replyTo: quote.email || RESEND_FROM_EMAIL!,
  });

  if (quote.email) {
    await sendEmail({
      to: quote.email,
      subject: "We received your Flint LTD project request",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; background:#f7f3e9; color:#18372f;">
          <h2 style="margin-top:0;">Project request received</h2>
          <p>Thanks ${safe.name}. We have received your ${safe.service.toLowerCase()} request and will review the details before getting in touch.</p>
          <p><strong>Typical reply:</strong> within 24 hours.</p>
          <p><strong>Project postcode:</strong> ${safe.postcode}</p>
          <p><strong>Preferred contact:</strong> ${safe.preferredContact}</p>
        </div>
      `,
      text: `Thanks ${quote.name}. We received your ${serviceLabel} request and will usually reply within 24 hours.`,
    });
  }
}
