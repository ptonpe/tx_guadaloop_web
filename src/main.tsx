import React from "react";
import { createRoot } from "react-dom/client";
import { PostHogProvider } from "posthog-js/react";
import App from "./App.tsx";
import "./index.css";

console.log("🔑 PH KEY:", import.meta.env.VITE_PUBLIC_POSTHOG_KEY);
console.log("🌍 PH HOST:", import.meta.env.VITE_PUBLIC_POSTHOG_HOST);
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PostHogProvider
      apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_KEY!}
      options={{
        api_host:
          import.meta.env.VITE_PUBLIC_POSTHOG_HOST || "https://app.posthog.com",
        capture_pageview: false,
        capture_pageleave: true,
        persistence: "localStorage",
        disable_cookie: true,
        person_profiles: "always",
        autocapture: true,
      }}
    >
      <App />
    </PostHogProvider>
  </React.StrictMode>
);
