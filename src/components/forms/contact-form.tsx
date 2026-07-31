"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Field, inputClasses } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const t = useTranslations("contact");
  const tCommon = useTranslations("common");
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.error ?? "No se ha podido enviar tu mensaje.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setError("No se ha podido enviar tu mensaje. Comprueba tu conexión.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-border bg-surface p-8 text-center" role="status">
        <CheckCircle2 aria-hidden className="mx-auto h-8 w-8 text-terracotta-deep" />
        <p className="mt-4 font-medium">{t("successTitle")}</p>
        <p className="mt-2 text-sm text-text-muted">{tCommon("twoBusinessDays")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="grid grid-cols-2 gap-4">
        <Field label={t("nameLabel")} htmlFor="c-name" required>
          <input
            id="c-name"
            required
            className={inputClasses}
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          />
        </Field>
        <Field label={t("emailLabel")} htmlFor="c-email" required>
          <input
            id="c-email"
            type="email"
            required
            className={inputClasses}
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label={t("phoneLabel")} htmlFor="c-phone" hint="Opcional">
          <input
            id="c-phone"
            className={inputClasses}
            value={values.phone}
            onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
          />
        </Field>
        <Field label={t("subjectLabel")} htmlFor="c-subject" required>
          <input
            id="c-subject"
            required
            className={inputClasses}
            value={values.subject}
            onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
          />
        </Field>
      </div>
      <Field label={t("messageLabel")} htmlFor="c-message" required>
        <textarea
          id="c-message"
          required
          rows={5}
          className={inputClasses + " py-3"}
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
        />
      </Field>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="sr-only"
        aria-hidden="true"
        value={values.website}
        onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
      />
      {error ? (
        <p role="alert" className="text-sm text-terracotta-deep">
          {error}
        </p>
      ) : null}
      <Button type="submit" variant="terracotta" disabled={status === "loading"} className="self-start">
        {status === "loading" ? t("sending") : t("sendMessage")}
      </Button>
    </form>
  );
}
