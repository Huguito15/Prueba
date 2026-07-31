import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { PortalShell } from "@/components/portal/portal-shell";
import { Button } from "@/components/ui/button";
import { getClientProjects } from "@/modules/portal/data";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Mi portal",
  robots: { index: false, follow: false },
};

export default async function PortalOverviewPage() {
  const session = await auth();
  const projects = session?.user.clientId
    ? await getClientProjects(session.user.clientId)
    : [];

  return (
    <div>
      <PortalShell userName={session?.user.name ?? ""}>
        <h1 className="text-3xl">Hola, {session?.user.name?.split(" ")[0]}</h1>
        <p className="mt-2 text-text-muted">
          Este es el resumen de tus proyectos activos con AUREA Habitat.
        </p>

        {projects.length === 0 ? (
          <div className="mt-10 rounded-sm border border-dashed border-border p-10 text-center text-text-muted">
            Todavía no tienes proyectos activos vinculados a tu cuenta.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <div key={project.id} className="rounded-sm border border-border bg-background p-6">
                <p className="text-xs uppercase tracking-widest text-text-muted">
                  {project.location}
                </p>
                <h2 className="mt-1 text-xl">{project.name}</h2>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full bg-terracotta-deep"
                    style={{ width: `${project.progressPercent}%` }}
                  />
                </div>
                <p className="mt-2 text-sm text-text-muted">{project.progressPercent}% completado</p>
                {project.nextMilestoneNote ? (
                  <p className="mt-3 text-sm">
                    <strong>Próximo hito:</strong> {project.nextMilestoneNote}
                  </p>
                ) : null}
                {project.targetEndDate ? (
                  <p className="mt-1 text-sm text-text-muted">
                    Entrega prevista: {formatDate(project.targetEndDate)}
                  </p>
                ) : null}
                <Button href={`/portal/proyectos/${project.id}`} variant="secondary" size="sm" className="mt-4">
                  Ver proyecto
                </Button>
              </div>
            ))}
          </div>
        )}
      </PortalShell>
    </div>
  );
}
