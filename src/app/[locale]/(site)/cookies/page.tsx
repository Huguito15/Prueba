import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { CookiePreferencesManager } from "@/components/marketing/cookie-preferences-manager";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Política de cookies",
  alternates: { languages: buildLanguageAlternates("/cookies") },
};

export default function CookiesPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Cookies" }]} />
        <h1 className="mt-6 text-4xl">Política de cookies</h1>

        <div className="mt-10 flex flex-col gap-6 text-sm leading-relaxed text-text-muted">
          <p className="rounded-sm border border-terracotta-deep bg-surface p-4 text-foreground">
            Este contenido es una plantilla de demostración. Antes de publicar
            esta web en producción, revisa esta política junto con un
            profesional del derecho para reflejar con exactitud las cookies
            realmente utilizadas.
          </p>

          <section>
            <h2 className="text-lg text-foreground">¿Qué son las cookies?</h2>
            <p>
              Las cookies son pequeños archivos que se almacenan en tu
              dispositivo al visitar un sitio web, y que permiten recordar
              información sobre tu visita.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">Categorías de cookies que utilizamos</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <strong className="text-foreground">Necesarias:</strong> imprescindibles
                para el funcionamiento del sitio (por ejemplo, recordar tus
                preferencias de cookies). No requieren consentimiento.
              </li>
              <li>
                <strong className="text-foreground">Analíticas:</strong> nos permiten
                entender cómo se usa el sitio para mejorarlo. Solo se activan si
                das tu consentimiento.
              </li>
              <li>
                <strong className="text-foreground">Marketing:</strong> permiten mostrar
                contenido relevante en otros canales. Solo se activan si das tu
                consentimiento.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg text-foreground">Cambiar tus preferencias</h2>
            <p>
              Puedes cambiar tu decisión sobre cookies analíticas y de marketing
              en cualquier momento desde este panel:
            </p>
            <CookiePreferencesManager />
          </section>
        </div>
      </Container>
    </div>
  );
}
