import { useState, useCallback, useEffect, useMemo } from "react";
import { loadSongs, Song } from "@/data/lyrics";

const FAVORITES_KEY = "amharic-gospel-favorites";
const RESULT_LIMIT = 60;

function loadFavorites(): Set<number> {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function useSongs() {
  const [favoriteIds, setFavoriteIds] = useState<Set<number>>(loadFavorites);
  const [allSongs, setAllSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    loadSongs()
      .then((rows) => {
        if (alive) {
          setAllSongs(rows);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (alive) {
          setError(err instanceof Error ? err.message : "load failed");
          setLoading(false);
        }
      });
    return () => {
      alive = false;
    };
  }, []);

  const songs: Song[] = useMemo(
    () => allSongs.map((s) => ({ ...s, isFavorite: favoriteIds.has(s.id) })),
    [allSongs, favoriteIds]
  );

  const toggleFavorite = useCallback((id: number) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([...next]));
      return next;
    });
  }, []);

  const favorites = useMemo(() => songs.filter((s) => s.isFavorite), [songs]);

  const recentSongs = useMemo(
    () => [...songs].sort((a, b) => b.createdAt - a.createdAt).slice(0, 6),
    [songs]
  );

  // One song from each of the most prolific singers — a fair "popular" strip
  // when there is no play-count data.
  const popularSongs = useMemo(() => {
    const byArtist = new Map<string, Song[]>();
    for (const s of songs) {
      const list = byArtist.get(s.artist);
      if (list) list.push(s);
      else byArtist.set(s.artist, [s]);
    }
    return [...byArtist.values()]
      .sort((a, b) => b.length - a.length)
      .slice(0, 6)
      .map((list) => list[0]);
  }, [songs]);

  const searchSongs = useCallback(
    (query: string) => {
      if (!query.trim()) return [];
      const q = query.toLowerCase();
      const hits: Song[] = [];
      for (const s of songs) {
        if (
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q) ||
          s.lyrics.toLowerCase().includes(q)
        ) {
          hits.push(s);
          if (hits.length >= RESULT_LIMIT) break;
        }
      }
      return hits;
    },
    [songs]
  );

  const artists = useMemo(
    () => [...new Set(allSongs.map((s) => s.artist))].sort((a, b) => a.localeCompare(b, "am")),
    [allSongs]
  );

  const getSongsByArtist = useCallback(
    (artist: string) => songs.filter((s) => s.artist === artist),
    [songs]
  );

  const getSongsByCategory = useCallback(
    (category: string) => songs.filter((s) => s.category === category),
    [songs]
  );

  const getSongById = useCallback(
    (id: number) => songs.find((s) => s.id === id),
    [songs]
  );

  return {
    songs,
    favorites,
    recentSongs,
    popularSongs,
    artists,
    loading,
    error,
    toggleFavorite,
    searchSongs,
    getSongsByArtist,
    getSongsByCategory,
    getSongById,
  };
}
