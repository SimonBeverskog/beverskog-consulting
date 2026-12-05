import fs from "fs";
import path from "path";
import type { Plugin } from "vite";
import { serviceExtras } from "./src/data/serviceExtras";
import { services } from "./src/data/services";
import { projects } from "./src/data/projects";
import { homeFaqs } from "./src/data/homeFaqs";
import { processSteps } from "./src/data/process";
import { articles, naturvardArticles } from "./src/data/articles";
import { naturvardPage } from "./src/data/naturvardPage";

const SITE = "https://beverskog.com";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

interface RoutePage {
  route: string;
  title: string;
  description: string;
  heading: string;
  body: string;
  extraHtml?: string;
  jsonLd?: unknown;
}

const pages = (): RoutePage[] => [
  ...Object.entries(serviceExtras).map(([slug, x]) => ({
    route: `/tjanster/${slug}`,
    title: `${x.metaTitle}`,
    description: x.metaDescription,
    heading: x.metaTitle.split("|")[0].trim(),
    body: x.intro,
    extraHtml:
      (() => {
        const service = services.find((s) => s.slug === slug);
        if (!service) return "";
        return `<p>${esc(service.longDescription)}</p>`;
      })() +
      `<h2>Kundnytta</h2><ul>${x.benefits.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` +
      (() => {
        const service = services.find((s) => s.slug === slug);
        if (!service) return "";
        return `<h2>Därför anlitar kunder Beverskog Consulting</h2>` +
          `<p>${esc(service.whyHireMeIntro)}</p>` +
          `<ul>${service.whyHireMeBullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` +
          `<p>${esc(service.whyHireMeOutro)}</p>`;
      })() +
      `<h2>Vanliga frågor</h2>${x.faq.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join("")}` +
      `<h2>Relaterade tjänster</h2><ul>${x.related
        .filter((r) => serviceExtras[r])
        .map((r) => `<li><a href="/tjanster/${r}">${esc(serviceExtras[r].metaTitle.split("|")[0].trim())}</a></li>`)
        .join("")}</ul>`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: x.metaTitle.split("|")[0].trim(),
          description: x.metaDescription,
          url: `${SITE}/tjanster/${slug}`,
          areaServed: "SE",
          provider: { "@type": "ProfessionalService", name: "Beverskog Consulting AB", url: `${SITE}/`, telephone: "+46708896588" },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Hem", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Tjänster", item: `${SITE}/tjanster` },
            { "@type": "ListItem", position: 3, name: x.metaTitle.split("|")[0].trim(), item: `${SITE}/tjanster/${slug}` },
          ],
        },
        {
          "@type": "FAQPage",
          mainEntity: x.faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        },
      ],
    },
  })),
  {
    route: "/tjanster",
    title: "Tjänster – naturvärdesinventering, fågelinventering & artskydd | Beverskog Consulting AB",
    description:
      "Alla tjänster från Beverskog Consulting AB: naturvärdesinventering, fågelinventeringar, artskyddsutredning, nyckelbiotoper, hänsynsförslag, rådgivning, utbildning och MKB-underlag.",
    heading: "Tjänster inom naturvård och skoglig rådgivning",
    body: "Naturvärdesinventering, fågelinventering och artskyddsutredning som ger säkra beslutsunderlag för skogsbruk, exploatering och certifiering enligt FSC och PEFC.",
    extraHtml: services
      .map((s) => `<h2><a href="/tjanster/${s.slug}">${esc(s.title)}</a></h2><p>${esc(s.description)}</p>`)
      .join(""),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${SITE}/tjanster/${s.slug}` })),
    },
  },
  ...articles.map((a) => ({
    route: `/artiklar/${a.slug}`,
    title: `${a.title} | Beverskog Consulting AB`,
    description: a.description,
    heading: a.title,
    body: a.paragraphs[0],
    extraHtml: a.paragraphs.slice(1).map((p) => `<p>${esc(p)}</p>`).join("") + `<p><a href="/tjanster/${a.serviceSlug}">Läs mer om tjänsten</a></p><p><a href="/artiklar">Alla artiklar</a></p>`,
    jsonLd: { "@context": "https://schema.org", "@type": "Article", headline: a.title, inLanguage: "sv-SE", url: `${SITE}/artiklar/${a.slug}`, author: { "@type": "Person", name: "Lynx Beverskog" } },
  })),
  {
    route: "/artiklar",
    title: "Artiklar om naturvård, artskydd och naturvärdesinventering | Beverskog Consulting AB",
    description: "Kunskapsartiklar om naturvärdesinventering, fågelinventering, artskyddsutredning, nyckelbiotoper, naturhänsyn, FSC/PEFC och MKB – skrivna av en skogsvetare.",
    heading: "Artiklar om naturvård och artskydd",
    body: "Praktiska guider om naturvärdesinventering, fågelinventering, artskyddsutredning, nyckelbiotoper, naturhänsyn och underlag för FSC, PEFC och MKB.",
    extraHtml: articles.map((a) => `<h2><a href="/artiklar/${a.slug}">${esc(a.title)}</a></h2><p>${esc(a.description)}</p>`).join(""),
  },
  {
    route: naturvardPage.route,
    title: naturvardPage.title,
    description: naturvardPage.description,
    heading: naturvardPage.heading,
    body: naturvardPage.intro,
    extraHtml:
      naturvardPage.sections.map((s) => `<h2><a href="/tjanster/${s.slug}">${esc(s.h)}</a></h2><p>${esc(s.p)}</p>`).join("") +
      `<h2>Därför anlitar uppdragsgivare Beverskog Consulting</h2><ul>${naturvardPage.why.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` +
      `<h2>Läs mer om naturvård och artskydd</h2><ul>${naturvardArticles.map((a) => `<li><a href="/artiklar/${a.slug}">${esc(a.title)}</a></li>`).join("")}</ul>`,
  },
  {
    route: "/karriar",
    title: "Karriär – jobba med naturvård | Beverskog Consulting AB",
    description:
      "Vill du arbeta med naturvärdesinventering, fågelinventering och artskydd? Skicka din ansökan till Beverskog Consulting AB.",
    heading: "Karriär på Beverskog Consulting",
    body: "Vi söker engagerade personer med intresse för skog, naturvård och biologisk mångfald.",
  },
];

/** Skriver statiska HTML-filer per route med rätt titel, beskrivning och canonical så att Google ser unik metadata utan att köra JavaScript. */
export default function prerenderMeta(): Plugin {
  let outDir = "dist";
  return {
    name: "prerender-meta",
    apply: "build",
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      const dist = outDir;
      const indexPath = path.join(dist, "index.html");
      const base = fs.readFileSync(indexPath, "utf8");

      // Startsidan: lägg in nyckelinnehåll direkt i HTML så Google ser det utan JavaScript.
      const homeHtml =
        `<main><h1>Beverskog Consulting AB</h1>` +
        `<p>Skoglig expertis för hållbara beslut. Naturvärdesinventering, fågelinventeringar och artskydd som ger säkra beslutsunderlag för skogsbruk och exploatering.</p>` +
        `<h2>Lynx Beverskog – grundare av Beverskog Consulting</h2>` +
        `<p>Skogsvetare och specialist inom naturvård och artskydd</p>` +
        `<p>Jag driver Beverskog Consulting AB och hjälper skogsägare, företag och myndigheter med naturvärdesinventering, fågelinventering och artskyddsfrågor. Jag har lång och bred erfarenhet av naturvård och skoglig rådgivning från uppdrag åt flera skogsbolag, energibolag och konsultföretag.</p>` +
        `<p>Som skogsvetare förenar jag gedigen kunskap om fåglar, artskydd och skoglig naturvård med praktisk förståelse för skogsbruk. Jag tar fram välgrundade beslutsunderlag och konkreta rekommendationer för skogsbruk och exploatering.</p>` +
        `<p>Jag arbetar med uppdrag i hela Sverige, med underlag och rådgivning anpassade till projektets behov.</p>` +
        `<p>Du har direktkontakt med mig genom hela uppdraget – med tydlig kommunikation och korta beslutsvägar.</p>` +
        `<h2>Tjänster</h2><ul>${services
          .map((s) => `<li><a href="/tjanster/${s.slug}">${esc(s.title)}</a> – ${esc(s.description)}</li>`)
          .join("")}</ul><p><a href="/tjanster">Se alla tjänster</a></p><p><a href="/artiklar">Artiklar om naturvård och artskydd</a></p><p><a href="/naturvard-artskydd-inventeringar">Naturvård, artskydd och inventeringar</a></p>` +
        `<h2>Projekt &amp; uppdrag inom naturvärdesinventering, fågelinventering och artskydd</h2>${projects
          .map(
            (p) =>
              `<article><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><p>${esc(p.result)}</p>` +
              `<p><a href="/tjanster/${p.serviceSlug}">Läs mer om ${esc(services.find((s) => s.slug === p.serviceSlug)?.title.toLowerCase() ?? "tjänsten")}</a></p></article>`,
          )
          .join("")}` +
        `<h2>Så går ett uppdrag till</h2><ol>${processSteps
          .map((s) => `<li><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></li>`)
          .join("")}</ol>` +
        `<h2>Frågor om naturvärdesinventering, fågelinventering och artskydd</h2>${homeFaqs
          .map(
            (f) =>
              `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>` +
              (f.link ? `<p><a href="${f.link.to}">${esc(f.link.label)}</a></p>` : ""),
          )
          .join("")}` +
        `<h2>Kontakt</h2><p><a href="tel:+46708896588">070-889 65 88</a> · <a href="mailto:lynx@beverskog.com">lynx@beverskog.com</a></p></main>`;
      const homeLd = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }).replace(/</g, "\\u003c");
      fs.writeFileSync(
        indexPath,
        base
          .replace('<div id="root"></div>', `<div id="root"><div class="prerender">${homeHtml}</div></div>`)
          .replace("</head>", `<script type="application/ld+json">${homeLd}</script></head>`),
      );

      for (const p of pages()) {
        const url = `${SITE}${p.route}`;
        const t = esc(p.title);
        const d = esc(p.description);
        let html = base
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${d}$2`)
          .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${t}$2`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${d}$2`)
          .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${t}$2`)
          .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${d}$2`)
          .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<link\s+rel="alternate"\s+hreflang="sv"\s+href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<link\s+rel="alternate"\s+hreflang="x-default"\s+href=")[^"]*(")/, `$1${url}$2`)
          .replace(
            '<div id="root"></div>',
            `<div id="root"><div class="prerender"><main><h1>${esc(p.heading)}</h1><p>${esc(p.body)}</p>${p.extraHtml ?? ""}<p><a href="/">Beverskog Consulting AB</a> · <a href="tel:+46708896588">070-889 65 88</a></p></main></div></div>`,
          );
        if (p.jsonLd) {
          const ld = JSON.stringify(p.jsonLd).replace(/</g, "\\u003c");
          html = html.replace("</head>", `<script type="application/ld+json">${ld}</script></head>`);
        }
        const dir = path.join(dist, p.route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
      }
    },
  };
}
