import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { PortalShell } from "@/components/portal/portal-shell";
import { Link } from "@/i18n/navigation";
import { getClientMessages } from "@/modules/portal/data";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Mensajes",
  robots: { index: false, follow: false },
};

export default async function PortalMessagesPage() {
  const session = await auth();
  const messages = session?.user.clientId
    ? await getClientMessages(session.user.clientId)
    : [];

  return (
    <PortalShell userName={session?.user.name ?? ""}>
      <h1 className="text-3xl">Mensajes</h1>
      {messages.length === 0 ? (
        <p className="mt-8 text-text-muted">No tienes mensajes todavía.</p>
      ) : (
        <ul className="mt-8 flex flex-col gap-3">
          {messages.map((m) => (
            <li key={m.id} className="rounded-sm border border-border p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">{m.author.name}</span>
                <span className="text-text-muted">{formatDate(m.createdAt)}</span>
              </div>
              <p className="mt-2 text-text-muted">{m.body}</p>
              <Link
                href={`/portal/proyectos/${m.projectId}`}
                className="mt-2 inline-block text-xs text-terracotta-deep underline"
              >
                Ver en {m.project.name} →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PortalShell>
  );
}
