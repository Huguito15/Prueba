import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { Container } from "@/components/ui/container";
import { formatDate } from "@/lib/utils";
import { consultationTypes } from "@/lib/business";
import { ManageAppointment } from "@/components/forms/manage-appointment";

export const metadata: Metadata = {
  title: "Gestionar mi consulta",
  robots: { index: false, follow: false },
};

export default async function ManageAppointmentPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const appointment = await prisma.appointment.findUnique({ where: { manageToken: token } });

  if (!appointment) notFound();

  const consultation = consultationTypes.find((c) => c.slug === appointment.consultType);

  return (
    <div className="py-16 sm:py-24">
      <Container className="max-w-lg">
        <h1 className="text-3xl">Gestionar mi consulta</h1>
        <div className="mt-6 rounded-sm border border-border p-5 text-sm">
          <p><strong>{consultation?.name ?? appointment.consultType}</strong></p>
          <p className="text-text-muted">
            {formatDate(appointment.date)} a las {appointment.time}
          </p>
          <p className="mt-2 text-text-muted">Referencia: {appointment.reference}</p>
          <p className="mt-1 text-text-muted">Estado: {appointment.status}</p>
        </div>

        <div className="mt-8">
          <ManageAppointment token={token} status={appointment.status} />
        </div>
      </Container>
    </div>
  );
}
