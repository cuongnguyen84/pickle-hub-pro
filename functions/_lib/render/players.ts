/**
 * SSR render handlers - pro player profiles hub + profile pages.
 * SEO expansion round 2 trial (2026-12-01). Copy and facts live in
 * src/content/players/players.ts, shared with the React pages so the
 * two surfaces cannot drift. Latest news is the trial slug/title token
 * match against news_items (entity tagging lands in a later phase).
 */

import { buildHtml, htmlResponse } from "../html";
import { bilingualHreflang, escapeHtml } from "../utils";
import type { SupabaseClient } from "../supabase";
import {
  PLAYER_INDEX,
  PLAYERS_HUB_COPY,
  getPlayerProfile,
  playerProfilePath,
} from "../../../src/content/players/players";

type Lang = "en" | "vi";

const esc = escapeHtml;

function hubCanonical(siteUrl: string, lang: Lang): string {
  return lang === "vi" ? `${siteUrl}/vi/van-dong-vien` : `${siteUrl}/players`;
}

export function renderPlayersHub(siteUrl: string, _rawPath: string, lang: Lang): Response {
  const c = PLAYERS_HUB_COPY;
  const canonical = hubCanonical(siteUrl, lang);
  const cards = PLAYER_INDEX.map((entry) => {
    const name = lang === "vi" && entry.nameVi ? entry.nameVi : entry.name;
    if (entry.status === "live") {
      const href = `${siteUrl}${playerProfilePath(entry.slug, lang)}`;
      return `<article><h2><a href="${href}">${esc(name)}</a></h2><p>${esc(c.liveBadge[lang])} - ${esc(c.viewProfile[lang])}</p></article>`;
    }
    return `<article><h2>${esc(name)}</h2><p>${esc(c.comingSoon[lang])}</p></article>`;
  }).join("\n");
  return htmlResponse(
    buildHtml({
      title: c.meta[lang].title,
      description: c.meta[lang].description,
      url: canonical,
      siteUrl,
      lang,
      omitAutoHeader: true,
      extraMeta: bilingualHreflang(`${siteUrl}/players`, `${siteUrl}/vi/van-dong-vien`),
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: c.h1[lang],
        url: canonical,
        inLanguage: lang,
        itemListElement: PLAYER_INDEX.filter((e) => e.status === "live").map((e, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: e.name,
          url: `${siteUrl}${playerProfilePath(e.slug, lang)}`,
        })),
      },
      bodyContent: `<h1>${esc(c.h1[lang])}</h1>
<p>${esc(c.intro[lang])}</p>
${cards}`,
    }),
  );
}

interface NewsRow {
  slug: string;
  title: string;
  image_url: string | null;
  published_at: string;
}

export async function renderPlayerProfile(
  supabase: SupabaseClient,
  siteUrl: string,
  _rawPath: string,
  lang: Lang,
  slug: string,
): Promise<Response | null> {
  const profile = getPlayerProfile(slug);
  if (!profile) return null;
  const canonical = `${siteUrl}${playerProfilePath(profile.slug, lang)}`;
  const enUrl = `${siteUrl}${playerProfilePath(profile.slug, "en")}`;
  const viUrl = `${siteUrl}${playerProfilePath(profile.slug, "vi")}`;

  const { data } = await supabase
    .from("news_items")
    .select("slug, title, image_url, published_at")
    .eq("language", lang)
    .or(`slug.ilike.%${profile.newsSlugToken}%,title.ilike.%${profile.newsTitleToken}%`)
    .order("published_at", { ascending: false })
    .limit(6);
  const news = (data ?? []) as NewsRow[];

  const labels =
    lang === "vi"
      ? {
          rank: "Hạng WPR",
          points: "Điểm WPR",
          duprSingles: "DUPR đơn",
          duprDoubles: "DUPR đôi",
          asOf: "tính đến",
          crowns: "Cú ăn ba sự nghiệp",
          pro: "Chuyển chuyên nghiệp",
          titles: "Danh hiệu",
          news: "Tin mới nhất",
          faq: "Hỏi đáp",
          next: "Sự kiện tiếp theo",
        }
      : {
          rank: "WPR rank",
          points: "WPR points",
          duprSingles: "DUPR singles",
          duprDoubles: "DUPR doubles",
          asOf: "as of",
          crowns: "Career triple crowns",
          pro: "Turned pro",
          titles: "Titles",
          news: "Latest news",
          faq: "FAQ",
          next: "Next event",
        };

  const duprHtml = profile.dupr
    ? `<li>${esc(labels.duprSingles)}: ${esc(profile.dupr.singles)}</li>
<li>${esc(labels.duprDoubles)}: ${esc(profile.dupr.doubles)}</li>`
    : "";
  const duprNoteHtml = profile.dupr ? `<p>${esc(profile.dupr.note[lang])}</p>` : "";

  const newsBase = lang === "vi" ? `${siteUrl}/vi/news/` : `${siteUrl}/news/`;
  const newsHtml =
    news.length === 0
      ? ""
      : `<h2>${esc(labels.news)}</h2>
<ul>
${news
  .map(
    (n) =>
      `<li><a href="${newsBase}${encodeURIComponent(n.slug)}">${esc(n.title)}</a> - ${esc((n.published_at ?? "").slice(0, 10))}</li>`,
  )
  .join("\n")}
</ul>`;

  const bodyContent = `<h1>${esc(profile.name)}</h1>
<p>${esc(profile.tourLabel)} - ${esc(labels.rank)} #${profile.wprRank} - ${esc(profile.country[lang])}</p>
<ul>
<li>${esc(labels.rank)}: #${profile.wprRank}</li>
<li>${esc(labels.points)}: ${esc(profile.wprPoints)} (${esc(labels.asOf)} ${esc(profile.wprAsOf[lang])})</li>
<li>${esc(labels.crowns)}: ${profile.tripleCrowns}</li>
<li>${esc(labels.pro)}: ${profile.turnedPro}</li>
${duprHtml}
<li>${esc(labels.next)}: ${esc(profile.nextEvent.name)} - ${esc(profile.nextEvent.dates[lang])}, ${esc(profile.nextEvent.location[lang])}</li>
</ul>
${duprNoteHtml}
<img src="${siteUrl}${profile.heroImage}" alt="${esc(profile.heroAlt[lang])}" width="1536" height="1024">
${profile.bio[lang].map((p) => `<p>${esc(p)}</p>`).join("\n")}
<h2>${esc(labels.titles)}</h2>
<ol>
${profile.titles
  .map(
    (item) =>
      `<li><strong>${item.year} - ${esc(item.title[lang])}</strong><br>${esc(item.detail[lang])}</li>`,
  )
  .join("\n")}
</ol>
${newsHtml}
<h2>${esc(labels.faq)}</h2>
${profile.faq[lang]
  .map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`)
  .join("\n")}`;

  return htmlResponse(
    buildHtml({
      title: profile.meta[lang].title,
      description: profile.meta[lang].description,
      url: canonical,
      siteUrl,
      lang,
      image: `${siteUrl}${profile.heroImage}`,
      omitAutoHeader: true,
      extraMeta: bilingualHreflang(enUrl, viUrl),
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Person",
            "@id": `${canonical}#person`,
            name: profile.name,
            nationality: { "@type": "Country", name: profile.country.en },
            birthDate: profile.birthDateISO,
            height: { "@type": "QuantitativeValue", value: profile.heightCm, unitCode: "CMT" },
            url: canonical,
            image: `${siteUrl}${profile.heroImage}`,
          },
          {
            "@type": "FAQPage",
            "@id": `${canonical}#faq`,
            mainEntity: profile.faq[lang].map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${canonical}#breadcrumb`,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
              {
                "@type": "ListItem",
                position: 2,
                name: PLAYERS_HUB_COPY.h1[lang],
                item: hubCanonical(siteUrl, lang),
              },
              { "@type": "ListItem", position: 3, name: profile.name, item: canonical },
            ],
          },
        ],
      },
      bodyContent,
    }),
  );
}
