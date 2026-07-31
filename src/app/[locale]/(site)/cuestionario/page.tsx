import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { LeadQuestionnaire } from "@/components/forms/lead-questionnaire";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Cuéntanos tu proyecto",
  description:
    "Cuéntanos los detalles de tu proyecto de arquitectura, interiorismo o reforma para que podamos preparar la primera conversación con la información adecuada.",
  alternates: { languages: buildLanguageAlternates("/cuestionario") },
};

export default function CuestionarioPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container>
        <LeadQuestionnaire />
      </Container>
    </div>
  );
}
