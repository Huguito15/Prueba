import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { business } from "@/lib/business";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Aviso legal",
  robots: { index: true, follow: true },
  alternates: { languages: buildLanguageAlternates("/aviso-legal") },
};

export default function AvisoLegalPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Aviso legal" }]} />
        <h1 className="mt-6 text-4xl">Aviso legal</h1>

        <div className="prose-legal mt-10 flex flex-col gap-6 text-sm leading-relaxed text-text-muted">
          <p className="rounded-sm border border-terracotta-deep bg-surface p-4 text-foreground">
            Este contenido es una plantilla de demostración con datos ficticios.
            Antes de publicar esta web en producción, un profesional del derecho
            debe revisar y adaptar este aviso legal a la situación real del
            negocio y a la normativa vigente.
          </p>

          <section>
            <h2 className="text-lg text-foreground">1. Datos identificativos</h2>
            <p>
              En cumplimiento del deber de información, se indican los siguientes
              datos: el titular de este sitio web es {business.legalName}, con CIF{" "}
              {business.cif}, domicilio social en {business.offices[0].address},{" "}
              {business.offices[0].postalCode} {business.offices[0].city}, y correo
              de contacto {business.emailGeneral}.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">2. Objeto</h2>
            <p>
              Este sitio web tiene por objeto informar sobre los servicios de
              arquitectura, interiorismo y reforma integral de {business.name}, así
              como permitir la solicitud de información, la reserva de consultas y
              el acceso a un portal privado para clientes con proyectos activos.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">3. Condiciones de uso</h2>
            <p>
              El acceso y uso de este sitio web atribuye la condición de usuario e
              implica la aceptación de las condiciones aquí recogidas. El usuario
              se compromete a hacer un uso adecuado de los contenidos y servicios
              ofrecidos, y a no utilizarlos para incurrir en actividades ilícitas o
              contrarias a la buena fe.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">4. Propiedad intelectual e industrial</h2>
            <p>
              Todos los contenidos de este sitio web (textos, fotografías,
              diseños, logotipos e imágenes) son propiedad de {business.name} o de
              terceros que han autorizado su uso, y están protegidos por la
              normativa de propiedad intelectual e industrial. Queda prohibida su
              reproducción sin autorización expresa.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">5. Responsabilidad</h2>
            <p>
              {business.name} no se hace responsable de los daños derivados de un
              uso inadecuado de este sitio web, ni de la información contenida en
              sitios de terceros a los que se pueda acceder mediante enlaces desde
              este sitio.
            </p>
          </section>

          <section>
            <h2 className="text-lg text-foreground">6. Legislación aplicable</h2>
            <p>
              Las presentes condiciones se rigen por la legislación española.
              Para la resolución de cualquier controversia, las partes se
              someten a los juzgados y tribunales que correspondan conforme a
              derecho.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
