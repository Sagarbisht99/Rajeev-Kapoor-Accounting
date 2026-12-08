import { NextResponse } from "next/server";
import siteData from "@/data/site.json";
import {
  MailConfigError,
  sendInquiryEmail,
  type Inquiry,
} from "@/lib/mailer";

const NAME = /^[A-Za-z][A-Za-z .'-]*$/;
const ORGANISATION = /^[A-Za-z0-9][A-Za-z0-9 .,&()'/+-]*$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REQUIREMENT = /^[A-Za-z0-9][A-Za-z0-9 .,&()'/+-]*$/;

function json(ok: boolean, message: string, status = 200) {
  return NextResponse.json({ ok, message }, { status });
}

export async function POST(request: Request) {
  let name = "";
  let organisation = "";
  let email = "";
  let requirement = "";

  try {
    const contentType = request.headers.get("content-type") ?? "";

    if (contentType.includes("application/json")) {
      const body = (await request.json()) as Record<string, unknown>;
      name = String(body.name ?? "");
      organisation = String(body.organisation ?? "");
      email = String(body.email ?? "");
      requirement = String(body.requirement ?? "");
    } else {
      const form = await request.formData();
      name = String(form.get("name") ?? "");
      organisation = String(form.get("organisation") ?? "");
      email = String(form.get("email") ?? "");
      requirement = String(form.get("requirement") ?? "");
    }
  } catch {
    return json(false, "Invalid request body.", 400);
  }

  name = name.trim();
  organisation = organisation.trim();
  email = email.trim();
  requirement = requirement.trim();

  const errors: string[] = [];

  if (!name || name.length > 50 || !NAME.test(name)) {
    errors.push("Name: use letters only, maximum 50 characters.");
  }
  if (!organisation || organisation.length > 80 || !ORGANISATION.test(organisation)) {
    errors.push("Organisation: maximum 80 characters.");
  }
  if (!email || email.length > 100 || !EMAIL.test(email)) {
    errors.push("Email: enter a valid email address, maximum 100 characters.");
  }
  if (!requirement || requirement.length > 500 || !REQUIREMENT.test(requirement)) {
    errors.push("Requirement: maximum 500 characters.");
  }

  if (errors.length > 0) {
    return json(false, errors.join(" "), 422);
  }

  const inquiry: Inquiry = { name, organisation, email, requirement };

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
