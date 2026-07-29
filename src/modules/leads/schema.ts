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

/**
 * Un <input type="number"> vacío llega como "" a través de React Hook
 * Form, no como undefined. z.coerce.number() convertiría "" en 0 antes
 * de que .optional() pudiera actuar, rechazando un campo opcional
 * simplemente por dejarlo en blanco. Este helper normaliza "" a
 * undefined antes de coaccionar a número.
 */
function optionalNumber(schema: z.ZodNumber) {
  return z.preprocess(
    (val) => (val === "" || val === null || val === undefined ? undefined : val),
    schema.optional()
  );
}

/**
 * Un <select> opcional sin selección envía "" (la opción vacía por
 * defecto), no undefined. z.enum(...).optional() solo acepta undefined
 * o uno de los valores del enum, así que "" lo rechazaría por error.
 */
function optionalEnum<T extends [string, ...string[]]>(enumValues: T) {
  return z.preprocess(
    (val) => (val === "" || val === null || val === undefined ? undefined : val),
    z.enum(enumValues).optional()
  );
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
  surfaceApprox: optionalNumber(z.coerce.number().min(10).max(5000)),
  currentCondition: z.enum(values(CURRENT_CONDITIONS_LEAD)),
  rooms: optionalNumber(z.coerce.number().min(0).max(50)),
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
  bestTime: optionalEnum(values(BEST_TIMES)),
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
