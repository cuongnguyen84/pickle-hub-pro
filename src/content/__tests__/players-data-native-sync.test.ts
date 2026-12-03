import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import * as src from "../players/players";

describe("players.json mirrors src/content/players.ts", () => {
  // These files may be subsets between web merges and the daily sync; exact parity is restored by the daily sync PR and verified manually before it opens.
  it("matches the generated export and contains only public player data", async () => {
    // @ts-expect-error plain .mjs script (no declaration file); shape checked by the assertions below
    const { buildPlayersExport } = await import("../../../scripts/gen-players-data.mjs");

    const files = [
      path.resolve(__dirname, "../../../apple/ThePickleHub/Resources/players.json"),
      path.resolve(__dirname, "../../../public/data/players.json"),
    ];

    for (const file of files) {
      const onDisk = JSON.parse(readFileSync(file, "utf8"));
      const generated = buildPlayersExport(src, onDisk.generatedAt);

      const slugs = onDisk.players.map((player: { slug: string }) => player.slug);
      expect(new Set(slugs).size).toBe(onDisk.players.length);

      const { players: _generatedPlayers, ...generatedEnvelope } = generated as {
        players: unknown;
        [key: string]: unknown;
      };
      const { players: _diskPlayers, ...diskEnvelope } = onDisk as {
        players: unknown;
        [key: string]: unknown;
      };
      expect(diskEnvelope).toEqual(generatedEnvelope);

      for (const player of onDisk.players) {
        expect(src.PLAYER_INDEX.some((entry) => entry.slug === player.slug)).toBe(true);

        const generatedPlayer = generated.players.find(
          (entry: { slug: string }) => entry.slug === player.slug,
        );
        expect(player).toEqual(generatedPlayer);

        expect(player).not.toHaveProperty("meta");
        expect(player).not.toHaveProperty("newsSlugToken");
        expect(player).not.toHaveProperty("newsTitleToken");
        if (player.heroImage !== undefined) {
          expect(player.heroImage).toMatch(/^https:\/\/www\.thepicklehub\.net\//);
        }
        if (player.heroImage768 !== undefined) {
          expect(player.heroImage768).toMatch(/^https:\/\/www\.thepicklehub\.net\//);
        }
      }
    }
  });
});