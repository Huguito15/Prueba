"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { formatCurrencyEUR } from "@/lib/utils";

export interface PortalApproval {
  id: string;
  title: string;
  description: string;
  amount: number | null;
  status: string;
}

export function ProjectApprovals({
  projectId,
  approvals,
}: {
  projectId: string;
  approvals: PortalApproval[];
}) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function respond(approvalId: string, decision: "APPROVED" | "REJECTED") {
    setLoadingId(approvalId);
    await fetch(`/api/portal/projects/${projectId}/approvals/${approvalId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ decision }),
    });
    setLoadingId(null);
    router.refresh();
  }

  if (approvals.length === 0) {
    return <p className="text-sm text-text-muted">No hay decisiones pendientes de aprobar.</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      {approvals.map((approval) => (
        <div key={approval.id} className="rounded-sm border border-border p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-medium">{approval.title}</p>
              <p className="mt-1 text-sm text-text-muted">{approval.description}</p>
              {approval.amount ? (
                <p className="mt-1 text-sm">{formatCurrencyEUR(approval.amount)}</p>
              ) : null}
            </div>
            <span className="shrink-0 rounded-full border border-border px-3 py-1 text-xs">
              {approval.status}
            </span>
          </div>
          {approval.status === "PENDING" ? (
            <div className="mt-3 flex gap-2">
              <Button
                size="sm"
                onClick={() => respond(approval.id, "APPROVED")}
                disabled={loadingId === approval.id}
              >
                Aprobar
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => respond(approval.id, "REJECTED")}
                disabled={loadingId === approval.id}
              >
                Rechazar
              </Button>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
