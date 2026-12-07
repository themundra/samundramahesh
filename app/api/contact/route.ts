import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";

const bodySchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  topic: z.string().max(80).optional(),
  message: z.string().min(10).max(5000),
  website: z.string().max(200).optional(),
});

const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimit(ip: string) {
  const now = Date.now();
  const windowMs = 60_000;
  const max = 5;
  if (hits.size > 100) {
    for (const [key, value] of hits) {
      if (value.resetAt < now) hits.delete(key);
    }
  }
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= max) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "anonymous";

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Try again shortly." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error: "unavailable",
        message:
          "Email service is not configured. Please use the mailto link.",
      },
      { status: 503 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL ?? site.email;
  const from =
    process.env.CONTACT_FROM_EMAIL ??
    "Portfolio Contact <onboarding@resend.dev>";
  const resend = new Resend(apiKey);
  const { name, email, topic, message, website } = parsed.data;
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const cleanTopic = topic?.trim();

  try {
    const result = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: cleanTopic
        ? `Portfolio contact (${cleanTopic}) from ${name}`
        : `Portfolio contact from ${name}`,
      text: `${cleanTopic ? `Topic: ${cleanTopic}\n` : ""}From: ${name} <${email}>\n\n${message}`,
    });

    if (result.error) {
      return NextResponse.json(
        { error: "Failed to send message." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to send message." },
      { status: 502 },
    );
  }
}
