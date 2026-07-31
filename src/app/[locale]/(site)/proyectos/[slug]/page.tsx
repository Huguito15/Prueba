import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { Button } from "@/components/ui/button";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";
import { Link } from "@/i18n/navigation";
import { ViewTracker } from "@/components/marketing/view-tracker";
import {
  portfolioProjects,
  getPortfolioProjectBySlug,
  type PortfolioProjectData,
} from "@/modules/content/data/portfolio";
import { getServiceBySlug } from "@/modules/content/data/services";
import { buildLanguageAlternates } from "@/lib/hreflang";

export function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.location}`,
    description: project.summary,
    alternates: { languages: buildLanguageAlternates(`/proyectos/${slug}`) },
  };
}

const sections: { key: keyof PortfolioProjectData; title: string }[] = [
  { key: "challenge", title: "El reto" },
  { key: "concept", title: "El concepto" },
  { key: "intervention", title: "La intervención" },
  { key: "materials", title: "Materiales" },
  { key: "layout", title: "Distribución" },
  { key: "lighting", title: "Iluminación" },
  { key: "sustainability", title: "Sostenibilidad" },
];

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = portfolioProjects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = portfolioProjects[index];
  const prev = portfolioProjects[(index - 1 + portfolioProjects.length) % portfolioProjects.length];
  const next = portfolioProjects[(index + 1) % portfolioProjects.length];
  const service = getServiceBySlug(project.serviceSlug);

  return (
    <div>
      <ViewTracker event="project_view" params={{ slug: project.slug }} />
      <section className="relative flex min-h-[70vh] items-end bg-charcoal text-warm-white">
        <Image
          src={project.heroImage}
          alt={project.heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <Container className="relative z-10 pb-16 pt-32">
          <Breadcrumbs
            items={[
              { label: "Inicio", href: "/" },
              { label: "Proyectos", href: "/proyectos" },
              { label: project.name },
            ]}
          />
          <p className="mt-6 text-sm uppercase tracking-widest text-stone">
            {project.location}
          </p>
          <h1 className="mt-2 text-4xl sm:text-5xl">{project.name}</h1>
        </Container>
      </section>

      <section className="border-b border-border py-10">
        <Container className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          <DataItem label="Tipo" value={project.propertyType} />
          <DataItem label="Superficie" value={`${project.surface} m²`} />
          <DataItem label="Duración" value={`${project.durationMonths} meses`} />
          <DataItem label="Servicio" value={service?.name ?? project.serviceSlug} />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="max-w-3xl">
          <p className="text-lg leading-relaxed text-text-muted">{project.summary}</p>
          {project.resultStat ? (
            <p className="mt-6 border-l-2 border-terracotta-deep pl-4 font-serif text-2xl">
              {project.resultStat}
            </p>
          ) : null}
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {sections.map(({ key, title }) => (
            <div key={key}>
              <h2 className="text-2xl">{title}</h2>
              <p className="mt-4 leading-relaxed text-text-muted">{project[key] as string}</p>
            </div>
          ))}
        </Container>
      </section>

      {project.images.length > 0 ? (
        <section className="py-16 sm:py-24">
          <Container>
            <h2 className="text-3xl">Galería</h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {project.images.map((image) => (
                <div key={image.url} className="relative aspect-[4/3] overflow-hidden">
                  <ImageWithSkeleton
                    src={image.url}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="border-t border-border py-16">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-2xl">¿Un proyecto parecido en mente?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/cuestionario" variant="terracotta">
              Cuéntanos tu proyecto
            </Button>
            <Button href="/proyectos" variant="secondary">
              Ver todos los proyectos
            </Button>
          </div>
        </Container>
      </section>

      <nav aria-label="Navegación entre proyectos" className="border-t border-border">
        <Container className="grid grid-cols-2 divide-x divide-border">
          <Link href={`/proyectos/${prev.slug}`} className="py-8 pr-6 hover:bg-surface">
            <span className="text-xs uppercase tracking-widest text-text-muted">
              Proyecto anterior
            </span>
            <p className="mt-2 text-lg">{prev.name}</p>
          </Link>
          <Link href={`/proyectos/${next.slug}`} className="py-8 pl-6 text-right hover:bg-surface">
            <span className="text-xs uppercase tracking-widest text-text-muted">
              Proyecto siguiente
            </span>
            <p className="mt-2 text-lg">{next.name}</p>
          </Link>
        </Container>
      </nav>
    </div>
  );
}

function DataItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-text-muted">{label}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  );
}
