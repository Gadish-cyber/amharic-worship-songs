import { useParams, useNavigate } from "react-router-dom";
import { useSongs } from "@/hooks/useSongs";
import { categories } from "@/data/lyrics";
import SongCard from "@/components/SongCard";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CategorySongsPage() {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const { getSongsByCategory, toggleFavorite } = useSongs();
  const songs = getSongsByCategory(name || "");
  const cat = categories.find((c) => c.name === name);

  return (
    <div className="safe-bottom min-h-screen bg-background px-4 pt-6">
      <Button variant="link" onClick={() => navigate(-1)} className="press-scale mb-4 flex items-center gap-2 p-0 text-primary">
        <ArrowLeft size={18} />
        <span className="font-ethiopic text-sm">ተመለስ</span>
      </Button>
      <h1 className="mb-4 flex items-center gap-2 font-ethiopic-display text-xl font-bold text-foreground">
        {cat && <cat.icon size={24} aria-hidden="true" className="shrink-0 text-primary" />}
        {cat?.amharic || name}
      </h1>
      <div className="flex flex-col gap-2">
        {songs.map((song, i) => (
          <SongCard key={song.id} song={song} onToggleFavorite={toggleFavorite} index={i} />
        ))}
      </div>
    </div>
  );
}
