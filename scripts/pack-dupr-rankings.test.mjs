import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { packDuprRankingsSource } from "./pack-dupr-rankings.mjs";

describe("packDuprRankingsSource", () => {
  const source = readFileSync(new URL("../src/content/dupr-rankings.ts", import.meta.url), "utf8");

  it("rebuilds the same player rows from the packed module", () => {
    const packed = packDuprRankingsSource(source);
    expect(packed).toBeTruthy();
    const originalJson = source.slice(source.indexOf("export const DUPR_RANKINGS"), source.indexOf("export type DuprScopeGroup"));
    const original = JSON.parse(originalJson.slice(originalJson.indexOf("{"), originalJson.lastIndexOf("}") + 1));
    const start = packed.indexOf("const DUPR_PACKED = ");
    const packedJson = JSON.parse(packed.slice(start + "const DUPR_PACKED = ".length, packed.indexOf(";\nexport const DUPR_RANKINGS")));
    const rebuilt = {};
    for (const [scope, formats] of Object.entries(packedJson)) {
      rebuilt[scope] = {};
      for (const [format, rows] of Object.entries(formats)) {
        rebuilt[scope][format] = rows.map(([name, age, rating], index) => ({ rank: index + 1, name, age, rating }));
      }
    }
    expect(rebuilt).toEqual(original);
    expect(packed.length).toBeLessThan(source.length);
  });
});
