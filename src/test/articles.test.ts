import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { articles } from "@/data/articles";
import { services } from "@/data/services";

const newArticleSlugs = [
  "vad-ar-en-nyckelbiotop",
  "inventering-tretaig-hackspett",
  "tjaderinventering-och-spelplatser",
  "miljokonsekvensbeskrivning-naturmiljo",
  "planera-naturvardsbranning",
];

describe("sökordsartiklar", () => {
  it("visar alla fem nya artiklar i startsidans artikelurval", () => {
    const homeArticleSlugs = articles.slice(0, 6).map((article) => article.slug);
    expect(homeArticleSlugs).toEqual(expect.arrayContaining(newArticleSlugs));
  });

  it("har en unik adress och en befintlig tjänst för varje artikel", () => {
    const slugs = articles.map((article) => article.slug);
    const serviceSlugs = new Set(services.map((service) => service.slug));

    expect(new Set(slugs).size).toBe(slugs.length);
    for (const article of articles) {
      expect(serviceSlugs.has(article.serviceSlug)).toBe(true);
    }
  });

  it("tar med varje artikel i sitemap", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");

    for (const article of articles) {
      expect(sitemap).toContain(`https://beverskog.com/artiklar/${article.slug}`);
    }
  });
});
