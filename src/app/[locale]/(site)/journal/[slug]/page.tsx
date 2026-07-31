import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { ArticleCard } from "@/components/marketing/article-card";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ViewTracker } from "@/components/marketing/view-tracker";
import { articles, getArticleBySlug, getRelatedArticles } from "@/modules/content/data/articles";
import { formatDate } from "@/lib/utils";
import { buildLanguageAlternates } from "@/lib/hreflang";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { languages: buildLanguageAlternates(`/journal/${slug}`) },
    openGraph: {
      title: article.title,
      description: article.metaDescription,
      images: [article.coverImage],
      type: "article",
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article.relatedSlugs);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: [article.coverImage],
    author: { "@type": "Person", name: article.author },
    datePublished: article.publishedAt,
    publisher: {
      "@type": "Organization",
      name: "AUREA Habitat",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <div>
      <ViewTracker event="article_view" params={{ slug: article.slug }} />
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="border-b border-border py-12">
        <Container className="max-w-3xl">
          <Breadcrumbs
            items={[
              { label: "Inicio", href: "/" },
              { label: "Journal", href: "/journal" },
              { label: article.title },
            ]}
          />
          <p className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-terracotta-deep">
            {article.categoryName}
          </p>
          <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">{article.title}</h1>
          <p className="mt-4 text-lg text-text-muted">{article.excerpt}</p>
          <p className="mt-6 text-sm text-text-muted">
            Por {article.author} · {formatDate(article.publishedAt)} · {article.readingTime} min de lectura
          </p>
        </Container>
      </section>

      <div className="relative aspect-[21/9] w-full overflow-hidden">
        <Image src={article.coverImage} alt={article.coverAlt} fill priority sizes="100vw" className="object-cover" />
      </div>

      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <p className="text-xs font-medium uppercase tracking-widest text-text-muted">
              Índice
            </p>
            <nav className="mt-4 flex flex-col gap-2 text-sm">
              {article.sections.map((s) => (
                <a
                  key={s.heading}
                  href={`#${slugifyHeading(s.heading)}`}
                  className="text-text-muted hover:text-foreground"
                >
                  {s.heading}
                </a>
              ))}
              <a href="#preguntas-frecuentes" className="text-text-muted hover:text-foreground">
                Preguntas frecuentes
              </a>
            </nav>
          </aside>

          <article className="max-w-prose">
            {article.sections.map((section) => (
              <div key={section.heading} className="mb-10">
                <h2 id={slugifyHeading(section.heading)} className="text-2xl">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, i) => (
                  <p key={i} className="mt-4 leading-relaxed text-text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

            <div id="preguntas-frecuentes" className="mt-16 border-t border-border pt-10">
              <h2 className="text-2xl">Preguntas frecuentes</h2>
              <div className="mt-4">
                <Accordion
                  items={article.faqs.map((f, i) => ({
                    id: `faq-${i}`,
                    question: f.question,
                    answer: f.answer,
                  }))}
                />
              </div>
            </div>

            <div className="mt-16 border-t border-border pt-10 text-center">
              <h2 className="text-2xl">¿Quieres hablar de tu proyecto?</h2>
              <p className="mt-2 text-text-muted">
                Cuéntanos los detalles y preparamos la primera conversación con la
                información adecuada.
              </p>
              <Button href="/cuestionario" variant="terracotta" className="mt-6">
                Cuéntanos tu proyecto
              </Button>
            </div>
          </article>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="bg-surface py-16 sm:py-24">
          <Container>
            <h2 className="text-2xl">Artículos relacionados</h2>
            <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </div>
  );
}

function slugifyHeading(heading: string) {
  return heading
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
