import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics} from '@vercel/analytics/react';
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Engineering from "./components/Engineering";
import Layout from "./components/Layout";
import Business from "./components/Business";
import Research from "./components/Research";
import Leadership from "./components/Leadership";
import Sponsors from "./components/Sponsors";
import Press from "./components/Press";
import usePageTracking from "./hooks/usePageTracking";
import posthog from 'posthog-js';


const queryClient = new QueryClient();
posthog.init(import.meta.env.VITE_POSTHOG_KEY, {
  api_host: 'https://app.posthog.com',
  capture_pageview: false, // disable auto pageview if you’re doing it manually
});

const App = () => {
  usePageTracking();
  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Index />} />
        <Route path="engineering" element={<Engineering />} />
        <Route path="business" element={<Business />} />
        <Route path="research" element={<Research />} />
        <Route path="leadership" element={<Leadership />} />
        <Route path="sponsors" element={<Sponsors />} />
        <Route path="Press+Events" element={<Press />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
    </TooltipProvider>
    <Analytics />
  </QueryClientProvider>
  );
};


export default App;
