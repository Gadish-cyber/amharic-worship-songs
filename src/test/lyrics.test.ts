import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const CATEGORY_NAMES = ["Worship", "Praise", "Choir", "Youth", "Old Mezmur"];

type Row = {
  id: number;
  title: string;
  artist: string;
  category: string;
  lyrics: string;
  year: number | null;
};

const rows = JSON.parse(
  readFileSync(resolve(process.cwd(), "public/lyrics.json"), "utf-8")
) as Row[];

describe("bundled lyrics library", () => {
  it("ships the whole cleaned dataset", () => {
    expect(rows.length).toBeGreaterThanOrEqual(2000);
  });

  it("has a unique id per song", () => {
    expect(new Set(rows.map((r) => r.id)).size).toBe(rows.length);
  });

  it("gives every song a title, singer and body of lyrics", () => {
    for (const r of rows) {
      expect(r.title.trim().length).toBeGreaterThan(0);
      expect(r.artist.trim().length).toBeGreaterThan(0);
      expect(r.lyrics.trim().length).toBeGreaterThan(100);
    }
  });

  it("only uses categories the app renders", () => {
    for (const r of rows) expect(CATEGORY_NAMES).toContain(r.category);
  });

  it("leaves no dataset separators in the lyrics", () => {
    for (const r of rows) {
      expect(r.lyrics).not.toContain("|");
      expect(r.lyrics).not.toContain("፡");
      expect(r.lyrics).not.toMatch(/\s{2,}/);
    }
  });
});
