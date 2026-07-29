import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { PortalShell } from "@/components/portal/portal-shell";
import { getClientDocuments } from "@/modules/portal/data";
import { DownloadLink } from "@/components/portal/download-link";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Documentos",
  robots: { index: false, follow: false },
};

export default async function PortalDocumentsPage() {
  const session = await auth();
  const documents = session?.user.clientId
    ? await getClientDocuments(session.user.clientId)
    : [];

  return (
    <PortalShell userName={session?.user.name ?? ""}>
      <h1 className="text-3xl">Documentos</h1>
      {documents.length === 0 ? (
        <p className="mt-8 text-text-muted">Todavía no hay documentos disponibles.</p>
      ) : (
        <table className="mt-8 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-text-muted">
              <th className="py-2 font-medium">Documento</th>
              <th className="py-2 font-medium">Proyecto</th>
              <th className="py-2 font-medium">Categoría</th>
              <th className="py-2 font-medium">Fecha</th>
              <th className="py-2 font-medium sr-only">Descargar</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id} className="border-b border-border">
                <td className="py-3">{doc.name}</td>
                <td className="py-3 text-text-muted">{doc.project.name}</td>
                <td className="py-3 text-text-muted">{doc.category}</td>
                <td className="py-3 text-text-muted">{formatDate(doc.createdAt)}</td>
                <td className="py-3 text-right">
                  <DownloadLink href={doc.fileUrl} name={doc.name}>
                    Descargar
                  </DownloadLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </PortalShell>
  );
}
