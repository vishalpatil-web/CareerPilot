import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Jobs from "./pages/Jobs";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "@/components/theme-provider";
import { GamificationProvider } from "@/context/GamificationContext";
import { DashboardLayoutProvider } from "@/context/DashboardLayoutContext";

const queryClient = new QueryClient();

const ThemeLoader = () => {
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme_color');
    if (savedTheme) {
      document.documentElement.style.setProperty('--primary', savedTheme);
      document.documentElement.style.setProperty('--indigo', savedTheme);
      document.documentElement.style.setProperty('--ring', savedTheme);
    }
  }, []);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" storageKey="vite-ui-theme">
      <GamificationProvider>
        <DashboardLayoutProvider>
          <TooltipProvider>
            <ThemeLoader />
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/about" element={<About />} />
                <Route path="/jobs" element={<Jobs />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </DashboardLayoutProvider>
      </GamificationProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
