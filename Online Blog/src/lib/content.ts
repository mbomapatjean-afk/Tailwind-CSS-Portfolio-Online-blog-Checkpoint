import type { Locale } from "@/lib/i18n";
import type { Article } from "@/content/types";

import type frMessages from "@/content/fr/messages.json";
import type enMessages from "@/content/en/messages.json";

export type Messages = typeof frMessages | typeof enMessages;

/** Load only the dictionary for the requested language. These imports are split by locale. */
export async function getMessages(locale: Locale): Promise<Messages> {
  if (locale === "fr") {
    return (await import("@/content/fr/messages.json")).default;
  }
  return (await import("@/content/en/messages.json")).default;
}

/** Load only the article collection for the requested language. */
export async function getArticles(locale: Locale): Promise<Article[]> {
  const data = locale === "fr"
    ? (await import("@/content/fr/articles.json")).default
    : (await import("@/content/en/articles.json")).default;
  return data as Article[];
}

export async function getArticle(locale: Locale, slug: string): Promise<Article | undefined> {
  const articles = await getArticles(locale);
  return articles.find((article) => article.id === slug);
}

export type HeaderMessages = Pick<Messages, "nav" | "writeCta" | "accessibility" | "brandDescriptor">;
export type CardMessages = Pick<Messages, "articleCoverLabel" | "readStory" | "minRead" | "dateLocale">;
export type ListingMessages = Pick<Messages, "all" | "categoryLabels" | "articleCoverLabel" | "readStory" | "minRead" | "dateLocale"> & {
  blog: Pick<Messages["blog"], "searchLabel" | "searchPlaceholder" | "noResults">;
};
export type NewsletterMessages = Pick<Messages, "emailPlaceholder" | "subscribe" | "newsletterLegal" | "formError" | "formSuccess">;
export type ContactFormMessages = Pick<Messages, "contactName" | "contactEmail" | "contactMessage" | "send" | "formError" | "formSuccess">;
