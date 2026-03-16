import { useSongs } from "@/hooks/useSongs";
import SongCard from "@/components/SongCard";
import { Heart } from "lucide-react";

export default function FavoritesPage() {
  const { favorites, toggleFavorite } = useSongs();

  return (
    <div className="safe-bottom min-h-screen bg-background px-4 pt-6">
      <h1 className="mb-4 font-ethiopic-display text-2xl font-bold text-foreground">ምርጥ መዝሙሮች</h1>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center pt-20 text-center">
          <Heart size={48} className="mb-4 text-muted-foreground/30" />
          <p className="font-ethiopic text-muted-foreground">ገና ምንም መዝሙር አልተመረጠም</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {favorites.map((song, i) => (
            <SongCard key={song.id} song={song} onToggleFavorite={toggleFavorite} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
