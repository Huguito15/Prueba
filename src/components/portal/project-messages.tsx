"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

export interface PortalMessage {
  id: string;
  body: string;
  createdAt: string;
  authorName: string;
  authorIsClient: boolean;
}

export function ProjectMessages({
  projectId,
  messages,
}: {
  projectId: string;
  messages: PortalMessage[];
}) {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setSending(true);
    setError(null);
    const res = await fetch(`/api/portal/projects/${projectId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body }),
    });
    setSending(false);
    if (!res.ok) {
      setError("No se ha podido enviar el mensaje.");
      return;
    }
    setBody("");
    router.refresh();
  }

  return (
    <div>
      <div className="flex max-h-96 flex-col gap-3 overflow-y-auto rounded-sm border border-border p-4">
        {messages.length === 0 ? (
          <p className="text-sm text-text-muted">Todavía no hay mensajes en este proyecto.</p>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[80%] rounded-sm p-3 text-sm ${
                m.authorIsClient ? "self-end bg-surface" : "self-start bg-background border border-border"
              }`}
            >
              <p>{m.body}</p>
              <p className="mt-1 text-xs text-text-muted">
                {m.authorName} · {formatDate(m.createdAt)}
              </p>
            </div>
          ))
        )}
      </div>
      <form onSubmit={handleSend} className="mt-4 flex gap-2">
        <label htmlFor="message-body" className="sr-only">
          Escribe un mensaje
        </label>
        <textarea
          id="message-body"
          rows={2}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="min-h-11 w-full rounded-sm border border-border px-3 py-2 text-sm"
          placeholder="Escribe un mensaje para el equipo del proyecto…"
        />
        <Button type="submit" disabled={sending}>
          Enviar
        </Button>
      </form>
      {error ? (
        <p role="alert" className="mt-2 text-xs text-terracotta-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}
