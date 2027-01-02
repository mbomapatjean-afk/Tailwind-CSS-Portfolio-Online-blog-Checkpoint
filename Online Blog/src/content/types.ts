export type ArticleSection = {
  heading: string;
  paragraphs: string[];
};

export type Article = {
  id: string;
  date: string;
  readTime: number;
  visual: "sunset" | "lavender" | "ocean" | "gold" | "dusk" | "rose" | "night";
  featured: boolean;
  title: string;
  category: string;
  excerpt: string;
  intro: string;
  sections: ArticleSection[];
  verse: string;
  verseRef: string;
  reflection: string;
  cta: string;
};

export type ArticleCardData = Pick<Article, "id" | "date" | "readTime" | "visual" | "featured" | "title" | "category" | "excerpt">;
