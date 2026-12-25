// Sends a named event to Google Analytics. It does nothing until the visitor has accepted
// tracking, because the Google script is only loaded after that.
// Never pass an email address or hint text here.

type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, params);
}
