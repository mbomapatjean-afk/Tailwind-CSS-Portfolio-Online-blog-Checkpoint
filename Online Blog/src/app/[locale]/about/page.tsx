import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, Music2, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { getMessages } from "@/lib/content";
import { isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const messages = await getMessages(rawLocale);
  return { title: messages.nav.about, description: messages.aboutLead };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as import("@/lib/i18n").Locale;
  const messages = await getMessages(locale);
  const about = messages.about;
  const ValueIcons = [Heart, Music2];

  return (
    <div className="page-shell about-page">
      <section className="page-hero about-hero">
        <div className="shell page-hero-inner">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-line" />{messages.aboutEyebrow}</div>
            <h1>{messages.aboutPageTitle}</h1>
            <p>{messages.aboutLead}</p>
          </Reveal>
          <span className="page-hero-watermark">Joyce</span>
        </div>
      </section>

      <section className="shell about-story section-pad">
        <Reveal className="about-photo-wrap">
          <div className="about-photo-frame">
            <Image src="/images/albums/il-ma-repondu-cover.webp" alt={about.photoAlt} fill sizes="(max-width: 800px) 85vw, 420px" className="about-photo" />
          </div>
          <div className="about-photo-caption">{about.locationCaption}</div>
        </Reveal>
        <div className="about-text">
          <Reveal>
            <span className="eyebrow"><span className="eyebrow-line" />{about.callingEyebrow}</span>
            <h2>{about.callingTitle}</h2>
            {about.callingParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Reveal>
          <Reveal delay={0.08}>
            <div className="about-value-row">
              {about.values.map((value, index) => {
                const Icon = ValueIcons[index] ?? Sparkles;
                return <div key={value.title}><Icon size={20} /><strong>{value.title}<small>{value.text}</small></strong></div>;
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ministry-section section-pad">
        <div className="shell ministry-grid">
          <Reveal>
            <span className="eyebrow light-eyebrow"><span className="eyebrow-line" />{about.ministryEyebrow}</span>
            <h2>{about.ministryTitle}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            {about.ministryParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Reveal>
        </div>
      </section>

      <section className="vision-section section-pad">
        <div className="shell vision-panel">
          <Sparkles size={23} />
          <span className="eyebrow">{messages.visionTitle}</span>
          <blockquote>“{messages.visionQuote}”</blockquote>
          <span className="vision-signature">Joyce Akré</span>
        </div>
      </section>

      <section className="about-bottom-cta">
        <div className="shell bottom-cta-inner">
          <div><span className="eyebrow"><span className="eyebrow-line" />{about.bottomEyebrow}</span><h2>{about.bottomTitle}</h2></div>
          <Link className="button button-dark" href={`/${locale}/blog`}>{about.bottomButton}<ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </div>
  );
}
