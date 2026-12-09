import { NextResponse } from "next/server";
import { Resend } from "resend";
import nodemailer from "nodemailer";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";

const SUCCESS_MESSAGE =
  "Thank you. We received your enquiry and will reply within one business day.";

const FAILURE_MESSAGE =
  "Unable to send right now. Please email or call us directly.";

function buildEmailText(data: EnquiryInput) {
  return [
    `Name: ${data.fullName}`,
    `Company/Brand: ${data.company || "—"}`,
    `Email: ${data.email}`,
    `Phone/WhatsApp: ${data.phone}`,
    `Product type: ${data.productType}`,
    `Estimated quantity: ${data.quantity || "—"}`,
    "",
    "Message:",
    data.message,
  ].join("\n");
}

/**
 * Appends the enquiry as a row in Google Sheets via an Apps Script web app.
 * Requires GOOGLE_SHEET_WEBHOOK_URL. GOOGLE_SHEET_SECRET must match SHEET_SECRET in the script.
 */
async function saveToGoogleSheet(data: EnquiryInput): Promise<void> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) throw new Error("GOOGLE_SHEET_WEBHOOK_URL is not set.");

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: process.env.GOOGLE_SHEET_SECRET ?? "",
      fullName: data.fullName,
      company: data.company ?? "",
      email: data.email,
      phone: data.phone,
      productType: data.productType,
      quantity: data.quantity ?? "",
      message: data.message,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  // Apps Script answers with a redirect; fetch follows it and returns the JSON result.
  const result = (await res.json().catch(() => null)) as {
    ok?: boolean;
    error?: string;
  } | null;

  if (!res.ok || !result?.ok) {
    throw new Error(
      `Google Sheet webhook failed (${res.status}): ${result?.error ?? "no ok flag"}`,
    );
  }
}

async function sendEmail(data: EnquiryInput) {
  const subject = `Manufacturing enquiry: ${data.productType} — ${data.fullName}`;
  const text = buildEmailText(data);
  const to = process.env.ENQUIRY_TO_EMAIL || siteConfig.email;
  const from =
    process.env.ENQUIRY_FROM_EMAIL ||
    "Monksays Enquiries <onboarding@resend.dev>";

  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject,
      text,
    });
    if (result.error) {
      throw new Error(`Resend error: ${JSON.stringify(result.error)}`);
    }
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  await transporter.sendMail({
    from,
    to,
    replyTo: data.email,
    subject,
    text,
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]?.toString() ?? "form";
      fieldErrors[key] = fieldErrors[key] ?? [];
      fieldErrors[key].push(issue.message);
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Please fix the highlighted fields.",
        errors: fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot triggered — pretend success (logged so real leads are never silently dropped)
  if (data.hp_field && data.hp_field.length > 0) {
    console.warn("[enquiry] honeypot filled, skipped:", data.email);
    return NextResponse.json({ ok: true, message: SUCCESS_MESSAGE });
  }

  const sheetConfigured = Boolean(process.env.GOOGLE_SHEET_WEBHOOK_URL);
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY ||
      (process.env.SMTP_HOST &&
        process.env.SMTP_USER &&
        process.env.SMTP_PASS),
  );

  if (!sheetConfigured && !emailConfigured) {
    if (process.env.NODE_ENV === "development") {
      console.info("[enquiry:dev]\n", buildEmailText(data));
      return NextResponse.json({ ok: true, message: SUCCESS_MESSAGE });
    }
    console.error(
      "No enquiry destination configured (GOOGLE_SHEET_WEBHOOK_URL, RESEND_API_KEY or SMTP).",
    );
    return NextResponse.json(
      {
        ok: false,
        message:
          "Enquiry delivery is not configured yet. Please email or call us directly.",
      },
      { status: 503 },
    );
  }

  // Run every configured destination. The enquiry counts as received if at least one saves it.
  const [sheetResult, emailResult] = await Promise.allSettled([
    sheetConfigured ? saveToGoogleSheet(data) : Promise.resolve(),
    emailConfigured ? sendEmail(data) : Promise.resolve(),
  ]);

  const sheetFailed = sheetResult.status === "rejected";
  const emailFailed = emailResult.status === "rejected";

  if (sheetFailed) console.error("Google Sheet save failed:", sheetResult.reason);
  if (emailFailed) console.error("Enquiry email failed:", emailResult.reason);

  const sheetSaved = sheetConfigured && !sheetFailed;
  const emailSent = emailConfigured && !emailFailed;

  if (!sheetSaved && !emailSent) {
    return NextResponse.json(
      { ok: false, message: FAILURE_MESSAGE },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, message: SUCCESS_MESSAGE });
}
