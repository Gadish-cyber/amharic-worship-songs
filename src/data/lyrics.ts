import { BookOpen, Cross, Music2, Sparkles, Users } from "lucide-react";

export interface Song {
  id: number;
  title: string;
  artist: string;
  category: string;
  lyrics: string;
  year: number | null;
  createdAt: number;
  isFavorite?: boolean;
}

export const categories = [
  { name: "Worship", amharic: "አምልኮ", icon: Cross },
  { name: "Praise", amharic: "ምስጋና", icon: Music2 },
  { name: "Choir", amharic: "መዘምራን", icon: Users },
  { name: "Youth", amharic: "ወጣቶች", icon: Sparkles },
  { name: "Old Mezmur", amharic: "የቆዩ መዝሙሮች", icon: BookOpen },
];

interface RawSong {
  id: number;
  title: string;
  artist: string;
  category: string;
  lyrics: string;
  year: number | null;
}

let cache: Promise<Song[]> | null = null;

/**
 * The full library ships as a static file (public/lyrics.json) built from the
 * CC0-licensed Ethiopian gospel lyrics dataset at
 * https://github.com/zekarias-tilahun/am-gospel-songs
 * It is fetched once and kept in memory for the rest of the session.
 */
export function loadSongs(): Promise<Song[]> {
  if (!cache) {
    cache = fetch(`${import.meta.env.BASE_URL}lyrics.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`lyrics.json: ${res.status}`);
        return res.json() as Promise<RawSong[]>;
      })
      .then((rows) =>
        rows.map((row) => ({
          ...row,
          createdAt: Date.UTC(row.year ?? 1985, 0, 1) + row.id,
        }))
      )
      .catch((err) => {
        cache = null;
        throw err;
      });
  }
  return cache;
}
