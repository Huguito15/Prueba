import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { PortalShell } from "@/components/portal/portal-shell";
import { Button } from "@/components/ui/button";
import { getClientProjects } from "@/modules/portal/data";
import { formatCurrencyEUR, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Mis proyectos",
  robots: { index: false, follow: false },
};

export default async function PortalProjectsPage() {
  const session = await auth();
  const projects = session?.user.clientId
    ? await getClientProjects(session.user.clientId)
    : [];

  return (
    <PortalShell userName={session?.user.name ?? ""}>
      <h1 className="text-3xl">Mis proyectos</h1>

      {projects.length === 0 ? (
        <p className="mt-8 text-text-muted">No tienes proyectos activos.</p>
      ) : (
        <div className="mt-8 flex flex-col gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col justify-between gap-4 rounded-sm border border-border bg-warm-white p-6 sm:flex-row sm:items-center"
            >
              <div>
                <h2 className="text-xl">{project.name}</h2>
                <p className="text-sm text-text-muted">
                  {project.location} · {project.serviceType} · Estado: {project.status}
                </p>
                {project.approvedBudget ? (
                  <p className="mt-1 text-sm text-text-muted">
                    Presupuesto aprobado: {formatCurrencyEUR(project.approvedBudget)}
                  </p>
                ) : null}
                {project.startDate ? (
                  <p className="text-sm text-text-muted">
                    Inicio: {formatDate(project.startDate)}
                  </p>
                ) : null}
              </div>
              <Button href={`/portal/proyectos/${project.id}`} size="sm">
                Ver detalle
              </Button>
            </div>
          ))}
        </div>
      )}
    </PortalShell>
  );
}
