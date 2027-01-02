import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { getMessages } from "@/lib/content";
import { isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const messages = await getMessages(rawLocale);
  return { title: messages.nav.contact, description: messages.contactText };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as import("@/lib/i18n").Locale;
  const messages = await getMessages(locale);
  const showSetupNotice = !process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL || !process.env.CONTACT_TO_EMAIL;

  return (
    <div className="page-shell contact-page">
      <section className="page-hero contact-hero">
        <div className="shell page-hero-inner">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-line" />{messages.contactEyebrow}</div>
            <h1>{messages.contact.heroLine}<br /><em>{messages.contact.heroAccent}</em></h1>
            <p>{messages.contact.formDescription}</p>
          </Reveal>
          <span className="page-hero-watermark">{messages.contact.watermark}</span>
        </div>
      </section>
      <section className="shell contact-content section-pad">
        <Reveal className="contact-aside">
          <span className="eyebrow"><span className="eyebrow-line" />{messages.contact.topLine}</span>
          <h2>{messages.contactTitle}</h2>
          <p>{messages.contact.asideText}</p>
          <div className="contact-detail"><span><Mail size={18} /></span><div><strong>{messages.contact.messageLabel}<small>{messages.contact.messageHint}</small></strong></div></div>
          <div className="contact-detail"><span><MapPin size={18} /></span><div><strong>{messages.contact.locationLabel}<small>Côte d&apos;Ivoire</small></strong></div></div>
          <div className="contact-detail"><span><MessageCircle size={18} /></span><div><strong>{messages.contact.invitationLabel}<small>{messages.contact.invitationHint}</small></strong></div></div>
        </Reveal>
        <Reveal className="contact-form-panel" delay={0.06}>
          <div className="form-panel-top"><span>{messages.contact.formHeading}</span><ArrowUpRight size={18} /></div>
          <ContactForm locale={locale} messages={{ contactName: messages.contactName, contactEmail: messages.contactEmail, contactMessage: messages.contactMessage, send: messages.send, formError: messages.formError, formSuccess: messages.formSuccess }} />
          {showSetupNotice ? <p className="contact-form-note">{messages.contactSetup}</p> : null}
        </Reveal>
      </section>
    </div>
  );
}
