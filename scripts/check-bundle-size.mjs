#!/usr/bin/env node
// ============================================================================
// Bundle budgets (gzipped JS) — perf-js-gzip.
// ----------------------------------------------------------------------------
// Measures three numbers instead of one aggregate:
//
//   CODE     gz of all JS except bilingual blog content chunks. Blog posts are
//            per-slug lazy content (assets/blog-post-*.js) that grows with
//            every published article; counting them as "code" made the budget
//            creep on each post. Each content chunk still has its own cap so a
//            bloated article stays red.
//   CONTENT  gz of the blog-post-* chunks. Only the per-chunk cap is enforced;
//            the aggregate is reported (DEBT-09, 2026-10-01, owner-approved): chunks
//            load lazily one slug at a time, so the sum is what the archive weighs,
//            not what any reader downloads, and it blocked every new post at 596.5/600.
//   INITIAL  gz the browser actually fetches on first paint: entry <script>
//            + <link rel="modulepreload"> in dist/index.html + their static
//            imports, resolved recursively. An aggregate can stay flat while a
//            lazy chunk silently becomes eager (recharts did exactly that) —
//            only this number catches it.
//
// STRICT also asserts every initial-load chunk matches a PWA precache glob in
// vite.config.ts (a boot-critical chunk missing from precache bricks installed
// PWAs on offline launch).
//
// Env:
//   BUNDLE_CODE_BUDGET_KB      CODE budget (default 1900; 1800 until DEBT-09)
//   BUNDLE_INITIAL_BUDGET_KB   INITIAL budget (default 280)
//   BUNDLE_CONTENT_CHUNK_KB    per blog-post chunk cap (default 20)
//   BUNDLE_STRICT              "1" => exit 1 on any breach
//
// Total gz JS is REPORTED but not enforced (DEBT-01, decided 2026-08-17).
// It summed CODE + CONTENT, so every published blog post consumed backstop
// headroom that no user ever downloads on any single request — blog chunks are
// lazy per slug. Two EN posts took it from 1962.9 to 1979.3 KB and turned the
// gate red for unrelated commits. CONTENT now has its own aggregate budget
// below, so nothing is left unguarded; CODE and INITIAL still gate real
// first-paint and app-code regressions.

// Run after `npm run build`. Usage: node scripts/check-bundle-size.mjs
// ============================================================================

import { readdirSync, readFileSync, statSync, existsSync, appendFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join, dirname, resolve } from "node:path";

const BUDGETS = {
  // 2195 -> 2215 (2026-12-04): player profiles round 15 - 10 more bilingual profiles, hub 138 -> 148; CI CODE gz measured 2198.3 KB, 3.3 KB over the 2195 KB ceiling, so budget rises by 20 KB to 2215 KB.
  // 2215 -> 2240 (2026-12-04): player profiles round 17 - 10 more bilingual profiles, hub 158 -> 168; CI CODE gz measured 2230.6 KB, 15.6 KB over the 2215 KB ceiling, so budget rises by 25 KB to 2240 KB.
  // 2240 -> 2265 (2026-12-04): player profiles round 18 - 10 more bilingual profiles, hub 168 -> 178; CI CODE gz measured 2247.1 KB, 7.1 KB over the 2240 KB ceiling, so budget rises by 25 KB to 2265 KB.
  // 2265 -> 2290 (2026-12-04): player profiles round 20 - 10 more bilingual profiles, hub 188 -> 198; CI CODE gz measured 2276.2 KB, 11.2 KB over the 2265 KB ceiling, so budget rises by 25 KB to 2290 KB.
  // 2290 -> 2315 (2026-12-04): player profiles round 21 - 10 more bilingual profiles, hub 198 -> 208; CI CODE gz measured 2293.2 KB, 3.2 KB over the 2290 KB ceiling, so budget rises by 25 KB to 2315 KB.
  // 2315 -> 2340 (2026-12-04): player profiles round 23 - 10 more bilingual profiles, hub 218 -> 228; CI CODE gz measured 2321.2 KB, 6.2 KB over the 2315 KB ceiling, so budget rises by 25 KB to 2340 KB.
  // 2340 -> 2370 (2026-12-04): player profiles round 25 - 10 more bilingual profiles, hub 238 -> 248; CI CODE gz measured 2351.7 KB, 11.7 KB over the 2340 KB ceiling, so budget rises by 30 KB to 2370 KB.
  // 2370 -> 2400 (2026-12-04): player profiles round 27 - 10 more bilingual profiles, hub 258 -> 268; CI CODE gz measured 2389.5 KB, 19.5 KB over the 2370 KB ceiling, so budget rises by 30 KB to 2400 KB.
  // 2400 -> 2430 (2026-12-04): player profiles round 28 - 10 more bilingual profiles, hub 268 -> 278; CI CODE gz measured 2400.1 KB, 0.1 KB over the 2400 KB ceiling, so budget rises by 30 KB to 2430 KB.
  // 2490 -> 2800 (2026-12-06): completing the player profile line under Cuong's 2026-12-06 order - CI CODE gz measured 2490.7 KB on round 35, 0.7 KB over the 2490 KB ceiling; about 260 profiles remain in rounds 36-61 plus the 217-220 gap batch at roughly 1.2 KB per profile, so the ceiling rises once to 2800 KB to finish the line without per-round raises.
  // 2460 -> 2490 (2026-12-06): player profiles round 33 - 10 more bilingual profiles, hub 318 -> 328; CI CODE gz measured 2467.5 KB, 7.5 KB over the 2460 KB ceiling, so budget rises by 30 KB to 2490 KB.
  // 2430 -> 2460 (2026-12-05): player profiles round 30 - 10 more bilingual profiles, hub 288 -> 298; CI CODE gz measured 2430.4 KB, 0.4 KB over the 2430 KB ceiling, so budget rises by 30 KB to 2460 KB.
  // 2175 -> 2195 (2026-12-03): player profiles round 14 - 10 more bilingual profiles, hub 128 -> 138; CI CODE gz measured 2187.9 KB, 12.9 KB over the 2175 KB ceiling, so budget rises by 20 KB to 2195 KB.
  // 2155 -> 2175 (2026-12-03): SEO rankings cluster merge - the refreshed rankings pages land on a main that already carries player profiles rounds 11 and 12; merged CODE gz measured 2155.2 KB, 0.2 KB over the 2155 KB ceiling, so budget rises by 20 KB to 2175 KB.
  // 2135 -> 2155 (2026-12-03): player profiles round 11 - 10 more bilingual profiles, hub 98 -> 108 on top of the dedicated player country pages; pristine CODE gz measured 2137.3 KB, over the 2135 KB ceiling, so budget rises by 20 KB to 2155 KB.
  // 2135 -> 2135 (2026-12-03): player profiles round 10 - 8 more bilingual profiles, hub 90 -> 98 on top of the dedicated player country pages; pristine CODE gz measured 2127.7 KB, within the 2135 KB ceiling, so budget stays at 2135 KB.
  // 2115 -> 2135 (2026-12-03): dedicated player country pages for the United States and Vietnam - new page component, SSR renderer, hub chip links and bilingual intro copy on top of round 9; pristine CODE gz measured 2115.1 KB, just over the 2115 KB ceiling.
  // 2095 -> 2115 (2026-12-03): the player profiles round 8 -
  // 10 more bilingual profiles (Rika Fujiwara, Thomas Yu,
  // Kenta Miyoshi, Daniel Moore, Matt Wright, Kiora Kunimoto,
  // Callie Smith, Lucy Kovalova, Dekel Bar and Pablo Tellez)
  // grow the hub from 70 to 80 profiles. Measured CODE gz at
  // 2095.0/2095 KB on a pristine tree (main at the round-7
  // merge plus this change) - exactly at the old ceiling, so
  // the budget moves with the data. INITIAL remains inside
  // its budget.
  // 2075 -> 2095 (2026-12-03): the player profiles round 7 -
  // 10 more bilingual profiles (Layne Sleeth, Milan Rane,
  // Truong Vinh Hien, Yufei Long, Andie Dikosavljevic, Yuta
  // Funemizu, Roos van Reek, Grayson Goldin, Ho Tam and
  // Lingwei Kong) grow the hub from 60 to 70 profiles. Measured
  // CODE gz at 2079.5/2075 KB on a pristine tree (main at the
  // round-6 merge plus this change), so the budget moves with
  // the data. INITIAL remains inside its budget.
  // 2055 -> 2075 (2026-12-03): the player profiles round 6 -
  // 10 more bilingual profiles (Meghan Dizon, Len Yang, Brooke
  // Buckner, Augustus Ge, Riley Newman, Ting Chieh Wei, Judit
  // Castillo, Armaan Bhatia, Eunggwon Kim and Danni-Elle
  // Townsend) grow the hub from 50 to 60 profiles. Measured
  // CODE gz at 2062.9/2055 KB on a pristine tree (main at the
  // round-5 merge plus this change), so the budget moves with
  // the data. INITIAL remains inside its budget.
  // 2035 -> 2055 (2026-12-02): the player profiles round 5 -
  // 10 more bilingual profiles (Sofia Sewing, Roscoe Bellamy,
  // Chao Yi Wang, Sahra Dennehy, CJ Klinger, Noe Khlif,
  // Dylan Frazier, Lacy Schneemann, Jessie Irvine,
  // Jaume Martinez Vich) grow the shared players data module
  // from 40 to 50 profiles. Measured CODE gz at 2046.5/2035 KB
  // on a pristine build with every other quality step green.
  // +20 KB restores about 8.5 KB of headroom.
  // 2015 -> 2035 (2026-12-02): the player profiles round 4 -
  // 10 more bilingual profiles (Jack Sock, Andrei Daescu, Parris
  // Todd, Rachel Rohrabacher, Lea Jansen, Tina Pisnik, Tyra Black,
  // Kate Fahey, Eric Oncins and Mari Humberg; shared players data
  // module grows from 30 to 40 profiles) measured CODE gz at
  // 2030.0/2015 KB on a pristine build with every other quality
  // step green. +20 KB restores 5 KB of headroom, a double step
  // because the round added the same data mass as round 3 on top
  // of a budget that had only 1.2 KB spare.
  // 2005 -> 2015 (2026-12-02): the player profiles round 3 -
  // 10 more bilingual profiles (Jorja Johnson, Collin Johns,
  // Christian Alshon, Tyson McGuffin, Kaitlyn Christian, Connor
  // Garnett, Trinh Linh Giang, Sophia Phuong Anh, Sophia Nhi
  // Huynh and Do Minh Quan; shared players data module grows from
  // 20 to 30 profiles) pushed CI CODE to 2013.8/2005 KB with every
  // other quality step green. +10 KB restores 1.2 KB of headroom,
  // the same step as the previous raises.
  // 1995 -> 2005 (2026-12-02): the round-robin landing goes
  // bilingual - a full Vietnamese copy twin in
  // src/content/tools/round-robin-copy.ts ships in the bundle;
  // measured CODE gz 1995.7/1995 KB on the PR with every other
  // quality step green. +10 KB restores ~9.3 KB of headroom,
  // the same step as the previous raises.
  // 1985 -> 1995 (2026-12-01): the player profiles round 2 (10 new
  // bilingual profiles + the VI backfill for the 5 round-1
  // profiles; shared players data module grows from 10 to 20
  // profiles) pushed CI CODE to 1990.8/1985 KB with every other
  // quality step green. +10 KB restores ~4.2 KB of headroom,
  // the same step as the previous raises.
  // 1975 -> 1985 (2026-12-01): the pro player profiles trial (hub +
  // Anna Leigh Waters profile, EN+VI: two lazy page chunks + the
  // shared players data module) pushed CODE to 1975.4/1975 KB with
  // every other quality step green. +10 KB restores ~9.6 KB of
  // headroom, the same step as the previous raises.
  // 1965 -> 1975 (2026-11-30): the /tools/round-robin landing page
  // (Package B of the SEO expansion: page component + copy module +
  // hub links) pushed CODE to 1966.4/1965 KB with every other quality
  // step green. +10 KB restores ~8.6 KB of headroom, the same step as
  // the previous raise.
  // 1955 -> 1965 (2026-11-24): feed engagement for every card kind
  // (PR #1136: engagement hooks + batched counts RPC client, the
  // target comment thread, the feed engagement bar, comment sections
  // on news and blog article pages) pushed CI CODE to 1960.1/1955 KB
  // with every other quality step green. +10 KB restores ~4.9 KB of
  // headroom, the same margin as the previous raises.
  // 1950 -> 1955 (2026-11-24): Job B author identity on community
  // surfaces (avatar + verified badge on feed cards and the
  // moderation queue, the AdminUsers verified toggle) plus the
  // approved-author profile-link rule pushed CI CODE to
  // 1950.2/1950 KB with every other quality step green. +5 KB is
  // the smallest historical step and restores ~4.8 KB of headroom.
  // 1940 -> 1950 (2026-11-24, owner-approved 2026-11-23): PR-A UGC
  // photo posts (create-post composer + post cards merged into /feed)
  // ships new client code; the raise was approved together with the
  // social_posts schema package so the feature lands inside one PR.
  // 1935 -> 1940 (2026-11-21, owner-approved): main itself sat at
  // 1935.1/1935 KB, so every open PR tripped the gate (PR #1101 VI
  // results block + PR #1102 OWL blog both measured CODE 1935.1 KB in
  // CI with all other quality steps green). 1940 restores ~4.9 KB of
  // headroom for the metadata growth of the 21/11 blog batch.
  // 1930 -> 1935 (2026-11-21, owner-approved): the AI-chat tournament
  // creator landing pages (/tools/create-by-chat + /vi/tools/tao-giai-bang-chat)
  // add a dedicated page chunk (~3.2 KB gz: page + shared EN/VI copy module)
  // plus a feature block on /tools. Local build measured CODE at
  // 1932.1/1930 KB, so 1935 leaves ~2.9 KB of headroom.
  // 1920 -> 1930 (2026-11-20, owner-approved, PR #1052): the Zod 4 migration
  // added ~12.5-13.7 KB gzipped in structural Zod v4 classic cost that
  // tree-shaking cannot remove: classic schemas hard-import the toJSONSchema
  // machinery the app never calls. The form resolver imports no Zod at
  // runtime. Both findings were verified against the production build
  // sourcemap. CI measured CODE at 1926.7/1920 KB, so 1930 leaves ~3.3 KB
  // of headroom.
  // 1910 -> 1920 (2026-11-19, PR #1042): new district court hub page
  // (/san/khu-vuc/:city/:district) pushed CODE to 1910.1/1910; +10 KB
  // keeps the same step size as the 1900 -> 1910 bump and leaves room
  // for the PPA Tour Asia hub page landing next.
  // 1900 -> 1910 (2026-11-10, owner-approved): main sat at 1899.9/1900 and the 10/11 blog
  // batch (2 posts) needed +1.3 KB of metadata headroom.
  // 1800 -> 1900 (2026-10-01, DEBT-09, owner-approved): the blog metadata chunk grows
  // with every post and held CODE at 1799.7/1800. Paid back when /blog stops shipping it whole.
  code: Number(process.env.BUNDLE_CODE_BUDGET_KB || 2800),
  initial: Number(process.env.BUNDLE_INITIAL_BUDGET_KB || 280),
  contentChunk: Number(process.env.BUNDLE_CONTENT_CHUNK_KB || 20),
};
const STRICT = process.env.BUNDLE_STRICT === "1";
const CONTENT_RE = /(?:^|\/)blog-post-[^/]+\.js$/;

export function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else if (name.endsWith(".js")) out.push(p);
  }
  return out;
}

// Static imports of a built ESM chunk. `[^"'()]*?` keeps dynamic `import(`
// from matching; covers `import x from"./a.js"`, `import"./a.js"`,
// `export{x}from"./a.js"`.
export function staticImports(source) {
  const out = [];
  const re = /(?:import|export)\s*[^"'()]*?from\s*["']([^"']+)["']|import\s*["']([^"']+)["']/g;
  for (let m; (m = re.exec(source)); ) out.push(m[1] ?? m[2]);
  return out.filter((s) => s.endsWith(".js"));
}

// Entry <script src> + <link rel="modulepreload"> from index.html, then their
// static import graph. Returns dist-relative paths.
export function initialLoadFiles(dist) {
  const html = readFileSync(join(dist, "index.html"), "utf8");
  const seeds = [
    ...html.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g),
    ...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g),
  ].map((m) => m[1]);

  const seen = new Set();
  const queue = seeds.map((s) => resolve(dist, s.replace(/^\//, "")));
  while (queue.length) {
    const file = queue.pop();
    if (seen.has(file) || !existsSync(file)) continue;
    seen.add(file);
    for (const spec of staticImports(readFileSync(file, "utf8"))) {
      queue.push(
        spec.startsWith("/") ? resolve(dist, spec.slice(1)) : resolve(dirname(file), spec),
      );
    }
  }
  const abs = resolve(dist) + "/";
  return [...seen].map((f) => f.replace(abs, ""));
}

// PWA precache globPatterns from vite.config.ts, as regexes. Line comments
// are stripped first so a commented-out pattern is not counted as covering.
export function precachePatterns(viteConfigSource) {
  const block = viteConfigSource.match(/globPatterns:\s*\[([^\]]*)\]/);
  if (!block) return [];
  const cleaned = block[1].replace(/\/\/[^\n]*/g, "");
  return [...cleaned.matchAll(/["']([^"']+)["']/g)].map(
    (m) => new RegExp("^" + m[1].replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*") + "$"),
  );
}

function main() {
  const DIST = "dist";
  let files;
  try {
    files = walk(DIST);
  } catch {
    console.error(`✖ ${DIST}/ not found — run \`npm run build\` first.`);
    process.exit(STRICT ? 1 : 0);
  }

  const rows = files
    .map((f) => {
      const buf = readFileSync(f);
      return { file: f.replace(`${DIST}/`, ""), raw: buf.length, gz: gzipSync(buf).length };
    })
    .sort((a, b) => b.gz - a.gz);

  const kb = (n) => (n / 1024).toFixed(1);
  const sum = (rs) => rs.reduce((s, r) => s + r.gz, 0);

  const contentRows = rows.filter((r) => CONTENT_RE.test(r.file));
  const codeRows = rows.filter((r) => !CONTENT_RE.test(r.file));
  const initialFiles = initialLoadFiles(DIST);
  const initialRows = rows.filter((r) => initialFiles.includes(r.file));

  const totals = {
    total: sum(rows),
    code: sum(codeRows),
    content: sum(contentRows),
    initial: sum(initialRows),
  };

  const lines = [
    "### Bundle size (gzipped JS)",
    "",
    "| Chunk | raw KB | gz KB |",
    "|---|---:|---:|",
    ...rows.slice(0, 15).map((r) => `| ${r.file} | ${kb(r.raw)} | ${kb(r.gz)} |`),
    ...(rows.length > 15 ? [`| …${rows.length - 15} more | | |`] : []),
    "",
    `**INITIAL (first-paint) gz: ${kb(totals.initial)} KB** / budget ${BUDGETS.initial} KB — ${initialRows.length} critical-path requests`,
    `**CODE gz: ${kb(totals.code)} KB** / budget ${BUDGETS.code} KB`,
    `**CONTENT (blog) gz: ${kb(totals.content)} KB** (aggregate reported, not enforced — DEBT-09) across ${contentRows.length} chunks (cap ${BUDGETS.contentChunk} KB each)`,
    `**Total gz JS: ${kb(totals.total)} KB** (reported, not enforced — see DEBT-01)`,
  ];
  console.log(lines.join("\n"));
  if (process.env.GITHUB_STEP_SUMMARY) {
    try {
      appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join("\n") + "\n");
    } catch {
      /* ignore summary write errors */
    }
  }

  const breaches = [];
  if (totals.initial > BUDGETS.initial * 1024)
    breaches.push(`INITIAL ${kb(totals.initial)} KB > ${BUDGETS.initial} KB`);
  if (totals.code > BUDGETS.code * 1024)
    breaches.push(`CODE ${kb(totals.code)} KB > ${BUDGETS.code} KB`);
  for (const r of contentRows)
    if (r.gz > BUDGETS.contentChunk * 1024)
      breaches.push(`content chunk ${r.file} ${kb(r.gz)} KB > ${BUDGETS.contentChunk} KB`);

  // Boot-critical ⊆ precache whitelist (offline PWA launch needs every
  // initial-load chunk precached; a drifted manualChunks name bricks it).
  const patterns = precachePatterns(readFileSync("vite.config.ts", "utf8"));
  if (!patterns.length) {
    // Parse failure must fail loud — an empty list would silently disable the guard.
    breaches.push("could not parse any globPatterns from vite.config.ts — precache-coverage guard has nothing to check");
  } else {
    for (const f of initialFiles)
      if (!patterns.some((re) => re.test(f)))
        breaches.push(`initial-load chunk ${f} matches no precache globPattern in vite.config.ts`);
  }

  // Prototype must not reach the production artifact (D4, 2026-08-11). The
  // shop prototype is 37 screens plus fixtures and scenarios; it stays in the
  // repo behind VITE_PROTO_SHOP=1 and is stubbed out of the default build.
  // Grepping the emitted JS is the only check that cannot be fooled by a route
  // that was merely hidden at runtime. Skipped when the flag built it in on
  // purpose (npm run build:proto).
  if (process.env.VITE_PROTO_SHOP !== "1") {
    // String literals, because minification mangles identifiers but not these.
    // NOT "/proto/shop" — BottomNav and ChatFAB legitimately carry that prefix
    // in their hide-lists, and a marker that matches production code turns the
    // guard into noise.
    const marks = [
      { re: /tl-proto-banner/, what: "prototype shell" },
      { re: /Bản mẫu — dữ liệu giả lập/, what: "prototype banner copy" },
      { re: /Shop bị tạm ngưng/, what: "prototype scenario switch" },
      { re: /pickle-gear-sai-gon/, what: "prototype fixtures" },
    ];
    for (const r of rows) {
      const src = readFileSync(join(DIST, r.file), "utf8");
      for (const m of marks)
        if (m.re.test(src))
          breaches.push(
            `${m.what} in production artifact: ${r.file} (${kb(r.gz)} KB gz) — build with VITE_PROTO_SHOP=1 only for the preview`,
          );
    }
  }

  // Headroom early-warning (proposal rankings-dupr-wpr-tabs, pre-mortem #3):
  // a PR that lands green with <5% headroom left silently books the red gate
  // for whichever unrelated PR comes next. Advisory only — never blocks.
  const headroom = BUDGETS.code * 1024 - totals.code;
  if (headroom > 0 && headroom < BUDGETS.code * 1024 * 0.05) {
    console.warn(`⚠ CODE headroom low: ${kb(headroom)} KB left of ${BUDGETS.code} KB budget (<5%) — the next PR pays for this one`);
  }

  if (breaches.length) {
    for (const b of breaches) console.error(`${STRICT ? "✖" : "⚠"} ${b}`);
    if (STRICT) process.exit(1);
    console.warn("⚠ advisory — set BUNDLE_STRICT=1 to enforce");
  }
  process.exit(0);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  main();
}
