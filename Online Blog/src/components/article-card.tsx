import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { ArticleCardData } from "@/content/types";
import { LinkPendingIndicator } from "@/components/navigation-loading";
import articleImages from "@/content/generated/article-images.json";
import type { CardMessages } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function ArticleCard({ article, locale, messages, index = 0, featured = false }: {
  article: ArticleCardData;
  locale: Locale;
  messages: CardMessages;
  index?: number;
  featured?: boolean;
}) {
  const imageSrc = (articleImages as Record<string, string>)[article.id];
  const date = new Intl.DateTimeFormat(messages.dateLocale, {
    day: "2-digit", month: "long", year: "numeric",
  }).format(new Date(`${article.date}T12:00:00`));

  return (
    <article className={`article-card ${featured ? "article-card-featured" : ""}`}>
      <Link href={`/${locale}/blog/${article.id}`} prefetch={false} className={`article-art art-${article.visual}`} aria-label={article.title}>
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={article.title}
            fill
            sizes={featured ? "(max-width: 760px) 88vw, (max-width: 1100px) 44vw, 360px" : "(max-width: 760px) 88vw, (max-width: 1100px) 44vw, 380px"}
            quality={78}
            className="article-cover"
          />
        ) : null}
        <span className="art-glow" />
        <span className="art-number">{String(index + 1).padStart(2, "0")}</span>
        <span className="art-caption">{messages.articleCoverLabel}</span>
        <span className="art-arrow"><ArrowUpRight size={19} /></span>
        <LinkPendingIndicator locale={locale} />
      </Link>
      <div className="article-card-body">
        <div className="article-meta"><span>{article.category}</span><i />{date}</div>
        <h3><Link href={`/${locale}/blog/${article.id}`}>{article.title}</Link></h3>
        <p>{article.excerpt}</p>
        <div className="article-card-bottom">
          <Link href={`/${locale}/blog/${article.id}`} prefetch={false} className="text-link">{messages.readStory}<ArrowUpRight size={16} /><LinkPendingIndicator locale={locale} /></Link>
          <span className="read-time"><Clock3 size={13} /> {article.readTime} {messages.minRead}</span>
        </div>
      </div>
    </article>
  );
}
