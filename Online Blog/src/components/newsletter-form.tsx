"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { NewsletterMessages } from "@/lib/content";

export function NewsletterForm({ locale, messages }: { locale: Locale; messages: NewsletterMessages }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept-Language": locale },
        body: JSON.stringify({ email, locale }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || messages.formError);
      setStatus("success");
      setMessage(data.message || messages.formSuccess);
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : messages.formError);
    }
  }

  return (
    <div className="newsletter-form-wrap">
      <form className="newsletter-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="newsletter-email">{messages.emailPlaceholder}</label>
        <input id="newsletter-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder={messages.emailPlaceholder} autoComplete="email" />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? <LoaderCircle className="spin" size={17} /> : <>{messages.subscribe}<ArrowRight size={17} /></>}
        </button>
      </form>
      <p className="newsletter-legal">{messages.newsletterLegal}</p>
      {message ? <p className={`form-message ${status}`} role="status">{status === "success" ? <CheckCircle2 size={16} /> : null}{message}</p> : null}
    </div>
  );
}
