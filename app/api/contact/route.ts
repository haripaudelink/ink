import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteContent } from "@/lib/content";
import { clientIp, isRateLimited } from "@/lib/rate-limit";

const limits = { name: 120, email: 200, phone: 40, subject: 120, message: 5000 };
type Field = keyof typeof limits;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Hidden field that people never see: only bots fill it in.
  if (body.website) return NextResponse.json({ success: true });

  const form = {} as Record<Field, string>;
  for (const field of Object.keys(limits) as Field[]) {
    const value = typeof body[field] === "string" ? body[field].trim() : "";
    if (value.length > limits[field]) {
      return NextResponse.json({ error: `The ${field} is too long.` }, { status: 400 });
    }
    form[field] = field === "message" ? value : value.replace(/\s+/g, " ");
  }
  if (!form.name || !form.message || !form.subject || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(form.email)) {
    return NextResponse.json({ error: "Please fill in every required field with a valid email." }, { status: 400 });
  }
  if (isRateLimited(`contact:${clientIp(request)}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, CONTACT_TO_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
    console.error("Contact form: SMTP_HOST, SMTP_USER and SMTP_PASSWORD must be set");
    return NextResponse.json({ error: "Your message could not be sent." }, { status: 503 });
  }

  try {
    const port = Number(SMTP_PORT) || 465;
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 8000,
    });
    await transport.sendMail({
      from: { name: "INK Consult website", address: SMTP_USER },
      to: CONTACT_TO_EMAIL || siteContent.contact.email,
      replyTo: { name: form.name, address: form.email },
      subject: `Website enquiry: ${form.subject}`,
      text: `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "-"}\nSubject: ${form.subject}\n\n${form.message}`,
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form: sending failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "Your message could not be sent." }, { status: 502 });
  }
}
