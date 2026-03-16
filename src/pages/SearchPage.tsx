import { useState } from "react";
import { useSongs } from "@/hooks/useSongs";
import SongCard from "@/components/SongCard";
import { Search } from "lucide-react";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const { searchSongs, toggleFavorite } = useSongs();
  const results = searchSongs(query);

  return (
    <div className="safe-bottom min-h-screen bg-background px-4 pt-6">
      <h1 className="mb-4 font-ethiopic-display text-2xl font-bold text-foreground">ፈልግ</h1>

      <div className="relative mb-6">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="መዝሙር ፈልግ..."
          className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-4 font-ethiopic text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      {query && results.length === 0 && (
        <div className="flex flex-col items-center pt-20 text-center">
          <p className="font-ethiopic text-muted-foreground">ምንም መዝሙር አልተገኘም</p>
        </div>
      )}

      <div className="flex flex-col gap-2">
        {results.map((song, i) => (
          <SongCard key={song.id} song={song} onToggleFavorite={toggleFavorite} index={i} />
        ))}
      </div>
    </div>
  );
}
