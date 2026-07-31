import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";
import { business, team, values, differentiators } from "@/lib/business";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "El estudio",
  description:
    "Conoce el equipo de AUREA Habitat: arquitectura, interiorismo y dirección de obra bajo un mismo estudio, con sedes en Barcelona y Madrid.",
  alternates: { languages: buildLanguageAlternates("/estudio") },
};

export default function EstudioPage() {
  return (
    <div>
      <section className="border-b border-border py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Estudio" }]} />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-terracotta-deep">
              El estudio
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl">
              Diseñamos y ejecutamos espacios que mejoran la forma de vivir
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-muted">
              AUREA Habitat es un estudio especializado en transformar viviendas,
              villas, áticos, oficinas boutique y pequeños hoteles mediante
              proyectos integrales de arquitectura, interiorismo, reforma y
              dirección de obra. Combinamos diseño contemporáneo, materiales
              naturales, eficiencia energética, artesanía local y gestión completa
              del proyecto, con sedes en Barcelona y Madrid.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Nuestros valores" title="Lo que guía cada proyecto" />
          </Reveal>
          <Reveal delay={0.1} as="ul" className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {values.map((value) => (
              <li key={value} className="border-t border-foreground pt-3 text-sm font-medium">
                {value}
              </li>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Diferenciadores" title="Por qué eligen AUREA Habitat" />
          </Reveal>
          <Reveal delay={0.1} as="ul" className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {differentiators.map((item) => (
              <li key={item} className="flex gap-3 border-b border-border py-3 text-sm">
                <span aria-hidden className="text-terracotta-deep">—</span>
                {item}
              </li>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Equipo" title="Un equipo multidisciplinar" />
          </Reveal>
          <Reveal delay={0.1} className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {team.map((member) => (
              <div key={member.slug}>
                <div className="relative aspect-[3/4] overflow-hidden bg-background">
                  <ImageWithSkeleton
                    src={member.photo}
                    alt={`Retrato de ${member.name}, ${member.role}`}
                    fill
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 text-lg">{member.name}</h3>
                <p className="text-sm text-terracotta-deep">{member.role}</p>
                <p className="mt-2 text-sm text-text-muted">{member.bio}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-10 sm:grid-cols-2">
          {business.offices.map((office) => (
            <Reveal key={office.city} className="border border-border p-8">
              <h3 className="text-2xl">{office.city}</h3>
              <p className="mt-2 text-text-muted">{office.address}</p>
              <p className="text-text-muted">{office.postalCode}</p>
              <p className="mt-4 text-sm text-text-muted">
                {business.hours.weekdays}. {business.hours.friday}.
              </p>
              <p className="text-sm text-text-muted">{business.hours.note}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="bg-charcoal py-20 text-warm-white">
        <Container className="max-w-xl text-center">
          <Reveal>
            <h2 className="text-3xl">¿Quieres conocer al equipo?</h2>
            <p className="mt-4 text-warm-white/80">
              Reserva una consulta inicial y habla directamente con uno de nuestros
              arquitectos o interioristas.
            </p>
            <Button href="/consulta" variant="terracotta" className="mt-8">
              Reservar una consulta
            </Button>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
