import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { ProjectCard } from "@/components/marketing/project-card";
import { ArticleCard } from "@/components/marketing/article-card";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import { getFeaturedPortfolioProjects, getPortfolioProjectBySlug } from "@/modules/content/data/portfolio";
import { services } from "@/modules/content/data/services";
import { articles } from "@/modules/content/data/articles";
import { testimonials } from "@/modules/content/data/testimonials";
import { processSteps, business } from "@/lib/business";

export const metadata: Metadata = {
  title: "AUREA Habitat — Arquitectura, interiorismo y reformas integrales",
  description:
    "Estudio de arquitectura, interiorismo y reformas integrales de alta gama en Barcelona, Madrid, Costa Brava, Baleares y Marbella. Un único equipo, de la idea a la entrega de llaves.",
};

export default function HomePage() {
  const featured = getFeaturedPortfolioProjects();
  const caseStudy = getPortfolioProjectBySlug("casa-llum")!;
  const recentArticles = articles.slice(0, 3);

  return (
    <div>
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
              Arquitectura · Interiorismo · Reformas integrales
            </p>
            <h1 className="mt-6 text-5xl leading-[1.05] sm:text-6xl">
              Espacios pensados para vivir mejor.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-warm-white/85">
              Arquitectura, interiorismo y reformas integrales para viviendas con
              identidad. Diseñamos y gestionamos cada detalle desde la primera idea
              hasta la entrega de llaves.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/cuestionario" variant="terracotta" size="lg">
                Cuéntanos tu proyecto
              </Button>
              <Button
                href="/proyectos"
                variant="secondary"
                size="lg"
                className="border-warm-white text-warm-white hover:bg-warm-white hover:text-charcoal"
              >
                Explorar proyectos
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Introducción */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="El estudio"
            title="Arquitectura, interiorismo y ejecución bajo un único equipo"
            description="AUREA Habitat combina el diseño arquitectónico, el interiorismo y la gestión de obra en un mismo equipo, para que no tengas que coordinar tú mismo a distintos profesionales ni asumir el riesgo de que el resultado final no se parezca al proyecto acordado."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      {/* Selección de proyectos */}
      <section className="bg-ivory py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Portfolio" title="Proyectos recientes" />
            <Button href="/proyectos" variant="link">
              Ver todos los proyectos →
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* Servicios */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Servicios" title="Cómo trabajamos contigo" align="center" className="mx-auto" />
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden bg-border sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/servicios/${service.slug}`}
                className="group flex flex-col justify-between bg-warm-white p-8 transition-colors hover:bg-ivory"
              >
                <div>
                  <h3 className="text-xl">{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">
                    {service.shortDesc}
                  </p>
                </div>
                <span className="mt-6 text-sm font-medium text-terracotta-deep">
                  Descubrir más →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Propuesta diferencial */}
      <section className="bg-charcoal py-20 text-warm-white sm:py-28">
        <Container className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-stone">
            Nuestra promesa
          </p>
          <h2 className="mx-auto mt-6 max-w-2xl text-4xl">
            Un único equipo. Un proceso claro. Un resultado coherente.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-warm-white/80">
            Diseñamos y ejecutamos espacios que mejoran la forma de vivir,
            ocupándonos de cada decisión desde la primera idea hasta la entrega de
            llaves.
          </p>
        </Container>
      </section>

      {/* Proceso resumido */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Proceso" title="De la primera conversación a la entrega de llaves" align="center" className="mx-auto" />
          <ol className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6">
            {processSteps.map((step, i) => (
              <li key={step.key} className="border-t border-charcoal pt-4">
                <span className="text-xs text-text-muted">0{i + 1}</span>
                <h3 className="mt-2 text-lg">{step.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Button href="/proceso" variant="secondary">
              Ver el proceso completo
            </Button>
          </div>
        </Container>
      </section>

      {/* Caso destacado */}
      <section className="bg-ivory py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={caseStudy.heroImage}
              alt={caseStudy.heroAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-terracotta-deep">
              Caso destacado · {caseStudy.location}
            </p>
            <h2 className="mt-4 text-3xl">{caseStudy.name}</h2>
            <p className="mt-4 text-text-muted">{caseStudy.summary}</p>
            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-6 text-sm">
              <div>
                <dt className="text-text-muted">Superficie</dt>
                <dd className="mt-1 font-medium">{caseStudy.surface} m²</dd>
              </div>
              <div>
                <dt className="text-text-muted">Duración</dt>
                <dd className="mt-1 font-medium">{caseStudy.durationMonths} meses</dd>
              </div>
              <div>
                <dt className="text-text-muted">Resultado</dt>
                <dd className="mt-1 font-medium">{caseStudy.resultStat}</dd>
              </div>
            </dl>
            <Button href={`/proyectos/${caseStudy.slug}`} className="mt-8">
              Ver proyecto completo
            </Button>
          </div>
        </Container>
      </section>

      {/* Testimonios */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Testimonios" title="Lo que cuentan quienes ya han reformado con nosotros" align="center" className="mx-auto" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.authorName} testimonial={t} />
            ))}
          </div>
        </Container>
      </section>

      {/* Presencia geográfica */}
      <section className="bg-olive py-16 text-warm-white">
        <Container className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-warm-white/70">
            Dónde trabajamos
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg">
            {business.workZones.join(" · ")} y proyectos internacionales seleccionados.
          </p>
        </Container>
      </section>

      {/* Artículos recientes */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Journal" title="Ideas recientes sobre diseño y reforma" />
            <Button href="/journal" variant="link">
              Ver todos los artículos →
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3">
            {recentArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </section>

      {/* Conversión final */}
      <section className="bg-charcoal py-24 text-warm-white">
        <Container className="max-w-2xl text-center">
          <h2 className="text-4xl">¿Empezamos a hablar de tu proyecto?</h2>
          <p className="mt-4 text-warm-white/80">
            No necesitas tener todas las decisiones tomadas. Cuéntanos lo esencial y
            preparamos la primera conversación con la información adecuada.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/cuestionario" variant="terracotta" size="lg">
              Cuéntanos tu proyecto
            </Button>
            <Button
              href="/consulta"
              variant="secondary"
              size="lg"
              className="border-warm-white text-warm-white hover:bg-warm-white hover:text-charcoal"
            >
              Reservar una consulta
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
