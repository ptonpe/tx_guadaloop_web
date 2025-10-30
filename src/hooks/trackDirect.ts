// analytics/trackDirect.ts
import posthog from "posthog-js";

const urlProps = () => ({
  $current_url: typeof window !== "undefined" ? window.location.href : undefined,
  $pathname: typeof window !== "undefined" ? window.location.pathname : undefined,
});

export const trackEventDirect = (eventName: string, properties?: Record<string, unknown>) => {
  if (!posthog?.__loaded) return; // guard before init
  posthog.capture(eventName, { ...properties, ...urlProps() });
};

export const trackButtonClickDirect = (buttonName: string, properties?: Record<string, unknown>) =>
  trackEventDirect("button_clicked", { button_name: buttonName, ...properties });

export const trackFormSubmitDirect = (formName: string, properties?: Record<string, unknown>) =>
  trackEventDirect("form_submitted", { form_name: formName, ...properties });