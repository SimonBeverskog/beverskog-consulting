import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import QuoteRequestSection from "@/components/QuoteRequestSection";
import { naturvardPage as d } from "@/data/naturvardPage";
import { naturvardArticles } from "@/data/articles";

const NaturvardPage = () => (
  <div className="min-h-screen bg-background">
    <PageMeta title={d.title} description={d.description} />
    <Navbar />
    <main className="pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <nav aria-label="Länkväg" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">Hem</Link></li>
            <li aria-hidden="true">›</li>
            <li className="text-foreground font-medium" aria-current="page">{d.heading}</li>
          </ol>
        </nav>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">{d.heading}</h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-3xl">{d.intro}</p>
        <div className="grid gap-6 md:grid-cols-2 mb-14">
          {d.sections.map((s) => (
            <Link key={s.slug} to={`/tjanster/${s.slug}`} className="group block rounded-lg border border-border bg-card p-6 hover:border-primary transition-colors">
              <h2 className="font-heading text-xl font-semibold text-foreground mb-2">{s.h}</h2>
              <p className="text-muted-foreground mb-4">{s.p}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">Läs mer om {s.h.toLowerCase()} <ArrowRight className="w-4 h-4" /></span>
            </Link>
          ))}
        </div>
        <QuoteRequestSection />
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">Därför anlitar uppdragsgivare Beverskog Consulting</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-14">
          {d.why.map((w) => <li key={w}>{w}</li>)}
        </ul>
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">Läs mer om naturvård och artskydd</h2>
        <ul className="space-y-2 mb-14">
          {naturvardArticles.map((a) => (
            <li key={a.slug}><Link to={`/artiklar/${a.slug}`} className="text-primary hover:underline">{a.title}</Link></li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-4">
          <a href="#offertforfragan" className="inline-flex items-center rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90 transition-colors">Begär offert</a>
          <a href="tel:+46708896588" className="inline-flex items-center rounded-md border border-border px-6 py-3 font-medium text-foreground hover:border-primary transition-colors">Ring 070-889 65 88</a>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default NaturvardPage;
