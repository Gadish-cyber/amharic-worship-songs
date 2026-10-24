import { useSongs } from "@/hooks/useSongs";
import SongCard from "@/components/SongCard";
import SectionHeader from "@/components/SectionHeader";
import { categories } from "@/data/lyrics";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const MotionButton = motion.create(Button);

export default function Index() {
  const { recentSongs, popularSongs, toggleFavorite, loading, songs } = useSongs();
  const navigate = useNavigate();

  return (
    <div className="safe-bottom min-h-screen bg-background px-4 pt-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="font-ethiopic-display text-2xl font-bold text-foreground">
          ዝማሬ ለእግዚአብሔር
        </h1>
        <p className="mt-1 font-ethiopic text-sm text-muted-foreground">
          {loading ? "በመጫን ላይ…" : `${songs.length.toLocaleString()} መዝሙሮች በስልክዎ ውስጥ`}
        </p>
      </motion.div>

      {/* Categories */}
      <SectionHeader title="ምድቦች" />
      <div className="mt-3 mb-8 flex gap-3 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat, i) => (
          <MotionButton
            key={cat.name}
             variant="outline"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => navigate(`/category/${cat.name}`)}
             className="press-scale flex h-auto shrink-0 flex-col items-center gap-1.5 rounded-xl border border-border bg-card px-5 py-3 shadow-card [&_svg]:size-5"
          >
            <cat.icon aria-hidden="true" className="text-primary" />
            <span className="font-ethiopic text-xs font-medium text-foreground">
              {cat.amharic}
            </span>
          </MotionButton>
        ))}
      </div>

      {/* Recent */}
      <SectionHeader title="በቅርቡ የተጨመሩ" />
      <div className="mt-3 mb-8 flex flex-col gap-2">
        {recentSongs.map((song, i) => (
          <SongCard key={song.id} song={song} onToggleFavorite={toggleFavorite} index={i} />
        ))}
      </div>

      {/* Popular */}
      <SectionHeader title="ተወዳጅ መዝሙሮች" />
      <div className="mt-3 flex flex-col gap-2">
        {popularSongs.map((song, i) => (
          <SongCard key={song.id} song={song} onToggleFavorite={toggleFavorite} index={i} />
        ))}
      </div>
    </div>
  );
}
