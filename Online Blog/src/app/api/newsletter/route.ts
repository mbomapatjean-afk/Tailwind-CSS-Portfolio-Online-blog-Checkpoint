import { NextResponse } from "next/server";
import { getMessages } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const languageHeader = request.headers.get("accept-language")?.toLowerCase() ?? "";
  let locale: Locale = languageHeader.split(",")[0]?.startsWith("en") ? "en" : "fr";
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") {
      const messages = await getMessages(locale);
      return NextResponse.json({ error: messages.api.invalidRequest }, { status: 400 });
    }

    const payload = body as Record<string, unknown>;
    if (payload.locale === "en" || payload.locale === "fr") locale = payload.locale;
    const messages = await getMessages(locale);
    const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: messages.api.invalidEmail }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const audienceId = process.env.RESEND_AUDIENCE_ID;
    if (!apiKey || !audienceId) {
      return NextResponse.json({ error: messages.api.newsletterNotConfigured }, { status: 503 });
    }

    const response = await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ email, unsubscribed: false }),
    });

    if (!response.ok) {
      return NextResponse.json({ error: messages.api.newsletterSaveFailed }, { status: 502 });
    }
    return NextResponse.json({ ok: true, message: messages.api.newsletterSubscribed });
  } catch {
    const messages = await getMessages(locale);
    return NextResponse.json({ error: messages.api.invalidRequest }, { status: 400 });
  }
}
