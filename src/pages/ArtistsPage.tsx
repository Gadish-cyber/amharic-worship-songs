import { useSongs } from "@/hooks/useSongs";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Users } from "lucide-react";

export default function ArtistsPage() {
  const navigate = useNavigate();
  const { artists, loading } = useSongs();

  return (
    <div className="safe-bottom min-h-screen bg-background px-4 pt-6">
      <h1 className="mb-4 font-ethiopic-display text-2xl font-bold text-foreground">ዘማሪዎች</h1>

      {loading && (
        <p className="pt-20 text-center font-ethiopic text-sm text-muted-foreground">ይጫናል…</p>
      )}

      {!loading && artists.length === 0 && (
        <div className="flex flex-col items-center pt-20 text-center">
          <Users size={48} className="mb-4 text-muted-foreground/30" />
          <p className="font-ethiopic text-muted-foreground">ምንም ዘማሪ አልተገኘም</p>
        </div>
      )}

      <div className="flex flex-col gap-2">
        {artists.map((artist, i) => (
          <motion.button
            key={artist}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.02, 0.4) }}
            onClick={() => navigate(`/artist/${encodeURIComponent(artist)}`)}
            className="press-scale flex items-center justify-between rounded-lg border border-border bg-card p-4 shadow-card"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-ethiopic-display text-sm font-bold text-primary">
                {artist.charAt(0)}
              </div>
              <span className="truncate font-ethiopic text-sm font-medium text-foreground">{artist}</span>
            </div>
            <ChevronRight size={16} className="shrink-0 text-muted-foreground" />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
