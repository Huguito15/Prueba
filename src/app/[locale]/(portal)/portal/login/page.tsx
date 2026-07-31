import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { LoginForm } from "@/components/forms/login-form";

export const metadata: Metadata = {
  title: "Acceder a mi proyecto",
  robots: { index: false, follow: false },
};

export default async function PortalLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <div className="flex min-h-[70vh] items-center py-16">
      <Container className="max-w-md">
        <h1 className="text-3xl">Acceder a mi proyecto</h1>
        <p className="mt-2 text-sm text-text-muted">
          Accede al portal privado para consultar el estado de tu proyecto,
          documentos, mensajes y facturas.
        </p>

        <div className="mt-8 rounded-sm border border-border bg-surface p-4 text-xs text-text-muted">
          <p className="font-medium text-foreground">Cuentas de demostración</p>
          <p className="mt-1">Cliente: cliente@aureahabitat.local / DemoCliente2026!</p>
          <p>Gestor: gestor@aureahabitat.local / DemoGestor2026!</p>
          <p>Administrador: admin@aureahabitat.local / DemoAdmin2026!</p>
        </div>

        <div className="mt-8">
          <LoginForm callbackUrl={next} />
        </div>

        <p className="mt-6 text-sm">
          <Link href="/portal/olvide-contrasena" className="underline">
            ¿Has olvidado tu contraseña?
          </Link>
        </p>
      </Container>
    </div>
  );
}
