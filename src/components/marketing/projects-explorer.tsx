"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/marketing/project-card";
import type { PortfolioProjectData } from "@/modules/content/data/portfolio";
import { services } from "@/modules/content/data/services";
import { cn } from "@/lib/utils";

export function ProjectsExplorer({ projects }: { projects: PortfolioProjectData[] }) {
  const [service, setService] = useState<string | "all">("all");
  const [location, setLocation] = useState<string | "all">("all");

  const locations = useMemo(
    () => Array.from(new Set(projects.map((p) => p.location.split(",").pop()?.trim() ?? p.location))),
    [projects]
  );

  const filtered = projects.filter((p) => {
    const matchesService = service === "all" || p.serviceSlug === service;
    const matchesLocation =
      location === "all" || p.location.toLowerCase().includes(location.toLowerCase());
    return matchesService && matchesLocation;
  });

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <FilterButton active={service === "all"} onClick={() => setService("all")}>
            Todos los servicios
          </FilterButton>
          {services.map((s) => (
            <FilterButton
              key={s.slug}
              active={service === s.slug}
              onClick={() => setService(s.slug)}
            >
              {s.name}
            </FilterButton>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm">
          <span className="sr-only">Filtrar por ubicación</span>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="min-h-11 rounded-sm border border-border px-3 text-sm"
          >
            <option value="all">Todas las ubicaciones</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 text-center text-text-muted">
          No hay proyectos que coincidan con esta combinación de filtros.
        </p>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-11 rounded-full border px-4 text-sm transition-colors",
        active ? "border-foreground bg-foreground text-background" : "border-border hover:border-stone"
      )}
    >
      {children}
    </button>
  );
}
