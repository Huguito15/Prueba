import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { ContactForm } from "@/components/forms/contact-form";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbenos, llámanos o visítanos en Barcelona o Madrid. Te responderemos en un plazo máximo de dos días laborables.",
};

export default function ContactoPage() {
  return (
    <div>
      <section className="border-b border-border py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]} />
          <h1 className="mt-6 text-4xl sm:text-5xl">Hablemos de tu proyecto</h1>
          <p className="mt-4 max-w-2xl text-lg text-text-muted">
            {"Te responderemos en un plazo máximo de dos días laborables."}
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl">Envíanos un mensaje</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="flex flex-col gap-10">
            <div>
              <h2 className="text-2xl">Contacto directo</h2>
              <ul className="mt-4 flex flex-col gap-2 text-sm">
                <li>
                  Teléfono:{" "}
                  <a href={business.phoneHref} className="underline">
                    {business.phone}
                  </a>
                </li>
                <li>
                  WhatsApp:{" "}
                  <a href={business.whatsappHref} className="underline">
                    {business.whatsapp}
                  </a>
                </li>
                <li>
                  Consultas generales:{" "}
                  <a href={`mailto:${business.emailGeneral}`} className="underline">
                    {business.emailGeneral}
                  </a>
                </li>
                <li>
                  Nuevos proyectos:{" "}
                  <a href={`mailto:${business.emailProjects}`} className="underline">
                    {business.emailProjects}
                  </a>
                </li>
                <li>
                  Prensa:{" "}
                  <a href={`mailto:${business.emailPress}`} className="underline">
                    {business.emailPress}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl">Sedes</h2>
              <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {business.offices.map((office) => (
                  <div key={office.city}>
                    <p className="font-medium">{office.city}</p>
                    <p className="text-sm text-text-muted">{office.address}</p>
                    <p className="text-sm text-text-muted">{office.postalCode}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl">Horario</h2>
              <p className="mt-4 text-sm text-text-muted">{business.hours.weekdays}.</p>
              <p className="text-sm text-text-muted">{business.hours.friday}.</p>
              <p className="text-sm text-text-muted">{business.hours.weekend}.</p>
              <p className="mt-2 text-sm text-text-muted">{business.hours.note}</p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
