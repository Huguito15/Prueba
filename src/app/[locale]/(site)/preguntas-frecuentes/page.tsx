import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { Accordion } from "@/components/ui/accordion";
import { faqs } from "@/modules/content/data/faq";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Respuestas a las preguntas más habituales sobre proceso, presupuesto, gestión a distancia, servicios y consulta inicial.",
  alternates: { languages: buildLanguageAlternates("/preguntas-frecuentes") },
};

export default function FAQPage() {
  const categories = Array.from(new Set(faqs.map((f) => f.category)));

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div>
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="border-b border-border py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Preguntas frecuentes" }]} />
          <h1 className="mt-6 text-4xl sm:text-5xl">Preguntas frecuentes</h1>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="max-w-3xl">
          {categories.map((category) => (
            <div key={category} className="mb-12">
              <h2 className="text-xs font-medium uppercase tracking-widest text-terracotta-deep">
                {category}
              </h2>
              <div className="mt-4">
                <Accordion
                  items={faqs
                    .filter((f) => f.category === category)
                    .map((f, i) => ({ id: `${category}-${i}`, question: f.question, answer: f.answer }))}
                />
              </div>
            </div>
          ))}
        </Container>
      </section>
    </div>
  );
}
