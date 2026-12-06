import { NextResponse } from "next/server";
import siteData from "@/data/site.json";
import {
  MailConfigError,
  sendInquiryEmail,
  type Inquiry,
} from "@/lib/mailer";

const NAME = /^[A-Za-z][A-Za-z .'-]*$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DIGITS = /^[0-9]{7,13}$/;
const STATE = /^[A-Za-z ]+$/;
const SERVICES = /^[A-Za-z0-9 ,&/.-]+$/;

function json(ok: boolean, message: string, status = 200) {
  return NextResponse.json({ ok, message }, { status });
}

export async function POST(request: Request) {
  let name = "";
  let email = "";
  let number = "";
  let state = "";
  let services = "";

  try {
    const contentType = request.headers.get("content-type") ?? "";

    if (contentType.includes("application/json")) {
      const body = (await request.json()) as Record<string, unknown>;
      name = String(body.name ?? "");
      email = String(body.email ?? "");
      number = String(body.number ?? "");
      state = String(body.state ?? "");
      services = String(body.services ?? "");
    } else {
      const form = await request.formData();
      name = String(form.get("name") ?? "");
      email = String(form.get("email") ?? "");
      number = String(form.get("number") ?? "");
      state = String(form.get("state") ?? "");
      services = String(form.get("services") ?? "");
    }
  } catch {
    return json(false, "Invalid request body.", 400);
  }

  name = name.trim();
  email = email.trim();
  number = number.trim();
  state = state.trim();
  services = services.trim();

  const errors: string[] = [];

  if (!name || name.length > 50 || !NAME.test(name)) {
    errors.push("Name: use letters only, maximum 50 characters.");
  }
  if (!email || email.length > 100 || !EMAIL.test(email)) {
    errors.push("Email: enter a valid email address, maximum 100 characters.");
  }
  if (!number || !DIGITS.test(number)) {
    errors.push("Phone number: enter 7 to 13 digits only.");
  }
  if (!state || state.length > 20 || !STATE.test(state)) {
    errors.push("State: use letters only, maximum 20 characters.");
  }
  if (!services || services.length > 100 || !SERVICES.test(services)) {
    errors.push("Service: maximum 100 characters.");
  }

  if (errors.length > 0) {
    return json(false, errors.join(" "), 422);
  }

  const inquiry: Inquiry = { name, email, number, state, services };

  try {
    const info = await sendInquiryEmail(inquiry);
    console.log("[inquiry] email sent", {
      messageId: info.messageId,
      accepted: info.accepted,
      receivedAt: new Date().toISOString(),
    });

    return json(
      true,
      "Thank you! Your inquiry has been submitted. We will contact you shortly.",
    );
  } catch (error) {
    if (error instanceof MailConfigError) {
      console.error("[inquiry] email configuration error:", error.message);
      return json(
        false,
        "Our email service is not configured yet. Please call or WhatsApp us and we will help you right away.",
        500,
      );
    }

    console.error("[inquiry] failed to send email:", error);
    return json(
      false,
      `We could not send your enquiry right now. Please try again or call ${siteData.identity.phone}.`,
      502,
    );
  }
}

export function GET() {
  return json(false, "Invalid request method.", 405);
}
