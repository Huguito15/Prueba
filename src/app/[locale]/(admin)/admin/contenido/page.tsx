import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireStaffSession } from "@/modules/admin/guard";
import { AdminShell } from "@/components/admin/admin-shell";
import { FaqManager, TestimonialManager } from "@/components/admin/content-managers";

export const metadata: Metadata = {
  title: "Contenido",
  robots: { index: false, follow: false },
};

export default async function AdminContentPage() {
  const session = await requireStaffSession();

  const [faqs, testimonials, servicesCount, portfolioCount, teamCount, articlesCount] = await Promise.all([
    prisma.fAQ.findMany({ orderBy: { category: "asc" } }),
    prisma.testimonial.findMany({ orderBy: { order: "asc" } }),
    prisma.service.count(),
    prisma.portfolioProject.count(),
    prisma.teamMember.count(),
    prisma.article.count(),
  ]);

  return (
    <AdminShell userName={session.user.name} role={session.user.role}>
      <h1 className="text-2xl">Contenido</h1>

      <div className="mt-4 rounded-sm border border-terracotta-deep bg-surface p-4 text-sm text-text-muted">
        <strong className="text-foreground">Nota sobre esta sección:</strong> las preguntas
        frecuentes y los testimonios que gestionas aquí se guardan en la base de
        datos y son completamente funcionales. Los servicios ({servicesCount}),
        proyectos de portfolio ({portfolioCount}), miembros del equipo ({teamCount})
        y artículos del journal ({articlesCount}) también existen como registros en
        la base de datos (visibles vía Prisma Studio), pero las páginas públicas
        de este contenido se generan a partir de los ficheros de datos tipados en
        <code className="mx-1 rounded bg-background px-1">src/modules/content/data</code>
        por razones de rendimiento y control editorial. Editar esos textos se hace
        en dichos ficheros — ver <code className="rounded bg-background px-1">CONTENT.md</code>.
      </div>

      <section className="mt-8">
        <h2 className="text-lg">Preguntas frecuentes ({faqs.length})</h2>
        <div className="mt-3">
          <FaqManager items={faqs} />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg">Testimonios ({testimonials.length})</h2>
        <div className="mt-3">
          <TestimonialManager items={testimonials} />
        </div>
      </section>
    </AdminShell>
  );
}
