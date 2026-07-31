import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/marketing/project-card";
import { services, getServiceBySlug } from "@/modules/content/data/services";
import { portfolioProjects } from "@/modules/content/data/portfolio";
import { buildLanguageAlternates } from "@/lib/hreflang";
import { business } from "@/lib/business";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.shortDesc,
    alternates: { languages: buildLanguageAlternates(`/servicios/${slug}`) },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = portfolioProjects
    .filter((p) => p.serviceSlug === slug)
    .slice(0, 3);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    name: service.name,
    description: service.shortDesc,
    areaServed: business.workZones,
    provider: {
      "@type": "ProfessionalService",
      name: "AUREA Habitat",
      url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    },
  };

  return (
    <div>
      {/* eslint-disable-next-line react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <section className="relative flex min-h-[50vh] items-end bg-charcoal text-warm-white">
        <Image
          src={service.heroImage}
          alt={service.name}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <Container className="relative z-10 pb-16 pt-32">
          <Breadcrumbs
            items={[
              { label: "Inicio", href: "/" },
              { label: "Servicios", href: "/servicios" },
              { label: service.name },
            ]}
          />
          <h1 className="mt-6 max-w-2xl text-4xl sm:text-5xl">{service.name}</h1>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-lg leading-relaxed text-text-muted">
              {service.description}
            </p>
            {service.fromPrice ? (
              <p className="mt-6 border-t border-border pt-6 text-sm text-text-muted">
                <strong className="text-foreground">Rango orientativo:</strong>{" "}
                {service.fromPrice}. Cada proyecto requiere un estudio
                personalizado; esta cifra no constituye un presupuesto.
              </p>
            ) : null}
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/cuestionario" variant="terracotta">
                Cuéntanos tu proyecto
              </Button>
              <Button href="/estimador" variant="secondary">
                Calcular una inversión orientativa
              </Button>
            </div>
          </div>
          <aside className="border border-border p-6">
            <h2 className="text-sm font-medium uppercase tracking-widest text-text-muted">
              Qué incluye
            </h2>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {service.features.map((f) => (
                <li key={f} className="border-b border-border pb-2">
                  {f}
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      {relatedProjects.length > 0 ? (
        <section className="bg-surface py-16 sm:py-24">
          <Container>
            <h2 className="text-3xl">Proyectos relacionados</h2>
            <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </div>
  );
}
