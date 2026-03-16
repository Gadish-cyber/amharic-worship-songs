import { useParams, useNavigate } from "react-router-dom";
import { useSongs } from "@/hooks/useSongs";
import SongCard from "@/components/SongCard";
import { ArrowLeft } from "lucide-react";

export default function ArtistSongsPage() {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const { getSongsByArtist, toggleFavorite } = useSongs();
  const songs = getSongsByArtist(decodeURIComponent(name || ""));

  return (
    <div className="safe-bottom min-h-screen bg-background px-4 pt-6">
      <button onClick={() => navigate(-1)} className="press-scale mb-4 flex items-center gap-2 text-primary">
        <ArrowLeft size={18} />
        <span className="font-ethiopic text-sm">ተመለስ</span>
      </button>
      <h1 className="mb-4 font-ethiopic-display text-xl font-bold text-foreground">
        {decodeURIComponent(name || "")}
      </h1>
      <div className="flex flex-col gap-2">
        {songs.map((song, i) => (
          <SongCard key={song.id} song={song} onToggleFavorite={toggleFavorite} index={i} />
        ))}
      </div>
    </div>
  );
}
