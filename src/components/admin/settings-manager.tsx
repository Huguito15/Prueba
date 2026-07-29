"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { inputClasses } from "@/components/forms/field";

export function SettingsManager({ settings }: { settings: { key: string; value: string }[] }) {
  const router = useRouter();
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!key) return;
    setSaving(true);
    await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
    setSaving(false);
    setKey("");
    setValue("");
    router.refresh();
  }

  async function handleDelete(k: string) {
    await fetch(`/api/admin/settings/${k}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border text-text-muted">
            <th className="py-2 font-medium">Clave</th>
            <th className="py-2 font-medium">Valor</th>
            <th className="py-2 font-medium sr-only">Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {settings.map((s) => (
            <tr key={s.key} className="border-b border-border">
              <td className="py-2 font-mono text-xs">{s.key}</td>
              <td className="py-2">{s.value}</td>
              <td className="py-2 text-right">
                <Button size="sm" variant="ghost" onClick={() => handleDelete(s.key)}>
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-wrap gap-2">
        <input
          placeholder="clave (ej. maintenance_banner)"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          className={inputClasses}
        />
        <input
          placeholder="valor"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={inputClasses + " flex-1"}
        />
        <Button size="sm" type="submit" disabled={saving}>
          Guardar
        </Button>
      </form>
    </div>
  );
}
