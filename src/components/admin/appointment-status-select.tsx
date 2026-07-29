"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { APPOINTMENT_STATUSES } from "@/lib/enums";

export function AppointmentStatusSelect({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [pending, setPending] = useState(false);

  async function handleChange(next: string) {
    setValue(next);
    setPending(true);
    await fetch(`/api/admin/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    setPending(false);
    router.refresh();
  }

  return (
    <select
      value={value}
      disabled={pending}
      onChange={(e) => handleChange(e.target.value)}
      className="min-h-9 rounded-sm border border-border px-2 text-xs"
    >
      {APPOINTMENT_STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
