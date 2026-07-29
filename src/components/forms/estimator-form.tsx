"use client";

import { useState } from "react";
import { calculateEstimate } from "@/modules/estimator/calculator";
import type { EstimatorInput, EstimatorResult, EstimatorService } from "@/modules/estimator/types";
import {
  ESTIMATOR_CITIES,
  PROPERTY_TYPES,
  CURRENT_CONDITIONS,
  FINISH_QUALITIES,
  INTERVENTION_LEVELS,
  ESTIMATOR_SERVICES,
  COMPLEXITY_LEVELS,
  URGENCY_LEVELS,
} from "@/modules/estimator/types";
import {
  CITY_LABELS,
  PROPERTY_TYPE_LABELS,
  CONDITION_LABELS,
  FINISH_QUALITY_LABELS,
  INTERVENTION_LABELS,
  SERVICE_LABELS,
  COMPLEXITY_LABELS,
  URGENCY_LABELS,
} from "@/modules/estimator/labels";
import { Field, inputClasses } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { formatCurrencyEUR } from "@/lib/utils";
import { trackEvent } from "@/modules/analytics/client";

const defaultInput: EstimatorInput = {
  city: "barcelona",
  propertyType: "piso",
  surface: 100,
  currentCondition: "necesita-actualizacion",
  finishQuality: "alta",
  interventionLevel: "integral",
  services: ["reforma"],
  furnitureIncluded: false,
  complexity: "media",
  urgency: "normal",
  energyEfficiency: false,
};

export function EstimatorForm() {
  const [input, setInput] = useState<EstimatorInput>(defaultInput);
  const [result, setResult] = useState<EstimatorResult | null>(null);
  const [email, setEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");

  function toggleService(service: EstimatorService) {
    setInput((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  }

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    const calculated = calculateEstimate(input);
    setResult(calculated);
    trackEvent("estimate_complete", { city: input.city, interventionLevel: input.interventionLevel });
  }

  async function handleSendEmail() {
    if (!email || !result) return;
    setEmailStatus("loading");
    try {
      const res = await fetch("/api/estimates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, email, saveResult: true }),
      });
      if (!res.ok) throw new Error("failed");
      setEmailStatus("sent");
    } catch {
      setEmailStatus("error");
    }
  }

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
      <form onSubmit={handleCalculate} className="flex flex-col gap-6 print:hidden">
        <div className="grid grid-cols-2 gap-4">
          <Field label="Ciudad o zona" htmlFor="e-city">
            <select
              id="e-city"
              className={inputClasses}
              value={input.city}
              onChange={(e) => setInput((v) => ({ ...v, city: e.target.value as EstimatorInput["city"] }))}
            >
              {ESTIMATOR_CITIES.map((c) => (
                <option key={c} value={c}>
                  {CITY_LABELS[c]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Tipo de inmueble" htmlFor="e-type">
            <select
              id="e-type"
              className={inputClasses}
              value={input.propertyType}
              onChange={(e) =>
                setInput((v) => ({ ...v, propertyType: e.target.value as EstimatorInput["propertyType"] }))
              }
            >
              {PROPERTY_TYPES.map((p) => (
                <option key={p} value={p}>
                  {PROPERTY_TYPE_LABELS[p]}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Superficie aproximada (m²)" htmlFor="e-surface">
          <input
            id="e-surface"
            type="number"
            min={20}
            max={2000}
            className={inputClasses}
            value={input.surface}
            onChange={(e) => setInput((v) => ({ ...v, surface: Number(e.target.value) }))}
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Estado actual" htmlFor="e-condition">
            <select
              id="e-condition"
              className={inputClasses}
              value={input.currentCondition}
              onChange={(e) =>
                setInput((v) => ({ ...v, currentCondition: e.target.value as EstimatorInput["currentCondition"] }))
              }
            >
              {CURRENT_CONDITIONS.map((c) => (
                <option key={c} value={c}>
                  {CONDITION_LABELS[c]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Calidad de acabados" htmlFor="e-finish">
            <select
              id="e-finish"
              className={inputClasses}
              value={input.finishQuality}
              onChange={(e) =>
                setInput((v) => ({ ...v, finishQuality: e.target.value as EstimatorInput["finishQuality"] }))
              }
            >
              {FINISH_QUALITIES.map((f) => (
                <option key={f} value={f}>
                  {FINISH_QUALITY_LABELS[f]}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Nivel de intervención" htmlFor="e-intervention">
          <select
            id="e-intervention"
            className={inputClasses}
            value={input.interventionLevel}
            onChange={(e) =>
              setInput((v) => ({ ...v, interventionLevel: e.target.value as EstimatorInput["interventionLevel"] }))
            }
          >
            {INTERVENTION_LEVELS.map((i) => (
              <option key={i} value={i}>
                {INTERVENTION_LABELS[i]}
              </option>
            ))}
          </select>
        </Field>

        <fieldset>
          <legend className="text-sm font-medium">Servicios requeridos</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {ESTIMATOR_SERVICES.map((s) => (
              <label key={s} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={input.services.includes(s)}
                  onChange={() => toggleService(s)}
                  className="h-4 w-4"
                />
                {SERVICE_LABELS[s]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Complejidad técnica" htmlFor="e-complexity">
            <select
              id="e-complexity"
              className={inputClasses}
              value={input.complexity}
              onChange={(e) => setInput((v) => ({ ...v, complexity: e.target.value as EstimatorInput["complexity"] }))}
            >
              {COMPLEXITY_LEVELS.map((c) => (
                <option key={c} value={c}>
                  {COMPLEXITY_LABELS[c]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Urgencia" htmlFor="e-urgency">
            <select
              id="e-urgency"
              className={inputClasses}
              value={input.urgency}
              onChange={(e) => setInput((v) => ({ ...v, urgency: e.target.value as EstimatorInput["urgency"] }))}
            >
              {URGENCY_LEVELS.map((u) => (
                <option key={u} value={u}>
                  {URGENCY_LABELS[u]}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={input.furnitureIncluded}
              onChange={(e) => setInput((v) => ({ ...v, furnitureIncluded: e.target.checked }))}
              className="h-4 w-4"
            />
            Incluir mobiliario en la estimación
          </label>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={input.energyEfficiency}
              onChange={(e) => setInput((v) => ({ ...v, energyEfficiency: e.target.checked }))}
              className="h-4 w-4"
            />
            Priorizar eficiencia energética
          </label>
        </div>

        <Button type="submit" variant="terracotta" className="self-start">
          Calcular inversión orientativa
        </Button>
      </form>

      <div className="print:col-span-2" id="estimator-result">
        {!result ? (
          <div className="flex h-full flex-col items-center justify-center rounded-sm border border-dashed border-border p-12 text-center text-text-muted">
            <p>Completa el formulario y pulsa &ldquo;Calcular&rdquo; para ver tu rango orientativo.</p>
          </div>
        ) : (
          <div className="rounded-sm border border-border p-8">
            <p className="text-xs font-medium uppercase tracking-widest text-terracotta-deep">
              Resultado orientativo
            </p>
            <dl className="mt-6 flex flex-col gap-5">
              <ResultRow label="Coste de obra" range={result.constructionCost} />
              <ResultRow label="Honorarios profesionales" range={result.professionalFees} />
              {result.furnitureCost ? (
                <ResultRow label="Mobiliario estimado" range={result.furnitureCost} />
              ) : null}
              <ResultRow label="Reserva de contingencia recomendada" range={result.contingencyReserve} />
              <div className="border-t border-border pt-4">
                <ResultRow label="Inversión total orientativa" range={result.totalInvestment} emphasis />
              </div>
              <div>
                <dt className="text-sm text-text-muted">Duración aproximada</dt>
                <dd className="mt-1 font-medium">
                  {result.durationMonths.min}–{result.durationMonths.max} meses
                </dd>
              </div>
            </dl>

            {result.appliedFactors.length > 0 ? (
              <ul className="mt-6 flex flex-col gap-1 text-xs text-text-muted">
                {result.appliedFactors.map((f) => (
                  <li key={f}>· {f}</li>
                ))}
              </ul>
            ) : null}

            <p className="mt-6 text-xs text-text-muted">
              La estimación no constituye un presupuesto ni una oferta contractual. Cada
              proyecto requiere un estudio personalizado.
            </p>

            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6 print:hidden">
              <Button
                href={
                  result.recommendedNextStep === "cuestionario-proyecto"
                    ? "/cuestionario"
                    : "/consulta"
                }
                variant="terracotta"
              >
                {result.recommendedNextStep === "cuestionario-proyecto"
                  ? "Continuar con el cuestionario completo"
                  : "Reservar una consulta inicial"}
              </Button>

              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClasses}
                />
                <Button type="button" variant="secondary" onClick={handleSendEmail} disabled={emailStatus === "loading"}>
                  Enviar por correo
                </Button>
              </div>
              {emailStatus === "sent" ? (
                <p className="text-xs text-terracotta-deep">Te hemos enviado el resultado por correo.</p>
              ) : null}
              {emailStatus === "error" ? (
                <p className="text-xs text-terracotta-deep">No se ha podido enviar. Inténtalo de nuevo.</p>
              ) : null}

              <Button type="button" variant="ghost" onClick={() => window.print()}>
                Generar resumen imprimible
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ResultRow({
  label,
  range,
  emphasis,
}: {
  label: string;
  range: { min: number; max: number };
  emphasis?: boolean;
}) {
  return (
    <div>
      <dt className="text-sm text-text-muted">{label}</dt>
      <dd className={emphasis ? "mt-1 font-serif text-2xl" : "mt-1 font-medium"}>
        {formatCurrencyEUR(range.min)} – {formatCurrencyEUR(range.max)}
      </dd>
    </div>
  );
}
