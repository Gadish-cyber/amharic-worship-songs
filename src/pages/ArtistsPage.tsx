import { artists } from "@/data/lyrics";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function ArtistsPage() {
  const navigate = useNavigate();

  return (
    <div className="safe-bottom min-h-screen bg-background px-4 pt-6">
      <h1 className="mb-4 font-ethiopic-display text-2xl font-bold text-foreground">ዘማሪዎች</h1>
      <div className="flex flex-col gap-2">
        {artists.map((artist, i) => (
          <motion.button
            key={artist}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            onClick={() => navigate(`/artist/${encodeURIComponent(artist)}`)}
            className="press-scale flex items-center justify-between rounded-lg border border-border bg-card p-4 shadow-card"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-ethiopic-display text-sm font-bold text-primary">
                {artist.charAt(0)}
              </div>
              <span className="font-ethiopic text-sm font-medium text-foreground">{artist}</span>
            </div>
            <ChevronRight size={16} className="text-muted-foreground" />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
