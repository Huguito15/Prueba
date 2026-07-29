"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { inputClasses } from "@/components/forms/field";
import { PROJECT_STATUSES, PHASE_STATUSES } from "@/lib/enums";

async function postItem(projectId: string, payload: Record<string, unknown>) {
  return fetch(`/api/admin/projects/${projectId}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function ProjectCoreEditor({
  projectId,
  status,
  progressPercent,
  approvedBudget,
  approvedChanges,
  nextMilestoneNote,
}: {
  projectId: string;
  status: string;
  progressPercent: number;
  approvedBudget: number | null;
  approvedChanges: number;
  nextMilestoneNote: string | null;
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    status,
    progressPercent,
    approvedBudget: approvedBudget ?? 0,
    approvedChanges,
    nextMilestoneNote: nextMilestoneNote ?? "",
  });
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    await fetch(`/api/admin/projects/${projectId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    router.refresh();
  }

  return (
    <div className="grid grid-cols-2 gap-4 rounded-sm border border-border p-4">
      <label className="flex flex-col gap-1 text-xs">
        Estado
        <select
          className={inputClasses}
          value={form.status}
          onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
        >
          {PROJECT_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs">
        Avance (%)
        <input
          type="number"
          min={0}
          max={100}
          className={inputClasses}
          value={form.progressPercent}
          onChange={(e) => setForm((f) => ({ ...f, progressPercent: Number(e.target.value) }))}
        />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        Presupuesto aprobado (€)
        <input
          type="number"
          className={inputClasses}
          value={form.approvedBudget}
          onChange={(e) => setForm((f) => ({ ...f, approvedBudget: Number(e.target.value) }))}
        />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        Cambios aprobados (€)
        <input
          type="number"
          className={inputClasses}
          value={form.approvedChanges}
          onChange={(e) => setForm((f) => ({ ...f, approvedChanges: Number(e.target.value) }))}
        />
      </label>
      <label className="col-span-2 flex flex-col gap-1 text-xs">
        Próximo hito (texto libre)
        <input
          className={inputClasses}
          value={form.nextMilestoneNote}
          onChange={(e) => setForm((f) => ({ ...f, nextMilestoneNote: e.target.value }))}
        />
      </label>
      <Button size="sm" onClick={handleSave} disabled={saving} className="col-span-2 justify-self-start">
        Guardar cambios
      </Button>
    </div>
  );
}

export function PhaseStatusButtons({
  projectId,
  phaseId,
  status,
}: {
  projectId: string;
  phaseId: string;
  status: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [pending, setPending] = useState(false);

  async function handleChange(next: string) {
    setValue(next);
    setPending(true);
    await fetch(`/api/admin/projects/${projectId}/phases/${phaseId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    setPending(false);
    router.refresh();
  }

  return (
    <select
      value={value}
      disabled={pending}
      onChange={(e) => handleChange(e.target.value)}
      className="min-h-9 rounded-sm border border-border px-2 text-xs"
    >
      {PHASE_STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}

export function MilestoneForm({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title) return;
    setSaving(true);
    await postItem(projectId, { type: "milestone", title, dueDate: dueDate || undefined });
    setSaving(false);
    setTitle("");
    setDueDate("");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
      <input
        placeholder="Título del hito"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className={inputClasses + " flex-1"}
      />
      <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={inputClasses} />
      <Button size="sm" type="submit" disabled={saving}>
        Añadir hito
      </Button>
    </form>
  );
}

export function ApprovalForm({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !description) return;
    setSaving(true);
    await postItem(projectId, {
      type: "approval",
      title,
      description,
      amount: amount ? Number(amount) : undefined,
    });
    setSaving(false);
    setTitle("");
    setDescription("");
    setAmount("");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <input
        placeholder="Título de la decisión"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className={inputClasses}
      />
      <textarea
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className={inputClasses + " py-2"}
        rows={2}
      />
      <div className="flex gap-2">
        <input
          type="number"
          placeholder="Importe (€, opcional)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className={inputClasses}
        />
        <Button size="sm" type="submit" disabled={saving}>
          Solicitar aprobación
        </Button>
      </div>
    </form>
  );
}

export function InvoiceForm({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [concept, setConcept] = useState("");
  const [amount, setAmount] = useState("");
  const [dueAt, setDueAt] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!concept || !amount || !dueAt) return;
    setSaving(true);
    await postItem(projectId, { type: "invoice", concept, amount: Number(amount), dueAt });
    setSaving(false);
    setConcept("");
    setAmount("");
    setDueAt("");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
      <input
        placeholder="Concepto"
        value={concept}
        onChange={(e) => setConcept(e.target.value)}
        className={inputClasses + " flex-1"}
      />
      <input
        type="number"
        placeholder="Importe (€)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className={inputClasses}
      />
      <input type="date" value={dueAt} onChange={(e) => setDueAt(e.target.value)} className={inputClasses} />
      <Button size="sm" type="submit" disabled={saving}>
        Crear factura
      </Button>
    </form>
  );
}

export function DocumentUploadForm({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Informe");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File) {
    setUploading(true);
    setError(null);
    const formData = new FormData();
    formData.append("file", file);
    const uploadRes = await fetch("/api/uploads", { method: "POST", body: formData });
    const uploadBody = await uploadRes.json();
    if (!uploadRes.ok) {
      setError(uploadBody.error ?? "No se ha podido subir el archivo.");
      setUploading(false);
      return;
    }
    await postItem(projectId, {
      type: "document",
      name: name || uploadBody.originalName,
      category,
      fileUrl: uploadBody.url,
      fileSize: file.size,
      mimeType: file.type,
    });
    setUploading(false);
    setName("");
    router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <input
        placeholder="Nombre del documento"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={inputClasses}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClasses}>
        <option>Informe</option>
        <option>Plano</option>
        <option>Contrato</option>
        <option>Presupuesto</option>
        <option>Otro</option>
      </select>
      <input
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        disabled={uploading}
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        className="text-sm"
      />
      {error ? <span className="text-xs text-terracotta-deep">{error}</span> : null}
    </div>
  );
}

export function ImageUploadForm({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [caption, setCaption] = useState("");
  const [uploading, setUploading] = useState(false);

  async function handleFile(file: File) {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    const uploadRes = await fetch("/api/uploads", { method: "POST", body: formData });
    const uploadBody = await uploadRes.json();
    if (uploadRes.ok) {
      await postItem(projectId, { type: "image", url: uploadBody.url, caption });
    }
    setUploading(false);
    setCaption("");
    router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <input
        placeholder="Descripción (opcional)"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        className={inputClasses}
      />
      <input
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        disabled={uploading}
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        className="text-sm"
      />
    </div>
  );
}
