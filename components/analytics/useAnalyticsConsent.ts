"use client";

import { useEffect, useState } from "react";
import {
  type AnalyticsConsentState,
  hasUnsavedAnalyticsChoice,
  readAnalyticsConsent,
  subscribeToAnalyticsConsent,
} from "@/lib/analytics-consent";

export function useAnalyticsConsent() {
  const [consent, setConsent] = useState<AnalyticsConsentState>("unset");
  const [unsaved, setUnsaved] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    function refresh(state: AnalyticsConsentState) {
      setConsent(state);
      setUnsaved(hasUnsavedAnalyticsChoice());
      setLoaded(true);
    }
    refresh(readAnalyticsConsent());
    return subscribeToAnalyticsConsent(refresh);
  }, []);

  return { consent, loaded, unsaved };
}
