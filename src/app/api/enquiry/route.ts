import { NextResponse } from "next/server";
import { Resend } from "resend";
import nodemailer from "nodemailer";
import { enquirySchema } from "@/lib/enquiry-schema";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";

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

  // Honeypot triggered — pretend success
  if (data.website && data.website.length > 0) {
    return NextResponse.json({
      ok: true,
      message:
        "Thank you. We received your enquiry and will reply within one business day.",
    });
  }

  const subject = `Manufacturing enquiry: ${data.productType} — ${data.fullName}`;
  const text = [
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

  const to = process.env.ENQUIRY_TO_EMAIL || siteConfig.email;
  const from =
    process.env.ENQUIRY_FROM_EMAIL ||
    "Monksays Enquiries <onboarding@resend.dev>";

  try {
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
        console.error("Resend error:", result.error);
        return NextResponse.json(
          {
            ok: false,
            message:
              "Unable to send right now. Please email or call us directly.",
          },
          { status: 502 },
        );
      }
    } else if (
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    ) {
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
    } else if (process.env.NODE_ENV === "development") {
      console.info("[enquiry:dev]", text);
    } else {
      console.error("No email provider configured (RESEND_API_KEY or SMTP).");
      return NextResponse.json(
        {
          ok: false,
          message:
            "Enquiry delivery is not configured yet. Please email or call us directly.",
        },
        { status: 503 },
      );
    }
  } catch (err) {
    console.error("Enquiry send failed:", err);
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to send right now. Please email or call us directly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message:
      "Thank you. We received your enquiry and will reply within one business day.",
  });
}
