import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import MyStory from "./pages/MyStory";
import Career from "./pages/Career";
import Hobbies from "./pages/Hobbies";
import Books from "./pages/hobbies/Books";
import Amigurumi from "./pages/hobbies/Amigurumi";
import Puzzles from "./pages/hobbies/Puzzles";
import Games from "./pages/hobbies/Games";
import FoodRecs from "./pages/FoodRecs";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/my-story" element={<MyStory />} />
          <Route path="/career" element={<Career />} />
          <Route path="/hobbies" element={<Hobbies />} />
          <Route path="/hobbies/books" element={<Books />} />
          <Route path="/hobbies/amigurumi" element={<Amigurumi />} />
          <Route path="/hobbies/puzzles" element={<Puzzles />} />
          <Route path="/hobbies/games" element={<Games />} />
          <Route path="/food" element={<FoodRecs />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
