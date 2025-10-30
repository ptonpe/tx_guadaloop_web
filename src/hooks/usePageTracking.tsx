// analytics/usePageTracking.ts
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePostHog } from "posthog-js/react";

const usePageTracking = () => {
  const { pathname, search } = useLocation();
  const posthog = usePostHog();

  useEffect(() => {
    if (!posthog) return;
    posthog.capture("$pageview", {
      $current_url: window.location.href,
      $pathname: pathname,
      $referrer: document.referrer || undefined,
      // optional: UTM capture for SPA
      ...(search ? Object.fromEntries(new URLSearchParams(search)) : {}),
    });
  }, [pathname, search, posthog]);
};

export default usePageTracking;