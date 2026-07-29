"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Field, inputClasses } from "@/components/forms/field";
import { Button } from "@/components/ui/button";

export function CreateClientForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const res = await fetch("/api/admin/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const body = await res.json();
    setSaving(false);
    if (!res.ok) {
      setError(body.error ?? "No se ha podido crear el cliente.");
      return;
    }
    setForm({ name: "", email: "", phone: "" });
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
      <Field label="Nombre completo" htmlFor="cl-name" required>
        <input
          id="cl-name"
          required
          className={inputClasses}
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
      </Field>
      <Field label="Correo electrónico" htmlFor="cl-email" required>
        <input
          id="cl-email"
          type="email"
          required
          className={inputClasses}
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
        />
      </Field>
      <Field label="Teléfono" htmlFor="cl-phone" hint="Opcional">
        <input
          id="cl-phone"
          className={inputClasses}
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
        />
      </Field>
      {error ? (
        <p role="alert" className="text-sm text-terracotta-deep">
          {error}
        </p>
      ) : null}
      <Button type="submit" disabled={saving}>
        {saving ? "Creando…" : "Crear cliente"}
      </Button>
    </form>
  );
}
