import { Song } from "@/data/lyrics";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface Props {
  song: Song;
  onToggleFavorite: (id: number) => void;
  index?: number;
}

export default function SongCard({ song, onToggleFavorite, index = 0 }: Props) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
      className="press-scale flex items-center gap-3 rounded-lg border border-border bg-card p-4 shadow-card"
      onClick={() => navigate(`/song/${song.id}`)}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 font-ethiopic-display text-sm font-bold text-primary">
        {song.title.charAt(0)}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-ethiopic-display text-sm font-semibold text-foreground">
          {song.title}
        </h3>
        <p className="truncate font-ethiopic text-xs text-muted-foreground">
          {song.artist} · {song.category}
        </p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(song.id);
        }}
        className="press-scale shrink-0 p-2"
      >
        <Heart
          size={18}
          className={song.isFavorite ? "fill-primary text-primary" : "text-muted-foreground"}
        />
      </button>
    </motion.div>
  );
}
