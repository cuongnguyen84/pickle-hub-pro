import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(import.meta.dirname, "../..");
const source = (p: string) => readFileSync(resolve(root, p), "utf8");

/**
 * C3 (2026-08-25) - EN news was noindex; VI news stayed indexed.
 * Third-party EN articles compete with their original publishers using the
 * same content, published later with less authority. VI translations offer
 * a distinct Vietnamese rendering of English-only material.
 *
 * GSC (2026-05-23..2026-08-22, domain property): /news/ earned 48 clicks
 * and 447 impressions from 12 of 1,551 pages, or 3.0% of site clicks and
 * 0.8% of impressions. /san/ earned 50% of clicks and 75% of impressions;
 * every attributable news page was a /vi/ URL.
 *
 * Amendment (2026-12-02): EN news remains noindex except full-length,
 * recent articles with published_at >= 2026-12-01 and at least 300 words
 * in content_html after stripping tags. Content length excludes thin
 * articles, while recency limits the trial to new coverage. Measure the
 * trial in GSC after 2-4 weeks. IndexNow deliberately remains VI only;
 * the useNoindex hook and robots.txt are unchanged.
 *
 * These source assertions pin the Pages Function, shared rules, sitemap,
 * SPA route and pg_cron job because an indexing-policy regression can be
 * silent.
 */
describe("EN news indexing policy (C3 as amended 2026-12-02)", () => {
  it("the SSR renderer noindexes only non-qualifying EN articles", () => {
    const ssr = source("functions/_lib/render/news.ts");
    expect(ssr).toContain('language === "en" && !enIndexable');
    expect(ssr).toContain('`<meta name="robots" content="noindex, follow"/>`');
    expect(ssr).toContain('from "../news-indexing"');
    // follow, not nofollow: the related-news strip and the /news hub should
    // still pass equity through these pages.
    expect(ssr).not.toContain('content="noindex, nofollow"');
  });

  it("the SSR renderer supports bilingual pairs and non-qualifying VI self-references", () => {
    const ssr = source("functions/_lib/render/news.ts");
    expect(ssr).toContain("bilingualHreflang(");
    // Qualifying pairs are bilingual; non-qualifying VI pages self-reference
    // without including their noindexed EN counterpart in the cluster.
    expect(ssr).toMatch(/hreflang="vi" href="\$\{siteUrl\}\$\{canonicalPath\}"/);
    expect(ssr).toMatch(
      /hreflang="x-default" href="\$\{siteUrl\}\$\{canonicalPath\}"/,
    );
  });

  it("the SPA route noindexes only non-qualifying EN articles", () => {
    const page = source("src/pages/NewsArticle.tsx");
    // Covers JS-rendering crawlers that see the SPA rather than the prerender.
    expect(page).toContain(
      'useNoindex({ enabled: language === "en" && !pairIndexable, content: "noindex, follow" })',
    );
    expect(page).toContain('from "@/lib/news-indexing"');
    // Qualifying pairs can supply an EN URL to the hreflang cluster.
    expect(page).not.toContain("const enPath = undefined");
  });

  it("useNoindex can be disabled and can emit a follow directive", () => {
    const hook = source("src/hooks/useNoindex.ts");
    // Without both options the news page could not opt its VI half out, and
    // the default private-route policy must stay noindex,nofollow.
    expect(hook).toContain("enabled");
    expect(hook).toContain("content");
    expect(hook).toContain('options?.content ?? "noindex, nofollow"');
  });

  it("sitemap-news includes qualifying EN URLs and hreflang entries", () => {
    const sitemap = source("functions/sitemap-news.xml.ts");
    // EN URLs must pass the shared rule before the sitemap advertises them.
    expect(sitemap).toContain('from "./_lib/news-indexing"');
    expect(sitemap).toContain("${siteUrl}/news/${en.slug}");
    expect(sitemap).toContain('lang: "en"');
    expect(sitemap).toContain("isIndexableEnNews(");
  });

  it("the shared rules keep the trial cutoff and minimum word count in sync", () => {
    for (const path of [
      "functions/_lib/news-indexing.ts",
      "src/lib/news-indexing.ts",
    ]) {
      const rule = source(path);
      expect(rule).toContain(
        'EN_NEWS_INDEX_CUTOFF_ISO = "2026-12-01T00:00:00.000Z"',
      );
      expect(rule).toContain("EN_NEWS_MIN_WORDS = 300");
    }
  });

  it("the IndexNow cron announces VI URLs only", () => {
    const migration = source(
      "supabase/migrations/20260825120000_indexnow_news_vi_only.sql",
    );
    // Pushing an EN URL to IndexNow asks a search engine to fetch a page we
    // are telling it not to index.
    expect(migration).toContain("AND language = 'vi'");
    expect(migration).toContain("'https://www.thepicklehub.net/vi/news/' || slug");
    expect(migration).not.toContain("'https://www.thepicklehub.net/news/' || slug");
  });

  it("/news/ stays out of robots.txt so the noindex can be seen", () => {
    const robots = source("public/robots.txt");
    // Disallow would stop Google recrawling, freezing the current indexed
    // state instead of clearing it.
    expect(robots).not.toMatch(/^Disallow: \/news/m);
    expect(robots).not.toMatch(/^Disallow: \/vi\/news/m);
  });
});
