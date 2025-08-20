import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { initPageTransitions } from "@/lib/barba";
import { siteMetadata } from "@/lib/siteConfig";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ProjectPage from "./pages/ProjectPage";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    // Initialize page transitions after component mounts
    initPageTransitions();
    
    // Set document metadata
    document.title = siteMetadata.title;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', siteMetadata.description);
    }
    
    // Global scroll performance optimizations
    const optimizeScrollPerformance = () => {
      // Disable default smooth scrolling since we're using Lenis
      document.documentElement.style.scrollBehavior = 'auto';
      
      // Optimize for mobile devices
      if ('ontouchstart' in window) {
        document.documentElement.style.touchAction = 'manipulation';
      }
      
      // Prevent zoom on double tap for mobile
      let lastTouchEnd = 0;
      document.addEventListener('touchend', (event) => {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
          event.preventDefault();
        }
        lastTouchEnd = now;
      }, false);
    };
    
    optimizeScrollPerformance();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/project/:projectId" element={<ProjectPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
