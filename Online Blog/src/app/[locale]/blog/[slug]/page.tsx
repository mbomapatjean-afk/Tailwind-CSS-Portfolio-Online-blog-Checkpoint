import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, Clock3, Quote } from "lucide-react";
import { articleIndex } from "@/content/article-index";
import { LinkPendingIndicator } from "@/components/navigation-loading";
import { Reveal } from "@/components/reveal";
import { ShareButton } from "@/components/share-button";
import { getArticle, getArticles, getMessages } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  // The parent [locale] layout generates fr/en. This segment only generates slugs.
  return articleIndex.map((article) => ({ slug: article.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const article = await getArticle(rawLocale, slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt, images: ["/images/albums/il-ma-repondu-cover.webp"] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const [article, messages, articles] = await Promise.all([
    getArticle(locale, slug),
    getMessages(locale),
    getArticles(locale),
  ]);
  if (!article) return notFound();

  const date = new Intl.DateTimeFormat(messages.dateLocale, {
    day: "numeric", month: "long", year: "numeric",
  }).format(new Date(`${article.date}T12:00:00`));
  const related = articles.filter((entry) => entry.id !== article.id).slice(0, 2);

  return (
    <article className="article-page">
      <section className={`article-hero art-${article.visual}`}>
        <div className="article-hero-shade" />
        <div className="shell article-hero-inner">
          <Link href={`/${locale}/blog`} className="back-link"><ArrowLeft size={16} />{messages.backJournal}</Link>
          <div className="article-hero-copy">
            <span className="article-category-pill">{article.category}</span>
            <h1>{article.title}</h1>
            <div className="article-hero-meta"><span>{messages.published} {date}</span><i /><span><Clock3 size={14} />{article.readTime} {messages.minRead}</span></div>
          </div>
        </div>
      </section>

      <div className="shell article-body-layout">
        <aside className="article-sidebar">
          <div className="sidebar-sticky"><span className="sidebar-label">JOYCE AKRÉ</span><span className="sidebar-monogram">J.A.</span><span className="sidebar-rule" /><span className="sidebar-note">{messages.article.sidebarNote}</span></div>
        </aside>
        <div className="article-content">
          <Reveal><p className="article-lead">{article.intro}</p></Reveal>
          {article.sections.map((section, index) => (
            <Reveal key={`${section.heading}-${index}`} delay={index * 0.03}>
              <section className="article-text-section"><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>
            </Reveal>
          ))}
          <Reveal>
            <div className="scripture-card"><Quote size={26} /><div><span className="eyebrow">{messages.meditation}</span><blockquote>“{article.verse}”</blockquote><cite>{article.verseRef}</cite></div></div>
          </Reveal>
          <Reveal>
            <div className="reflection-card"><BookOpen size={19} /><div><span>{messages.reflection}</span><p>{article.reflection}</p></div></div>
          </Reveal>
          <Reveal>
            <p className="article-cta-copy">{article.cta}</p>
            <div className="article-share-row">
              <Link href={`/${locale}/contact`} className="text-link">{messages.article.contactLink}<ArrowUpRight size={16} /></Link>
              <ShareButton label={messages.share} copiedLabel={messages.article.copied} />
            </div>
          </Reveal>
        </div>
      </div>

      <section className="related-section section-pad">
        <div className="shell">
          <div className="eyebrow"><span className="eyebrow-line" />{messages.article.relatedEyebrow}</div>
          <h2>{messages.article.relatedTitle}</h2>
          <div className="article-grid related-grid">
            {related.map((entry) => (
              <Reveal key={entry.id}>
                <Link href={`/${locale}/blog/${entry.id}`} prefetch={false} className={`related-card art-${entry.visual}`}>
                  <span>{entry.category}</span><strong>{entry.title}</strong><ArrowUpRight size={20} /><LinkPendingIndicator locale={locale} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
