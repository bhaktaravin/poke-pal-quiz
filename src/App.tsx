import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Leaderboard from "./pages/Leaderboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <div className="crt-tv">
        {/* Corner screws */}
        <div className="crt-screw tl" aria-hidden="true" />
        <div className="crt-screw tr" aria-hidden="true" />
        <div className="crt-screw bl" aria-hidden="true" />
        <div className="crt-screw br" aria-hidden="true" />

        {/* Screen */}
        <div className="crt-screen">
          <div className="crt-vignette" aria-hidden="true" />
          <div className="crt-noise" aria-hidden="true" />
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </div>

        {/* Speaker grille */}
        <div className="crt-speaker" aria-hidden="true">
          {Array.from({ length: 11 }).map((_, i) => <span key={i} />)}
        </div>
      </div>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
