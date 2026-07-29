import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ResetPasswordForm } from "@/components/forms/reset-password-form";

export const metadata: Metadata = {
  title: "Restablecer contraseña",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  return (
    <div className="flex min-h-[60vh] items-center py-16">
      <Container className="max-w-md">
        <h1 className="text-3xl">Restablecer contraseña</h1>
        <div className="mt-8">
          <ResetPasswordForm token={token} />
        </div>
      </Container>
    </div>
  );
}
