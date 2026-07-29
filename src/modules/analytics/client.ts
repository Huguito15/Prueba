import { readConsent } from "./consent";

/**
 * Capa de analítica desacoplada. En desarrollo, todos los eventos se
 * registran en consola (proveedor de demostración). En producción, si hay
 * NEXT_PUBLIC_GA4_MEASUREMENT_ID configurado y el usuario ha dado
 * consentimiento de analítica, se envían a Google Analytics 4 mediante
 * `window.gtag`. Sin consentimiento, ningún evento sale del navegador.
 */

export type AnalyticsEvent =
  | "cta_click"
  | "form_start"
  | "form_step_complete"
  | "form_abandon"
  | "form_submit"
  | "estimate_complete"
  | "booking_start"
  | "booking_complete"
  | "project_view"
  | "article_view"
  | "document_download"
  | "portal_access"
  | "language_change"
  | "phone_click"
  | "whatsapp_click"
  | "email_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(event: AnalyticsEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug(`[analytics] ${event}`, params);
  }

  const consent = readConsent();
  if (!consent.analytics) return;

  const ga4Id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
  if (ga4Id && typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}
