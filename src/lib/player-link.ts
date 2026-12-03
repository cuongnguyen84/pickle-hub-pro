/**
 * Rankings tables (WPR, DUPR) carry display names from external sources.
 * This resolves them against the local pro-profile index so names can link
 * to profiles. Unmatched names stay unlinked on purpose, with no guessed
 * slugs.
 */
import { PLAYER_INDEX, playerProfilePath } from "../content/players/players";

export { playerProfilePath };

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/\s+/g, " ")
    .trim();
}

const profilesByNormalizedName = new Map<
  string,
  { slug: string; hasVi: boolean }
>();

for (const entry of PLAYER_INDEX) {
  const profile = {
    slug: entry.slug,
    hasVi: entry.hasVi,
  };

  profilesByNormalizedName.set(normalizeName(entry.name), profile);

  if (entry.nameVi) {
    profilesByNormalizedName.set(normalizeName(entry.nameVi), profile);
  }
}

export function playerProfileSlugForName(
  name: string,
): { slug: string; hasVi: boolean } | null {
  return profilesByNormalizedName.get(normalizeName(name)) ?? null;
}
