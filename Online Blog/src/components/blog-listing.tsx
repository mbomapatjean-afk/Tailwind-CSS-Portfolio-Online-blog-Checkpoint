"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import type { ArticleCardData } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import type { ListingMessages } from "@/lib/content";

export function BlogListing({ locale, articles, messages }: { locale: Locale; articles: ArticleCardData[]; messages: ListingMessages }) {
  const [active, setActive] = useState(messages.all);
  const [query, setQuery] = useState("");
  const visible = useMemo(() => articles.filter((article) => {
    const categoryMatch = active === messages.all || article.category === active;
    const searchText = `${article.title} ${article.excerpt} ${article.category}`.toLocaleLowerCase(locale);
    return categoryMatch && searchText.includes(query.toLocaleLowerCase(locale));
  }), [active, articles, locale, messages.all, query]);

  return (
    <>
      <div className="blog-toolbar">
        <div className="filter-chips">
          {[messages.all, ...messages.categoryLabels].map((category) => (
            <button type="button" key={category} onClick={() => setActive(category)} className={`filter-chip ${active === category ? "filter-chip-active" : ""}`}>
              {category}
            </button>
          ))}
        </div>
        <label className="blog-search">
          <Search size={16} />
          <span className="sr-only">{messages.blog.searchLabel}</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={messages.blog.searchPlaceholder} />
        </label>
      </div>
      {visible.length ? (
        <div className="article-grid blog-grid">
          {visible.map((article, index) => <ArticleCard key={article.id} article={article} locale={locale} messages={messages} index={index} />)}
        </div>
      ) : <div className="empty-state">{messages.blog.noResults}</div>}
    </>
  );
}
