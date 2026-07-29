"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";

export function LeadAssigneeSelect({
  leadId,
  assigneeId,
  staff,
}: {
  leadId: string;
  assigneeId: string | null;
  staff: { id: string; name: string }[];
}) {
  const router = useRouter();
  const [value, setValue] = useState(assigneeId ?? "");
  const [pending, setPending] = useState(false);

  async function handleChange(next: string) {
    setValue(next);
    setPending(true);
    await fetch(`/api/admin/leads/${leadId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ assigneeId: next || null }),
    });
    setPending(false);
    router.refresh();
  }

  return (
    <select
      value={value}
      disabled={pending}
      onChange={(e) => handleChange(e.target.value)}
      className="min-h-10 rounded-sm border border-border px-3 text-sm"
    >
      <option value="">Sin asignar</option>
      {staff.map((s) => (
        <option key={s.id} value={s.id}>
          {s.name}
        </option>
      ))}
    </select>
  );
}
