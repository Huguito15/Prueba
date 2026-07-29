"use client";

import { useEffect } from "react";
import { trackEvent, type AnalyticsEvent } from "@/modules/analytics/client";

export function ViewTracker({
  event,
  params,
}: {
  event: AnalyticsEvent;
  params?: Record<string, unknown>;
}) {
  useEffect(() => {
    trackEvent(event, params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event]);

  return null;
}
