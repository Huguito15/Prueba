import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/reveal";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";
import { services } from "@/modules/content/data/services";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Arquitectura residencial, interiorismo, reformas integrales, vivienda llave en mano, diseño sostenible e inversión inmobiliaria.",
  alternates: { languages: buildLanguageAlternates("/servicios") },
};

export default function ServiciosPage() {
  return (
    <div>
      <section className="border-b border-border py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Servicios" }]} />
          <h1 className="mt-6 text-4xl sm:text-5xl">Servicios</h1>
          <p className="mt-4 max-w-2xl text-lg text-text-muted">
            Seis formas de trabajar contigo, siempre bajo el mismo equipo y el
            mismo nivel de exigencia.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="flex flex-col gap-24">
          {services.map((service, i) => (
            <Reveal key={service.slug}>
              <article
                id={service.slug}
                className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ImageWithSkeleton
                    src={service.heroImage}
                    alt={service.name}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-3xl">{service.name}</h2>
                  <p className="mt-4 text-text-muted">{service.description}</p>
                  {service.fromPrice ? (
                    <p className="mt-4 text-sm font-medium text-terracotta-deep">
                      {service.fromPrice}
                    </p>
                  ) : null}
                  <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                    {service.features.map((f) => (
                      <li key={f} className="text-text-muted">
                        · {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="mt-6 inline-block text-sm font-medium text-terracotta-deep underline"
                  >
                    Ver el servicio completo →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>
    </div>
  );
}
