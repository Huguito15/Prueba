"use client";

import { useState } from "react";
import { signIn, getSession } from "next-auth/react";
import { useRouter } from "@/i18n/navigation";
import { Field, inputClasses } from "@/components/forms/field";
import { Button } from "@/components/ui/button";

export function LoginForm({ callbackUrl }: { callbackUrl?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    if (result?.error) {
      setLoading(false);
      setError("Correo o contraseña incorrectos.");
      return;
    }

    // Sin destino explícito, cada rol aterriza en su propio espacio:
    // el equipo interno en el panel de administración, los clientes en
    // su portal.
    if (!callbackUrl) {
      const session = await getSession();
      callbackUrl = session?.user.role === "CLIENT" ? "/portal" : "/admin";
    }
    setLoading(false);
    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <Field label="Correo electrónico" htmlFor="login-email" required>
        <input
          id="login-email"
          type="email"
          required
          autoComplete="email"
          className={inputClasses}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </Field>
      <Field label="Contraseña" htmlFor="login-password" required>
        <input
          id="login-password"
          type="password"
          required
          autoComplete="current-password"
          className={inputClasses}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </Field>
      {error ? (
        <p role="alert" className="text-sm text-terracotta-deep">
          {error}
        </p>
      ) : null}
      <Button type="submit" variant="terracotta" disabled={loading} className="mt-2">
        {loading ? "Accediendo…" : "Acceder"}
      </Button>
    </form>
  );
}
