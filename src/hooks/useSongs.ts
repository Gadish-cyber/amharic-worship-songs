import { useState, useCallback, useMemo } from "react";
import { songsData, Song } from "@/data/lyrics";

const FAVORITES_KEY = "amharic-gospel-favorites";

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

  const songs: Song[] = useMemo(
    () => songsData.map((s) => ({ ...s, isFavorite: favoriteIds.has(s.id) })),
    [favoriteIds]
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

  const popularSongs = useMemo(() => songs.slice(0, 6), [songs]);

  const searchSongs = useCallback(
    (query: string) => {
      if (!query.trim()) return [];
      const q = query.toLowerCase();
      return songs.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q) ||
          s.lyrics.toLowerCase().includes(q)
      );
    },
    [songs]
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
    toggleFavorite,
    searchSongs,
    getSongsByArtist,
    getSongsByCategory,
    getSongById,
  };
}
