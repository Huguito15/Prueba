import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/reveal";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";
import { ProjectCard } from "@/components/marketing/project-card";
import { ArticleCard } from "@/components/marketing/article-card";
import { TestimonialsCarousel } from "@/components/marketing/testimonials-carousel";
import { Check } from "lucide-react";
import { getFeaturedPortfolioProjects, getPortfolioProjectBySlug } from "@/modules/content/data/portfolio";
import { services } from "@/modules/content/data/services";
import { articles } from "@/modules/content/data/articles";
import { testimonials } from "@/modules/content/data/testimonials";
import { processSteps, business } from "@/lib/business";
import { buildLanguageAlternates } from "@/lib/hreflang";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("home");
  return {
    title: "AUREA Habitat — " + t("heroTitle"),
    description: t("heroText"),
    alternates: { languages: buildLanguageAlternates("/") },
  };
}

export default async function HomePage() {
  const t = await getTranslations("home");
  const tCta = await getTranslations("cta");
  const featured = getFeaturedPortfolioProjects();
  const caseStudy = getPortfolioProjectBySlug("casa-llum")!;
  const recentArticles = articles.slice(0, 3);

  const averageRating =
    testimonials.reduce((sum, item) => sum + item.rating, 0) / testimonials.length;

  const reviewsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "AUREA Habitat",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: averageRating.toFixed(1),
      reviewCount: testimonials.length,
    },
    review: testimonials.map((item) => ({
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: item.rating },
      author: { "@type": "Person", name: item.authorName },
      reviewBody: item.quote,
    })),
  };

  return (
    <div>
      {/* eslint-disable-next-line react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsJsonLd) }}
      />
      {/* Hero */}
      <section className="relative flex min-h-[85vh] items-end overflow-hidden bg-charcoal text-warm-white">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop"
          alt="Salón luminoso con grandes ventanales abiertos a un paisaje mediterráneo"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <Container className="relative z-10 pb-20 pt-40">
          <div className="max-w-2xl animate-fade-up">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-stone">
              {t("heroEyebrow")}
            </p>
            <h1 className="mt-6 text-5xl leading-[1.05] sm:text-6xl">{t("heroTitle")}</h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-warm-white/85">
              {t("heroText")}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/cuestionario" variant="terracotta" size="lg">
                {tCta("tellUsProject")}
              </Button>
              <Button
                href="/proyectos"
                variant="secondary"
                size="lg"
                className="border-warm-white text-warm-white hover:bg-warm-white hover:text-charcoal"
              >
                {tCta("exploreProjects")}
              </Button>
            </div>

            <ul className="mt-8 flex flex-col gap-2 text-sm text-warm-white/80 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
              {[t("heroTrust1"), t("heroTrust2"), t("heroTrust3")].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check aria-hidden className="h-4 w-4 shrink-0 text-terracotta" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-md text-xs leading-relaxed text-warm-white/60">
              {t("heroScarcity")}
            </p>
          </div>
        </Container>
      </section>

      {/* Introducción */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t("introEyebrow")}
              title={t("introTitle")}
              description={t("introText")}
              align="center"
              className="mx-auto"
            />
          </Reveal>
        </Container>
      </section>

      {/* Selección de proyectos */}
      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow={t("portfolioEyebrow")} title={t("portfolioTitle")} />
              <Button href="/proyectos" variant="link">
                {tCta("seeAllProjects")} →
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Servicios */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={t("servicesEyebrow")} title={t("servicesTitle")} align="center" className="mx-auto" />
          </Reveal>
          <Reveal delay={0.1} className="mt-12 grid grid-cols-1 gap-px overflow-hidden bg-border sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/servicios/${service.slug}`}
                className="group flex flex-col justify-between bg-background p-8 transition-colors hover:bg-surface"
              >
                <div>
                  <h3 className="text-xl">{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">
                    {service.shortDesc}
                  </p>
                </div>
                <span className="mt-6 text-sm font-medium text-terracotta-deep">
                  {t("discoverMore")}
                </span>
              </Link>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Propuesta diferencial */}
      <section className="bg-charcoal py-20 text-warm-white sm:py-28">
        <Container className="text-center">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-stone">
              {t("promiseEyebrow")}
            </p>
            <h2 className="mx-auto mt-6 max-w-2xl text-4xl">{t("promiseTitle")}</h2>
            <p className="mx-auto mt-6 max-w-xl text-warm-white/80">{t("promiseText")}</p>
          </Reveal>
        </Container>
      </section>

      {/* Proceso resumido */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={t("processEyebrow")} title={t("processTitle")} align="center" className="mx-auto" />
          </Reveal>
          <ol className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6">
            {processSteps.map((step, i) => (
              <Reveal
                key={step.key}
                delay={i * 0.06}
                as="li"
                className="border-t border-foreground pt-4"
              >
                <span className="text-xs text-text-muted">0{i + 1}</span>
                <h3 className="mt-2 text-lg">{step.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{step.description}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Button href="/proceso" variant="secondary">
              {t("seeFullProcess")}
            </Button>
          </div>
        </Container>
      </section>

      {/* Caso destacado */}
      <section className="bg-surface py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/5] overflow-hidden">
            <ImageWithSkeleton
              src={caseStudy.heroImage}
              alt={caseStudy.heroAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-terracotta-deep">
              {t("caseStudyEyebrow")} · {caseStudy.location}
            </p>
            <h2 className="mt-4 text-3xl">{caseStudy.name}</h2>
            <p className="mt-4 text-text-muted">{caseStudy.summary}</p>
            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-6 text-sm">
              <div>
                <dt className="text-text-muted">{t("caseStudySurface")}</dt>
                <dd className="mt-1 font-medium">{caseStudy.surface} m²</dd>
              </div>
              <div>
                <dt className="text-text-muted">{t("caseStudyDuration")}</dt>
                <dd className="mt-1 font-medium">{caseStudy.durationMonths}</dd>
              </div>
              <div>
                <dt className="text-text-muted">{t("caseStudyResult")}</dt>
                <dd className="mt-1 font-medium">{caseStudy.resultStat}</dd>
              </div>
            </dl>
            <Button href={`/proyectos/${caseStudy.slug}`} className="mt-8">
              {t("viewFullProject")}
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* Testimonios */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={t("testimonialsEyebrow")} title={t("testimonialsTitle")} align="center" className="mx-auto" />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <TestimonialsCarousel testimonials={testimonials} />
          </Reveal>
        </Container>
      </section>

      {/* Presencia geográfica */}
      <section className="bg-olive py-16 text-warm-white">
        <Container className="text-center">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-warm-white/70">
              {t("whereWeWork")}
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-lg">
              {business.workZones.join(" · ")}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Artículos recientes */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow={t("journalEyebrow")} title={t("journalTitle")} />
              <Button href="/journal" variant="link">
                {tCta("seeAllArticles")} →
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3">
            {recentArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Conversión final */}
      <section className="bg-charcoal py-24 text-warm-white">
        <Container className="max-w-2xl text-center">
          <Reveal>
            <h2 className="text-4xl">{t("finalCtaTitle")}</h2>
            <p className="mt-4 text-warm-white/80">{t("finalCtaText")}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/cuestionario" variant="terracotta" size="lg">
                {tCta("tellUsProject")}
              </Button>
              <Button
                href="/consulta"
                variant="secondary"
                size="lg"
                className="border-warm-white text-warm-white hover:bg-warm-white hover:text-charcoal"
              >
                {tCta("bookConsultation")}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
