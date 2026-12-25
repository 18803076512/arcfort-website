export type AnalyticsConsentChoice = "granted" | "denied";
export type AnalyticsConsentState = AnalyticsConsentChoice | "unset";

export const analyticsConsentStorageKey = "arcfort_analytics_consent";
export const analyticsConsentChangeEvent = "arcfort:analytics-consent-change";
const unsavedKey = "arcfort_analytics_opt_out_pending";
let unsavedInThisPage = false;

function isAnalyticsConsentChoice(value: unknown): value is AnalyticsConsentChoice {
  return value === "granted" || value === "denied";
}

export function hasUnsavedAnalyticsChoice() {
  if (typeof window === "undefined") return false;
  if (unsavedInThisPage) return true;
  try {
    return window.sessionStorage.getItem(unsavedKey) === "1";
  } catch {
    return false;
  }
}

export function readAnalyticsConsent(): AnalyticsConsentState {
  if (typeof window === "undefined") return "unset";
  if (hasUnsavedAnalyticsChoice()) return "denied";
  try {
    const value = window.localStorage.getItem(analyticsConsentStorageKey);
    return isAnalyticsConsentChoice(value) ? value : "unset";
  } catch {
    return "unset";
  }
}

export function writeAnalyticsConsent(choice: AnalyticsConsentChoice) {
  if (typeof window === "undefined") return;

  // Stop events even if the old grant is still readable while writes are blocked.
  unsavedInThisPage = true;
  try {
    window.localStorage.setItem(analyticsConsentStorageKey, choice);
    unsavedInThisPage = window.localStorage.getItem(analyticsConsentStorageKey) !== choice;
  } catch {
    // Remain opted out on storage errors.
  }

  if (unsavedInThisPage) {
    try {
      if (window.localStorage.getItem(analyticsConsentStorageKey) === "granted") {
        window.localStorage.removeItem(analyticsConsentStorageKey);
      }
    } catch {
      // Read-only storage can prevent removal as well.
    }
  }

  try {
    if (unsavedInThisPage) window.sessionStorage.setItem(unsavedKey, "1");
    else window.sessionStorage.removeItem(unsavedKey);
  } catch {
    // The in-memory preference still protects the current page.
  }
  window.dispatchEvent(new Event(analyticsConsentChangeEvent));
}

export function subscribeToAnalyticsConsent(listener: (state: AnalyticsConsentState) => void) {
  if (typeof window === "undefined") return () => undefined;

  function refresh() {
    listener(readAnalyticsConsent());
  }

  function handleStorage(event: StorageEvent) {
    // A different tab clearing localStorage sends a null key.
    if (event.key === null || event.key === analyticsConsentStorageKey) refresh();
  }

  window.addEventListener(analyticsConsentChangeEvent, refresh);
  window.addEventListener("storage", handleStorage);
  window.addEventListener("pageshow", refresh);
  return () => {
    window.removeEventListener(analyticsConsentChangeEvent, refresh);
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("pageshow", refresh);
  };
}

export function isAnalyticsConsentGranted() {
  return readAnalyticsConsent() === "granted";
}
