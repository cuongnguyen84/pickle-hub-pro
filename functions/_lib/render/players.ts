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
  PLAYERS_COUNTRY_PAGES,
  PLAYERS_HUB_COPY,
  getPlayerProfile,
  playerCountryPath,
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
  const visibleIndex = lang === "vi" ? PLAYER_INDEX.filter((e) => e.hasVi) : PLAYER_INDEX;
  const cards = visibleIndex.map((entry) => {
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
        itemListElement: visibleIndex.filter((e) => e.status === "live").map((e, i) => ({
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
  if (!profile || (lang === "vi" && !profile.hasVi)) return null;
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

  const factLines: string[] = [];
  if (
    profile.wprRank !== undefined &&
    profile.wprPoints !== undefined &&
    profile.wprAsOf
  ) {
    factLines.push(
      `<li>${esc(labels.rank)}: #${esc(String(profile.wprRank))}</li>`,
      `<li>${esc(labels.points)}: ${esc(profile.wprPoints)} (${esc(labels.asOf)} ${esc(profile.wprAsOf[lang])})</li>`,
    );
  }
  if (profile.tripleCrowns !== undefined) {
    factLines.push(`<li>${esc(labels.crowns)}: ${esc(String(profile.tripleCrowns))}</li>`);
  }
  if (profile.turnedPro !== undefined) {
    factLines.push(`<li>${esc(labels.pro)}: ${esc(String(profile.turnedPro))}</li>`);
  }
  for (const stat of profile.extraStats ?? []) {
    factLines.push(
      `<li>${esc(stat.label[lang])}: ${esc(stat.value[lang])}${stat.sub ? ` (${esc(stat.sub[lang])})` : ""}</li>`,
    );
  }
  if (profile.dupr?.singles !== undefined) {
    factLines.push(`<li>${esc(labels.duprSingles)}: ${esc(profile.dupr.singles)}</li>`);
  }
  if (profile.dupr?.doubles !== undefined) {
    factLines.push(`<li>${esc(labels.duprDoubles)}: ${esc(profile.dupr.doubles)}</li>`);
  }
  if (profile.nextEvent) {
    factLines.push(
      `<li>${esc(labels.next)}: ${esc(profile.nextEvent.name)} - ${esc(profile.nextEvent.dates[lang])}, ${esc(profile.nextEvent.location[lang])}</li>`,
    );
  }
  const duprNoteHtml = profile.dupr ? `<p>${esc(profile.dupr.note[lang])}</p>` : "";
  const heroImgHtml =
    profile.heroImage && profile.heroAlt
      ? `<img src="${siteUrl}${profile.heroImage}" alt="${esc(profile.heroAlt[lang])}" width="1536" height="1024">`
      : "";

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
<p>${esc(profile.tourLabel)}${profile.wprRank !== undefined ? ` - ${esc(labels.rank)} #${profile.wprRank}` : ""}${profile.country[lang] ? ` - ${esc(profile.country[lang])}` : ""}</p>
<ul>
${factLines.join("\n")}
</ul>
${duprNoteHtml}
${heroImgHtml}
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
      ...(profile.heroImage ? { image: `${siteUrl}${profile.heroImage}` } : {}),
      omitAutoHeader: true,
      extraMeta: profile.hasVi
        ? bilingualHreflang(enUrl, viUrl)
        : `<link rel="alternate" hreflang="en" href="${enUrl}"/>
<link rel="alternate" hreflang="x-default" href="${enUrl}"/>`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Person",
            "@id": `${canonical}#person`,
            name: profile.name,
            ...(profile.country.en
              ? { nationality: { "@type": "Country", name: profile.country.en } }
              : {}),
            ...(profile.birthDateISO ? { birthDate: profile.birthDateISO } : {}),
            ...(profile.heightCm !== undefined
              ? {
                  height: {
                    "@type": "QuantitativeValue",
                    value: profile.heightCm,
                    unitCode: "CMT",
                  },
                }
              : {}),
            url: canonical,
            ...(profile.heroImage ? { image: `${siteUrl}${profile.heroImage}` } : {}),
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

type PlayerCountryCode =
  (typeof PLAYERS_COUNTRY_PAGES)[keyof typeof PLAYERS_COUNTRY_PAGES]["code"];

export function renderPlayerCountry(
  siteUrl: string,
  _rawPath: string,
  lang: Lang,
  code: PlayerCountryCode,
): Response {
  const c = PLAYERS_HUB_COPY;
  const page = Object.values(PLAYERS_COUNTRY_PAGES).find((entry) => entry.code === code);

  if (!page) return new Response("Not Found", { status: 404 });

  const canonical = `${siteUrl}${playerCountryPath(code, lang)}`;
  const hubUrl = hubCanonical(siteUrl, lang);
  const countryName = c.countryNames[code][lang];
  const visibleIndex = PLAYER_INDEX.filter(
    (entry) => entry.countryCode === code && (lang !== "vi" || entry.hasVi),
  );
  const cards = visibleIndex.map((entry) => {
    const name = lang === "vi" && entry.nameVi ? entry.nameVi : entry.name;
    if (entry.status === "live") {
      const href = `${siteUrl}${playerProfilePath(entry.slug, lang)}`;
      return `<article><h2><a href="${href}">${esc(name)}</a></h2><p>${esc(c.liveBadge[lang])} - ${esc(c.viewProfile[lang])}</p></article>`;
    }
    return `<article><h2>${esc(name)}</h2><p>${esc(c.comingSoon[lang])}</p></article>`;
  }).join("\n");

  return htmlResponse(
    buildHtml({
      title: page.meta[lang].title,
      description: page.meta[lang].description,
      url: canonical,
      siteUrl,
      lang,
      omitAutoHeader: true,
      extraMeta: bilingualHreflang(
        `${siteUrl}${playerCountryPath(code, "en")}`,
        `${siteUrl}${playerCountryPath(code, "vi")}`,
      ),
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: page.h1[lang],
        url: canonical,
        inLanguage: lang,
        itemListElement: visibleIndex.filter((entry) => entry.status === "live").map((entry, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: entry.name,
          url: `${siteUrl}${playerProfilePath(entry.slug, lang)}`,
        })),
      },
      bodyContent: `<p><a href="${hubUrl}">${esc(c.h1[lang])}</a> / ${esc(countryName)}</p>
<h1>${esc(page.h1[lang])}</h1>
${page.intro[lang].map((paragraph) => `<p>${esc(paragraph)}</p>`).join("\n")}
${cards}`,
    }),
  );
}
