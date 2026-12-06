/**
 * SSR render handlers — news list + news article pages.
 * SEO-04 — split from index.ts, code moved verbatim.
 */

import type { SupabaseClient } from "../supabase";
import { buildHtml, htmlResponse } from "../html";
import {
  escapeHtml,
  SITE_NAME,
  buildMetaDescription,
  SEO_TITLE_MAX_CHARS,
  truncateClean,
  truncateTitleClean,
  absImage,
  breadcrumb,
  bilingualHreflang,
  DEFAULT_OG_IMAGE,
  organizationLogo,
  sanitizeBlogHtml,
} from "../utils";
import { buildListJsonLd } from "./shared";
import { isIndexableEnNews } from "../news-indexing";
import { render404 } from "./static-pages";

export async function renderNews(supabase: SupabaseClient, siteUrl: string, rawPath = "/news", lang: "en" | "vi" = "en"): Promise<Response> {
  const todayKey = newsHubVietnamDayKey(new Date());
  const { data: news } = await supabase
    .from("news_items")
    .select("id, title, summary, slug, language, published_at")
    .eq("status", "published")
    .eq("language", lang)
    .order("published_at", { ascending: false })
    .limit(30);

  const newsItems = news || [];
  const newsPath = lang === "en" ? "/news" : "/vi/news";
  const listItems = newsItems.slice(0, 20).map((item) => ({
    url: `${siteUrl}${newsPath}/${item.slug}`,
    name: item.title,
  }));

// Group publication timestamps by Vietnam calendar day, using a fixed UTC+7 shift.
  const dayGroups = new Map<string, string[]>();
  const todayNewsItems: string[] = [];

  for (const item of newsItems) {
    const publishedAt = item.published_at ? new Date(item.published_at) : null;
    const dayKey = publishedAt && !Number.isNaN(publishedAt.getTime())
      ? newsHubVietnamDayKey(publishedAt)
      : "";
    const link = `<a href="${escapeHtml(`${siteUrl}${newsPath}/${item.slug}`)}">${escapeHtml(item.title)}</a>`;
    const summary = item.summary ? `: ${escapeHtml(item.summary.slice(0, 80))}` : "";
    const listItem = `<li>${link}${summary}</li>`;
    const group = dayGroups.get(dayKey);

    if (group) {
      group.push(listItem);
    } else {
      dayGroups.set(dayKey, [listItem]);
    }

    if (lang === "vi" && dayKey !== "" && dayKey === todayKey && todayNewsItems.length < 6) {
      todayNewsItems.push(`<li>${link}</li>`);
    }
  }

  const latestGroups = Array.from(dayGroups.entries())
    .sort(([firstDay], [secondDay]) => secondDay.localeCompare(firstDay))
    .map(([dayKey, items], index) => {
      if (dayKey === "") {
        return `<ul>${items.join("")}</ul>`;
      }

      const headingTag = lang === "vi" || index === 0 ? "h3" : "h4";
      const moreHeading = lang === "en" && index === 1
        ? "<h3>More pickleball news by day</h3>"
        : "";

      return `${moreHeading}<${headingTag}>${escapeHtml(formatNewsHubDayLabel(dayKey, lang))}</${headingTag}><ul>${items.join("")}</ul>`;
    })
    .join("");

  let todayLayer = "";

  if (lang === "vi") {
    const [tournaments, livestreams] = await Promise.all([
      fetchNewsHubTournaments(supabase, todayKey),
      fetchNewsHubLivestreams(supabase),
    ]);

    const tournamentItems = tournaments.map((tournament) =>
      `<li><a href="${escapeHtml(`${siteUrl}/tournament/${tournament.slug}`)}">${escapeHtml(tournament.name)}</a></li>`,
    ).join("");
    const livestreamItems = livestreams.map((stream) =>
      `<li><a href="${escapeHtml(`${siteUrl}/live/${stream.id}`)}">${escapeHtml(stream.title)}</a></li>`,
    ).join("");

    todayLayer = `<section>
  <h2>Pickleball hôm nay</h2>
  <p>Mọi diễn biến của ngày thi đấu hiện tại được gom tại đây: kết quả các trận vừa kết thúc, lịch thi đấu của ngày và các trận đang phát trực tiếp.</p>
  <h3>Kết quả pickleball hôm nay</h3>
  <p>Kết quả các trận đấu và các giải đang diễn ra trong ngày, cập nhật theo tiến trình thi đấu.</p>
  ${todayNewsItems.length ? `<ul>${todayNewsItems.join("")}</ul>` : ""}
  <h3>Lịch thi đấu pickleball hôm nay</h3>
  <p>Lịch thi đấu của ngày hiện tại tại các giải PPA Tour, MLP Asia và các giải tại Việt Nam.</p>
  ${tournamentItems ? `<ul>${tournamentItems}</ul>` : ""}
  <h3>Trực tiếp pickleball hôm nay</h3>
  <p>Các trận đang diễn ra được phát trực tiếp trên ThePickleHub.</p>
  ${livestreamItems ? `<ul>${livestreamItems}</ul>` : ""}
  <p><a href="${escapeHtml(siteUrl + "/vi/live")}">Xem trực tiếp pickleball hôm nay</a></p>
</section>`;
  }

  const title = lang === "en"
    ? "Pickleball News Today - PPA Tour, MLP Asia | ThePickleHub"
    : "Tin tức pickleball hôm nay: kết quả, lịch thi đấu mới nhất";
  const description = lang === "en"
    ? "Pickleball news today from the PPA Tour, MLP Asia and Vietnam tournaments: results, draws and player stories, updated daily on ThePickleHub."
    : "Tin tức pickleball hôm nay: kết quả, lịch thi đấu, tin vận động viên PPA Tour, MLP Asia và giải Việt Nam, cập nhật hằng ngày.";

  // The custom hub header precedes coverage, dated news, topics and entity links.
  // The Vietnamese hub also includes a today layer before coverage.
  const bodyContent = lang === "en"
    ? `<h1>Pickleball News Today - PPA Tour, MLP Asia and Vietnam</h1>
<p>ThePickleHub covers pickleball news from the PPA Tour, MLP Asia and tournaments across Vietnam, following the professional players who compete in them. New stories are published every day during tournament weeks and across the season: match results, draws, schedules and the storylines around the players.</p>
<section>
  <h2>What ThePickleHub covers</h2>
  <h3>PPA Tour news</h3><p>Results, draws and storylines from PPA Tour events, the professional tour where the world game is led by its top-ranked singles and doubles players.</p>
  <h3>MLP Asia news</h3><p>Team results, standings and Finals coverage from MLP Asia, the Major League Pickleball team competition played across Asian host cities.</p>
  <h3>Vietnam pickleball news</h3><p>News from tournaments held in Vietnam, from national events to international stops, and from the Vietnamese pickleball community.</p>
  <h3>Player news</h3><p>Form, milestones and off-court stories about the professional players competing on the PPA Tour, in MLP Asia and in Vietnam.</p>
</section>
<section>
  <h2>Today's pickleball news</h2>
  <p>The newest stories come first. Results and reports are added as tournaments are played, and every story stays filed under its day so readers can follow a full event from the opening rounds to the finals.</p>
  ${latestGroups}
</section>
<section>
  <h2>Browse pickleball news by topic</h2>
  <h3>Tournament news</h3><p>Draws, schedules, results and finals reports from the PPA Tour, MLP Asia and tournaments in Vietnam.</p>
  <h3>Player news</h3><p>Stories built around individual players - winning runs, ranking moves, comebacks and milestones.</p>
  <h3>Vietnam news</h3><p>Pickleball news from Vietnam: domestic tournaments, visiting international events and Vietnamese players at home and abroad.</p>
  <h3>Asia news</h3><p>Pickleball news from across Asia, led by MLP Asia and the regional stops of the professional tours.</p>
</section>
<section>
  <h2>Follow the tournaments, players and rankings</h2>
  <ul>
    <li><a href="${escapeHtml(siteUrl + "/tournaments")}">PPA Tour, MLP Asia and Vietnam tournament pages</a></li>
    <li><a href="${escapeHtml(siteUrl + "/players")}">Pickleball player profiles</a></li>
    <li><a href="${escapeHtml(siteUrl + "/rankings")}">Pickleball rankings</a></li>
    <li><a href="${escapeHtml(siteUrl + "/live")}">Watch pickleball live</a></li>
  </ul>
</section>`
    : `<h1>Tin tức pickleball hôm nay</h1>
<p>ThePickleHub đăng tin pickleball từ PPA Tour, MLP Asia và các giải đấu tại Việt Nam, theo sát các vận động viên thi đấu ở những giải này. Tin mới được cập nhật hằng ngày trong tuần thi đấu và suốt mùa giải: kết quả trận đấu, bốc thăm, lịch thi đấu và những câu chuyện quanh vận động viên.</p>
${todayLayer}
<section>
  <h2>ThePickleHub đưa tin những gì</h2>
  <h3>Tin PPA Tour</h3><p>Kết quả, bốc thăm và diễn biến tại các giải PPA Tour, hệ thống giải chuyên nghiệp nơi các tay vợt đơn và đôi hàng đầu thế giới thi đấu.</p>
  <h3>Tin MLP Asia</h3><p>Kết quả đồng đội, bảng xếp hạng và vòng Finals của MLP Asia, giải pickleball đồng đội theo mô hình Major League Pickleball diễn ra tại các thành phố châu Á.</p>
  <h3>Tin pickleball Việt Nam</h3><p>Tin từ các giải đấu tổ chức tại Việt Nam, từ giải quốc gia tới các chặng quốc tế, và từ cộng đồng pickleball Việt Nam.</p>
  <h3>Tin vận động viên</h3><p>Phong độ, cột mốc và câu chuyện bên lề của các vận động viên chuyên nghiệp thi đấu tại PPA Tour, MLP Asia và Việt Nam.</p>
</section>
<section>
  <h2>Tin mới nhất theo ngày</h2>
  <p>Tin mới nhất lên trước. Kết quả và bài tường thuật được bổ sung trong lúc giải đang diễn ra, và mỗi tin được lưu theo ngày đăng để bạn đọc theo dõi trọn một giải từ vòng đầu tới chung kết.</p>
  ${latestGroups}
</section>
<section>
  <h2>Xem tin theo chủ đề</h2>
  <h3>Tin giải đấu</h3><p>Bốc thăm, lịch thi đấu, kết quả và tường thuật chung kết từ PPA Tour, MLP Asia và các giải tại Việt Nam.</p>
  <h3>Tin vận động viên</h3><p>Những câu chuyện quanh từng vận động viên - chuỗi thắng, thay đổi thứ hạng, màn trở lại và các cột mốc sự nghiệp.</p>
  <h3>Tin Việt Nam</h3><p>Tin pickleball tại Việt Nam: các giải trong nước, các chặng quốc tế ghé Việt Nam và vận động viên Việt Nam thi đấu trong nước và quốc tế.</p>
  <h3>Tin châu Á</h3><p>Tin pickleball khắp châu Á, dẫn đầu là MLP Asia và các chặng khu vực của những hệ thống giải chuyên nghiệp.</p>
</section>
<section>
  <h2>Theo dõi giải đấu, vận động viên và bảng xếp hạng</h2>
  <ul>
    <li><a href="${escapeHtml(siteUrl + "/vi/tournaments")}">Các giải đấu PPA Tour, MLP Asia và Việt Nam</a></li>
    <li><a href="${escapeHtml(siteUrl + "/vi/van-dong-vien")}">Hồ sơ vận động viên pickleball</a></li>
    <li><a href="${escapeHtml(siteUrl + "/vi/rankings")}">Bảng xếp hạng pickleball</a></li>
    <li><a href="${escapeHtml(siteUrl + "/vi/live")}">Xem trực tiếp pickleball</a></li>
  </ul>
</section>`;

  return htmlResponse(buildHtml({
    title,
    description,
    url: siteUrl + rawPath,
    siteUrl,
    extraMeta: bilingualHreflang(siteUrl + "/news", siteUrl + "/vi/news"),
    jsonLd: buildListJsonLd(title, listItems),
    omitAutoHeader: true,
    bodyContent,
    lang,
  }));
}

function newsHubVietnamDayKey(date: Date): string {
  return new Date(date.getTime() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function formatNewsHubDayLabel(dayKey: string, lang: "en" | "vi"): string {
  const year = dayKey.slice(0, 4);
  const month = dayKey.slice(5, 7);
  const day = dayKey.slice(8, 10);

  if (lang === "vi") {
    return `${day}/${month}/${year}`;
  }

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return `${months[Number(month) - 1]} ${Number(day)}, ${year}`;
}

// Auxiliary feeds are optional; query errors must not block the news hub.
async function fetchNewsHubTournaments(supabase: SupabaseClient, todayKey: string) {
  try {
    const { data, error } = await supabase
      .from("tournaments")
      .select("id, name, slug, status, start_date, end_date")
      .or(`status.eq.ongoing,start_date.eq.${todayKey}`)
      .order("start_date", { ascending: true })
      .limit(6);

    return error ? [] : (data || []);
  } catch {
    return [];
  }
}

async function fetchNewsHubLivestreams(supabase: SupabaseClient) {
  try {
    const { data, error } = await supabase
      .from("public_livestreams")
      .select("id, title, status")
      .eq("status", "live")
      .order("created_at", { ascending: false })
      .limit(5);

    return error ? [] : (data || []);
  } catch {
    return [];
  }
}

// ─── News article detail (Phase 4 hot-fix 2026-05-19) ─────────
// Bot prerender for /news/:slug + /vi/news/:slug. Codex flagged that the
// SPA routes existed but the middleware fell through to render404, so
// crawlers couldn't see the per-article HTML. We emit NewsArticle JSON-LD
// plus the standard meta + hreflang pair (EN ↔ VI via parent_news_id).

async function renderNewsArticleByLang(
  supabase: SupabaseClient,
  slug: string,
  language: "en" | "vi",
  siteUrl: string
): Promise<Response> {
  const canonicalPath =
    language === "vi" ? `/vi/news/${slug}` : `/news/${slug}`;

  const { data: row } = await supabase
    .from("news_items")
    .select(
      "id, title, summary, source, category, image_url, language, slug, published_at, updated_at, parent_news_id, ai_translated, content_html"
    )
    .eq("language", language)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!row) return render404(canonicalPath, siteUrl);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const r = row as any;

  // C3 (2026-08-25) — the EN news feed is noindex; the VI feed is kept.
  //
  // Every article in this table is a third-party piece the fetcher pulled in,
  // so an EN page competes head-on with the publisher it was taken from: same
  // content, published later, far less authority. The VI page is a different
  // proposition — a Vietnamese rendering of something that exists only in
  // English is a real service to a ~95%-Vietnamese audience.
  //
  // GSC, 2026-05-23..08-22: the whole /news/ segment earned 48 clicks and 447
  // impressions from 12 pages out of 1,551, and every page in that set we
  // could attribute was a /vi/ one. So this costs no measured traffic while
  // removing 746 duplicate URLs — 19% of the index — from the scaled-content
  // exposure. (Audit item C3, 2026-08-25.)
  //
  // noindex,follow rather than nofollow: the related-news strip and the /news
  // hub should still pass equity, and Google has to keep crawling these to
  // keep seeing the directive — which is also why /news/ must stay OUT of
  // robots.txt. Disallow would freeze the current indexed state instead.
  // C3 baseline: noindexed URLs must not sit in hreflang clusters because
  // Google may mishandle or drop the whole cluster. Nonqualifying EN stays
  // noindex with no hreflang; VI without a qualifying EN parent stays
  // self-referencing. Avoid sibling lookups for nonqualifying EN.
  //
  // 2026-12-02 trial: selectively index recent, full-length EN news and give
  // it and its VI sibling the full bilingual cluster. ../news-indexing holds
  // the shared eligibility rule used by sitemap-news.xml.ts, so meta and
  // sitemap agree.
  const parent =
    language === "vi" && r.parent_news_id
      ? (
          await supabase
            .from("news_items")
            .select("slug, published_at, content_html")
            .eq("id", r.parent_news_id)
            .eq("status", "published")
            .maybeSingle()
        ).data
      : null;

  const enIndexable =
    language === "en"
      ? isIndexableEnNews(r.published_at, r.content_html)
      : language === "vi" && parent
        ? isIndexableEnNews(parent.published_at, parent.content_html)
        : false;

  const robotsMeta =
    language === "en" && !enIndexable
      ? `<meta name="robots" content="noindex, follow"/>`
      : "";

  let hreflangs: string[] = [];
  if (language === "en" && enIndexable) {
    const { data: children } = await supabase
      .from("news_items")
      .select("slug")
      .eq("parent_news_id", r.id)
      .eq("language", "vi")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .order("id", { ascending: true })
      .limit(1);
    const child = children?.[0] ?? null;

    hreflangs = child
      ? bilingualHreflang(
          `${siteUrl}/news/${r.slug}`,
          `${siteUrl}/vi/news/${child.slug}`,
        ).split("\n")
      : [
          `<link rel="alternate" hreflang="en" href="${siteUrl}/news/${r.slug}"/>`,
          `<link rel="alternate" hreflang="x-default" href="${siteUrl}/news/${r.slug}"/>`,
        ];
  } else if (language === "vi" && enIndexable && parent) {
    hreflangs = bilingualHreflang(
      `${siteUrl}/news/${parent.slug}`,
      `${siteUrl}${canonicalPath}`,
    ).split("\n");
  } else if (language === "vi") {
    hreflangs = [
      `<link rel="alternate" hreflang="vi" href="${siteUrl}${canonicalPath}"/>`,
      `<link rel="alternate" hreflang="x-default" href="${siteUrl}${canonicalPath}"/>`,
    ];
  }

  const extraMeta = [robotsMeta, ...hreflangs].filter(Boolean).join("\n");

  // News clamp (2026-12-06, Bot SEO audit; blog standard of PR #1011
  // approved for news): title <= 60 chars and description <= 160 UTF-8
  // bytes, both cut at a word boundary with NO ellipsis appended. The
  // shared buildTitle / buildMetaDescription / buildHtml clamps append
  // "..." or an ellipsis and could slice mid-word, so the article values
  // are clean-clamped here first; buildHtml's own clamp is then a no-op.
  const fullTitle = `${r.title} | ThePickleHub`;
  const title = Array.from(fullTitle).length <= SEO_TITLE_MAX_CHARS
    ? fullTitle
    : truncateTitleClean(r.title, SEO_TITLE_MAX_CHARS);
  const rawSummary = typeof r.summary === "string" ? r.summary : "";
  const descriptionBase = rawSummary.length > 160
    ? rawSummary
    : buildMetaDescription(r.summary, { type: "default", title: r.title });
  const description = truncateClean(descriptionBase, 160);
  const image = absImage(r.image_url || "", siteUrl);
  const url = `${siteUrl}${canonicalPath}`;

  const newsListLabel = language === "vi" ? "Tin tức" : "News";
  const homeLabel = language === "vi" ? "Trang chủ" : "Home";
  const bc = breadcrumb([
    { label: homeLabel, href: siteUrl },
    { label: newsListLabel, href: `${siteUrl}${language === "vi" ? "/vi/news" : "/news"}` },
    { label: truncateTitleClean(r.title, SEO_TITLE_MAX_CHARS) },
  ]);

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: r.title,
    description: r.summary,
    url,
    datePublished: r.published_at,
    dateModified: r.updated_at,
    image: image || DEFAULT_OG_IMAGE,
    author: { "@type": "Organization", name: "ThePickleHub Editorial", url: siteUrl },
    publisher: {
      "@type": "Organization",
      name: "ThePickleHub",
      url: siteUrl,
      logo: organizationLogo(siteUrl),
    },
    inLanguage: language === "vi" ? "vi-VN" : "en-US",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  const publishedIso = typeof r.published_at === "string" ? r.published_at : "";
  const publishedLabel = formatNewsDate(publishedIso, language);

  // GEO dateline (CLAUDE.md, rule since 2026-08-14). Two jobs:
  //
  //   1. Names ThePickleHub inside the opening passage. AI search cites
  //      PASSAGES, not pages — a snippet lifted from the top of this article
  //      previously carried no attributable brand, so an assistant quoting it
  //      had nothing to credit. One mention, not stuffed.
  //   2. Emits a visible, machine-readable date. dateModified already ships in
  //      JSON-LD; a human-visible dateline is what freshness heuristics and
  //      the reader both look for.
  //
  // The source stays PLAIN TEXT on purpose. The origin link is a private
  // column, never selected on a public surface — see
  // src/lib/__tests__/news-editorial-surfaces.test.ts, which pins both that
  // and the no-outbound-CTA rule across the client and SSR surfaces. These
  // articles are original rewrites, not syndicated copies, so they credit the
  // publisher by name without shipping readers back out to it.
  const sourceLabel = language === "vi" ? "Nguồn" : "Source";
  const sourceName = escapeHtml(r.source || "Wire");
  const dateline =
    `<p class="dateline">${escapeHtml(SITE_NAME)}` +
    (publishedLabel ? ` · <time datetime="${escapeHtml(publishedIso)}">${escapeHtml(publishedLabel)}</time>` : "") +
    ` · ${sourceLabel}: ${sourceName}</p>`;
  const articleBody = r.content_html
    ? sanitizeBlogHtml(r.content_html)
    : `<p>${escapeHtml(r.summary)}</p>`;

  // SEO audit 2026-05-28 (batch 8) — Related news strip.
  // News articles ship with only a title + 1-2 sentence summary (auto-
  // translated by news-translate edge fn), which lands the page in
  // SEOnaut's 'Pages with little content' (414 URLs) and 'Orphan pages'
  // (281 URLs, ~100 on /vi/news alone) buckets. Fetching 6 sibling
  // news items in the same language and rendering them as a linked
  // list at the bottom of every news SSR addresses both reports in
  // one place: each article now carries ~600 chars of extra body
  // text plus a hub CTA and a handful of sibling links.
  //
  // The inbound-link half of that claim did NOT hold as originally written —
  // see below.
  // 2026-08-28 — this strip used to be a bare `order(published_at desc)
  // .limit(6)`, which meant EVERY article linked to the SAME six newest
  // items. 843 VI articles pointed at six URLs; the other 837 received no
  // inbound link at all, and Ahrefs reported 823 of them as orphans. Worse,
  // it self-renewed: publishing anything demoted yesterday's six straight
  // back into orphanhood, so the set could never accumulate.
  //
  // The fix is to make the neighbours RELATIVE to this article instead of
  // absolute. prev/next by published_at chain every article to the ones
  // either side of it, so each item is inbound-linked by its neighbours and
  // no position in the timeline is ever stranded. Category matches add
  // topical relevance, and a small freshness tail keeps the newest items
  // reachable from anywhere. Everything is deduped against the current slug.
  type NewsNeighbour = { slug: string; title: string; published_at: string };
  const neighbourCols = "slug, title, published_at";
  const baseQuery = () =>
    supabase
      .from("news_items")
      .select(neighbourCols)
      .eq("language", language)
      .eq("status", "published")
      .neq("slug", slug);

  // Every bucket except `latest` is anchored to THIS article's position, and
  // `latest` is capped at one. That cap matters: a freshness tail of three
  // reintroduced the original failure in miniature — three of the eight slots
  // on all 843 pages pointed at the same three URLs — which the "different
  // neighbours" test catches by measuring the overlap between two articles
  // far apart in the timeline. Category matches are drawn from BEFORE this
  // article rather than from the global newest, for the same reason.
  const [prevRes, nextRes, catRes, latestRes] = await Promise.all([
    baseQuery().lt("published_at", r.published_at).order("published_at", { ascending: false }).limit(3),
    baseQuery().gt("published_at", r.published_at).order("published_at", { ascending: true }).limit(3),
    r.category
      ? baseQuery()
          .eq("category", r.category)
          .lt("published_at", r.published_at)
          .order("published_at", { ascending: false })
          .limit(2)
      : Promise.resolve({ data: [] as NewsNeighbour[] }),
    baseQuery().order("published_at", { ascending: false }).limit(1),
  ]);

  const seen = new Set<string>([slug]);
  const related: NewsNeighbour[] = [];
  // Order matters: the prev/next chain is what actually removes orphans, so
  // it is picked before the topical and freshness fillers compete for slots.
  for (const bucket of [prevRes?.data, nextRes?.data, catRes?.data, latestRes?.data]) {
    for (const row of (bucket || []) as NewsNeighbour[]) {
      if (!row?.slug || seen.has(row.slug)) continue;
      seen.add(row.slug);
      related.push(row);
      if (related.length >= 8) break;
    }
    if (related.length >= 8) break;
  }
  const newsHub = language === "vi" ? `${siteUrl}/vi/news` : `${siteUrl}/news`;
  const newsBase = language === "vi" ? `${siteUrl}/vi/news/` : `${siteUrl}/news/`;
  const relatedHeading = language === "vi" ? "Tin pickleball mới nhất" : "Latest pickleball news";
  const moreLabel = language === "vi" ? "Xem tất cả tin pickleball" : "See all pickleball news";
  const relatedItems = related
    .map((n) => `<li><a href="${newsBase}${escapeHtml(n.slug)}">${escapeHtml(n.title)}</a></li>`)
    .join("");
  const relatedSection = relatedItems
    ? `<aside><h2>${escapeHtml(relatedHeading)}</h2><ul>${relatedItems}</ul><p><a href="${newsHub}">${escapeHtml(moreLabel)} →</a></p></aside>`
    : "";

  return htmlResponse(buildHtml({
    title,
    description,
    url,
    siteUrl,
    image: image || undefined,
    type: "article",
    extraMeta,
    jsonLd,
    lang: language,
    bodyContent: `${bc}<article><h1>${escapeHtml(r.title)}</h1>${dateline}${articleBody}</article>${relatedSection}`,
    // The body already opens with its own <h1>; without this the shared
    // auto-header adds a second one titled "<title> | ThePickleHub".
    omitAutoHeader: true,
  }));
}

export async function renderNewsPost(supabase: SupabaseClient, slug: string, siteUrl: string): Promise<Response> {
  return renderNewsArticleByLang(supabase, slug, "en", siteUrl);
}

export async function renderViNewsPost(supabase: SupabaseClient, slug: string, siteUrl: string): Promise<Response> {
  return renderNewsArticleByLang(supabase, slug, "vi", siteUrl);
}

/**
 * Visible dateline text. Deliberately not Intl: the prerender runs in a
 * Workers isolate whose ICU data we do not control, and a dateline that
 * silently renders differently there than in tests is worse than a plain one.
 */
const EN_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function formatNewsDate(iso: string, language: "en" | "vi"): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const day = d.getUTCDate();
  const month = d.getUTCMonth();
  const year = d.getUTCFullYear();
  return language === "vi"
    ? `${String(day).padStart(2, "0")}/${String(month + 1).padStart(2, "0")}/${year}`
    : `${EN_MONTHS[month]} ${day}, ${year}`;
}
