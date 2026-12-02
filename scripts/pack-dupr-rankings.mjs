// Pack the DUPR snapshot object so the client chunk ships tuples instead of
// repeating "rank" / "name" / "age" / "rating" on every row. Rank is always
// the 1-based index (checked by the unit test). The exported DUPR_RANKINGS
// value is rebuilt at module init, so readers see the same objects.

const MARKER = "export const DUPR_RANKINGS";

function extractObject(code, fromIndex) {
  const eq = code.indexOf("=", fromIndex);
  if (eq < 0) return null;
  const brace = code.indexOf("{", eq);
  if (brace < 0) return null;
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = brace; i < code.length; i++) {
    const c = code[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) return { json: code.slice(brace, i + 1), end: i + 1 };
    }
  }
  return null;
}

export function packDuprRankingsSource(code) {
  const start = code.indexOf(MARKER);
  if (start < 0) return null;
  const extracted = extractObject(code, start);
  if (!extracted) return null;
  const data = JSON.parse(extracted.json);
  const packed = {};
  for (const [scope, formats] of Object.entries(data)) {
    packed[scope] = {};
    for (const [format, rows] of Object.entries(formats)) {
      for (let i = 0; i < rows.length; i++) {
        if (rows[i].rank !== i + 1) {
          throw new Error(`pack-dupr-rankings: ${scope}/${format} row ${i} rank is ${rows[i].rank}, expected ${i + 1}`);
        }
      }
      packed[scope][format] = rows.map((row) => [row.name, row.age, row.rating]);
    }
  }
  let end = extracted.end;
  while (end < code.length && /\s/.test(code[end])) end++;
  if (code[end] !== ";") return null;
  end++;

  const lines = ["function unpackDuprRows(rows) {", "  return rows.map(([name, age, rating], index) => ({ rank: index + 1, name, age, rating }));", "}", `const DUPR_PACKED = ${JSON.stringify(packed)};`, "export const DUPR_RANKINGS = {"];
  for (const [scope, formats] of Object.entries(packed)) {
    lines.push(`  ${JSON.stringify(scope)}: {`);
    for (const format of Object.keys(formats)) {
      lines.push(`    ${JSON.stringify(format)}: unpackDuprRows(DUPR_PACKED[${JSON.stringify(scope)}][${JSON.stringify(format)}]),`);
    }
    lines.push("  },");
  }
  lines.push("};");
  return code.slice(0, start) + lines.join("\n") + code.slice(end);
}
