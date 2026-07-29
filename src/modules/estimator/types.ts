export const ESTIMATOR_CITIES = [
  "barcelona",
  "madrid",
  "costa-brava",
  "maresme",
  "sitges",
  "ibiza",
  "mallorca",
  "marbella",
  "otra",
] as const;
export type EstimatorCity = (typeof ESTIMATOR_CITIES)[number];

export const PROPERTY_TYPES = [
  "piso",
  "atico",
  "casa-unifamiliar",
  "villa",
  "oficina",
  "hotel-alojamiento",
] as const;
export type EstimatorPropertyType = (typeof PROPERTY_TYPES)[number];

export const CURRENT_CONDITIONS = [
  "buen-estado",
  "necesita-actualizacion",
  "necesita-reforma-profunda",
  "obra-nueva-o-ruina",
] as const;
export type CurrentCondition = (typeof CURRENT_CONDITIONS)[number];

export const FINISH_QUALITIES = ["media", "alta", "lujo"] as const;
export type FinishQuality = (typeof FINISH_QUALITIES)[number];

export const INTERVENTION_LEVELS = [
  "parcial",
  "integral",
  "integral-con-estructura",
] as const;
export type InterventionLevel = (typeof INTERVENTION_LEVELS)[number];

export const ESTIMATOR_SERVICES = [
  "arquitectura",
  "interiorismo",
  "reforma",
  "llave-en-mano",
  "sostenible",
] as const;
export type EstimatorService = (typeof ESTIMATOR_SERVICES)[number];

export const COMPLEXITY_LEVELS = ["baja", "media", "alta"] as const;
export type ComplexityLevel = (typeof COMPLEXITY_LEVELS)[number];

export const URGENCY_LEVELS = ["normal", "urgente"] as const;
export type UrgencyLevel = (typeof URGENCY_LEVELS)[number];

export interface EstimatorInput {
  city: EstimatorCity;
  propertyType: EstimatorPropertyType;
  surface: number;
  currentCondition: CurrentCondition;
  finishQuality: FinishQuality;
  interventionLevel: InterventionLevel;
  services: EstimatorService[];
  furnitureIncluded: boolean;
  complexity: ComplexityLevel;
  urgency: UrgencyLevel;
  energyEfficiency: boolean;
}

export interface EstimatorRange {
  min: number;
  max: number;
}

export interface EstimatorResult {
  constructionCost: EstimatorRange;
  professionalFees: EstimatorRange;
  furnitureCost: EstimatorRange | null;
  contingencyReserve: EstimatorRange;
  totalInvestment: EstimatorRange;
  durationMonths: EstimatorRange;
  recommendedNextStep: "consulta-inicial" | "cuestionario-proyecto";
  appliedFactors: string[];
}
