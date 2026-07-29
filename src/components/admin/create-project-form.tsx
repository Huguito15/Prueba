"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Field, inputClasses } from "@/components/forms/field";
import { Button } from "@/components/ui/button";

export function CreateProjectForm({
  clients,
  managers,
}: {
  clients: { id: string; name: string }[];
  managers: { id: string; name: string }[];
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    slug: "",
    clientId: clients[0]?.id ?? "",
    managerId: "",
    location: "",
    serviceType: "Reforma integral",
    approvedBudget: "",
    startDate: "",
    targetEndDate: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const body = await res.json();
    setSaving(false);
    if (!res.ok) {
      setError(body.error ?? "No se ha podido crear el proyecto.");
      return;
    }
    router.push(`/admin/proyectos/${body.project.id}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-xl">
      <Field label="Nombre del proyecto" htmlFor="p-name" required>
        <input
          id="p-name"
          required
          className={inputClasses}
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
      </Field>
      <Field label="Identificador (slug)" htmlFor="p-slug" required hint="minúsculas y guiones, ej. reforma-atico-balmes">
        <input
          id="p-slug"
          required
          className={inputClasses}
          value={form.slug}
          onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
        />
      </Field>
      <Field label="Cliente" htmlFor="p-client" required>
        <select
          id="p-client"
          className={inputClasses}
          value={form.clientId}
          onChange={(e) => setForm((f) => ({ ...f, clientId: e.target.value }))}
        >
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Responsable" htmlFor="p-manager" hint="Opcional">
        <select
          id="p-manager"
          className={inputClasses}
          value={form.managerId}
          onChange={(e) => setForm((f) => ({ ...f, managerId: e.target.value }))}
        >
          <option value="">Sin asignar</option>
          {managers.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Ubicación" htmlFor="p-location" required>
        <input
          id="p-location"
          required
          className={inputClasses}
          value={form.location}
          onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
        />
      </Field>
      <Field label="Tipo de servicio" htmlFor="p-service" required>
        <input
          id="p-service"
          required
          className={inputClasses}
          value={form.serviceType}
          onChange={(e) => setForm((f) => ({ ...f, serviceType: e.target.value }))}
        />
      </Field>
      <div className="grid grid-cols-3 gap-4">
        <Field label="Presupuesto (€)" htmlFor="p-budget" hint="Opcional">
          <input
            id="p-budget"
            type="number"
            className={inputClasses}
            value={form.approvedBudget}
            onChange={(e) => setForm((f) => ({ ...f, approvedBudget: e.target.value }))}
          />
        </Field>
        <Field label="Inicio" htmlFor="p-start" hint="Opcional">
          <input
            id="p-start"
            type="date"
            className={inputClasses}
            value={form.startDate}
            onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
          />
        </Field>
        <Field label="Entrega prevista" htmlFor="p-end" hint="Opcional">
          <input
            id="p-end"
            type="date"
            className={inputClasses}
            value={form.targetEndDate}
            onChange={(e) => setForm((f) => ({ ...f, targetEndDate: e.target.value }))}
          />
        </Field>
      </div>
      {error ? (
        <p role="alert" className="text-sm text-terracotta-deep">
          {error}
        </p>
      ) : null}
      <Button type="submit" variant="terracotta" disabled={saving} className="self-start">
        {saving ? "Creando…" : "Crear proyecto"}
      </Button>
    </form>
  );
}
