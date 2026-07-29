"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export function ManageAppointment({
  token,
  status,
}: {
  token: string;
  status: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"idle" | "reschedule">("idle");
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");

  async function handleCancel() {
    if (!window.confirm("¿Seguro que quieres cancelar esta consulta?")) return;
    setLoading(true);
    setError(null);
    const res = await fetch(`/api/bookings/manage/${token}/cancel`, { method: "POST" });
    setLoading(false);
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? "No se ha podido cancelar la cita.");
      return;
    }
    router.refresh();
  }

  async function handleReschedule(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch(`/api/bookings/manage/${token}/reschedule`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: newDate, time: newTime }),
    });
    setLoading(false);
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? "No se ha podido reprogramar la cita.");
      return;
    }
    setMode("idle");
    router.refresh();
  }

  if (status === "CANCELLED") {
    return <p className="text-sm text-text-muted">Esta cita ya ha sido cancelada.</p>;
  }

  return (
    <div>
      {error ? (
        <p role="alert" className="mb-4 text-sm text-terracotta-deep">
          {error}
        </p>
      ) : null}

      {mode === "idle" ? (
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setMode("reschedule")} disabled={loading}>
            Reprogramar
          </Button>
          <Button variant="ghost" onClick={handleCancel} disabled={loading}>
            Cancelar cita
          </Button>
        </div>
      ) : (
        <form onSubmit={handleReschedule} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-sm">
              Nueva fecha
              <input
                type="date"
                required
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="min-h-11 rounded-sm border border-border px-3"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              Nueva hora
              <input
                type="time"
                required
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="min-h-11 rounded-sm border border-border px-3"
              />
            </label>
          </div>
          <div className="flex gap-3">
            <Button type="submit" disabled={loading}>
              {loading ? "Guardando…" : "Confirmar nueva fecha"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => setMode("idle")}>
              Cancelar cambio
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
