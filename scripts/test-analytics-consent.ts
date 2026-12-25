import assert from "node:assert/strict";
import {
  analyticsConsentStorageKey,
  isAnalyticsConsentGranted,
  readAnalyticsConsent,
  subscribeToAnalyticsConsent,
  writeAnalyticsConsent,
} from "../lib/analytics-consent.ts";

const browser = new EventTarget();
const choices = new Map<string, string>();
const tab = new Map<string, string>();
let blockWrite = false;
let blockRemoval = false;
let ignoreWrite = false;
const local = {
  getItem: (key: string) => choices.get(key) ?? null,
  setItem(key: string, value: string) {
    if (blockWrite) throw new Error("Storage write blocked");
    if (!ignoreWrite) choices.set(key, value);
  },
  removeItem(key: string) {
    if (blockRemoval) throw new Error("Storage removal blocked");
    choices.delete(key);
  },
};
const previous = Object.getOwnPropertyDescriptor(globalThis, "window");
Object.defineProperty(globalThis, "window", {
  configurable: true,
  value: Object.assign(browser, {
    localStorage: local,
    sessionStorage: {
      getItem: (key: string) => tab.get(key) ?? null,
      setItem: (key: string, value: string) => tab.set(key, value),
      removeItem: (key: string) => tab.delete(key),
    },
  }),
});
const seen: string[] = [];
const off = subscribeToAnalyticsConsent((value) => seen.push(value));
try {
  writeAnalyticsConsent("granted");
  assert.equal(isAnalyticsConsentGranted(), true);
  blockWrite = blockRemoval = true;
  writeAnalyticsConsent("denied");
  assert.equal(seen.at(-1), "denied");
  assert.equal(choices.get(analyticsConsentStorageKey), "granted");
  assert.equal(isAnalyticsConsentGranted(), false, "A stale grant must not defeat withdrawal");
  assert.equal(readAnalyticsConsent(), "denied");
  blockWrite = blockRemoval = false;
  writeAnalyticsConsent("granted");
  assert.equal(isAnalyticsConsentGranted(), true);
  ignoreWrite = true;
  writeAnalyticsConsent("denied");
  assert.equal(isAnalyticsConsentGranted(), false);
  assert.equal(choices.has(analyticsConsentStorageKey), false, "Remove a stale grant if possible");
  ignoreWrite = false;
  writeAnalyticsConsent("granted");
  const n = seen.length;
  const storage = (key: string | null) =>
    browser.dispatchEvent(Object.assign(new Event("storage"), { key, storageArea: local }));
  storage("unrelated");
  assert.equal(seen.length, n);
  choices.clear();
  storage(null);
  assert.equal(seen.at(-1), "unset");
  assert.equal(isAnalyticsConsentGranted(), false);
  choices.set(analyticsConsentStorageKey, "granted");
  storage(analyticsConsentStorageKey);
  assert.equal(seen.at(-1), "granted");
  off();
  choices.clear();
  storage(null);
  assert.equal(seen.at(-1), "granted");
} finally {
  off();
  if (previous) Object.defineProperty(globalThis, "window", previous);
  else Reflect.deleteProperty(globalThis, "window");
}
console.log("Consent withdrawal, partial storage failures and cross-tab updates passed.");
