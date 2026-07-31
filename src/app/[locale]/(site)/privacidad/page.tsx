import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { business } from "@/lib/business";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Política de privacidad",
  alternates: { languages: buildLanguageAlternates("/privacidad") },
};

export default function PrivacidadPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Privacidad" }]} />
        <h1 className="mt-6 text-4xl">Política de privacidad</h1>

        <div className="mt-10 flex flex-col gap-6 text-sm leading-relaxed text-text-muted">
          <p className="rounded-sm border border-terracotta-deep bg-surface p-4 text-foreground">
            Este contenido es una plantilla de demostración con datos ficticios.
            Antes de publicar esta web en producción, un profesional del derecho
            debe revisar y adaptar esta política a la situación real del
            tratamiento de datos y a la normativa vigente (RGPD y LOPDGDD).
          </p>

          <section>
            <h2 className="text-lg text-foreground">1. Responsable del tratamiento</h2>
            <p>
              {business.legalName}, con domicilio en {business.offices[0].address},{" "}
              {business.offices[0].city}, es responsable del tratamiento de los
              datos personales que nos facilitas a través de este sitio web.
              Puedes contactar con nosotros en {business.emailGeneral}.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">2. Qué datos tratamos y con qué finalidad</h2>
            <ul className="flex flex-col gap-2">
              <li>
                — Datos de contacto y del proyecto facilitados en el cuestionario
                de captación, para estudiar y responder a tu solicitud.
              </li>
              <li>
                — Datos facilitados al reservar una consulta, para gestionar la
                cita y su pago.
              </li>
              <li>
                — Datos de acceso al portal de cliente, para gestionar tu
                proyecto y comunicarnos contigo durante la obra.
              </li>
              <li>
                — Correo electrónico facilitado voluntariamente para suscripción
                al boletín.
              </li>
              <li>
                — Datos de navegación con fines analíticos, únicamente si has
                dado tu consentimiento a través del banner de cookies.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg text-foreground">3. Base legal</h2>
            <p>
              El tratamiento se basa en la ejecución de la relación
              precontractual o contractual que nos une (estudio y gestión de tu
              proyecto), en tu consentimiento expreso (newsletter, cookies
              analíticas y de marketing) y en nuestro interés legítimo en mejorar
              nuestros servicios.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">4. Conservación de los datos</h2>
            <p>
              Conservamos tus datos mientras exista una relación comercial o de
              prestación de servicios, y posteriormente durante los plazos
              legalmente exigidos para atender posibles responsabilidades.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">5. Tus derechos</h2>
            <p>
              Puedes ejercer tus derechos de acceso, rectificación, supresión,
              oposición, limitación y portabilidad escribiendo a{" "}
              {business.emailGeneral}, indicando el derecho que deseas ejercer y
              adjuntando una copia de un documento que acredite tu identidad.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">6. Archivos adjuntos en el cuestionario</h2>
            <p>
              Las fotografías, planos o documentos que adjuntes al cuestionario
              de proyecto se utilizarán únicamente para estudiar tu solicitud y no
              se compartirán con terceros ajenos al estudio.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
