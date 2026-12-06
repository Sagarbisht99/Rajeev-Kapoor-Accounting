import nodemailer from "nodemailer";
import siteData from "@/data/site.json";

export type Inquiry = {
  name: string;
  email: string;
  number: string;
  state: string;
  services: string;
};

type MailConfig = {
  host: string;
  port: number;
  secure: boolean;
  user?: string;
  pass?: string;
  from: string;
  to: string;
};

export class MailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailConfigError";
  }
}

function readMailConfig(): MailConfig {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const host =
    process.env.SMTP_HOST?.trim() ||
    (user?.toLowerCase().endsWith("@gmail.com") ? "smtp.gmail.com" : "");
  const port = Number(process.env.SMTP_PORT || 587);
  const secure =
    process.env.SMTP_SECURE?.trim().toLowerCase() === "true" || port === 465;
  const from = process.env.MAIL_FROM?.trim() || user || "";
  const to = process.env.MAIL_TO?.trim() || siteData.identity.email;

  if (!host) {
    throw new MailConfigError(
      "SMTP_HOST is missing. Set it in .env.local or use a Gmail address for SMTP_USER.",
    );
  }
  if (!Number.isInteger(port) || port <= 0) {
    throw new MailConfigError("SMTP_PORT must be a valid port number.");
  }
  if (!from) {
    throw new MailConfigError(
      "MAIL_FROM is missing and SMTP_USER cannot be used as the sender.",
    );
  }
  if (!to) {
    throw new MailConfigError("MAIL_TO is missing.");
  }
  if ((user && !pass) || (!user && pass)) {
    throw new MailConfigError(
      "Set both SMTP_USER and SMTP_PASS, or leave both empty for an open relay.",
    );
  }

  return { host, port, secure, user, pass, from, to };
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return value.replace(/[&<>"']/g, (char) => entities[char] ?? char);
}

function buildMessage(inquiry: Inquiry) {
  const rows: Array<[string, string]> = [
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Phone", inquiry.number],
    ["State", inquiry.state],
    ["Service", inquiry.services],
  ];

  const submittedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const subject = `New enquiry: ${inquiry.services} — ${inquiry.name}`;

  const text = [
    "New enquiry from the WebSetu website",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `Received: ${submittedAt} IST`,
    "",
    "Reply to this email to contact the customer directly.",
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#FFF9F3;font-family:Arial,Helvetica,sans-serif;color:#241A12;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #EADCCF;border-radius:16px;overflow:hidden;">
      <div style="background:#241A12;padding:24px 28px;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#FFB067;font-weight:700;">WebSetu Website</p>
        <h1 style="margin:0;font-size:22px;line-height:1.3;color:#ffffff;">New enquiry received</h1>
      </div>
      <div style="padding:8px 28px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${rows
            .map(
              ([label, value]) => `<tr>
            <td style="padding:14px 0;border-bottom:1px solid #F5EDE4;font-size:12px;font-weight:700;color:#8A7565;width:110px;vertical-align:top;">${escapeHtml(label)}</td>
            <td style="padding:14px 0;border-bottom:1px solid #F5EDE4;font-size:14px;line-height:1.5;color:#241A12;">${escapeHtml(value)}</td>
          </tr>`,
            )
            .join("\n          ")}
        </table>
        <p style="margin:20px 0 0;font-size:12px;line-height:1.6;color:#8A7565;">
          Received on ${escapeHtml(submittedAt)} IST. Reply to this email to contact the customer directly.
        </p>
      </div>
    </div>
  </body>
</html>`;

  return { subject, text, html };
}

export async function sendInquiryEmail(inquiry: Inquiry) {
  const config = readMailConfig();
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth:
      config.user && config.pass
        ? { user: config.user, pass: config.pass }
        : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const { subject, text, html } = buildMessage(inquiry);

  try {
    const info = await transporter.sendMail({
      from: config.from,
      to: config.to,
      replyTo: inquiry.email,
      subject,
      text,
      html,
    });

    return info;
  } finally {
    transporter.close();
  }
}
