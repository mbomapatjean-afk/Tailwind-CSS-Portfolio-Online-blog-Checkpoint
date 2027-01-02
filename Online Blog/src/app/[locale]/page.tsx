import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article-card";
import { LinkPendingIndicator } from "@/components/navigation-loading";
import articleImages from "@/content/generated/article-images.json";
import { NewsletterForm } from "@/components/newsletter-form";
import { FloatIn, Reveal } from "@/components/reveal";
import { getArticles, getMessages } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const messages = await getMessages(rawLocale);
  return { title: messages.heroEyebrow, description: messages.heroText };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const [messages, articles] = await Promise.all([getMessages(locale), getArticles(locale)]);
  const featured = articles.filter((article) => article.featured);
  const recent = articles.slice(0, 4);
  const imagePaths = articleImages as Record<string, string>;

  return (
    <>
      <section className="hero-section">
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="shell hero-layout">
          <div className="hero-copy">
            <FloatIn>
              <div className="eyebrow light-eyebrow"><span className="eyebrow-line" />{messages.heroEyebrow}</div>
              <h1>{messages.heroTitle}</h1>
              <p className="hero-description">{messages.heroText}</p>
              <div className="hero-actions">
                <Link href={`/${locale}/about`} className="button button-light">{messages.discover}<ArrowUpRight size={17} /></Link>
                <Link href={`/${locale}/blog`} className="hero-secondary-link">{messages.latest}<ArrowRight size={16} /></Link>
              </div>
            </FloatIn>
            <div className="hero-footnote"><span className="hero-footnote-dot" />{messages.signature}</div>
          </div>
          <FloatIn className="hero-art-wrap">
            <div className="hero-image-frame">
              <Image
                src="/images/albums/il-ma-repondu-cover.webp"
                alt={messages.article.coverAlt}
                fill
                priority
                sizes="(max-width: 760px) 88vw, (max-width: 1100px) 44vw, 505px"
                className="hero-image"
              />
              <span className="image-chip"><Sparkles size={14} /> {messages.heroImageChip}</span>
            </div>
            <div className="hero-image-caption"><span>01 / 07</span><span>{messages.articleCoverLabel} · {messages.footer.faithLine}</span></div>
          </FloatIn>
        </div>
        <a href="#story" className="scroll-cue"><span>{messages.scroll}</span><ArrowDown size={16} /></a>
        <div className="hero-bottom-glow" aria-hidden="true" />
      </section>

      <section className="intro-section section-pad" id="story">
        <div className="shell intro-grid">
          <Reveal className="intro-side-note"><span>J.A.</span><small>{messages.homeMonogramCaption}</small></Reveal>
          <Reveal className="intro-content" delay={0.06}>
            <div className="eyebrow"><span className="eyebrow-line" />{messages.aboutEyebrow}</div>
            <h2>{messages.aboutTitle}</h2>
            <p>{messages.aboutText}</p>
            <Link href={`/${locale}/about`} className="text-link">{messages.readStory}<ArrowUpRight size={17} /></Link>
          </Reveal>
          <Reveal className="intro-stats" delay={0.12}>
            <div className="stat-item"><span>07</span><small>{messages.homeStoryCount}</small></div>
            <div className="stat-item"><span>∞</span><small>{messages.homeGratitude}</small></div>
          </Reveal>
        </div>
      </section>

      <section className="featured-section section-pad">
        <div className="shell">
          <Reveal className="section-heading-row">
            <div><div className="eyebrow"><span className="eyebrow-line" />{messages.featuredEyebrow}</div><h2>{messages.featuredTitle}</h2></div>
            <Link href={`/${locale}/blog`} className="round-link" aria-label={messages.allArticles}><ArrowUpRight size={21} /></Link>
          </Reveal>
          <div className="article-grid featured-grid">
            {featured.map((article, index) => (
              <Reveal key={article.id} delay={index * 0.04}>
                <ArticleCard article={article} locale={locale} messages={messages} index={index} featured />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="category-section section-pad">
        <div className="shell category-shell">
          <Reveal className="category-heading">
            <div className="eyebrow light-eyebrow"><span className="eyebrow-line" />{messages.categoriesEyebrow}</div>
            <h2>{messages.categoriesTitle}</h2>
            <p>{messages.homeCategoryDescription}</p>
          </Reveal>
          <div className="category-list">
            {messages.homeCategories.map((category, index) => (
              <Reveal key={category.name} delay={index * 0.04}>
                <Link href={`/${locale}/blog`} className="category-tile">
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-copy"><strong>{category.name}</strong><small>{category.desc}</small></span>
                  <span className="category-count">{category.count}</span>
                  <ArrowUpRight className="category-arrow" size={18} />
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="category-decoration" aria-hidden="true">{messages.homeDecorationWords.map((word) => <span key={word}>{word}</span>)}</div>
        </div>
      </section>

      <section className="recent-section section-pad">
        <div className="shell">
          <Reveal className="section-heading-row recent-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" />{messages.recentEyebrow}</div><h2>{messages.recentTitle}</h2></div>
            <Link href={`/${locale}/blog`} className="text-link">{messages.seeAll}<ArrowUpRight size={17} /></Link>
          </Reveal>
          <div className="recent-list">
            {recent.map((article, index) => {
              const date = new Intl.DateTimeFormat(messages.dateLocale, { day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${article.date}T12:00:00`));
              return (
                <Reveal key={article.id} delay={index * 0.03}>
                  <Link href={`/${locale}/blog/${article.id}`} prefetch={false} className="recent-row">
                    <span className="recent-index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="recent-thumb">
                      {imagePaths[article.id] ? (
                        <Image
                          src={imagePaths[article.id]}
                          alt={article.title}
                          fill
                          sizes="(max-width: 760px) 64px, 76px"
                          quality={72}
                        />
                      ) : null}
                    </span>
                    <span className="recent-date">{date}</span>
                    <span className="recent-title">{article.title}</span>
                    <span className="recent-category">{article.category}</span>
                    <span className="recent-arrow"><ArrowUpRight size={19} /></span>
                    <LinkPendingIndicator locale={locale} />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="newsletter-section section-pad">
        <div className="shell newsletter-panel">
          <div className="newsletter-orb" aria-hidden="true" />
          <div className="newsletter-content">
            <div className="eyebrow light-eyebrow"><span className="eyebrow-line" />{messages.newsletterEyebrow}</div>
            <h2>{messages.newsletterTitle}</h2><p>{messages.newsletterText}</p>
          </div>
          <NewsletterForm locale={locale} messages={{ emailPlaceholder: messages.emailPlaceholder, subscribe: messages.subscribe, newsletterLegal: messages.newsletterLegal, formError: messages.formError, formSuccess: messages.formSuccess }} />
          <span className="newsletter-watermark" aria-hidden="true">Amen.</span>
        </div>
      </section>
    </>
  );
}
