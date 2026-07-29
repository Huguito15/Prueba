import { describe, expect, it } from "vitest";
import { leadFormSchema, step9Schema, step10Schema } from "@/modules/leads/schema";

const validLead = {
  projectType: "reforma-integral",
  propertyStage: "tengo-propiedad",
  country: "España",
  province: "Barcelona",
  city: "Barcelona",
  postalCode: "08001",
  propertyType: "piso",
  currentCondition: "necesita-actualizacion",
  isProtected: false,
  mainUse: "residencia-habitual",
  budgetRange: "100000-200000",
  timeline: "3-6-meses",
  needsDescription: "Queremos abrir la cocina al salón y mejorar la iluminación natural.",
  fileIds: [],
  firstName: "Ana",
  lastName: "García",
  email: "ana@example.com",
  phone: "600111222",
  preferredLanguage: "es",
  preferredContact: "email",
  source: "buscador",
  privacyAccepted: true,
  newsletterOptIn: false,
  website: "",
};

describe("leadFormSchema", () => {
  it("acepta una solicitud completa y válida", () => {
    const result = leadFormSchema.safeParse(validLead);
    expect(result.success).toBe(true);
  });

  it("rechaza un correo electrónico no válido", () => {
    const result = leadFormSchema.safeParse({ ...validLead, email: "no-es-un-correo" });
    expect(result.success).toBe(false);
  });

  it("rechaza una descripción de necesidades demasiado corta", () => {
    const result = leadFormSchema.safeParse({ ...validLead, needsDescription: "Reforma" });
    expect(result.success).toBe(false);
  });

  it("rechaza un tipo de proyecto fuera de la lista permitida", () => {
    const result = leadFormSchema.safeParse({ ...validLead, projectType: "no-existe" });
    expect(result.success).toBe(false);
  });

  it("exige que se acepte la política de privacidad", () => {
    const result = step10Schema.safeParse({ privacyAccepted: false, newsletterOptIn: false, website: "" });
    expect(result.success).toBe(false);
  });

  it("el campo honeypot solo admite una cadena vacía", () => {
    const result = leadFormSchema.safeParse({ ...validLead, website: "http://spam.example" });
    expect(result.success).toBe(false);
  });

  it("valida correctamente los datos de contacto del paso 9 de forma aislada", () => {
    const result = step9Schema.safeParse({
      firstName: "Ana",
      lastName: "García",
      email: "ana@example.com",
      phone: "600111222",
      preferredLanguage: "es",
      preferredContact: "email",
      source: "buscador",
    });
    expect(result.success).toBe(true);
  });
});
