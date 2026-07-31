import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { BookingWizard } from "@/components/forms/booking-wizard";
import { buildLanguageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Reservar una consulta",
  description:
    "Reserva una consulta inicial de 90 minutos, online o presencial en Barcelona o Madrid, con uno de nuestros arquitectos o interioristas.",
  alternates: { languages: buildLanguageAlternates("/consulta") },
};

export default function ConsultaPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container>
        <BookingWizard />
      </Container>
    </div>
  );
}
