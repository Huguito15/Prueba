"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export function ConvertLeadButton({ leadId }: { leadId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (!window.confirm("¿Convertir este lead en cliente y crear su acceso al portal?")) return;
    setLoading(true);
    const res = await fetch(`/api/admin/leads/${leadId}/convert`, { method: "POST" });
    setLoading(false);
    if (res.ok) router.refresh();
  }

  return (
    <Button size="sm" variant="terracotta" onClick={handleClick} disabled={loading}>
      {loading ? "Convirtiendo…" : "Convertir en cliente"}
    </Button>
  );
}
