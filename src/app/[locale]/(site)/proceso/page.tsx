import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { processSteps } from "@/lib/business";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Proceso",
  description:
    "Cómo trabajamos en AUREA Habitat: escucha, análisis, diseño, presupuesto, ejecución y entrega, con un único equipo durante todo el proyecto.",
  alternates: { languages: buildLanguageAlternates("/proceso") },
};

const detail: Record<string, string[]> = {
  escucha: [
    "Una primera conversación —presencial, por videollamada o en la consulta inicial de 90 minutos— para entender cómo vives, qué necesitas y qué te preocupa del proceso.",
    "No necesitas llegar con el proyecto decidido: esta fase sirve precisamente para ordenar ideas junto a nuestro equipo.",
  ],
  analisis: [
    "Estudiamos la propiedad, la normativa urbanística aplicable y la viabilidad técnica y económica del proyecto.",
    "Si es necesario, realizamos una visita técnica y catas puntuales para detectar posibles condicionantes antes de diseñar.",
  ],
  diseno: [
    "Desarrollamos el concepto arquitectónico y de interiorismo en fases sucesivas, desde el anteproyecto hasta el proyecto ejecutivo detallado.",
    "Cada fase se presenta y se valida contigo antes de avanzar a la siguiente.",
  ],
  presupuesto: [
    "Presupuesto cerrado por partidas, con proveedores verificados y calidades específicas, no categorías genéricas.",
    "Incluye calendario de pagos asociado a hitos de obra y una reserva de contingencia recomendada.",
  ],
  ejecucion: [
    "Dirigimos la obra, coordinamos a todos los industriales y te informamos con seguimiento digital periódico a través del portal de cliente.",
    "Cualquier cambio de presupuesto se documenta y se aprueba explícitamente antes de ejecutarse.",
  ],
  entrega: [
    "Recibes tu espacio terminado, con toda la documentación técnica y de garantías, y limpieza final incluida en los proyectos llave en mano.",
    "Nuestro servicio posterior a la entrega resuelve cualquier incidencia durante el primer año.",
  ],
};

export default function ProcesoPage() {
  return (
    <div>
      <section className="border-b border-border py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Proceso" }]} />
          <h1 className="mt-6 text-4xl sm:text-5xl">Nuestro proceso</h1>
          <p className="mt-4 max-w-2xl text-lg text-text-muted">
            Un proceso claro, documentado y con un único interlocutor desde la
            primera conversación hasta la entrega de llaves.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="flex flex-col gap-16">
          {processSteps.map((step, i) => (
            <Reveal
              key={step.key}
              className="grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-[auto_1fr] sm:gap-12"
            >
              <span className="font-serif text-4xl text-stone">0{i + 1}</span>
              <div>
                <h2 className="text-2xl">{step.title}</h2>
                <p className="mt-2 text-text-muted">{step.description}</p>
                <ul className="mt-4 flex flex-col gap-2 text-sm text-text-muted">
                  {detail[step.key].map((d) => (
                    <li key={d}>— {d}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="bg-charcoal py-20 text-warm-white">
        <Container className="max-w-xl text-center">
          <h2 className="text-3xl">¿Listo para la primera conversación?</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/cuestionario" variant="terracotta">
              Cuéntanos tu proyecto
            </Button>
            <Button
              href="/consulta"
              variant="secondary"
              className="border-warm-white text-warm-white hover:bg-warm-white hover:text-charcoal"
            >
              Reservar una consulta
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
