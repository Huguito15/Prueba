"use client";

import { trackEvent } from "@/modules/analytics/client";

export function DownloadLink({ href, name, children }: { href: string; name: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      download
      className="text-terracotta-deep underline"
      onClick={() => trackEvent("document_download", { name })}
    >
      {children}
    </a>
  );
}
