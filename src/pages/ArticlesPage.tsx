import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { articles } from "@/data/articles";

const SITE = "https://beverskog.com";

const ArticlesPage = () => (
  <div className="min-h-screen bg-background">
    <PageMeta
      title="Artiklar om naturvård, artskydd och naturvärdesinventering | Beverskog Consulting AB"
      description="Kunskapsartiklar om naturvärdesinventering, fågelinventering, artskyddsutredning, nyckelbiotoper, naturhänsyn, FSC/PEFC och MKB – skrivna av en skogsvetare."
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: articles.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.title, url: `${SITE}/artiklar/${a.slug}` })),
      }}
    />
    <Navbar />
    <main className="pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <nav aria-label="Länkväg" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">Hem</Link></li>
            <li aria-hidden="true">›</li>
            <li className="text-foreground font-medium" aria-current="page">Artiklar</li>
          </ol>
        </nav>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">Artiklar om naturvård och artskydd</h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
          Praktiska guider om naturvärdesinventering, fågelinventering, artskyddsutredning, nyckelbiotoper,
          naturhänsyn och underlag för FSC, PEFC och MKB.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((a) => (
            <Link key={a.slug} to={`/artiklar/${a.slug}`} className="group block rounded-lg border border-border bg-card p-6 hover:border-primary transition-colors">
              <h2 className="font-heading text-xl font-semibold text-foreground mb-2">{a.title}</h2>
              <p className="text-muted-foreground mb-4">{a.description}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                Läs artikeln <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default ArticlesPage;
