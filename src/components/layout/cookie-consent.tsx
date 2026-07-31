"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  readConsent,
  writeConsent,
  DEFAULT_CONSENT,
  type CookieConsent,
} from "@/modules/analytics/consent";
import { Button } from "@/components/ui/button";

export function CookieConsentBanner() {
  const t = useTranslations("cookies");
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [draft, setDraft] = useState<CookieConsent>(DEFAULT_CONSENT);

  useEffect(() => {
    const consent = readConsent();
    if (!consent.decided) {
      setVisible(true);
      setDraft(consent);
    }
  }, []);

  if (!visible) return null;

  function accept(analytics: boolean, marketing: boolean) {
    writeConsent({ necessary: true, analytics, marketing });
    setVisible(false);
  }

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background p-6 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]"
    >
      <div className="container mx-auto max-w-4xl">
        <h2 id="cookie-consent-title" className="font-serif text-lg">
          {t("title")}
        </h2>
        <p className="mt-2 text-sm text-text-muted">{t("message")}</p>

        {customizing ? (
          <div className="mt-4 flex flex-col gap-3">
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" checked disabled className="mt-1" />
              <span>
                <strong>{t("necessary")}</strong>
                <br />
                <span className="text-text-muted">{t("necessaryDesc")}</span>
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={draft.analytics}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, analytics: e.target.checked }))
                }
                className="mt-1"
              />
              <span>
                <strong>{t("analytics")}</strong>
                <br />
                <span className="text-text-muted">{t("analyticsDesc")}</span>
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={draft.marketing}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, marketing: e.target.checked }))
                }
                className="mt-1"
              />
              <span>
                <strong>{t("marketing")}</strong>
                <br />
                <span className="text-text-muted">{t("marketingDesc")}</span>
              </span>
            </label>
            <div className="mt-2 flex flex-wrap gap-3">
              <Button
                size="sm"
                onClick={() => accept(draft.analytics, draft.marketing)}
              >
                {t("save")}
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap gap-3">
            <Button size="sm" onClick={() => accept(true, true)}>
              {t("acceptAll")}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => accept(false, false)}
            >
              {t("rejectAll")}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setCustomizing(true)}
            >
              {t("customize")}
            </Button>
            <Link
              href="/cookies"
              className="ml-auto self-center text-xs text-text-muted underline"
            >
              Más información
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
