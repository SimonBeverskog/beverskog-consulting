import { Link, Navigate, useParams } from "react-router-dom";
import { Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { articles } from "@/data/articles";
import { services } from "@/data/services";

const SITE = "https://beverskog.com";

const ArticlePage = () => {
  const { slug } = useParams();
  const a = articles.find((x) => x.slug === slug);
  if (!a) return <Navigate to="/" replace />;
  const service = services.find((s) => s.slug === a.serviceSlug);
  const related = articles.filter((x) => x.slug !== a.slug && x.serviceSlug !== a.serviceSlug).slice(0, 3);
  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title={`${a.title} | Beverskog Consulting AB`}
        description={a.description}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.description,
          inLanguage: "sv-SE",
          url: `${SITE}/artiklar/${a.slug}`,
          author: { "@type": "Person", name: "Lynx Beverskog" },
          publisher: { "@type": "Organization", name: "Beverskog Consulting AB", url: SITE },
        }}
      />
      <Navbar />
      <main className="pt-32 pb-20">
        <article className="container mx-auto px-4 max-w-3xl">
          <nav aria-label="Länkväg" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-colors">Hem</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link to="/artiklar" className="hover:text-primary transition-colors">Artiklar</Link></li>
            </ol>
          </nav>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">{a.title}</h1>
          <p className="text-sm text-muted-foreground mb-8">Av Lynx Beverskog, skogsvetare och specialist inom naturvård och artskydd</p>
          {a.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="text-lg text-foreground/90 leading-relaxed mb-6">{p}</p>
          ))}
          {service && (
            <p className="mb-10">
              <Link to={`/tjanster/${service.slug}`} className="font-medium text-primary hover:underline">
                Läs mer om tjänsten {service.title.toLowerCase()} →
              </Link>
            </p>
          )}
          <div className="rounded-lg bg-secondary p-8 text-center mb-12">
            <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Diskutera ditt projekt</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/" state={{ scrollTo: "contact" }} className="inline-flex items-center rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90 transition-colors">Begär offert</Link>
              <a href="tel:+46708896588" className="inline-flex items-center gap-2 rounded-md border border-primary px-6 py-3 font-medium text-primary hover:bg-primary/10 transition-colors"><Phone className="w-4 h-4" /> 070-889 65 88</a>
            </div>
          </div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-4">Fler artiklar</h2>
          <ul className="space-y-2">
            {related.map((r) => (
              <li key={r.slug}><Link to={`/artiklar/${r.slug}`} className="text-primary hover:underline">{r.title}</Link></li>
            ))}
          </ul>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default ArticlePage;
