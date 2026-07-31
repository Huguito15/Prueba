import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { ArticleCard } from "@/components/marketing/article-card";
import { Reveal } from "@/components/ui/reveal";
import { articles } from "@/modules/content/data/articles";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Artículos sobre arquitectura, interiorismo, reformas y sostenibilidad, escritos por el equipo de AUREA Habitat.",
  alternates: { languages: buildLanguageAlternates("/journal") },
};

export default function JournalPage() {
  return (
    <div>
      <section className="border-b border-border py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Journal" }]} />
          <h1 className="mt-6 text-4xl sm:text-5xl">Journal</h1>
          <p className="mt-4 max-w-2xl text-lg text-text-muted">
            Ideas, criterios y aprendizajes sobre arquitectura, interiorismo y
            reformas, escritos por nuestro propio equipo.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
