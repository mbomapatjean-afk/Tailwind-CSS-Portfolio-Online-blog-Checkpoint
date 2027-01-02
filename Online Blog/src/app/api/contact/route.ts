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
    const name = typeof payload.name === "string" ? payload.name.trim() : "";
    const email = typeof payload.email === "string" ? payload.email.trim() : "";
    const message = typeof payload.message === "string" ? payload.message.trim() : "";

    if (name.length < 2 || name.length > 90 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10 || message.length > 5000) {
      return NextResponse.json({ error: messages.api.invalidContact }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!apiKey || !from || !to) {
      return NextResponse.json({ error: messages.api.contactNotConfigured }, { status: 503 });
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Joyce Akré website — message from ${name}`,
        html: `<h2>New website message</h2><p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ error: messages.api.contactSendFailed }, { status: 502 });
    }
    return NextResponse.json({ ok: true, message: messages.api.contactSent });
  } catch {
    const messages = await getMessages(locale);
    return NextResponse.json({ error: messages.api.invalidRequest }, { status: 400 });
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character] ?? character);
}
