"use client";

import { useState } from "react";
import { Field, inputClasses } from "@/components/forms/field";
import { Button } from "@/components/ui/button";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <p role="status" className="text-sm text-text-muted">
        Si existe una cuenta asociada a ese correo, recibirás un enlace para
        restablecer tu contraseña en los próximos minutos.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field label="Correo electrónico" htmlFor="fp-email" required>
        <input
          id="fp-email"
          type="email"
          required
          className={inputClasses}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </Field>
      <Button type="submit" disabled={status === "loading"} variant="terracotta">
        {status === "loading" ? "Enviando…" : "Enviar enlace de recuperación"}
      </Button>
    </form>
  );
}
