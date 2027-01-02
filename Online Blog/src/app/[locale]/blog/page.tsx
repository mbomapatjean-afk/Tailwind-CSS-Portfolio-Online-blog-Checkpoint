import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogListing } from "@/components/blog-listing";
import { Reveal } from "@/components/reveal";
import { getArticles, getMessages } from "@/lib/content";
import { isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const messages = await getMessages(rawLocale);
  return { title: messages.nav.journal, description: messages.blog.description };
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as import("@/lib/i18n").Locale;
  const [messages, articles] = await Promise.all([getMessages(locale), getArticles(locale)]);

  return (
    <div className="page-shell blog-page">
      <section className="page-hero page-hero-soft">
        <div className="shell page-hero-inner">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-line" />{messages.blog.eyebrow}</div>
            <h1>{messages.blog.title}</h1>
            <p>{messages.blog.description}</p>
          </Reveal>
          <span className="page-hero-watermark">{messages.blog.watermark}</span>
        </div>
      </section>
      <section className="shell blog-content section-pad-top">
        <BlogListing
          key={locale}
          locale={locale}
          articles={articles.map(({ id, date, readTime, visual, featured, title, category, excerpt }) => ({ id, date, readTime, visual, featured, title, category, excerpt }))}
          messages={{
            all: messages.all,
            categoryLabels: messages.categoryLabels,
            articleCoverLabel: messages.articleCoverLabel,
            readStory: messages.readStory,
            minRead: messages.minRead,
            dateLocale: messages.dateLocale,
            blog: messages.blog,
          }}
        />
      </section>
    </div>
  );
}
