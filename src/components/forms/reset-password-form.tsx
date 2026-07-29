"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Field, inputClasses } from "@/components/forms/field";
import { Button } from "@/components/ui/button";

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    setLoading(false);
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? "No se ha podido restablecer la contraseña.");
      return;
    }
    setSuccess(true);
    setTimeout(() => router.push("/portal/login"), 2000);
  }

  if (success) {
    return (
      <p role="status" className="text-sm text-text-muted">
        Contraseña actualizada correctamente. Te redirigimos al inicio de sesión…
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field label="Nueva contraseña" htmlFor="rp-password" required>
        <input
          id="rp-password"
          type="password"
          required
          minLength={8}
          className={inputClasses}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </Field>
      <Field label="Confirmar contraseña" htmlFor="rp-confirm" required>
        <input
          id="rp-confirm"
          type="password"
          required
          minLength={8}
          className={inputClasses}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
      </Field>
      {error ? (
        <p role="alert" className="text-sm text-terracotta-deep">
          {error}
        </p>
      ) : null}
      <Button type="submit" variant="terracotta" disabled={loading}>
        {loading ? "Guardando…" : "Restablecer contraseña"}
      </Button>
    </form>
  );
}
