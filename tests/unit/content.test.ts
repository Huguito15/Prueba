import { describe, expect, it } from "vitest";
import { getServiceBySlug, services } from "@/modules/content/data/services";
import {
  getPortfolioProjectBySlug,
  getFeaturedPortfolioProjects,
  portfolioProjects,
} from "@/modules/content/data/portfolio";
import { getArticleBySlug, getRelatedArticles, articles } from "@/modules/content/data/articles";
import { LEAD_STATUSES, LEAD_STATUS_LABELS } from "@/lib/enums";

describe("funciones de contenido", () => {
  it("encuentra un servicio existente por slug y devuelve undefined si no existe", () => {
    expect(getServiceBySlug("interiorismo")?.name).toBe("Interiorismo");
    expect(getServiceBySlug("no-existe")).toBeUndefined();
  });

  it("expone al menos seis servicios", () => {
    expect(services.length).toBeGreaterThanOrEqual(6);
  });

  it("encuentra un proyecto de portfolio por slug", () => {
    expect(getPortfolioProjectBySlug("casa-llum")?.location).toContain("Begur");
    expect(getPortfolioProjectBySlug("no-existe")).toBeUndefined();
  });

  it("expone al menos ocho proyectos de portfolio", () => {
    expect(portfolioProjects.length).toBeGreaterThanOrEqual(8);
  });

  it("devuelve solo los proyectos marcados como destacados", () => {
    const featured = getFeaturedPortfolioProjects();
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((p) => p.featured)).toBe(true);
  });

  it("encuentra un artículo por slug", () => {
    expect(getArticleBySlug("cuanto-cuesta-reformar-piso-150-m2")?.author).toBe("Mateo Ruiz");
  });

  it("expone al menos diez artículos", () => {
    expect(articles.length).toBeGreaterThanOrEqual(10);
  });

  it("devuelve únicamente los artículos relacionados solicitados", () => {
    const related = getRelatedArticles(["como-elegir-estudio-arquitectura"]);
    expect(related).toHaveLength(1);
    expect(related[0].slug).toBe("como-elegir-estudio-arquitectura");
  });

  it("cada artículo enlaza a artículos relacionados que existen realmente", () => {
    for (const article of articles) {
      for (const slug of article.relatedSlugs) {
        expect(articles.some((a) => a.slug === slug)).toBe(true);
      }
    }
  });
});

describe("estados de leads", () => {
  it("todos los estados definidos tienen una etiqueta legible", () => {
    for (const status of LEAD_STATUSES) {
      expect(LEAD_STATUS_LABELS[status]).toBeTruthy();
    }
  });

  it("incluye los ocho estados descritos en el encargo", () => {
    expect(LEAD_STATUSES).toHaveLength(8);
    expect(LEAD_STATUSES).toContain("NUEVO");
    expect(LEAD_STATUSES).toContain("GANADO");
    expect(LEAD_STATUSES).toContain("PERDIDO");
    expect(LEAD_STATUSES).toContain("ARCHIVADO");
  });
});
