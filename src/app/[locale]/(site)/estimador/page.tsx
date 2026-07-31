import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { EstimatorForm } from "@/components/forms/estimator-form";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Estimador de inversión",
  description:
    "Calcula un rango orientativo de inversión para tu proyecto de arquitectura, interiorismo o reforma en menos de dos minutos.",
  alternates: { languages: buildLanguageAlternates("/estimador") },
};

export default function EstimadorPage() {
  return (
    <div>
      <section className="border-b border-border py-12 print:hidden">
        <Container>
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Estimador" }]} />
          <h1 className="mt-6 text-4xl sm:text-5xl">Estimador de inversión</h1>
          <p className="mt-4 max-w-2xl text-lg text-text-muted">
            Una herramienta orientativa para hacerte una primera idea del rango de
            inversión de tu proyecto. No sustituye a un presupuesto cerrado.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <EstimatorForm />
        </Container>
      </section>
    </div>
  );
}
