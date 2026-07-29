"use client";

import { useEffect, useState } from "react";
import { readConsent, writeConsent, type CookieConsent } from "@/modules/analytics/consent";
import { Button } from "@/components/ui/button";

export function CookiePreferencesManager() {
  const [consent, setConsent] = useState<CookieConsent | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setConsent(readConsent());
  }, []);

  if (!consent) return null;

  function handleSave() {
    if (!consent) return;
    writeConsent({ necessary: true, analytics: consent.analytics, marketing: consent.marketing });
    setSaved(true);
  }

  return (
    <div className="mt-8 flex flex-col gap-4 rounded-sm border border-border p-6">
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" checked disabled className="mt-1" />
        <span>
          <strong>Necesarias</strong> — siempre activas, imprescindibles para el funcionamiento del sitio.
        </span>
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input
          type="checkbox"
          checked={consent.analytics}
          onChange={(e) => setConsent({ ...consent, analytics: e.target.checked })}
          className="mt-1"
        />
        <span>
          <strong>Analíticas</strong> — nos ayudan a entender cómo se usa el sitio.
        </span>
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input
          type="checkbox"
          checked={consent.marketing}
          onChange={(e) => setConsent({ ...consent, marketing: e.target.checked })}
          className="mt-1"
        />
        <span>
          <strong>Marketing</strong> — permiten mostrar contenido relevante en otros canales.
        </span>
      </label>
      <div className="flex items-center gap-4">
        <Button onClick={handleSave} size="sm">
          Guardar preferencias
        </Button>
        {saved ? <span className="text-xs text-terracotta-deep">Preferencias guardadas.</span> : null}
      </div>
    </div>
  );
}
