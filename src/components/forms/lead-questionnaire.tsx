"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, Link } from "@/i18n/navigation";
import { z } from "zod";
import {
  leadFormSchema,
  stepSchemas,
  type LeadFormValues,
} from "@/modules/leads/schema";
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
} from "@/modules/leads/constants";
import { Field, inputClasses } from "@/components/forms/field";
import { RadioCardGroup } from "@/components/forms/radio-card-group";
import { StepProgress } from "@/components/forms/step-progress";
import { FileUploader, type UploadedFileRef } from "@/components/forms/file-uploader";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/modules/analytics/client";

const DRAFT_KEY = "aurea-lead-draft";
const TOTAL_STEPS = 10;

const stepFieldNames: (keyof LeadFormValues)[][] = [
  ["projectType"],
  ["propertyStage"],
  ["country", "province", "city", "postalCode", "address"],
  ["propertyType", "surfaceApprox", "currentCondition", "rooms", "isProtected", "mainUse"],
  ["budgetRange"],
  ["timeline"],
  ["needsDescription"],
  ["fileIds"],
  [
    "firstName",
    "lastName",
    "email",
    "phone",
    "preferredLanguage",
    "preferredContact",
    "bestTime",
    "source",
  ],
  ["privacyAccepted", "newsletterOptIn", "website"],
];

const defaultValues: Partial<LeadFormValues> = {
  isProtected: false,
  newsletterOptIn: false,
  fileIds: [],
  website: "",
};

export function LeadQuestionnaire() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFileRef[]>([]);
  const [started, setStarted] = useState(false);

  const {
    register,
    watch,
    setValue,
    trigger,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues,
    mode: "onChange",
  });

  const values = watch();

  useEffect(() => {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (raw) {
      try {
        const draft = JSON.parse(raw);
        Object.entries(draft).forEach(([key, value]) => {
          setValue(key as keyof LeadFormValues, value as never);
        });
      } catch {
        // borrador corrupto: se ignora
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!started) {
      trackEvent("form_start", { form: "lead_questionnaire" });
      setStarted(true);
    }
    const timeout = setTimeout(() => {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
    }, 400);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(values)]);

  useEffect(() => {
    function handleUnload() {
      trackEvent("form_abandon", { form: "lead_questionnaire", step });
    }
    window.addEventListener("beforeunload", handleUnload);
    return () => window.removeEventListener("beforeunload", handleUnload);
  }, [step]);

  const currentSchema = stepSchemas[step];
  type CurrentStepKeys = keyof z.infer<typeof currentSchema>;

  async function goNext() {
    const fields = stepFieldNames[step] as (keyof LeadFormValues)[];
    const valid = await trigger(fields as CurrentStepKeys[] & (keyof LeadFormValues)[]);
    if (!valid) return;
    trackEvent("form_step_complete", { form: "lead_questionnaire", step });
    setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 0));
  }

  const onSubmit = handleSubmit(async (data) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (!res.ok) {
        setSubmitError(body.error ?? "No se ha podido enviar el formulario.");
        setSubmitting(false);
        return;
      }
      trackEvent("form_submit", { form: "lead_questionnaire" });
      window.localStorage.removeItem(DRAFT_KEY);
      router.push(`/gracias?ref=${encodeURIComponent(body.reference)}`);
    } catch {
      setSubmitError("No se ha podido enviar el formulario. Comprueba tu conexión.");
      setSubmitting(false);
    }
  });

  const stepTitle = useMemo(
    () =>
      [
        "¿Qué tipo de proyecto tienes en mente?",
        "¿En qué punto está la propiedad?",
        "¿Dónde se encuentra?",
        "Cuéntanos sus características",
        "¿Qué rango de inversión manejas?",
        "¿Cuál es tu calendario?",
        "¿Qué te gustaría cambiar?",
        "Fotografías, planos o inspiración",
        "Tus datos de contacto",
        "Últimos detalles",
      ][step],
    [step]
  );

  return (
    <div className="mx-auto max-w-2xl">
      <StepProgress
        current={step + 1}
        total={TOTAL_STEPS}
        label={`Paso ${step + 1} de ${TOTAL_STEPS}`}
      />
      <h1 className="text-2xl">{stepTitle}</h1>
      <p className="mt-2 text-sm text-text-muted">
        No necesitas tener todas las decisiones tomadas.
      </p>

      <form onSubmit={onSubmit} className="mt-8" noValidate>
        {step === 0 ? (
          <RadioCardGroup
            name="projectType"
            options={PROJECT_TYPES}
            value={values.projectType}
            onChange={(v) => setValue("projectType", v as LeadFormValues["projectType"], { shouldValidate: true })}
          />
        ) : null}

        {step === 1 ? (
          <RadioCardGroup
            name="propertyStage"
            options={PROPERTY_STAGES}
            value={values.propertyStage}
            onChange={(v) =>
              setValue("propertyStage", v as LeadFormValues["propertyStage"], { shouldValidate: true })
            }
          />
        ) : null}

        {step === 2 ? (
          <div className="flex flex-col gap-4">
            <Field label="País" htmlFor="country" required error={errors.country?.message}>
              <input id="country" className={inputClasses} {...register("country")} />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Provincia" htmlFor="province" required error={errors.province?.message}>
                <input id="province" className={inputClasses} {...register("province")} />
              </Field>
              <Field label="Ciudad" htmlFor="city" required error={errors.city?.message}>
                <input id="city" className={inputClasses} {...register("city")} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Código postal" htmlFor="postalCode" required error={errors.postalCode?.message}>
                <input id="postalCode" className={inputClasses} {...register("postalCode")} />
              </Field>
              <Field label="Dirección" htmlFor="address" hint="Opcional">
                <input id="address" className={inputClasses} {...register("address")} />
              </Field>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="flex flex-col gap-6">
            <Field label="Tipo de inmueble" htmlFor="propertyType" required error={errors.propertyType?.message}>
              <select id="propertyType" className={inputClasses} {...register("propertyType")}>
                <option value="">Selecciona una opción</option>
                {PROPERTY_TYPES_LEAD.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Superficie aproximada (m²)" htmlFor="surfaceApprox" hint="Opcional">
                <input
                  id="surfaceApprox"
                  type="number"
                  className={inputClasses}
                  {...register("surfaceApprox")}
                />
              </Field>
              <Field label="Número de habitaciones" htmlFor="rooms" hint="Opcional">
                <input id="rooms" type="number" className={inputClasses} {...register("rooms")} />
              </Field>
            </div>
            <Field label="Estado actual" htmlFor="currentCondition" required error={errors.currentCondition?.message}>
              <select id="currentCondition" className={inputClasses} {...register("currentCondition")}>
                <option value="">Selecciona una opción</option>
                {CURRENT_CONDITIONS_LEAD.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Uso principal" htmlFor="mainUse" required error={errors.mainUse?.message}>
              <select id="mainUse" className={inputClasses} {...register("mainUse")}>
                <option value="">Selecciona una opción</option>
                {MAIN_USES.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" className="h-4 w-4" {...register("isProtected")} />
              La propiedad está protegida o catalogada
            </label>
          </div>
        ) : null}

        {step === 4 ? (
          <RadioCardGroup
            name="budgetRange"
            options={BUDGET_RANGES}
            value={values.budgetRange}
            onChange={(v) => setValue("budgetRange", v as LeadFormValues["budgetRange"], { shouldValidate: true })}
            columns={1}
          />
        ) : null}

        {step === 5 ? (
          <RadioCardGroup
            name="timeline"
            options={TIMELINES}
            value={values.timeline}
            onChange={(v) => setValue("timeline", v as LeadFormValues["timeline"], { shouldValidate: true })}
            columns={1}
          />
        ) : null}

        {step === 6 ? (
          <Field
            label="¿Qué te gustaría cambiar y qué resultado esperas conseguir?"
            htmlFor="needsDescription"
            required
            error={errors.needsDescription?.message}
          >
            <textarea
              id="needsDescription"
              rows={6}
              className={inputClasses + " min-h-32 py-3"}
              {...register("needsDescription")}
            />
          </Field>
        ) : null}

        {step === 7 ? (
          <div>
            <FileUploader
              files={uploadedFiles}
              onChange={(files) => {
                setUploadedFiles(files);
                setValue(
                  "fileIds",
                  files.map((f) => f.id),
                  { shouldValidate: true }
                );
              }}
            />
            <p className="mt-4 text-xs text-text-muted">
              Tus archivos se utilizarán únicamente para estudiar tu solicitud.
            </p>
          </div>
        ) : null}

        {step === 8 ? (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Nombre" htmlFor="firstName" required error={errors.firstName?.message}>
                <input id="firstName" className={inputClasses} {...register("firstName")} />
              </Field>
              <Field label="Apellidos" htmlFor="lastName" required error={errors.lastName?.message}>
                <input id="lastName" className={inputClasses} {...register("lastName")} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Correo electrónico" htmlFor="email" required error={errors.email?.message}>
                <input id="email" type="email" className={inputClasses} {...register("email")} />
              </Field>
              <Field label="Teléfono" htmlFor="phone" required error={errors.phone?.message}>
                <input id="phone" type="tel" className={inputClasses} {...register("phone")} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Idioma preferido" htmlFor="preferredLanguage" required error={errors.preferredLanguage?.message}>
                <select id="preferredLanguage" className={inputClasses} {...register("preferredLanguage")}>
                  <option value="">Selecciona</option>
                  {PREFERRED_LANGUAGES.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Medio preferido de contacto" htmlFor="preferredContact" required error={errors.preferredContact?.message}>
                <select id="preferredContact" className={inputClasses} {...register("preferredContact")}>
                  <option value="">Selecciona</option>
                  {PREFERRED_CONTACTS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Mejor horario" htmlFor="bestTime" hint="Opcional">
                <select id="bestTime" className={inputClasses} {...register("bestTime")}>
                  <option value="">Indiferente</option>
                  {BEST_TIMES.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="¿Cómo conociste el estudio?" htmlFor="source" required error={errors.source?.message}>
                <select id="source" className={inputClasses} {...register("source")}>
                  <option value="">Selecciona</option>
                  {REFERRAL_SOURCES.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </div>
        ) : null}

        {step === 9 ? (
          <div className="flex flex-col gap-4">
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" className="mt-1 h-4 w-4" {...register("privacyAccepted")} />
              <span>
                He leído y acepto la{" "}
                <Link href="/privacidad" className="underline" target="_blank" rel="noreferrer">
                  política de privacidad
                </Link>{" "}
                y doy mi consentimiento para ser contactado sobre mi solicitud.
              </span>
            </label>
            {errors.privacyAccepted ? (
              <p role="alert" className="text-xs text-terracotta-deep">
                {errors.privacyAccepted.message as string}
              </p>
            ) : null}
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" className="mt-1 h-4 w-4" {...register("newsletterOptIn")} />
              <span>Quiero recibir el boletín de AUREA Habitat (opcional).</span>
            </label>
            {/* Honeypot: oculto para personas, visible para bots */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="sr-only"
              aria-hidden="true"
              {...register("website")}
            />
          </div>
        ) : null}

        {submitError ? (
          <p role="alert" className="mt-6 text-sm text-terracotta-deep">
            {submitError}
          </p>
        ) : null}

        <div className="mt-10 flex items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            onClick={goBack}
            disabled={step === 0}
          >
            Atrás
          </Button>
          {step < TOTAL_STEPS - 1 ? (
            <Button type="button" onClick={goNext}>
              Continuar
            </Button>
          ) : (
            <Button type="submit" variant="terracotta" disabled={submitting}>
              {submitting ? "Enviando…" : "Enviar solicitud"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
