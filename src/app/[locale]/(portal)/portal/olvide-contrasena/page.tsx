import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ForgotPasswordForm } from "@/components/forms/forgot-password-form";

export const metadata: Metadata = {
  title: "Recuperar contraseña",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-[60vh] items-center py-16">
      <Container className="max-w-md">
        <h1 className="text-3xl">Recuperar contraseña</h1>
        <p className="mt-2 text-sm text-text-muted">
          Indica tu correo electrónico y te enviaremos un enlace para
          restablecer tu contraseña.
        </p>
        <div className="mt-8">
          <ForgotPasswordForm />
        </div>
      </Container>
    </div>
  );
}
