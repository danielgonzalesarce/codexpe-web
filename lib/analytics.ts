type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      action: string,
      params?: AnalyticsPayload,
    ) => void;
  }
}

export function trackEvent(
  eventName:
    | "click_whatsapp"
    | "click_cotizar"
    | "submit_lead"
    | "click_proyecto",
  params?: AnalyticsPayload,
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}
