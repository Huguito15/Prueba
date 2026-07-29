import { z } from "zod";
import {
  ESTIMATOR_CITIES,
  PROPERTY_TYPES,
  CURRENT_CONDITIONS,
  FINISH_QUALITIES,
  INTERVENTION_LEVELS,
  ESTIMATOR_SERVICES,
  COMPLEXITY_LEVELS,
  URGENCY_LEVELS,
} from "./types";

export const estimatorInputSchema = z.object({
  city: z.enum(ESTIMATOR_CITIES),
  propertyType: z.enum(PROPERTY_TYPES),
  surface: z.coerce.number().min(20).max(2000),
  currentCondition: z.enum(CURRENT_CONDITIONS),
  finishQuality: z.enum(FINISH_QUALITIES),
  interventionLevel: z.enum(INTERVENTION_LEVELS),
  services: z.array(z.enum(ESTIMATOR_SERVICES)).min(1),
  furnitureIncluded: z.boolean(),
  complexity: z.enum(COMPLEXITY_LEVELS),
  urgency: z.enum(URGENCY_LEVELS),
  energyEfficiency: z.boolean(),
});

export const estimatorSubmitSchema = estimatorInputSchema.extend({
  email: z.string().email().optional().or(z.literal("")),
  saveResult: z.boolean().default(false),
});

export type EstimatorFormValues = z.infer<typeof estimatorInputSchema>;
