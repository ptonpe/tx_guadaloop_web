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
import Blogs from "./components/Blogs";
import BlogPostPage from "./components/BlogPostPage";
import usePageTracking from "./hooks/usePageTracking";

const queryClient = new QueryClient();

// Component that uses the router context
const AppContent = () => {
  usePageTracking();
  
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Index />} />
        <Route path="engineering" element={<Engineering />} />
        <Route path="business" element={<Business />} />
        <Route path="research" element={<Research />} />
        <Route path="leadership" element={<Leadership />} />
        <Route path="sponsors" element={<Sponsors />} />
        <Route path="Press+Events" element={<Press />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="Blogs" element={<Blogs />} />
        <Route path="blogs/:slug" element={<BlogPostPage />} />
        <Route path="Blogs/:slug" element={<BlogPostPage />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
        <Analytics />
      </TooltipProvider>
    </QueryClientProvider>
  );
};


export default App;
