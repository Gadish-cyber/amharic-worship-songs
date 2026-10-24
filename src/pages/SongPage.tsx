import { useParams, useNavigate } from "react-router-dom";
import { useSongs } from "@/hooks/useSongs";
import { useSettings } from "@/hooks/useSettings";
import { ArrowLeft, Heart, Copy, Share2, Minus, Plus, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function SongPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getSongById, toggleFavorite, loading } = useSongs();
  const { settings, update } = useSettings();
  const song = getSongById(Number(id));
  const scrollRef = useRef<HTMLDivElement>(null);
  const [autoScroll, setAutoScroll] = useState(false);

  useEffect(() => {
    if (!autoScroll || !scrollRef.current) return;
    const el = scrollRef.current;
    const interval = setInterval(() => {
      el.scrollTop += settings.autoScrollSpeed * 0.5;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight) setAutoScroll(false);
    }, 30);
    return () => clearInterval(interval);
  }, [autoScroll, settings.autoScrollSpeed]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="font-ethiopic text-muted-foreground">ይጫናል…</p>
      </div>
    );
  }

  if (!song) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="font-ethiopic text-muted-foreground">መዝሙሩ አልተገኘም</p>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(`${song.title}\n${song.artist}\n\n${song.lyrics}`);
    toast.success("ተቀድቷል!");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: song.title, text: `${song.title} - ${song.artist}\n\n${song.lyrics}` });
    } else {
      handleCopy();
    }
  };

  const stanzas = song.lyrics.split("\n\n");

  return (
    <div ref={scrollRef} className="min-h-screen overflow-y-auto bg-background">
      {/* Top bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/80 px-4 py-3 backdrop-blur-xl">
        <button onClick={() => navigate(-1)} className="press-scale p-1">
          <ArrowLeft size={20} className="text-foreground" />
        </button>
        <div className="flex items-center gap-1">
          <button onClick={() => update({ fontSize: Math.max(14, settings.fontSize - 2) })} className="press-scale p-2">
            <Minus size={16} className="text-muted-foreground" />
          </button>
          <span className="w-8 text-center font-ethiopic text-xs text-muted-foreground">{settings.fontSize}</span>
          <button onClick={() => update({ fontSize: Math.min(40, settings.fontSize + 2) })} className="press-scale p-2">
            <Plus size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Song content */}
      <div className="px-4 pb-32 pt-6">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-ethiopic-display text-xl font-bold text-foreground"
        >
          {song.title}
        </motion.h1>
        <p className="mt-1 font-ethiopic text-sm text-muted-foreground">
          {song.artist}
          {song.year ? ` · ${song.year}` : ""}
        </p>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          {[
            { icon: Heart, label: song.isFavorite ? "ተወዷል" : "ውደድ", onClick: () => toggleFavorite(song.id), active: song.isFavorite },
            { icon: Copy, label: "ቅዳ", onClick: handleCopy },
            { icon: Share2, label: "አጋራ", onClick: handleShare },
          ].map(({ icon: Icon, label, onClick, active }) => (
            <button
              key={label}
              onClick={onClick}
              className="press-scale flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs shadow-card"
            >
              <Icon size={14} className={active ? "fill-primary text-primary" : "text-muted-foreground"} />
              <span className="font-ethiopic text-foreground">{label}</span>
            </button>
          ))}
        </div>

        {/* Lyrics */}
        <div className="mt-8 space-y-6">
          {stanzas.map((stanza, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="lyric-text text-foreground"
              style={{ fontSize: `${settings.fontSize}px` }}
            >
              {stanza.split("\n").map((line, j) => (
                <span key={j}>
                  {line}
                  {j < stanza.split("\n").length - 1 && <br />}
                </span>
              ))}
            </motion.p>
          ))}
        </div>
      </div>

      {/* Auto-scroll FAB */}
      <div className="fixed bottom-20 right-4 z-20">
        <Button
          variant={autoScroll ? "default" : "outline"}
          title={autoScroll ? "Pause auto-scroll" : "Start auto-scroll"}
          aria-pressed={autoScroll}
          onClick={() => setAutoScroll(!autoScroll)}
          className={`press-scale rounded-full px-4 py-2.5 text-xs font-medium shadow-lg transition-colors ${
            autoScroll ? "bg-primary text-primary-foreground" : "border border-border bg-card text-foreground"
          }`}
        >
          {autoScroll ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span className="font-ethiopic">{autoScroll ? "ቁም" : "ሩጫ"}</span>
        </Button>
      </div>
    </div>
  );
}
