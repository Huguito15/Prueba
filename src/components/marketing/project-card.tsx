import { Link } from "@/i18n/navigation";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";
import type { PortfolioProjectData } from "@/modules/content/data/portfolio";

export function ProjectCard({ project }: { project: PortfolioProjectData }) {
  return (
    <Link
      href={`/proyectos/${project.slug}`}
      className="group block"
      data-analytics="project-card"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        <ImageWithSkeleton
          src={project.heroImage}
          alt={project.heroAlt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-4">
        <p className="text-xs uppercase tracking-widest text-text-muted">
          {project.location}
        </p>
        <h3 className="mt-1 text-xl">{project.name}</h3>
        <p className="mt-1 text-sm text-text-muted">{project.propertyType}</p>
      </div>
    </Link>
  );
}
