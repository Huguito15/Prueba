"use client";

import { useEffect, useState } from "react";
import { consultationTypes } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { Field, inputClasses } from "@/components/forms/field";
import { formatDate, formatCurrencyEUR } from "@/lib/utils";
import { trackEvent } from "@/modules/analytics/client";
import { isStripeConfiguredClient } from "@/modules/payments/client-flag";
import { CheckCircle2 } from "lucide-react";

type Step = "type" | "date" | "contact" | "payment" | "confirmed";

export function BookingWizard() {
  const [step, setStep] = useState<Step>("type");
  const [consultType, setConsultType] = useState<string | null>(null);
  const [slots, setSlots] = useState<Record<string, string[]>>({});
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [contact, setContact] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [manageToken, setManageToken] = useState<string | null>(null);
  const [started, setStarted] = useState(false);

  const consultation = consultationTypes.find((c) => c.slug === consultType);

  useEffect(() => {
    if (!started) {
      trackEvent("booking_start");
      setStarted(true);
    }
  }, [started]);

  async function loadSlots(type: string) {
    setLoadingSlots(true);
    setError(null);
    try {
      const res = await fetch(`/api/availability?consultType=${type}`);
      const body = await res.json();
      setSlots(body.slots ?? {});
    } catch {
      setError("No se ha podido cargar la disponibilidad.");
    } finally {
      setLoadingSlots(false);
    }
  }

  async function handleSelectType(slug: string) {
    setConsultType(slug);
    setStep("date");
    await loadSlots(slug);
  }

  async function handleConfirmPayment() {
    if (!consultType || !date || !time) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consultType, date, time, ...contact }),
      });
      const body = await res.json();
      if (!res.ok) {
        setError(body.error ?? "No se ha podido completar la reserva.");
        setSubmitting(false);
        return;
      }
      trackEvent("booking_complete", { consultType });
      setReference(body.reference);
      setManageToken(body.manageToken);
      setStep("confirmed");
    } catch {
      setError("No se ha podido completar la reserva. Comprueba tu conexión.");
    } finally {
      setSubmitting(false);
    }
  }

  const sortedDates = Object.keys(slots).sort();

  if (step === "confirmed") {
    return (
      <div className="rounded-md border border-border bg-background p-8 text-center">
        <CheckCircle2 aria-hidden className="mx-auto h-10 w-10 text-terracotta-deep" />
        <h2 className="mt-4 text-2xl">Consulta confirmada</h2>
        <p className="mt-2 text-sm text-text-muted">
          Referencia <strong className="text-foreground">{reference}</strong>
        </p>
        <p className="mt-4 text-sm text-text-muted">
          Te hemos enviado la confirmación por correo, con un enlace para cancelar o
          reprogramar tu cita si lo necesitas.
        </p>
        {manageToken ? (
          <Button href={`/consulta/gestionar/${manageToken}`} variant="secondary" className="mt-6">
            Gestionar mi cita
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      {step === "type" ? (
        <div>
          <h1 className="text-2xl">Reserva una consulta</h1>
          <p className="mt-2 text-sm text-text-muted">
            Sesión de trabajo de 90 minutos con uno de nuestros arquitectos o interioristas. 290 €, impuestos incluidos.
          </p>
          <div className="mt-8 grid gap-4">
            {consultationTypes.map((c) => (
              <button
                key={c.slug}
                onClick={() => handleSelectType(c.slug)}
                className="flex items-center justify-between rounded-sm border border-border p-5 text-left hover:border-foreground"
              >
                <span>
                  <span className="block font-medium">{c.name}</span>
                  <span className="block text-sm text-text-muted">{c.modality}</span>
                </span>
                <span className="font-serif text-lg">{formatCurrencyEUR(c.price)}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === "date" ? (
        <div>
          <button onClick={() => setStep("type")} className="text-sm text-text-muted underline">
            ← Cambiar tipo de consulta
          </button>
          <h1 className="mt-4 text-2xl">Elige fecha y hora</h1>
          {loadingSlots ? <p className="mt-6 text-sm text-text-muted">Cargando disponibilidad…</p> : null}
          {!loadingSlots && sortedDates.length === 0 ? (
            <p className="mt-6 text-sm text-text-muted">
              No hay huecos disponibles en este momento. Escríbenos directamente a través del formulario de contacto.
            </p>
          ) : null}
          <div className="mt-6 flex flex-col gap-4">
            {sortedDates.slice(0, 10).map((d) => (
              <div key={d}>
                <p className="text-sm font-medium">{formatDate(d)}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {slots[d].map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setDate(d);
                        setTime(t);
                        setStep("contact");
                      }}
                      className="min-h-11 rounded-sm border border-border px-4 text-sm hover:border-foreground"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {step === "contact" ? (
        <div>
          <button onClick={() => setStep("date")} className="text-sm text-text-muted underline">
            ← Cambiar fecha u hora
          </button>
          <h1 className="mt-4 text-2xl">Tus datos</h1>
          <p className="mt-1 text-sm text-text-muted">
            {consultation?.name} · {date ? formatDate(date) : ""} a las {time}
          </p>
          <form
            className="mt-6 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setStep("payment");
            }}
          >
            <div className="grid grid-cols-2 gap-4">
              <Field label="Nombre" htmlFor="b-firstName" required>
                <input
                  id="b-firstName"
                  required
                  className={inputClasses}
                  value={contact.firstName}
                  onChange={(e) => setContact((c) => ({ ...c, firstName: e.target.value }))}
                />
              </Field>
              <Field label="Apellidos" htmlFor="b-lastName" required>
                <input
                  id="b-lastName"
                  required
                  className={inputClasses}
                  value={contact.lastName}
                  onChange={(e) => setContact((c) => ({ ...c, lastName: e.target.value }))}
                />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Correo electrónico" htmlFor="b-email" required>
                <input
                  id="b-email"
                  type="email"
                  required
                  className={inputClasses}
                  value={contact.email}
                  onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                />
              </Field>
              <Field label="Teléfono" htmlFor="b-phone" required>
                <input
                  id="b-phone"
                  type="tel"
                  required
                  className={inputClasses}
                  value={contact.phone}
                  onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
                />
              </Field>
            </div>
            <Field label="Notas para el equipo" htmlFor="b-notes" hint="Opcional">
              <textarea
                id="b-notes"
                rows={3}
                className={inputClasses + " py-3"}
                value={contact.notes}
                onChange={(e) => setContact((c) => ({ ...c, notes: e.target.value }))}
              />
            </Field>
            <Button type="submit" className="mt-2 self-end">
              Continuar al resumen
            </Button>
          </form>
        </div>
      ) : null}

      {step === "payment" ? (
        <div>
          <button onClick={() => setStep("contact")} className="text-sm text-text-muted underline">
            ← Volver a tus datos
          </button>
          <h1 className="mt-4 text-2xl">Resumen y pago</h1>
          <div className="mt-6 rounded-sm border border-border p-5 text-sm">
            <p><strong>{consultation?.name}</strong></p>
            <p className="text-text-muted">{date ? formatDate(date) : ""} a las {time}</p>
            <p className="mt-2">{contact.firstName} {contact.lastName} · {contact.email}</p>
            <p className="mt-4 font-serif text-xl">{formatCurrencyEUR(consultation?.price ?? 0)}</p>
          </div>

          {!isStripeConfiguredClient() ? (
            <div className="mt-6 rounded-sm border border-dashed border-terracotta-deep bg-surface p-5">
              <p className="text-xs font-medium uppercase tracking-widest text-terracotta-deep">
                Modo de demostración
              </p>
              <p className="mt-2 text-sm text-text-muted">
                No hay una pasarela de pago real configurada. Puedes completar el flujo con una tarjeta ficticia:
                no se procesa ni se almacena ningún dato real.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <Field label="Número de tarjeta (ficticio)" htmlFor="fake-card">
                  <input id="fake-card" className={inputClasses} placeholder="4242 4242 4242 4242" disabled />
                </Field>
                <Field label="Caducidad / CVC (ficticio)" htmlFor="fake-cvc">
                  <input id="fake-cvc" className={inputClasses} placeholder="12/30 · 123" disabled />
                </Field>
              </div>
            </div>
          ) : null}

          {error ? (
            <p role="alert" className="mt-4 text-sm text-terracotta-deep">
              {error}
            </p>
          ) : null}

          <Button
            onClick={handleConfirmPayment}
            disabled={submitting}
            variant="terracotta"
            className="mt-6"
          >
            {submitting ? "Confirmando…" : "Confirmar y reservar"}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
