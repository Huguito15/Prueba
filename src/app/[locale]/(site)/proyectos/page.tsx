import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { ProjectsExplorer } from "@/components/marketing/projects-explorer";
import { Reveal } from "@/components/ui/reveal";
import { portfolioProjects } from "@/modules/content/data/portfolio";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Ocho proyectos de arquitectura, interiorismo, reforma integral y vivienda llave en mano en Barcelona, Madrid, Costa Brava, Baleares y Marbella.",
  alternates: { languages: buildLanguageAlternates("/proyectos") },
};

export default function ProyectosPage() {
  return (
    <div>
      <section className="border-b border-border py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Proyectos" }]} />
          <h1 className="mt-6 text-4xl sm:text-5xl">Proyectos</h1>
          <p className="mt-4 max-w-2xl text-lg text-text-muted">
            Una selección de proyectos reales de arquitectura, interiorismo, reforma
            integral e inversión inmobiliaria.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <ProjectsExplorer projects={portfolioProjects} />
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
