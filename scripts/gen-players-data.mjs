#!/usr/bin/env node
// ============================================================================
// Regenerate public/data/players.json and
// apple/ThePickleHub/Resources/players.json from
// src/content/players/players.ts (single source of truth).
// ----------------------------------------------------------------------------
// Run after every player profile update: node scripts/gen-players-data.mjs
// ============================================================================
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = await import(path.join(root, "src/content/players/players.ts"));

export function buildPlayersExport(m, generatedAt) {
  const players = m.PLAYER_INDEX.map(({ slug }) => {
    const {
      meta,
      newsSlugToken,
      newsTitleToken,
      ...profile
    } = m.getPlayerProfile(slug);

    return {
      ...profile,
      ...(profile.heroImage === undefined
        ? {}
        : { heroImage: `https://www.thepicklehub.net${profile.heroImage}` }),
      ...(profile.heroImage768 === undefined
        ? {}
        : { heroImage768: `https://www.thepicklehub.net${profile.heroImage768}` }),
    };
  });

  return { schemaVersion: 1, generatedAt, players };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const generatedAt = new Date().toISOString();
  const outputs = [
    path.join(root, "public/data/players.json"),
    path.join(root, "apple/ThePickleHub/Resources/players.json"),
  ];
  const json = JSON.stringify(buildPlayersExport(src, generatedAt), null, 2) + "\n";

  for (const out of outputs) {
    mkdirSync(path.dirname(out), { recursive: true });
    writeFileSync(out, json);
    console.log(`wrote ${path.relative(root, out)}`);
  }
}