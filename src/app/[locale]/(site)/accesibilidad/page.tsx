import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { business } from "@/lib/business";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Declaración de accesibilidad",
  alternates: { languages: buildLanguageAlternates("/accesibilidad") },
};

export default function AccesibilidadPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Accesibilidad" }]} />
        <h1 className="mt-6 text-4xl">Declaración de accesibilidad</h1>

        <div className="mt-10 flex flex-col gap-6 text-sm leading-relaxed text-text-muted">
          <p className="rounded-sm border border-terracotta-deep bg-surface p-4 text-foreground">
            Esta declaración describe el nivel de accesibilidad perseguido en
            esta plataforma de demostración. Antes de publicar en producción,
            debe completarse con una auditoría de accesibilidad real.
          </p>

          <section>
            <h2 className="text-lg text-foreground">Nivel de conformidad</h2>
            <p>
              Este sitio se ha diseñado con el objetivo de cumplir el nivel AA
              de las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.2,
              incluyendo navegación completa por teclado, foco visible, uso
              correcto de encabezados y landmarks, contraste de color adecuado,
              texto alternativo en imágenes y formularios con etiquetas y
              mensajes de error accesibles.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">Medidas implementadas</h2>
            <ul className="flex flex-col gap-2">
              <li>— Enlace para saltar al contenido principal en cada página.</li>
              <li>— Menú móvil y modales gestionados como diálogos accesibles.</li>
              <li>— Formularios divididos en pasos con validación e indicación de errores por campo.</li>
              <li>— Respeto de la preferencia de movimiento reducido del sistema operativo.</li>
              <li>— Contraste de color revisado sobre la paleta de marca.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg text-foreground">Limitaciones conocidas</h2>
            <p>
              Al tratarse de una plataforma de demostración, es posible que
              existan elementos puntuales pendientes de revisión exhaustiva.
              Cualquier dificultad de acceso puede comunicarse a través del
              canal de contacto indicado a continuación.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">Contacto</h2>
            <p>
              Si detectas alguna barrera de accesibilidad en este sitio, escríbenos a{" "}
              {business.emailGeneral} indicando la página y el problema encontrado.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
