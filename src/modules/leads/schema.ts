import { z } from "zod";
import {
  PROJECT_TYPES,
  PROPERTY_STAGES,
  PROPERTY_TYPES_LEAD,
  CURRENT_CONDITIONS_LEAD,
  MAIN_USES,
  BUDGET_RANGES,
  TIMELINES,
  PREFERRED_CONTACTS,
  BEST_TIMES,
  REFERRAL_SOURCES,
  PREFERRED_LANGUAGES,
} from "./constants";

function values<T extends { value: string }>(arr: readonly T[]) {
  return arr.map((v) => v.value) as [string, ...string[]];
}

export const step1Schema = z.object({
  projectType: z.enum(values(PROJECT_TYPES)),
});

export const step2Schema = z.object({
  propertyStage: z.enum(values(PROPERTY_STAGES)),
});

export const step3Schema = z.object({
  country: z.string().min(2, "Indica el país"),
  province: z.string().min(2, "Indica la provincia"),
  city: z.string().min(2, "Indica la ciudad"),
  postalCode: z.string().min(3, "Indica el código postal"),
  address: z.string().optional(),
});

export const step4Schema = z.object({
  propertyType: z.enum(values(PROPERTY_TYPES_LEAD)),
  surfaceApprox: z.coerce.number().min(10).max(5000).optional(),
  currentCondition: z.enum(values(CURRENT_CONDITIONS_LEAD)),
  rooms: z.coerce.number().min(0).max(50).optional(),
  isProtected: z.boolean().default(false),
  mainUse: z.enum(values(MAIN_USES)),
});

export const step5Schema = z.object({
  budgetRange: z.enum(values(BUDGET_RANGES)),
});

export const step6Schema = z.object({
  timeline: z.enum(values(TIMELINES)),
});

export const step7Schema = z.object({
  needsDescription: z
    .string()
    .min(20, "Cuéntanos con un poco más de detalle qué te gustaría conseguir")
    .max(4000),
});

export const step8Schema = z.object({
  fileIds: z.array(z.string()).max(8).default([]),
});

export const step9Schema = z.object({
  firstName: z.string().min(2, "Indica tu nombre"),
  lastName: z.string().min(2, "Indica tus apellidos"),
  email: z.string().email("Indica un correo válido"),
  phone: z.string().min(6, "Indica un teléfono de contacto"),
  preferredLanguage: z.enum(values(PREFERRED_LANGUAGES)),
  preferredContact: z.enum(values(PREFERRED_CONTACTS)),
  bestTime: z.enum(values(BEST_TIMES)).optional(),
  source: z.enum(values(REFERRAL_SOURCES)),
});

export const step10Schema = z.object({
  privacyAccepted: z.literal(true, {
    errorMap: () => ({ message: "Debes aceptar la política de privacidad" }),
  }),
  newsletterOptIn: z.boolean().default(false),
  // honeypot: debe llegar vacío. Un bot que rellene este campo será descartado.
  website: z.string().max(0).optional().or(z.literal("")),
});

export const leadFormSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .merge(step4Schema)
  .merge(step5Schema)
  .merge(step6Schema)
  .merge(step7Schema)
  .merge(step8Schema)
  .merge(step9Schema)
  .merge(step10Schema);

export type LeadFormValues = z.input<typeof leadFormSchema>;

export const stepSchemas = [
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
  step5Schema,
  step6Schema,
  step7Schema,
  step8Schema,
  step9Schema,
  step10Schema,
] as const;
