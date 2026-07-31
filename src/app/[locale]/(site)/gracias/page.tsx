import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Solicitud recibida",
  robots: { index: false, follow: false },
};

export default async function GraciasPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;

  return (
    <div className="py-24">
      <Container className="max-w-xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-terracotta-deep">
          Solicitud recibida
        </p>
        <h1 className="mt-4 text-4xl">Gracias por contarnos tu proyecto</h1>
        {ref ? (
          <p className="mt-4 text-sm text-text-muted">
            Tu número de solicitud es <strong className="text-foreground">{ref}</strong>. Consérvalo por si necesitas
            hacer referencia a él.
          </p>
        ) : null}
        <p className="mt-6 text-base text-text-muted">
          Te responderemos en un plazo máximo de dos días laborables. Mientras tanto, puedes escribirnos a{" "}
          <a href={`mailto:${business.emailProjects}`} className="underline">
            {business.emailProjects}
          </a>{" "}
          o llamarnos al{" "}
          <a href={business.phoneHref} className="underline">
            {business.phone}
          </a>
          .
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button href="/proyectos">Explorar proyectos</Button>
          <Button href="/" variant="secondary">
            Volver al inicio
          </Button>
        </div>
      </Container>
    </div>
  );
}
