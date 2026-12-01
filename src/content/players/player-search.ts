import type { PlayerIndexEntry } from "./players";

/**
 * Player hub search - UI-free matching helpers (SEO expansion round 2,
 * 2026-12-01). Kept separate from the hub page so the client-side filter
 * can be replaced by a server search later without touching the UI.
 * Matching is diacritics-insensitive and per-word: "ly hoang nam" and
 * "hoang nam" both match "Lý Hoàng Nam"; every query word must appear
 * in the entry's name text (EN name + VI name combined).
 */
export function normalizeForSearch(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/\s+/g, " ")
    .trim();
}

export function searchPlayers(
  entries: PlayerIndexEntry[],
  query: string,
  lang: "en" | "vi",
): PlayerIndexEntry[] {
  // The lang argument stays in the signature for a future server search
  // implementation; the client filter matches both name forms either way.
  void lang;

  const normalizedQuery = normalizeForSearch(query);
  if (!normalizedQuery) {
    return entries;
  }

  const words = normalizedQuery.split(" ");

  return entries.filter((entry) => {
    const searchableText = normalizeForSearch(`${entry.name} ${entry.nameVi ?? ""}`);
    return words.every((word) => searchableText.includes(word));
  });
}
