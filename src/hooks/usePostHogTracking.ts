// analytics/usePostHogTracking.ts
import { usePostHog } from "posthog-js/react";

// shared prop type
type Props = Record<string, unknown>;

// util to derive safe URL props
const urlProps = () => ({
  $current_url: typeof window !== "undefined" ? window.location.href : undefined,
  $pathname: typeof window !== "undefined" ? window.location.pathname : undefined,
});

export const usePostHogTracking = () => {
  const posthog = usePostHog();

  const trackEvent = (eventName: string, properties: Props = {}) => {
    if (!posthog) return;
    posthog.capture(eventName, { ...properties, ...urlProps() });
  };


  // attach properties to *all* future events (client-side "profile" fields)
  const setUserProperties = (properties: Props) => {
    if (!posthog) return;
    posthog.register(properties);
  };

  // canonical SPA pageview
  const trackPageView = (pageName?: string) => {
    if (!posthog) return;
    posthog.capture("$pageview", {
      page: pageName,
      ...urlProps(),
    });
  };

  const trackButtonClick = (buttonName: string, properties?: Props) =>
    trackEvent("button_clicked", { button_name: buttonName, ...properties });

  const trackFormSubmit = (formName: string, properties?: Props) =>
    trackEvent("form_submitted", { form_name: formName, ...properties });

  const trackDownload = (fileName: string, fileType?: string) =>
    trackEvent("file_downloaded", { file_name: fileName, file_type: fileType });

  const trackExternalLink = (externalUrl: string, linkText?: string) =>
    trackEvent("external_link_clicked", { external_url: externalUrl, link_text: linkText });

  // optional: stable anonymous id without identify()
  const ensureAnonId = () => {
    if (!posthog || typeof window === "undefined") return;
    const k = "anonId";
    let id = localStorage.getItem(k);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(k, id);
      posthog.register_once({ anonId: id });
    }
  };

  return {
    trackEvent,
    setUserProperties,
    trackPageView,
    trackButtonClick,
    trackFormSubmit,
    trackDownload,
    trackExternalLink,
    ensureAnonId,
    posthog,
  };
};