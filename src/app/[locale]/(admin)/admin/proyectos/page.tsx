import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireStaffSession } from "@/modules/admin/guard";
import { AdminShell } from "@/components/admin/admin-shell";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Proyectos",
  robots: { index: false, follow: false },
};

export default async function AdminProjectsPage() {
  const session = await requireStaffSession();

  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
    include: { client: { include: { user: true } } },
  });

  return (
    <AdminShell userName={session.user.name} role={session.user.role}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl">Proyectos</h1>
        <Button href="/admin/proyectos/nuevo" size="sm">
          Nuevo proyecto
        </Button>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-text-muted">
              <th className="py-2 font-medium">Proyecto</th>
              <th className="py-2 font-medium">Cliente</th>
              <th className="py-2 font-medium">Ubicación</th>
              <th className="py-2 font-medium">Estado</th>
              <th className="py-2 font-medium">Avance</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id} className="border-b border-border">
                <td className="py-3">
                  <Link href={`/admin/proyectos/${project.id}`} className="text-terracotta-deep underline">
                    {project.name}
                  </Link>
                </td>
                <td className="py-3 text-text-muted">{project.client.user.name}</td>
                <td className="py-3 text-text-muted">{project.location}</td>
                <td className="py-3 text-text-muted">{project.status}</td>
                <td className="py-3 text-text-muted">{project.progressPercent}%</td>
              </tr>
            ))}
            {projects.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-text-muted">
                  Todavía no hay proyectos creados.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
