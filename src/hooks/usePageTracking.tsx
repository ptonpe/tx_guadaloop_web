import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import posthog from 'posthog-js';

const usePageTracking = () => {
  const location = useLocation();

  useEffect(() => {
    posthog.capture('page_view', { path: location.pathname });
  }, [location]);
};

export default usePageTracking;
