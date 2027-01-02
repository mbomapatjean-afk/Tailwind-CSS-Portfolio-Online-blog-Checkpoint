"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { ContactFormMessages } from "@/lib/content";

export function ContactForm({ locale, messages }: { locale: Locale; messages: ContactFormMessages }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept-Language": locale },
        body: JSON.stringify({ ...values, locale }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || messages.formError);
      setStatus("success");
      setMessage(data.message || messages.formSuccess);
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : messages.formError);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-grid">
        <label><span>{messages.contactName}</span><input name="name" minLength={2} maxLength={90} required autoComplete="name" /></label>
        <label><span>{messages.contactEmail}</span><input type="email" name="email" required autoComplete="email" /></label>
      </div>
      <label><span>{messages.contactMessage}</span><textarea name="message" rows={6} minLength={10} maxLength={5000} required /></label>
      <button className="button button-dark" type="submit" disabled={status === "loading"}>
        {status === "loading" ? <LoaderCircle className="spin" size={17} /> : <>{messages.send}<ArrowUpRight size={17} /></>}
      </button>
      {message ? <p className={`form-message ${status}`} role="status">{status === "success" ? <CheckCircle2 size={16} /> : null}{message}</p> : null}
    </form>
  );
}
