import type {
  EstimatorInput,
  EstimatorResult,
  EstimatorRange,
  EstimatorCity,
  CurrentCondition,
  FinishQuality,
  InterventionLevel,
  ComplexityLevel,
} from "./types";

/**
 * Lógica de cálculo del estimador de inversión.
 *
 * Este módulo es intencionadamente puro (sin efectos secundarios, sin
 * acceso a red o base de datos) para poder probarlo con pruebas unitarias
 * de forma aislada. Todas las cifras son ORIENTATIVAS: nunca deben
 * presentarse como un presupuesto cerrado (ver disclaimer obligatorio en
 * el resultado y en la interfaz).
 *
 * Modelo del cálculo:
 * 1. Se parte de un coste base por m² según el nivel de intervención y la
 *    calidad de acabado elegidos (tabla `BASE_COST_PER_SQM`).
 * 2. Ese coste base se multiplica por factores independientes: zona
 *    geográfica, estado actual del inmueble, complejidad técnica y
 *    urgencia.
 * 3. Los honorarios profesionales se calculan como un porcentaje del
 *    coste de obra, variable según el nivel de intervención (a más
 *    intervención estructural, mayor peso relativo del proyecto técnico).
 * 4. El mobiliario, si se incluye, se estima como un coste por m²
 *    independiente según la calidad de acabado.
 * 5. La reserva de contingencia recomendada es un porcentaje del coste de
 *    obra, mayor cuanto peor es el estado de partida del inmueble.
 */

const BASE_COST_PER_SQM: Record<
  InterventionLevel,
  Record<FinishQuality, EstimatorRange>
> = {
  parcial: {
    media: { min: 450, max: 700 },
    alta: { min: 700, max: 950 },
    lujo: { min: 950, max: 1300 },
  },
  integral: {
    media: { min: 900, max: 1300 },
    alta: { min: 1300, max: 1800 },
    lujo: { min: 1800, max: 2400 },
  },
  "integral-con-estructura": {
    media: { min: 1200, max: 1700 },
    alta: { min: 1700, max: 2300 },
    lujo: { min: 2300, max: 3000 },
  },
};

const CITY_FACTOR: Record<EstimatorCity, number> = {
  barcelona: 1.05,
  madrid: 1.05,
  sitges: 1.1,
  maresme: 1.0,
  "costa-brava": 1.1,
  ibiza: 1.3,
  mallorca: 1.25,
  marbella: 1.25,
  otra: 1.0,
};

const CONDITION_FACTOR: Record<CurrentCondition, number> = {
  "buen-estado": 0.9,
  "necesita-actualizacion": 1.0,
  "necesita-reforma-profunda": 1.15,
  "obra-nueva-o-ruina": 1.05,
};

const COMPLEXITY_FACTOR: Record<ComplexityLevel, number> = {
  baja: 0.95,
  media: 1.0,
  alta: 1.15,
};

const URGENCY_FACTOR = { normal: 1.0, urgente: 1.12 } as const;

const CONTINGENCY_RATE: Record<CurrentCondition, number> = {
  "buen-estado": 0.06,
  "necesita-actualizacion": 0.08,
  "necesita-reforma-profunda": 0.12,
  "obra-nueva-o-ruina": 0.08,
};

const FEES_RATE: Record<InterventionLevel, EstimatorRange> = {
  parcial: { min: 0.08, max: 0.11 },
  integral: { min: 0.1, max: 0.14 },
  "integral-con-estructura": { min: 0.13, max: 0.18 },
};

const FURNITURE_COST_PER_SQM: Record<FinishQuality, EstimatorRange> = {
  media: { min: 250, max: 400 },
  alta: { min: 400, max: 650 },
  lujo: { min: 650, max: 1000 },
};

const DURATION_MONTHS_PER_100SQM: Record<InterventionLevel, EstimatorRange> = {
  parcial: { min: 2, max: 3.5 },
  integral: { min: 4, max: 6 },
  "integral-con-estructura": { min: 6, max: 9 },
};

const MIN_BUDGET_FOR_FULL_QUESTIONNAIRE = 50_000;

function applyFactor(range: EstimatorRange, factor: number): EstimatorRange {
  return { min: range.min * factor, max: range.max * factor };
}

function scaleBySurface(perSqm: EstimatorRange, surface: number): EstimatorRange {
  return { min: perSqm.min * surface, max: perSqm.max * surface };
}

function round(range: EstimatorRange, step: number): EstimatorRange {
  return {
    min: Math.floor(range.min / step) * step,
    max: Math.ceil(range.max / step) * step,
  };
}

export function calculateEstimate(input: EstimatorInput): EstimatorResult {
  const appliedFactors: string[] = [];

  const baseCostPerSqm =
    BASE_COST_PER_SQM[input.interventionLevel][input.finishQuality];

  const cityFactor = CITY_FACTOR[input.city];
  if (cityFactor !== 1) {
    appliedFactors.push(
      cityFactor > 1
        ? `La zona seleccionada tiene un coste de mercado superior a la media (factor x${cityFactor}).`
        : `La zona seleccionada tiene un coste de mercado similar o inferior a la media.`
    );
  }

  const conditionFactor = CONDITION_FACTOR[input.currentCondition];
  if (input.currentCondition !== "necesita-actualizacion") {
    appliedFactors.push(
      `El estado actual del inmueble ajusta el coste base (factor x${conditionFactor}).`
    );
  }

  const complexityFactor = COMPLEXITY_FACTOR[input.complexity];
  if (input.complexity !== "media") {
    appliedFactors.push(
      `La complejidad técnica indicada ajusta el coste base (factor x${complexityFactor}).`
    );
  }

  const urgencyFactor = URGENCY_FACTOR[input.urgency];
  if (input.urgency === "urgente") {
    appliedFactors.push(
      "La urgencia del calendario incrementa el coste estimado por la necesidad de reforzar equipos."
    );
  }

  const totalFactor =
    cityFactor * conditionFactor * complexityFactor * urgencyFactor;

  const adjustedCostPerSqm = applyFactor(baseCostPerSqm, totalFactor);
  const constructionCostRaw = scaleBySurface(adjustedCostPerSqm, input.surface);
  const constructionCost = round(constructionCostRaw, 500);

  const feesRate = FEES_RATE[input.interventionLevel];
  const professionalFees = round(
    {
      min: constructionCost.min * feesRate.min,
      max: constructionCost.max * feesRate.max,
    },
    250
  );

  let furnitureCost: EstimatorRange | null = null;
  if (input.furnitureIncluded) {
    const furniturePerSqm = FURNITURE_COST_PER_SQM[input.finishQuality];
    furnitureCost = round(scaleBySurface(furniturePerSqm, input.surface), 250);
  }

  const contingencyRate = CONTINGENCY_RATE[input.currentCondition];
  const contingencyReserve = round(
    {
      min: constructionCost.min * contingencyRate,
      max: constructionCost.max * contingencyRate,
    },
    250
  );

  const totalInvestment: EstimatorRange = {
    min:
      constructionCost.min +
      professionalFees.min +
      (furnitureCost?.min ?? 0) +
      contingencyReserve.min,
    max:
      constructionCost.max +
      professionalFees.max +
      (furnitureCost?.max ?? 0) +
      contingencyReserve.max,
  };

  const durationPer100 = DURATION_MONTHS_PER_100SQM[input.interventionLevel];
  const surfaceFactor = input.surface / 100;
  const rawDuration: EstimatorRange = {
    min: durationPer100.min * Math.max(surfaceFactor, 0.6),
    max: durationPer100.max * Math.max(surfaceFactor, 0.6),
  };
  const urgencyDurationAdjustment = input.urgency === "urgente" ? 0.85 : 1;
  const durationMonths = {
    min: Math.max(1, Math.round(rawDuration.min * urgencyDurationAdjustment)),
    max: Math.max(2, Math.round(rawDuration.max * urgencyDurationAdjustment)),
  };

  const recommendedNextStep =
    totalInvestment.max >= MIN_BUDGET_FOR_FULL_QUESTIONNAIRE
      ? "cuestionario-proyecto"
      : "consulta-inicial";

  return {
    constructionCost,
    professionalFees,
    furnitureCost,
    contingencyReserve,
    totalInvestment,
    durationMonths,
    recommendedNextStep,
    appliedFactors,
  };
}
