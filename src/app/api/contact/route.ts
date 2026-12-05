import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";

interface ContactPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  postcode?: string;
  service?: string;
  urgency?: string;
  message?: string;
  website?: string;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidUkPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-()+]/g, "");
  return digits.length >= 10 && digits.length <= 15 && /^\d+$/.test(digits);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot spam protection: silently succeed if bot filled hidden field
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your enquiry has been received.",
      });
    }

    const fullName = (body.fullName ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const postcode = (body.postcode ?? "").trim().toUpperCase();
    const service = (body.service ?? "General Maintenance").trim();
    const urgency = (body.urgency ?? "Within 48 Hours").trim();
    const message = (body.message ?? "").trim();

    if (!fullName || !phone || !email || !postcode || !message) {
      return NextResponse.json(
        { error: "Please complete all required fields before submitting." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!isValidUkPhone(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid UK telephone or mobile number." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || "465");
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;

    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          error: `Online dispatch email is not configured on this environment yet. Please call us directly on ${siteConfig.phoneDisplay} or email ${siteConfig.email}.`,
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const submittedAt = new Date().toLocaleString("en-GB", {
      timeZone: "Europe/London",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const subject = `[${urgency}] New Lead: ${service} (${postcode}) — ${fullName}`;

    const plainText = [
      `New Service / Quote Enquiry — ${siteConfig.companyName}`,
      `Submitted: ${submittedAt} (UK Time)`,
      "",
      `Full Name: ${fullName}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Postcode: ${postcode}`,
      `Service Required: ${service}`,
      `Urgency: ${urgency}`,
      "",
      "Fault / Maintenance Details:",
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #0F172A; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #0F172A; color: #FFFFFF; padding: 20px 24px;">
          <h2 style="margin: 0; font-size: 18px;">New Maintenance Lead — ${escapeHtml(siteConfig.companyName)}</h2>
          <p style="margin: 6px 0 0; font-size: 13px; color: #F59E0B; font-weight: bold;">Urgency: ${escapeHtml(urgency)} | Service: ${escapeHtml(service)}</p>
        </div>
        <div style="padding: 24px; background-color: #FFFFFF;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #64748B; width: 150px;"><strong>Full Name:</strong></td><td style="padding: 8px 0;">${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748B;"><strong>Phone (UK):</strong></td><td style="padding: 8px 0;"><a href="tel:${escapeHtml(phone)}" style="color: #0F172A; font-weight: bold;">${escapeHtml(phone)}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #64748B;"><strong>Email:</strong></td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #0284C7;">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #64748B;"><strong>Postcode:</strong></td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(postcode)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748B;"><strong>Service:</strong></td><td style="padding: 8px 0;">${escapeHtml(service)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748B;"><strong>Urgency:</strong></td><td style="padding: 8px 0;">${escapeHtml(urgency)}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748B;"><strong>Submitted:</strong></td><td style="padding: 8px 0;">${escapeHtml(submittedAt)} (UK)</td></tr>
          </table>
          <div style="margin-top: 20px; padding: 16px; background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px;">
            <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; color: #64748B; font-weight: bold;">Message / Fault Details</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"${siteConfig.companyName} Website" <${smtpUser}>`,
      to: toEmail,
      replyTo: email,
      subject,
      text: plainText,
      html: htmlBody,
    });

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your booking & quote request has been sent to our UK dispatch team—we will contact you shortly.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        error: `We encountered an issue sending your request. Please call us directly on ${siteConfig.phoneDisplay}.`,
      },
      { status: 500 }
    );
  }
}
