import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import * as src from "../players/players";

describe("players.json mirrors src/content/players.ts", () => {
  it("matches the generated export and contains only public player data", async () => {
    // @ts-expect-error plain .mjs script (no declaration file); shape checked by the assertions below
    const { buildPlayersExport } = await import("../../../scripts/gen-players-data.mjs");

    const files = [
      path.resolve(__dirname, "../../../apple/ThePickleHub/Resources/players.json"),
      path.resolve(__dirname, "../../../public/data/players.json"),
    ];

    for (const file of files) {
      const onDisk = JSON.parse(readFileSync(file, "utf8"));

      expect(onDisk).toEqual(buildPlayersExport(src, onDisk.generatedAt));
      expect(onDisk.players).toHaveLength(src.PLAYER_INDEX.length);

      for (const player of onDisk.players) {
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