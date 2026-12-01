/** Fristående artiklar byggda på tjänsternas fördjupningar — ren data, delas med prerender-pluginet. */
import { serviceGuides } from "./serviceGuides";

export interface Article {
  slug: string;
  title: string;
  description: string;
  paragraphs: string[];
  serviceSlug: string;
}

const slugify = (s: string) =>
  s.toLowerCase().replace(/å|ä/g, "a").replace(/ö/g, "o").replace(/é/g, "e")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const articles: Article[] = Object.entries(serviceGuides).flatMap(([serviceSlug, g]) =>
  g.articles.map((a) => ({
    slug: slugify(a.title.split("–")[0]).slice(0, 70).replace(/-$/, ""),
    title: a.title,
    description: a.paragraphs[0].length > 155 ? a.paragraphs[0].slice(0, 152).replace(/\s+\S*$/, "") + "…" : a.paragraphs[0],
    paragraphs: a.paragraphs,
    serviceSlug,
  })),
);
