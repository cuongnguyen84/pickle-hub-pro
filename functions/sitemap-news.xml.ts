/**
 * /sitemap-news.xml
 *
 * A regular <urlset> of news URLs - NOT a Google News sitemap (no
 * news: namespace, no publication_date). Since C3 (2026-08-25), EN news
 * pages were omitted because they were noindex. The selective-indexing trial
 * (2026-12-02) now also lists EN articles approved by isIndexableEnNews from
 * ./_lib/news-indexing. That shared rule requires published_at >= 2026-12-01
 * and at least 300 words in content_html. All VI articles in the window stay
 * listed. A VI article joins hreflang with its EN parent only when that
 * parent qualifies; otherwise VI self-references.
 *
 * Only articles published in the last NEWS_SITEMAP_WINDOW_DAYS (90) are
 * listed - a crawl-budget throttle, not an index boundary. Older articles
 * stay 200 and linked; they are just no longer advertised.
 *
 * Rows are fetched in pages of 1000 (PostgREST's hard cap) via
 * fetchAllRows. A split (sitemap-news-2026.xml etc.) would be needed at
 * >10k URLs; until then keep it simple.
 */

import { createSupabaseClient } from "./_lib/supabase";
import {
  SITE_URL_DEFAULT,
  SITEMAP_CACHE_HEADERS,
  buildUrlEntry,
  fetchAllRows,
  toLastmod,
  today,
  wrapUrlset,
} from "./_lib/sitemap-helpers";
import { isIndexableEnNews } from "./_lib/news-indexing";

interface Env {
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  CANONICAL_HOST: string;
}

/**
 * How far back sitemap-news.xml advertises. 90 days covered 696 of the 937
 * published VI rows on 2026-09-07; the 241 it drops had produced effectively
 * no search traffic. Raise it only against fresh GSC evidence that older
 * articles earn clicks — the number is a traffic judgement, not a convention.
 */
export const NEWS_SITEMAP_WINDOW_DAYS = 90;

interface NewsRow {
  id: string;
  slug: string | null;
  language: "en" | "vi";
  updated_at: string | null;
  published_at: string | null;
  parent_news_id: string | null;
  content_html: string | null;
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const siteUrl = context.env.CANONICAL_HOST || SITE_URL_DEFAULT;
  const TODAY = today();

  try {
    const supabase = createSupabaseClient(context.env);
    // Paged: PostgREST caps responses at 1000 rows, so the old .limit(5000)
    // silently truncated the sitemap to the ~500 newest articles.
    // `id` is the tie breaker — same-timestamp rows would otherwise shuffle
    // between pages and get lost.
    //
    // ─── 2026-09-07: recency window ──────────────────────────────────────
    // GSC export of the same date: 206 of the 419 URLs in "Discovered –
    // currently not indexed" are /vi/news/*, and not one EN news URL is in
    // there. Google is not failing to find this cluster; it found all 937 of
    // them, crawled ~695, and stopped. Over the 90 days to 2026-09-04 those
    // 695 crawled URLs returned 116 clicks and 5,457 impressions in total,
    // with 622 of them on zero clicks — 0.12 clicks per URL per quarter,
    // against 65 for a blog post.
    //
    // A sitemap is a request to spend crawl budget, not an index. Asking for
    // all 937 while intake runs at ~290/month is asking Google to re-evaluate
    // a cluster it has already judged, every time it reads the index. The
    // window keeps the ask proportional to what the cluster earns; older
    // articles stay 200, stay linked from /news, and stay indexed if they
    // already are — they simply stop being advertised.
    //
    // This is a throttle on the *ask*, not a fix for the *cluster*. The 0.12
    // clicks/URL number is a verdict on machine-translated aggregation, and no
    // sitemap change moves it — see docs/defects/ note in the PR body.
    const windowStart = new Date(Date.now() - NEWS_SITEMAP_WINDOW_DAYS * 86_400_000)
      .toISOString()
      .slice(0, 10);
    const rows = await fetchAllRows<NewsRow>((from, to) =>
      supabase
        .from("news_items")
        .select("id, slug, language, updated_at, published_at, parent_news_id, content_html")
        .eq("status", "published")
        .not("slug", "is", null)
        .gte("published_at", windowStart)
        .order("published_at", { ascending: false })
        .order("id", { ascending: true })
        .range(from, to)
    );

    const entries: string[] = [];

    const enById = new Map<string, NewsRow>();
    const viByParentId = new Map<string, NewsRow>();

    // C3 (2026-08-25) omitted EN URLs while the EN feed was noindex. The
    // 2026-12-02 selective-indexing trial restores only EN rows approved by
    // the shared isIndexableEnNews rule. Pair VI children only with qualifying
    // EN parents; otherwise VI keeps its self-reference. Maps use only rows
    // in this 90-day result set, so an EN hreflang includes a VI child only
    // when it is also in the sitemap.
    for (const row of rows) {
      if (
        row.language === "en" &&
        row.slug &&
        isIndexableEnNews(row.published_at, row.content_html)
      ) {
        enById.set(row.id, row);
      }
      if (
        row.language === "vi" &&
        row.slug &&
        row.parent_news_id &&
        !viByParentId.has(row.parent_news_id)
      ) {
        // Rows arrive newest first, so the first child seen per parent wins.
        viByParentId.set(row.parent_news_id, row);
      }
    }

    for (const row of rows) {
      if (!row.slug) continue;

      if (row.language === "vi") {
        const viUrl = `${siteUrl}/vi/news/${row.slug}`;
        const enParent = row.parent_news_id
          ? enById.get(row.parent_news_id)
          : undefined;
        const enUrl = enParent
          ? `${siteUrl}/news/${enParent.slug}`
          : null;

        entries.push(
          buildUrlEntry({
            loc: viUrl,
            lastmod: toLastmod(row.updated_at ?? row.published_at, TODAY),
            changefreq: "weekly",
            priority: "0.6",
            hreflang: enUrl
              ? [
                  { lang: "en", href: enUrl },
                  { lang: "vi", href: viUrl },
                  { lang: "x-default", href: enUrl },
                ]
              : [
                  { lang: "vi", href: viUrl },
                  { lang: "x-default", href: viUrl },
                ],
          })
        );
        continue;
      }

      const en = enById.get(row.id);
      if (!en) continue;

      const enUrl = `${siteUrl}/news/${en.slug}`;
      const viChild = viByParentId.get(en.id);
      const hreflang = [{ lang: "en", href: enUrl }];
      if (viChild?.slug) {
        hreflang.push({
          lang: "vi",
          href: `${siteUrl}/vi/news/${viChild.slug}`,
        });
      }
      hreflang.push({ lang: "x-default", href: enUrl });

      entries.push(
        buildUrlEntry({
          loc: enUrl,
          lastmod: toLastmod(en.updated_at ?? en.published_at, TODAY),
          changefreq: "weekly",
          priority: "0.6",
          hreflang,
        })
      );
    }

    return new Response(wrapUrlset(entries), {
      status: 200,
      headers: SITEMAP_CACHE_HEADERS,
    });
  } catch (err) {
    console.error("sitemap-news: fatal:", err);
    return new Response(wrapUrlset([]), {
      status: 503,
      headers: SITEMAP_CACHE_HEADERS,
    });
  }
};
