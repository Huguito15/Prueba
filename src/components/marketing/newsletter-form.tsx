"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { z } from "zod";

const schema = z.object({ email: z.string().email() });

export function NewsletterForm() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse({ email });
    if (!parsed.success) {
      setState("error");
      return;
    }
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, language: locale }),
      });
      if (!res.ok) throw new Error("failed");
      setState("success");
      setEmail("");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <p className="mt-3 text-sm text-terracotta" role="status">
        Gracias por suscribirte.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        {t("newsletterPlaceholder")}
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t("newsletterPlaceholder")}
        className="min-h-11 w-full rounded-sm border border-warm-white/20 bg-transparent px-3 text-sm text-warm-white placeholder:text-stone"
      />
      <button
        type="submit"
        disabled={state === "loading"}
        className="min-h-11 shrink-0 rounded-sm bg-terracotta-deep px-4 text-sm font-medium text-warm-white disabled:opacity-60"
      >
        {t("newsletterCta")}
      </button>
      {state === "error" ? (
        <span className="sr-only" role="alert">
          Error al suscribirte
        </span>
      ) : null}
    </form>
  );
}
