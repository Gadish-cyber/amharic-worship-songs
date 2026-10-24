import { useParams, useNavigate } from "react-router-dom";
import { useSongs } from "@/hooks/useSongs";
import SongCard from "@/components/SongCard";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 40;

export default function ArtistSongsPage() {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const { getSongsByArtist, toggleFavorite, loading } = useSongs();
  const songs = getSongsByArtist(decodeURIComponent(name || ""));
  const [shown, setShown] = useState(PAGE_SIZE);

  return (
    <div className="safe-bottom min-h-screen bg-background px-4 pt-6">
      <button onClick={() => navigate(-1)} className="press-scale mb-4 flex items-center gap-2 text-primary">
        <ArrowLeft size={18} />
        <span className="font-ethiopic text-sm">ተመለስ</span>
      </button>
      <h1 className="mb-4 font-ethiopic-display text-xl font-bold text-foreground">
        {decodeURIComponent(name || "")}
      </h1>

      {loading && (
        <p className="pt-20 text-center font-ethiopic text-sm text-muted-foreground">ይጫናል…</p>
      )}

      {!loading && songs.length === 0 && (
        <p className="pt-20 text-center font-ethiopic text-sm text-muted-foreground">ምንም መዝሙር አልተገኘም</p>
      )}

      <div className="flex flex-col gap-2">
        {songs.slice(0, shown).map((song, i) => (
          <SongCard key={song.id} song={song} onToggleFavorite={toggleFavorite} index={i % PAGE_SIZE} />
        ))}
      </div>

      {songs.length > shown && (
        <Button
          variant="outline"
          onClick={() => setShown((s) => s + PAGE_SIZE)}
          className="press-scale mt-4 w-full rounded-xl border border-border bg-card py-3 shadow-card"
        >
          <span className="font-ethiopic text-sm text-foreground">
            ተጨማሪ አሳይ ({songs.length - shown})
          </span>
        </Button>
      )}
    </div>
  );
}
