import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { articles } from "@/data/articles";

const ArticlesTeaserSection = () => (
  <section id="artiklar" className="py-20 bg-background">
    <div className="container mx-auto px-4 max-w-6xl">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3 text-center">Kunskap om naturvård och artskydd</h2>
      <p className="text-muted-foreground text-center mb-10 max-w-2xl mx-auto">
        Guider om naturvärdesinventering, fågelinventering, artskyddsutredning och naturhänsyn i skogen.
      </p>
      <div className="grid gap-6 md:grid-cols-3">
        {articles.slice(0, 6).map((a) => (
          <Link key={a.slug} to={`/artiklar/${a.slug}`} className="group block rounded-lg border border-border bg-card p-6 hover:border-primary transition-colors">
            <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{a.title}</h3>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">Läs artikeln <ArrowRight className="w-4 h-4" /></span>
          </Link>
        ))}
      </div>
      <p className="text-center mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/artiklar" className="inline-flex items-center rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90 transition-colors">Se alla artiklar</Link>
          <Link to="/naturvard-artskydd-inventeringar" className="inline-flex items-center rounded-md border border-border px-6 py-3 font-medium text-foreground hover:border-primary transition-colors">Naturvård, artskydd och inventeringar</Link>
      </p>
    </div>
  </section>
);

export default ArticlesTeaserSection;
