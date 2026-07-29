import { describe, expect, it } from "vitest";
import { calculateEstimate } from "@/modules/estimator/calculator";
import type { EstimatorInput } from "@/modules/estimator/types";

const baseInput: EstimatorInput = {
  city: "otra",
  propertyType: "piso",
  surface: 100,
  currentCondition: "necesita-actualizacion",
  finishQuality: "media",
  interventionLevel: "integral",
  services: ["reforma"],
  furnitureIncluded: false,
  complexity: "media",
  urgency: "normal",
  energyEfficiency: false,
};

describe("calculateEstimate", () => {
  it("devuelve un rango de coste de obra coherente (min < max)", () => {
    const result = calculateEstimate(baseInput);
    expect(result.constructionCost.min).toBeLessThan(result.constructionCost.max);
    expect(result.constructionCost.min).toBeGreaterThan(0);
  });

  it("incrementa el coste cuando aumenta la calidad de acabado", () => {
    const media = calculateEstimate(baseInput);
    const lujo = calculateEstimate({ ...baseInput, finishQuality: "lujo" });
    expect(lujo.constructionCost.min).toBeGreaterThan(media.constructionCost.min);
    expect(lujo.constructionCost.max).toBeGreaterThan(media.constructionCost.max);
  });

  it("incrementa el coste cuando la intervención incluye estructura", () => {
    const integral = calculateEstimate(baseInput);
    const estructural = calculateEstimate({
      ...baseInput,
      interventionLevel: "integral-con-estructura",
    });
    expect(estructural.constructionCost.min).toBeGreaterThan(
      integral.constructionCost.min
    );
  });

  it("aplica un factor de zona superior en Ibiza y Marbella", () => {
    const base = calculateEstimate(baseInput);
    const ibiza = calculateEstimate({ ...baseInput, city: "ibiza" });
    const marbella = calculateEstimate({ ...baseInput, city: "marbella" });
    expect(ibiza.constructionCost.max).toBeGreaterThan(base.constructionCost.max);
    expect(marbella.constructionCost.max).toBeGreaterThan(base.constructionCost.max);
  });

  it("escala el coste de forma proporcional a la superficie", () => {
    const small = calculateEstimate({ ...baseInput, surface: 50 });
    const large = calculateEstimate({ ...baseInput, surface: 200 });
    expect(large.constructionCost.min).toBeGreaterThan(small.constructionCost.min * 2);
  });

  it("añade coste de mobiliario únicamente si se solicita", () => {
    const withoutFurniture = calculateEstimate(baseInput);
    const withFurniture = calculateEstimate({
      ...baseInput,
      furnitureIncluded: true,
    });
    expect(withoutFurniture.furnitureCost).toBeNull();
    expect(withFurniture.furnitureCost).not.toBeNull();
    expect(withFurniture.totalInvestment.min).toBeGreaterThan(
      withoutFurniture.totalInvestment.min
    );
  });

  it("aumenta la reserva de contingencia cuanto peor es el estado del inmueble", () => {
    const goodState = calculateEstimate({
      ...baseInput,
      currentCondition: "buen-estado",
    });
    const deepReno = calculateEstimate({
      ...baseInput,
      currentCondition: "necesita-reforma-profunda",
    });
    const goodRate = goodState.contingencyReserve.min / goodState.constructionCost.min;
    const deepRate = deepReno.contingencyReserve.min / deepReno.constructionCost.min;
    expect(deepRate).toBeGreaterThan(goodRate);
  });

  it("reduce la duración estimada cuando el proyecto es urgente", () => {
    const normal = calculateEstimate(baseInput);
    const urgent = calculateEstimate({ ...baseInput, urgency: "urgente" });
    expect(urgent.durationMonths.max).toBeLessThanOrEqual(normal.durationMonths.max);
  });

  it("recomienda el cuestionario completo para inversiones grandes y la consulta inicial para las pequeñas", () => {
    const small = calculateEstimate({
      ...baseInput,
      surface: 30,
      interventionLevel: "parcial",
      finishQuality: "media",
    });
    const large = calculateEstimate({
      ...baseInput,
      surface: 300,
      interventionLevel: "integral-con-estructura",
      finishQuality: "lujo",
    });
    expect(small.recommendedNextStep).toBe("consulta-inicial");
    expect(large.recommendedNextStep).toBe("cuestionario-proyecto");
  });

  it("nunca devuelve un total de inversión negativo o con min > max", () => {
    const result = calculateEstimate(baseInput);
    expect(result.totalInvestment.min).toBeGreaterThan(0);
    expect(result.totalInvestment.min).toBeLessThanOrEqual(result.totalInvestment.max);
  });
});
