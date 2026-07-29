"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { inputClasses } from "@/components/forms/field";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export function FaqManager({ items }: { items: FaqItem[] }) {
  const router = useRouter();
  const [form, setForm] = useState({ question: "", answer: "", category: "General" });
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.question || !form.answer) return;
    setSaving(true);
    await fetch("/api/admin/faqs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    setForm({ question: "", answer: "", category: "General" });
    router.refresh();
  }

  async function handleDelete(id: string) {
    await fetch(`/api/admin/faqs/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.id} className="flex items-start justify-between gap-4 rounded-sm border border-border p-3 text-sm">
            <div>
              <p className="font-medium">{item.question}</p>
              <p className="mt-1 text-text-muted">{item.answer}</p>
              <p className="mt-1 text-xs text-terracotta-deep">{item.category}</p>
            </div>
            <Button size="sm" variant="ghost" onClick={() => handleDelete(item.id)}>
              Eliminar
            </Button>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2">
        <input
          placeholder="Pregunta"
          value={form.question}
          onChange={(e) => setForm((f) => ({ ...f, question: e.target.value }))}
          className={inputClasses}
        />
        <textarea
          placeholder="Respuesta"
          value={form.answer}
          onChange={(e) => setForm((f) => ({ ...f, answer: e.target.value }))}
          className={inputClasses + " py-2"}
          rows={2}
        />
        <div className="flex gap-2">
          <input
            placeholder="Categoría"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            className={inputClasses}
          />
          <Button size="sm" type="submit" disabled={saving}>
            Añadir pregunta
          </Button>
        </div>
      </form>
    </div>
  );
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  location: string;
  quote: string;
}

export function TestimonialManager({ items }: { items: TestimonialItem[] }) {
  const router = useRouter();
  const [form, setForm] = useState({ authorName: "", location: "", quote: "" });
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.authorName || !form.quote) return;
    setSaving(true);
    await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    setForm({ authorName: "", location: "", quote: "" });
    router.refresh();
  }

  async function handleDelete(id: string) {
    await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.id} className="flex items-start justify-between gap-4 rounded-sm border border-border p-3 text-sm">
            <div>
              <p className="font-medium">{item.authorName} · {item.location}</p>
              <p className="mt-1 text-text-muted">&ldquo;{item.quote}&rdquo;</p>
            </div>
            <Button size="sm" variant="ghost" onClick={() => handleDelete(item.id)}>
              Eliminar
            </Button>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2">
        <div className="flex gap-2">
          <input
            placeholder="Nombre"
            value={form.authorName}
            onChange={(e) => setForm((f) => ({ ...f, authorName: e.target.value }))}
            className={inputClasses}
          />
          <input
            placeholder="Ubicación"
            value={form.location}
            onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
            className={inputClasses}
          />
        </div>
        <textarea
          placeholder="Testimonio"
          value={form.quote}
          onChange={(e) => setForm((f) => ({ ...f, quote: e.target.value }))}
          className={inputClasses + " py-2"}
          rows={2}
        />
        <Button size="sm" type="submit" disabled={saving} className="self-start">
          Añadir testimonio
        </Button>
      </form>
    </div>
  );
}
