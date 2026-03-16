import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import BottomNav from "@/components/BottomNav";
import Index from "./pages/Index";
import SearchPage from "./pages/SearchPage";
import ArtistsPage from "./pages/ArtistsPage";
import ArtistSongsPage from "./pages/ArtistSongsPage";
import CategorySongsPage from "./pages/CategorySongsPage";
import FavoritesPage from "./pages/FavoritesPage";
import SongPage from "./pages/SongPage";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/artists" element={<ArtistsPage />} />
          <Route path="/artist/:name" element={<ArtistSongsPage />} />
          <Route path="/category/:name" element={<CategorySongsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/song/:id" element={<SongPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <BottomNav />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
