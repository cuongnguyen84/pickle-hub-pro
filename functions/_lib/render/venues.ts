// ============================================================================
// renderVenuesList + renderVenueDetail — Court finder ("Tìm sân") prerender.
// ----------------------------------------------------------------------------
// Cloudflare Pages bot-prerender for /san and /san/:slug. Mirrors the
// renderClubList / renderClub pattern: service-role Supabase read, build
// ItemList (list) / SportsActivityLocation (detail) JSON-LD, hand off to
// buildHtml. Each URL has its own self-referencing canonical (EN -> /san/...,
// VI -> /vi/san/...) plus reciprocal hreflang en/vi/x-default, matching the
// pairs emitted by sitemap-venues.xml. This is the site-wide reciprocal-
// hreflang direction (see /rankings); the en/vi routes are treated as
// distinct localized canonicals, not one page flagged for multiple languages.
// ============================================================================

import type { SupabaseClient } from "../supabase";
import { buildHtml, htmlResponse } from "../html";
import { escapeHtml, buildTitle, breadcrumb, type Lang } from "../utils";
import { fitLead, fitSegments, pickMetaDescription, upperFirst } from "../seo-helpers";
import { render404 } from "./index";
import { districtSlug, MIN_DISTRICT_HUB_VENUES } from "../../../src/lib/venues";
import { CITY_HUB_COPY, type CityHubCopy } from "../../../src/content/venues/city-hub-copy";

const LIST_LIMIT = 100;

interface VenueListRow {
  slug: string;
  name: string;
  name_vi: string | null;
  district: string | null;
  city: string | null;
  num_courts: number | null;
  is_indoor: boolean | null;
  is_verified: boolean | null;
  // City-hub comparison table only (proposal 3, 2026-11-19): address + the
  // PRICE-01 columns. Other list queries do not select them (undefined at
  // runtime there); the city query below selects all four explicitly.
  address?: string | null;
  price_min_vnd?: number | null;
  price_max_vnd?: number | null;
  price_source?: SourceTag;
}

interface VenueDetailRow {
  id: string;
  slug: string;
  name: string;
  name_vi: string | null;
  address: string | null;
  district: string | null;
  city: string | null;
  country: string | null;
  latitude: number | null;
  longitude: number | null;
  num_courts: number | null;
  surface_type: string | null;
  is_indoor: boolean | null;
  phone: string | null;
  website: string | null;
  amenities: string[] | null;
  hours_json: unknown;
  cover_image_url: string | null;
  review_count: number | null;
  review_avg: number | null;
  price_min_vnd: number | null;
  price_max_vnd: number | null;
  price_source: SourceTag;
  hours_source: SourceTag;
}

// Guard-0: a venue with no location AND no facts is a pure UGC stub (created via
// /san/them with just a name). 691×2 such near-empty pages dilute the /san
// cluster ("mass low-value templated inventory"). Flag them so the detail page
// carries <meta robots noindex> and the sitemap drops them. Deliberately
// conservative — an address OR coordinates alone keeps a venue indexed; tighten
// the bar when S2 enrichment (price/reviews/photos) lands.
// ponytail: single source of truth — renderVenueDetail AND sitemap-venues.xml.ts
// both import this so the two never drift on the definition of "thin".
export function isThinVenue(v: {
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  num_courts: number | null;
  phone: string | null;
}): boolean {
  const hasAddress = !!(v.address && v.address.trim());
  const hasGeo = v.latitude != null && v.longitude != null;
  const hasCourts = !!(v.num_courts && v.num_courts > 0);
  const hasPhone = !!(v.phone && v.phone.trim());
  return !hasAddress && !hasGeo && !hasCourts && !hasPhone;
}

// ── PRICE-01: price + opening hours ────────────────────────────────────────
/**
 * `price_source`/`hours_source` say where a figure came from, and the display
 * rules follow from that — full contract in the 20260824100000 migration.
 *
 *   'partner' | 'manual' — a real figure for THIS venue. Safe in <title>, the
 *                          meta description, the body, and schema.org.
 *   'default'            — the blanket 80.000–200.000 đ / 06:00–24:00 placed on
 *                          741 rows we hold no figure for. Identical across all
 *                          of them, so it is NOT a fact about any one venue.
 *
 * A default must never reach the title, the snippet or JSON-LD:
 *  - in a title it is a claim about a specific court we cannot support, and a
 *    player who turns up and pays 300k has been misled by us;
 *  - in a snippet it would be the same characters on 741 search results, which
 *    is the duplicate-boilerplate problem the /san cluster already has;
 *  - in `priceRange` it is a structured, machine-readable assertion — the worst
 *    of the three places to put a number nobody verified.
 *
 * It stays visible in the body, labelled as a regional guide, because "courts
 * around here run 80–200k" is true and useful. It just is not a quote.
 */
export type SourceTag = "partner" | "manual" | "default" | null;

export function isVerifiedSource(source: SourceTag): boolean {
  return source === "partner" || source === "manual";
}

/** 100000 → "100K". Titles are byte-starved; Vietnamese costs 2-3 bytes/char. */
export function shortPrice(vnd: number): string {
  return `${Math.round(vnd / 1000)}K`;
}

/** 100000 → "100.000đ" — the long form for body copy and snippets. */
export function longPrice(vnd: number): string {
  return `${Math.round(vnd).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}đ`;
}

export function priceRangeText(
  min: number | null,
  max: number | null,
  style: "short" | "long",
): string | null {
  if (min == null || max == null) return null;
  const fmt = style === "short" ? shortPrice : longPrice;
  return min === max ? fmt(min) : `${fmt(min)}–${fmt(max)}`;
}

/**
 * Every row this import wrote carries the same range on all seven days, so
 * printing seven identical lines would be noise. Collapse a uniform week to one
 * range and leave the existing per-day list for anything edited by hand later.
 */
export function uniformHours(hoursJson: unknown): string | null {
  if (!hoursJson || typeof hoursJson !== "object" || Array.isArray(hoursJson)) return null;
  const vals = Object.values(hoursJson as Record<string, unknown>).filter(
    (x): x is string => typeof x === "string" && x.trim().length > 0,
  );
  if (vals.length < 7) return null;
  const first = vals[0].trim();
  return vals.every((x) => x.trim() === first) ? first : null;
}

/** "00:00-24:00" reads better as "mở cả ngày" than as a clock range. */
export function hoursLabel(range: string, lang: Lang): string {
  const flat = range.replace(/\s/g, "");
  if (flat === "00:00-24:00" || flat === "0:00-24:00") {
    return lang === "vi" ? "Mở cả ngày" : "Open 24 hours";
  }
  return range;
}

// ── NEAR-01: proximity block ───────────────────────────────────────────────
/** Rows pulled for the two "other courts" blocks on a venue detail page. */
interface NearbyRow {
  slug: string;
  name: string;
  name_vi: string | null;
  district: string | null;
  latitude: number | null;
  longitude: number | null;
  num_courts: number | null;
}

/** Worst case is TP.HCM at 150 rows; 300 leaves headroom without unbounded IO. */
const CITY_POOL_LIMIT = 300;
const NEAREST_COUNT = 6;
const DISTRICT_COUNT = 6;

/**
 * Great-circle distance in km. Venues sit inside one city, so the small-angle
 * error of the spherical model is far below the precision we print (0.1 km) —
 * no need for an ellipsoidal formula here.
 */
export function haversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
}

/** "450 m" under a km, "1,2 km" above — VI uses a comma decimal separator. */
export function formatKm(km: number, lang: Lang): string {
  if (km < 1) return `${Math.round(km * 100) * 10} m`;
  const one = km.toFixed(1);
  return `${lang === "vi" ? one.replace(".", ",") : one} km`;
}

function displayName(v: { name: string; name_vi: string | null }, lang: Lang): string {
  if (lang === "vi" && v.name_vi && v.name_vi.trim().length > 0) return v.name_vi;
  return v.name;
}

function locationLine(v: { district: string | null; city: string | null }): string {
  return [v.district, v.city].filter((p) => p && p.trim().length > 0).join(", ");
}

function fullAddress(v: VenueDetailRow): string {
  const parts: string[] = [];
  for (const raw of [v.address, v.district, v.city, v.country]) {
    const t = raw ? String(raw).trim() : "";
    if (!t) continue;
    if (parts.some((x) => x.toLowerCase().includes(t.toLowerCase()))) continue;
    parts.push(t);
  }
  return parts.join(", ");
}

// hours_json has no enforced shape (community-contributed). Render the two
// shapes seen in prod — {"mon":"6:00-22:00",...} object or ["6:00-22:00 hằng
// ngày"] array — and silently skip anything else.
// ponytail: defensive flattening, add a real schema if the venue form ever gets one.
const DAY_LABEL: Record<string, { vi: string; en: string }> = {
  mon: { vi: "Thứ 2", en: "Mon" },
  tue: { vi: "Thứ 3", en: "Tue" },
  wed: { vi: "Thứ 4", en: "Wed" },
  thu: { vi: "Thứ 5", en: "Thu" },
  fri: { vi: "Thứ 6", en: "Fri" },
  sat: { vi: "Thứ 7", en: "Sat" },
  sun: { vi: "Chủ nhật", en: "Sun" },
};

/** schema.org day URIs, keyed by the same 3-letter prefix DAY_LABEL uses. */
const DAY_SCHEMA: Record<string, string> = {
  mon: "https://schema.org/Monday",
  tue: "https://schema.org/Tuesday",
  wed: "https://schema.org/Wednesday",
  thu: "https://schema.org/Thursday",
  fri: "https://schema.org/Friday",
  sat: "https://schema.org/Saturday",
  sun: "https://schema.org/Sunday",
};

/** "6:00-22:00" / "06h00 - 22h00" / "6h-22h" → ["06:00", "22:00"]. */
function parseHourRange(raw: string): [string, string] | null {
  const m = raw.match(
    /(\d{1,2})\s*(?:[:h.]\s*(\d{2}))?\s*(?:-|–|—|to|đến)\s*(\d{1,2})\s*(?:[:h.]\s*(\d{2}))?/i,
  );
  if (!m) return null;
  const [oh, om, ch, cm] = [Number(m[1]), Number(m[2] ?? 0), Number(m[3]), Number(m[4] ?? 0)];
  if (oh > 23 || ch > 24 || om > 59 || cm > 59) return null;
  const pad = (n: number) => String(n).padStart(2, "0");
  return [`${pad(oh)}:${pad(om)}`, `${pad(ch === 24 ? 23 : ch)}:${ch === 24 ? "59" : pad(cm)}`];
}

/**
 * openingHoursSpecification from the OBJECT form of hours_json only.
 *
 * The array/free-text forms ("6h-22h hằng ngày") carry no per-day breakdown, and
 * schema.org requires dayOfWeek + opens + closes — deriving those from prose
 * would be a guess. Those venues keep the human-readable body line and emit no
 * hours schema, which is valid.
 *
 * Note (2026-08-19): hours_json is 0% populated across all 691 VN rows today,
 * so this returns [] in production. It is wired now so the schema lights up the
 * moment the venue form starts collecting hours, rather than being forgotten.
 */
function buildOpeningHours(hoursJson: unknown): Record<string, unknown>[] {
  if (!hoursJson || typeof hoursJson !== "object" || Array.isArray(hoursJson)) return [];
  const out: Record<string, unknown>[] = [];
  for (const [day, val] of Object.entries(hoursJson as Record<string, unknown>)) {
    if (typeof val !== "string" || !val.trim()) continue;
    const dayUri = DAY_SCHEMA[day.slice(0, 3).toLowerCase()];
    if (!dayUri) continue;
    const range = parseHourRange(val);
    if (!range) continue;
    out.push({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dayUri,
      opens: range[0],
      closes: range[1],
    });
  }
  return out;
}

function hoursLines(hoursJson: unknown, lang: Lang): string[] {
  if (!hoursJson) return [];
  if (Array.isArray(hoursJson)) {
    return hoursJson.filter((x): x is string => typeof x === "string" && x.trim().length > 0);
  }
  if (typeof hoursJson === "object") {
    return Object.entries(hoursJson as Record<string, unknown>)
      .filter(([, val]) => typeof val === "string" && (val as string).trim().length > 0)
      .map(([day, val]) => {
        const label = DAY_LABEL[day.slice(0, 3).toLowerCase()];
        return label ? `${label[lang]}: ${val}` : `${day}: ${val}`;
      });
  }
  if (typeof hoursJson === "string" && hoursJson.trim().length > 0) return [hoursJson];
  return [];
}

// ── /san — list ────────────────────────────────────────────────────────────
export async function renderVenuesList(
  supabase: SupabaseClient,
  siteUrl: string,
  lang: Lang,
): Promise<Response> {
  const enUrl = `${siteUrl}/san`;
  const viUrl = `${siteUrl}/vi/san`;
  const canonical = lang === "vi" ? viUrl : enUrl;
  // Internal links must stay inside the reader's language cluster. Hardcoding
  // /san/ meant every VI page (844 URLs in sitemap-venues) linked back to the
  // EN cluster and received ZERO internal inlinks of its own — Googlebot
  // entering /vi/san/* had no path to any other VI page (panel 02/08).
  const sanBase = lang === "vi" ? viUrl : enUrl;

  let rows: VenueListRow[] = [];
  try {
    const { data, error } = await supabase
      .from("venues")
      .select("slug, name, name_vi, district, city, num_courts, is_indoor, is_verified")
      .eq("country", "VN")
      .order("is_verified", { ascending: false })
      .order("num_courts", { ascending: false })
      .order("updated_at", { ascending: false })
      .limit(LIST_LIMIT);
    if (error) {
      console.error("renderVenuesList: query error", error);
    } else {
      rows = (data ?? []) as VenueListRow[];
    }
  } catch (err) {
    console.error("renderVenuesList: fatal", err);
  }

  const titleVi = "Tìm sân Pickleball Việt Nam | ThePickleHub";
  const titleEn = "Find Pickleball Courts in Vietnam | ThePickleHub";
  const descVi =
    rows.length > 0
      ? `${rows.length} sân pickleball tại Hà Nội, TP.HCM, Đà Nẵng và nhiều tỉnh thành — địa chỉ, số sân, trong nhà/ngoài trời và chỉ đường trên ThePickleHub.`
      : "Tìm sân pickleball gần bạn trên ThePickleHub — địa chỉ, số sân, giờ mở cửa và chỉ đường. Cộng đồng cùng đóng góp.";
  const descEn =
    rows.length > 0
      ? `${rows.length} pickleball courts across Hanoi, Ho Chi Minh City and beyond — address, court count, indoor/outdoor and directions on ThePickleHub.`
      : "Find pickleball courts near you on ThePickleHub — address, court count, hours and directions. Crowd-sourced by the community.";

  const title = lang === "vi" ? titleVi : titleEn;
  const description = lang === "vi" ? descVi : descEn;

  const itemsHtml = rows
    .map((v) => {
      const nm = displayName(v, lang);
      const loc = locationLine(v);
      const locText = loc ? ` — ${escapeHtml(loc)}` : "";
      return `<li><a href="${sanBase}/${escapeHtml(v.slug)}">${escapeHtml(nm)}</a>${locText}</li>`;
    })
    .join("");

  const itemListJsonLd =
    rows.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: title,
          numberOfItems: rows.length,
          itemListElement: rows.map((v, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${siteUrl}/san/${v.slug}`,
            item: {
              "@type": "SportsActivityLocation",
              name: displayName(v, lang),
              url: `${siteUrl}/san/${v.slug}`,
              ...(locationLine(v)
                ? {
                    address: {
                      "@type": "PostalAddress",
                      addressLocality: v.city ?? undefined,
                      addressCountry: "VN",
                    },
                  }
                : {}),
            },
          })),
        }
      : undefined;

  const headingMore = lang === "vi" ? "Khám phá thêm" : "Discover more";
  const moreLinks = [
    `<li><a href="${siteUrl}/clubs">${lang === "vi" ? "Câu lạc bộ" : "Clubs"}</a></li>`,
    `<li><a href="${siteUrl}/social">${lang === "vi" ? "Sự kiện cộng đồng" : "Community events"}</a></li>`,
    `<li><a href="${siteUrl}/tournaments">${lang === "vi" ? "Giải đấu" : "Tournaments"}</a></li>`,
    `<li><a href="${lang === "vi" ? `${siteUrl}/vi/blog` : `${siteUrl}/blog`}">${lang === "vi" ? "Blog & mẹo chơi" : "Blog & tips"}</a></li>`,
    `<li><a href="${lang === "vi" ? `${siteUrl}/vi/news` : `${siteUrl}/news`}">${lang === "vi" ? "Tin tức pickleball" : "Pickleball news"}</a></li>`,
  ].join("");

  const emptyMsg = lang === "vi" ? "Chưa có sân nào." : "No courts yet.";

  const cityHeading = lang === "vi" ? "Sân pickleball theo tỉnh/thành" : "Pickleball courts by city";
  const cityLinks = Object.entries(VENUE_CITY_NAME)
    .map(([sl, nm]) => `<li><a href="${sanBase}/khu-vuc/${sl}">${escapeHtml(nm)}</a></li>`)
    .join("");

  const breadcrumbHtml =
    lang === "vi"
      ? `<nav aria-label="breadcrumb"><ol><li><a href="${siteUrl}/vi">Trang chủ</a></li> &gt; <li>Tìm sân</li></ol></nav>`
      : `<nav aria-label="breadcrumb"><ol><li><a href="${siteUrl}/">Home</a></li> &gt; <li>Courts</li></ol></nav>`;

  const hubH1 = lang === "vi" ? "Tìm sân Pickleball Việt Nam" : "Find pickleball courts in Vietnam";
  const bodyContent = `${breadcrumbHtml}
<h1>${escapeHtml(hubH1)}</h1>
<section>
<h2>${escapeHtml(lang === "vi" ? "Sân pickleball nổi bật" : "Featured courts")}</h2>
${rows.length > 0 ? `<ul>${itemsHtml}</ul>` : `<p>${escapeHtml(emptyMsg)}</p>`}
</section>
<nav><h2>${escapeHtml(cityHeading)}</h2><ul>${cityLinks}</ul></nav>
<nav><h2>${escapeHtml(headingMore)}</h2><ul>${moreLinks}</ul></nav>`;

  return htmlResponse(
    buildHtml({
      title,
      description,
      url: canonical,
      siteUrl,
      lang,
      type: "website",
      jsonLd: itemListJsonLd,
      bodyContent,
      alternates: [
        { hreflang: "en", href: enUrl },
        { hreflang: "vi", href: viUrl },
        { hreflang: "x-default", href: enUrl },
      ],
      omitAutoHeader: true,
    }),
  );
}

// SEO wiring (2026-08-11, docs/seo-topical-authority-plan.md §6) — deep-link
// venue + city-hub pages to the evergreen local guides most relevant to a
// court-finder's intent (cost, court size, rules, how-to), instead of only the
// blog index. Raises topical relevance from the /san cluster (the traffic
// engine) into the editorial cluster. Slugs are verified live 200 on both
// tracks (EN from BLOG_POST_META, VI from vi_blog_posts) — keep them in sync if
// a guide is renamed/301'd, or the link becomes a redirect hop.
const VENUE_GUIDE_SLUGS: Record<Lang, { slug: string; label: string }[]> = {
  vi: [
    { slug: "chi-phi-choi-pickleball-viet-nam-2026", label: "Chi phí chơi pickleball ở Việt Nam" },
    { slug: "kich-thuoc-san-pickleball-tieu-chuan", label: "Kích thước sân pickleball tiêu chuẩn" },
    { slug: "luat-pickleball-co-ban", label: "Luật pickleball cơ bản" },
    { slug: "cach-choi-pickleball-cho-nguoi-moi", label: "Cách chơi pickleball cho người mới" },
  ],
  en: [
    { slug: "pickleball-cost-vietnam-2026", label: "How much pickleball costs in Vietnam" },
    { slug: "pickleball-court-dimensions-setup-guide", label: "Pickleball court dimensions & setup" },
    { slug: "pickleball-rules-complete-guide", label: "Complete pickleball rules" },
    { slug: "how-to-play-pickleball", label: "How to play pickleball" },
  ],
};

function venueGuideLinksHtml(siteUrl: string, lang: Lang): string {
  const base = lang === "vi" ? `${siteUrl}/vi/blog` : `${siteUrl}/blog`;
  return VENUE_GUIDE_SLUGS[lang]
    .map((g) => `<li><a href="${base}/${escapeHtml(g.slug)}">${escapeHtml(g.label)}</a></li>`)
    .join("");
}

// ── /san/:slug — detail ─────────────────────────────────────────────────────
export async function renderVenueDetail(
  supabase: SupabaseClient,
  slug: string,
  siteUrl: string,
  lang: Lang = "vi",
): Promise<Response> {
  const VENUE_BASE_COLS =
    "id, slug, name, name_vi, address, district, city, country, latitude, longitude, num_courts, surface_type, is_indoor, phone, website, amenities, hours_json, cover_image_url";
  const VENUE_REVIEW_COLS = ", review_count, review_avg";
  // PRICE-01 columns ride with the review columns so they share the existing
  // deploy-safe retry below: if this ships before the migration is applied the
  // select errors and we fall back to VENUE_BASE_COLS rather than 404ing.
  const VENUE_PRICE_COLS = ", price_min_vnd, price_max_vnd, price_source, hours_source";
  let { data, error } = await supabase
    .from("venues")
    .select(VENUE_BASE_COLS + VENUE_REVIEW_COLS + VENUE_PRICE_COLS)
    .eq("slug", slug)
    .maybeSingle();

  // Deploy-safe: if this ships before the venue_reviews migration is applied,
  // review_count/review_avg don't exist and the select errors. Retry without
  // them so venue pages never 404 on ordering — the aggregateRating + reviews
  // section just stay hidden until the migration + first reviews land.
  if (error) {
    ({ data, error } = await supabase
      .from("venues")
      .select(VENUE_BASE_COLS)
      .eq("slug", slug)
      .maybeSingle());
  }

  if (error) {
    console.error("renderVenueDetail: lookup error", { slug, error });
  }
  if (!data) return render404(`/san/${slug}`, siteUrl);

  const v = data as unknown as VenueDetailRow;

  // Published reviews for this venue (SSR-visible text + Review schema). Separate
  // query so a missing venue_reviews table (pre-migration) is a caught no-op, not
  // a venue-page failure. Newest 5 for the body; aggregate comes from v.review_*.
  let reviews: { rating: number; body: string | null; created_at: string }[] = [];
  if (v.review_count && v.review_count > 0) {
    try {
      const { data: rv } = await supabase
        .from("venue_reviews")
        .select("rating, body, created_at")
        .eq("venue_id", v.id)
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(5);
      reviews = (rv ?? []) as { rating: number; body: string | null; created_at: string }[];
    } catch {
      // non-fatal — aggregateRating still renders from the venue columns
    }
  }
  const enUrl = `${siteUrl}/san/${v.slug}`;
  const viUrl = `${siteUrl}/vi/san/${v.slug}`;
  const url = lang === "vi" ? viUrl : enUrl;
  const sanBase = lang === "vi" ? `${siteUrl}/vi/san` : `${siteUrl}/san`;
  const name = displayName(v, lang);
  const addr = fullAddress(v);

  const courtsVi = v.num_courts && v.num_courts > 0 ? `${v.num_courts} sân` : "";
  const courtsEn =
    v.num_courts && v.num_courts > 0 ? `${v.num_courts} court${v.num_courts > 1 ? "s" : ""}` : "";
  const indoorVi = v.is_indoor == null ? "" : v.is_indoor ? "trong nhà" : "ngoài trời";
  const indoorEn = v.is_indoor == null ? "" : v.is_indoor ? "indoor" : "outdoor";

  // CTR: 95% of venue names already embed "Pickleball" (309/691 literally start
  // with "Sân Pickleball"), so the old "<name> | Sân Pickleball · ThePickleHub"
  // suffix produced a redundant double keyword. Instead: keep the name as-is when
  // it already carries the keyword, append the city for local intent when it
  // isn't already in the name, then a single brand. buildTitle handles the >60
  // truncation (drops brand, adds ellipsis).
  const cityName = v.city ? v.city.trim() : "";
  const nameHasKw = /pickleball/i.test(name);
  const cityInName = cityName ? name.toLowerCase().includes(cityName.toLowerCase()) : false;
  const kwName = nameHasKw
    ? name
    : lang === "vi"
      ? `Sân Pickleball ${name}`
      : `${name} Pickleball Court`;
  const brand = " | ThePickleHub";
  // 2026-08-24 (CTR-02): venue queries in GSC are district-led, not city-led —
  // "sân pickleball quận 2", "keyfit pickleball quận 5", "sân level up quận 2".
  // The city-only tail ("– TP.HCM") answered none of them, and TP.HCM alone
  // holds 150 venues so the tail carried almost no distinguishing signal.
  // district is populated on 690/760 rows and is stored in exactly the form
  // searchers type ("Quận 2", "Cầu Giấy", "Hoàng Mai"), so it goes first.
  //
  // Title budget is 60 BYTES and Vietnamese costs 2-3 bytes/char, so the full
  // "name – district, city" only fits 343/400 sampled rows. Rather than let
  // buildTitle ellipsise (which would amputate the city mid-word, bug #468),
  // degrade through progressively shorter variants and hand buildTitle the
  // first one that already fits. buildTitle stays the only place that decides
  // whether the brand suffix fits and the only place that ever ellipsises.
  const districtName = v.district ? v.district.trim() : "";
  const districtInName = districtName
    ? name.toLowerCase().includes(districtName.toLowerCase())
    : false;
  const useDistrict = districtName && !districtInName;
  const useCity = cityName && !cityInName;
  const titleBytes = (s: string) => new TextEncoder().encode(s).length;
  // Ordered most → least informative. Note the district-only variant outranks
  // the city-only one: "Quận 2" narrows a 150-venue city to 33 venues, while
  // "TP.HCM" narrows nothing. Ambiguity across cities is acceptable — the
  // address, breadcrumb and JSON-LD all still carry the city.
  // PRICE-01: a verified price is the most clickable fact we hold for a court
  // query, so it outranks location when both fit. Never built from a 'default'
  // source — see isVerifiedSource.
  const pricePart = isVerifiedSource(v.price_source)
    ? priceRangeText(v.price_min_vnd, v.price_max_vnd, "short")
    : null;
  const priceTail = pricePart ? ` – ${pricePart}` : "";
  const titleVariants = [
    useDistrict && useCity && pricePart ? `${kwName} – ${districtName}, ${cityName}${priceTail}` : "",
    useDistrict && pricePart ? `${kwName} – ${districtName}${priceTail}` : "",
    useCity && pricePart ? `${kwName} – ${cityName}${priceTail}` : "",
    useDistrict && useCity ? `${kwName} – ${districtName}, ${cityName}` : "",
    useDistrict ? `${kwName} – ${districtName}` : "",
    useCity ? `${kwName} – ${cityName}` : "",
    kwName,
  ].filter(Boolean);
  const rawTitle = titleVariants.find((t) => titleBytes(t) <= 60) ?? kwName;
  const title = buildTitle(rawTitle, brand);

  // CTR: lead the description with the concrete, search-intent facts (name,
  // city, court count, indoor/outdoor) then a clear next step. Address is
  // dropped from the snippet (often long → mid-word truncation at 160) and
  // surfaced in the body instead; the city keyword carries the local intent.
  // CTR: venue-name queries are navigational — the searcher wants to book a
  // court. Surfacing the booking phone number in the snippet is the single
  // most actionable fact we hold that Maps/Facebook results often bury.
  //
  // 2026-08-18 (CTR-01): the previous template was a single fixed string whose
  // generic tail ("Địa chỉ, bản đồ, chỉ đường & các sân pickleball ở <city>
  // trên ThePickleHub.") alone costs ~95 UTF-8 bytes, so 592 of the 760 venue
  // rows (78%) blew the 160-byte meta budget and pickMetaDescription ellipsised
  // them mid-word — production was shipping snippets ending "…ở Hà…" and
  // "…các sân pickl…". A live sample of 30 /vi/san/ pages found 16 truncated.
  // /vi/san/ carries 68% of all site impressions at avg position 7.6 but only
  // 1.41% CTR, versus 6.98% for /vi/blog/ at the same position band.
  //
  // Fix: assemble the snippet from priority-ordered segments and append each
  // one only if it still fits the budget. Highest-value facts go first, the
  // generic tail last, so a long venue name degrades by losing boilerplate
  // instead of getting its city keyword sliced off. Nothing is ever truncated.
  // Same de-dup as the title: skip the "Sân pickleball" / "pickleball court"
  // label when the name already carries the keyword, so the snippet doesn't read
  // "Sân pickleball Sân Pickleball FLC Sầm Sơn".
  const leadVi = nameHasKw ? name : `Sân pickleball ${name}`;
  const leadEn = nameHasKw ? name : `${name} pickleball court`;
  const verifiedPriceLong = isVerifiedSource(v.price_source)
    ? priceRangeText(v.price_min_vnd, v.price_max_vnd, "long")
    : null;
  const verifiedHours = isVerifiedSource(v.hours_source) ? uniformHours(v.hours_json) : null;
  const factsVi = [courtsVi, indoorVi].filter(Boolean).join(", ");
  const factsEn = [courtsEn, indoorEn].filter(Boolean).join(", ");
  // CTR-02: carry the district into the snippet tail too, for the same reason
  // it now leads the title. fitLead protects the TAIL and shrinks the venue
  // name to pay for it, so cap how much the tail may grow — a pathological
  // district value must never eat the name, which is the primary keyword.
  // "Quận 2"/"Cầu Giấy" cost 8-11 bytes, well inside the cap.
  const MAX_LOCATION_TAIL_BYTES = 34;
  const locationTail = (template: (loc: string) => string): string => {
    if (!cityName) return ".";
    if (useDistrict) {
      const withDistrict = template(`${districtName}, ${cityName}`);
      if (new TextEncoder().encode(withDistrict).length <= MAX_LOCATION_TAIL_BYTES) {
        return withDistrict;
      }
    }
    return template(cityName);
  };
  const descVariants =
    lang === "vi"
      ? {
          core: fitLead(leadVi, locationTail((loc) => ` tại ${loc}.`)),
          segments: [
            verifiedPriceLong ? ` Giá ${verifiedPriceLong}/giờ.` : "",
            verifiedHours ? ` ${hoursLabel(verifiedHours, "vi")}.` : "",
            factsVi ? ` ${upperFirst(factsVi)}.` : "",
            v.phone ? ` Đặt sân: ${v.phone}.` : "",
            " Địa chỉ, bản đồ & chỉ đường.",
            ` Sân pickleball ${cityName ? `ở ${cityName} ` : "gần bạn "}trên ThePickleHub.`,
          ],
        }
      : {
          core: fitLead(leadEn, locationTail((loc) => ` in ${loc}.`)),
          segments: [
            verifiedPriceLong ? ` From ${verifiedPriceLong}/hour.` : "",
            verifiedHours ? ` ${hoursLabel(verifiedHours, "en")}.` : "",
            factsEn ? ` ${upperFirst(factsEn)}.` : "",
            v.phone ? ` Booking: ${v.phone}.` : "",
            " Address, map & directions.",
            ` More pickleball courts ${cityName ? `in ${cityName} ` : ""}on ThePickleHub.`,
          ],
        };
  const description = pickMetaDescription(
    null,
    fitSegments(descVariants.core, descVariants.segments),
  );

  // Structured facts for amenityFeature. Names are English schema keys with a
  // localized `name` so the value is readable in both clusters; `value` carries
  // the machine-readable payload (boolean for a flag, number for a count).
  const amenityFeatures: Record<string, unknown>[] = [];
  if (v.is_indoor != null) {
    amenityFeatures.push({
      "@type": "LocationFeatureSpecification",
      name: lang === "vi" ? (v.is_indoor ? "Sân trong nhà" : "Sân ngoài trời") : v.is_indoor ? "Indoor courts" : "Outdoor courts",
      value: true,
    });
  }
  if (v.num_courts != null && v.num_courts > 0) {
    amenityFeatures.push({
      "@type": "LocationFeatureSpecification",
      name: lang === "vi" ? "Số sân pickleball" : "Number of pickleball courts",
      value: v.num_courts,
    });
  }
  if (v.surface_type) {
    amenityFeatures.push({
      "@type": "LocationFeatureSpecification",
      name: lang === "vi" ? "Mặt sân" : "Court surface",
      value: v.surface_type,
    });
  }
  for (const a of v.amenities ?? []) {
    if (typeof a === "string" && a.trim()) {
      amenityFeatures.push({ "@type": "LocationFeatureSpecification", name: a.trim(), value: true });
    }
  }

  // openingHoursSpecification — only from the object form of hours_json, where
  // day and range are separable. The free-text/array forms stay body-only:
  // schema.org needs dayOfWeek + opens/closes, and inventing those from a
  // string like "6h-22h hằng ngày" would be a guess, not data.
  // Same rule as priceRange: openingHoursSpecification is a structured claim
  // about THIS venue, so it is built only from a verified source. The blanket
  // 06:00–24:00 stays out of schema even though it is stored on the row —
  // otherwise we would be telling Google 741 courts are open 18 hours a day.
  const openingHours = isVerifiedSource(v.hours_source)
    ? buildOpeningHours(v.hours_json)
    : [];

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name,
    url,
    sport: "Pickleball",
    ...(addr
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: v.address ?? undefined,
            addressLocality: v.city ?? undefined,
            addressRegion: v.district ?? undefined,
            addressCountry: v.country ?? "VN",
          },
        }
      : {}),
    ...(v.latitude != null && v.longitude != null
      ? { geo: { "@type": "GeoCoordinates", latitude: v.latitude, longitude: v.longitude } }
      : {}),
    ...(v.phone ? { telephone: v.phone } : {}),
    // priceRange is a machine-readable assertion. Only ever emit it from a
    // verified source — a default would tell Google a price for 741 venues
    // that nobody checked.
    ...(isVerifiedSource(v.price_source) &&
    priceRangeText(v.price_min_vnd, v.price_max_vnd, "long")
      ? { priceRange: priceRangeText(v.price_min_vnd, v.price_max_vnd, "long") as string }
      : {}),
    ...(v.website ? { sameAs: [v.website] } : {}),
    ...(v.cover_image_url ? { image: v.cover_image_url } : {}),
    ...(v.latitude != null && v.longitude != null
      ? { hasMap: `https://www.google.com/maps/search/?api=1&query=${v.latitude},${v.longitude}` }
      : {}),
    // amenityFeature — SEO-GUARD-01 (2026-08-19). Venue JSON-LD carried only
    // name/address/geo/phone, so two courts in the same district were nearly
    // identical to a parser even though we hold court count and indoor/outdoor
    // for them. Both are already rendered in the visible body above, so this
    // adds no claim the page does not show.
    //
    // Coverage check before writing this (691 VN rows, 2026-08-19):
    //   is_indoor 100% · num_courts 39% · surface_type 1%
    //   amenities 0% · hours_json 0% · website 0% · cover_image_url 0%
    // The last four are empty columns today — the `hours`/`amenities` branches
    // below emit nothing until they are backfilled, which is why the meta
    // description was NOT rebuilt around them (see commit 88520b58).
    ...(amenityFeatures.length ? { amenityFeature: amenityFeatures } : {}),
    ...(openingHours.length ? { openingHoursSpecification: openingHours } : {}),
    // aggregateRating from OUR own users' reviews (venue = third-party entity,
    // legitimate like TripAdvisor/Yelp — unlike republishing Google's rating).
    // Backed by the visible review section rendered in the body below.
    ...(v.review_count && v.review_count > 0 && v.review_avg != null
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: v.review_avg,
            reviewCount: v.review_count,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };

  const homeLabel = lang === "vi" ? "Trang chủ" : "Home";
  const homeHref = lang === "vi" ? `${siteUrl}/vi` : siteUrl;
  const courtsLabel = lang === "vi" ? "Tìm sân" : "Courts";
  const citySlug = v.city ? CITY_SLUG_BY_NAME[v.city] : undefined;
  const bcCrumbs: { label: string; href?: string }[] = [
    { label: homeLabel, href: homeHref },
    { label: courtsLabel, href: sanBase },
  ];
  if (citySlug && v.city) {
    bcCrumbs.push({ label: v.city, href: `${sanBase}/khu-vuc/${citySlug}` });
  }
  bcCrumbs.push({ label: name });
  const bc = breadcrumb(bcCrumbs);

  const lbl =
    lang === "vi"
      ? { addr: "Địa chỉ", courts: "Số sân", type: "Loại sân", surface: "Mặt sân", phone: "Điện thoại", hours: "Giờ mở cửa", amenities: "Tiện ích", map: "Xem bản đồ", directions: "Chỉ đường", price: "Giá thuê" }
      : { addr: "Address", courts: "Courts", type: "Type", surface: "Surface", phone: "Phone", hours: "Opening hours", amenities: "Amenities", map: "View map", directions: "Directions", price: "Price" };

  const parts: string[] = [bc, `<h1>${escapeHtml(name)}</h1>`];
  if (v.cover_image_url)
    parts.push(`<img src="${escapeHtml(v.cover_image_url)}" alt="${escapeHtml(name)}" width="1200" height="630"/>`);
  if (addr) parts.push(`<p><strong>${lbl.addr}:</strong> ${escapeHtml(addr)}</p>`);
  if (v.latitude != null && v.longitude != null) {
    const q = `${v.latitude},${v.longitude}`;
    parts.push(
      `<p><a href="https://www.google.com/maps/search/?api=1&amp;query=${q}" rel="nofollow noopener">${lbl.map}</a> · ` +
        `<a href="https://www.google.com/maps/dir/?api=1&amp;destination=${q}" rel="nofollow noopener">${lbl.directions}</a></p>`,
    );
  }
  if (v.num_courts && v.num_courts > 0)
    parts.push(`<p><strong>${lbl.courts}:</strong> ${v.num_courts}</p>`);
  if (v.is_indoor != null)
    parts.push(`<p><strong>${lbl.type}:</strong> ${escapeHtml(lang === "vi" ? indoorVi : indoorEn)}</p>`);
  if (v.surface_type)
    parts.push(`<p><strong>${lbl.surface}:</strong> ${escapeHtml(v.surface_type)}</p>`);

  // PRICE-01 body rows. A verified figure is stated plainly as this venue's
  // price; a default is stated as what courts in the area cost, with the venue
  // explicitly excluded from the claim, so the page never asserts a number we
  // did not check. Same split for hours.
  const bodyPrice = priceRangeText(v.price_min_vnd, v.price_max_vnd, "long");
  if (bodyPrice) {
    parts.push(
      isVerifiedSource(v.price_source)
        ? `<p><strong>${lbl.price}:</strong> ${escapeHtml(bodyPrice)}${lang === "vi" ? "/giờ" : " per hour"}</p>`
        : `<p>${escapeHtml(
            lang === "vi"
              ? `Chưa có bảng giá riêng của sân này. Sân pickleball${cityName ? ` ở ${cityName}` : ""} thường thuê ${bodyPrice}/giờ — gọi sân để hỏi giá chính xác.`
              : `No confirmed rate for this court yet. Pickleball courts${cityName ? ` in ${cityName}` : ""} typically rent for ${bodyPrice} per hour — call ahead for the exact price.`,
          )}</p>`,
    );
  }
  const weekHours = uniformHours(v.hours_json);
  if (weekHours && isVerifiedSource(v.hours_source)) {
    parts.push(
      `<p><strong>${lbl.hours}:</strong> ${escapeHtml(hoursLabel(weekHours, lang))}</p>`,
    );
  }
  // Skip the per-day list when the week is uniform — the single line above
  // already said it, and seven identical rows is exactly the padding the /san
  // cluster is being penalised for.
  const hours = weekHours ? [] : hoursLines(v.hours_json, lang);
  if (hours.length > 0)
    parts.push(
      `<p><strong>${lbl.hours}:</strong></p><ul>${hours.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`,
    );
  if (v.amenities && v.amenities.length > 0)
    parts.push(
      `<p><strong>${lbl.amenities}:</strong> ${v.amenities.map((a) => escapeHtml(a)).join(" · ")}</p>`,
    );
  if (v.phone) parts.push(`<p><strong>${lbl.phone}:</strong> ${escapeHtml(v.phone)}</p>`);
  if (v.website)
    parts.push(`<p><a href="${escapeHtml(v.website)}" rel="nofollow noopener">Website</a></p>`);

  // Community reviews — first-hand content (the SEO moat) + the visible backing
  // for the aggregateRating emitted above. Anonymous in SSR (names shown in the
  // SPA); rating + body + date is what a bot cites.
  if (reviews.length > 0) {
    const revHeading = lang === "vi" ? "Đánh giá từ cộng đồng" : "Community reviews";
    const avgLine =
      v.review_avg != null
        ? `<p><strong>★ ${v.review_avg}</strong> · ${v.review_count} ${lang === "vi" ? "đánh giá" : "reviews"}</p>`
        : "";
    const revItems = reviews
      .map((r) => {
        const clamped = Math.max(1, Math.min(5, r.rating));
        const stars = "★".repeat(clamped) + "☆".repeat(5 - clamped);
        const date = (r.created_at || "").slice(0, 10);
        const body = r.body ? `<p>${escapeHtml(r.body)}</p>` : "";
        return `<li><span aria-label="${clamped}/5">${stars}</span>${date ? ` <time datetime="${date}">${date}</time>` : ""}${body}</li>`;
      })
      .join("");
    parts.push(`<section><h2>${escapeHtml(revHeading)}</h2>${avgLine}<ul>${revItems}</ul></section>`);
  }

  // Unique intro (after H1) + internal links to other courts in the same
  // city — reduces thin content and interlinks the directory.
  const typeWord =
    v.is_indoor == null ? "" : lang === "vi" ? (v.is_indoor ? "trong nhà" : "ngoài trời") : v.is_indoor ? "indoor" : "outdoor";
  const courtsWord =
    v.num_courts && v.num_courts > 0
      ? lang === "vi"
        ? `${v.num_courts} sân`
        : `${v.num_courts} court${v.num_courts > 1 ? "s" : ""}`
      : "";
  // GEO-01 (2026-08-24) — the old opening was
  //   "<name> là sân pickleball <type> tại <address>. Xem địa chỉ, bản đồ,
  //    chỉ đường và các sân pickleball khác tại <city> bên dưới."
  // which breaks two rules in CLAUDE.md's GEO section, on all 896 pages:
  //
  //  - it never names ThePickleHub, so an AI answer quoting the passage has
  //    nothing to attribute it to;
  //  - it ENDS by promising the answer is further down. CLAUDE.md puts it
  //    plainly: a passage that promises the answer loses to one that contains
  //    it. "Xem địa chỉ, bản đồ, chỉ đường … bên dưới" is the whole
  //    anti-pattern in one clause.
  //
  // Rewritten to front-load whatever concrete facts this row actually holds —
  // courts, surface, indoor/outdoor, district, verified price, verified hours,
  // booking phone — and to close on the phone rather than on a pointer. Every
  // fact is optional, so the sentence degrades to the venue name plus location
  // when the row is bare, instead of padding with boilerplate.
  //
  // This also raises how much of the page differs per venue: the old opening
  // varied only by name and address, the new one varies by up to six fields.
  const factsVn: string[] = [];
  if (courtsWord) factsVn.push(courtsWord);
  if (typeWord) factsVn.push(typeWord);
  if (v.surface_type) factsVn.push(lang === "vi" ? `mặt ${v.surface_type}` : `${v.surface_type} surface`);
  const openingPrice = isVerifiedSource(v.price_source)
    ? priceRangeText(v.price_min_vnd, v.price_max_vnd, "long")
    : null;
  const openingHoursText = isVerifiedSource(v.hours_source) ? uniformHours(v.hours_json) : null;

  const intro =
    lang === "vi"
      ? [
          `${name} là sân pickleball${factsVn.length ? ` ${factsVn.join(", ")}` : ""}` +
            `${locationLine(v) ? ` ở ${locationLine(v)}` : ""}, có trên ThePickleHub.`,
          openingPrice ? `Giá thuê ${openingPrice}/giờ.` : "",
          openingHoursText ? `Mở cửa ${hoursLabel(openingHoursText, lang).toLowerCase()}.` : "",
          addr ? `Địa chỉ ${addr}.` : "",
          v.phone ? `Đặt sân gọi ${v.phone}.` : "",
        ]
          .filter(Boolean)
          .join(" ")
      : [
          `${name} is a pickleball court${factsVn.length ? ` with ${factsVn.join(", ")}` : ""}` +
            `${locationLine(v) ? ` in ${locationLine(v)}` : ""}, listed on ThePickleHub.`,
          openingPrice ? `Courts rent for ${openingPrice} per hour.` : "",
          openingHoursText ? `Open ${hoursLabel(openingHoursText, lang).toLowerCase()}.` : "",
          addr ? `Address: ${addr}.` : "",
          v.phone ? `Book by phone on ${v.phone}.` : "",
        ]
          .filter(Boolean)
          .join(" ");
  parts.splice(2, 0, `<p>${escapeHtml(intro)}</p>`);

  if (v.city) {
    try {
      // NEAR-01 (2026-08-24) — this block used to be
      //   .eq(city).order(is_verified).order(num_courts).limit(8)
      // which is a DETERMINISTIC city-wide query: it ignores which venue the
      // reader is actually on, so every one of the 136 Hà Nội pages shipped the
      // byte-identical list of 8 links, and every one of the 150 TP.HCM pages
      // shipped another. Verified in production before this change — /vi/san/
      // 789-pickleball-club, baca-pickleballs-nguyen-chanh and san-pickleball-
      // 83-hao-nam all rendered the same 8 slugs in the same order.
      //
      // That block is ~40% of a venue page's word count, so the majority of the
      // "unique" content on the /san cluster was one boilerplate list repeated
      // hundreds of times — exactly the mass-templated-inventory signal Guard-0
      // above was written to fight, and the likeliest reason the cluster sits at
      // 1.4% CTR while carrying 68% of site impressions.
      //
      // latitude/longitude are populated on 760/760 rows (the ONE column with
      // full coverage), so real proximity is computable. Pull the city once and
      // rank in JS: 150 rows is the worst case, and this path is bot-only and
      // KV-cached, so the cost is paid once per URL per TTL, not per request.
      const { data: nb } = await supabase
        .from("venues")
        .select("slug, name, name_vi, district, latitude, longitude, num_courts")
        .eq("city", v.city)
        .neq("slug", v.slug)
        .limit(CITY_POOL_LIMIT);
      const pool = (nb ?? []) as NearbyRow[];

      const nearest = v.latitude != null && v.longitude != null
        ? pool
            .filter((n) => n.latitude != null && n.longitude != null)
            .map((n) => ({
              row: n,
              km: haversineKm(v.latitude!, v.longitude!, n.latitude!, n.longitude!),
            }))
            // Guard against duplicate coordinates (a few rows share a mall's
            // centroid): a 0.0 km "neighbour" reads like a data bug to a user.
            .filter((n) => n.km > 0.01)
            .sort((a, b) => a.km - b.km)
            .slice(0, NEAREST_COUNT)
        : [];

      const shown = new Set(nearest.map((n) => n.row.slug));

      if (nearest.length > 0) {
        const heading =
          lang === "vi" ? `Sân pickleball gần ${name}` : `Pickleball courts near ${name}`;
        const items = nearest
          .map(
            ({ row, km }) =>
              `<li><a href="${sanBase}/${escapeHtml(row.slug)}">${escapeHtml(displayName(row, lang))}</a>` +
              ` — ${formatKm(km, lang)}${row.district ? ` · ${escapeHtml(row.district)}` : ""}</li>`,
          )
          .join("");
        parts.push(`<h2>${escapeHtml(heading)}</h2><ul>${items}</ul>`);
      }

      // District block: narrower than the old city list (Quận 2 holds 33 of
      // TP.HCM's 150 venues) and it is the unit people search by. Deduped
      // against the proximity list so the two never print the same slug twice.
      const districtName2 = v.district ? v.district.trim() : "";
      if (districtName2) {
        const sameDistrict = pool
          .filter((n) => (n.district ?? "").trim() === districtName2 && !shown.has(n.slug))
          .sort((a, b) => (b.num_courts ?? 0) - (a.num_courts ?? 0))
          .slice(0, DISTRICT_COUNT);
        if (sameDistrict.length > 0) {
          const heading =
            lang === "vi"
              ? `Sân pickleball khác ở ${districtName2}`
              : `Other pickleball courts in ${districtName2}`;
          const items = sameDistrict
            .map(
              (n) =>
                `<li><a href="${sanBase}/${escapeHtml(n.slug)}">${escapeHtml(displayName(n, lang))}</a>` +
                `${n.num_courts && n.num_courts > 0 ? ` — ${n.num_courts} ${lang === "vi" ? "sân" : n.num_courts > 1 ? "courts" : "court"}` : ""}</li>`,
            )
            .join("");
          parts.push(`<h2>${escapeHtml(heading)}</h2><ul>${items}</ul>`);
        }
      }
    } catch {
      // non-fatal
    }
    if (citySlug) {
      const allLabel = lang === "vi" ? `Xem tất cả sân pickleball tại ${v.city}` : `See all pickleball courts in ${v.city}`;
      parts.push(`<p><a href="${sanBase}/khu-vuc/${citySlug}">${escapeHtml(allLabel)} →</a></p>`);
    }
  }

  // Distribute crawl + authority from high-impression venue pages into the
  // editorial surfaces (blog/news), and give visitors a next step beyond the
  // directory. Blog/news have localized /vi routes, so link the matching lang.
  const blogHref = lang === "vi" ? `${siteUrl}/vi/blog` : `${siteUrl}/blog`;
  const newsHref = lang === "vi" ? `${siteUrl}/vi/news` : `${siteUrl}/news`;
  const tipsHeading = lang === "vi" ? "Mẹo chơi & tin tức" : "Tips & news";
  // Deep-link the four evergreen local guides first (topical relevance venue →
  // editorial), then the blog/news indexes for discovery.
  parts.push(
    `<nav><h2>${escapeHtml(tipsHeading)}</h2><ul>` +
      venueGuideLinksHtml(siteUrl, lang) +
      `<li><a href="${blogHref}">${escapeHtml(lang === "vi" ? "Blog & hướng dẫn pickleball" : "Pickleball blog & guides")}</a></li>` +
      `<li><a href="${newsHref}">${escapeHtml(lang === "vi" ? "Tin tức pickleball mới nhất" : "Latest pickleball news")}</a></li>` +
      `</ul></nav>`,
  );

  return htmlResponse(
    buildHtml({
      title,
      description,
      url,
      siteUrl,
      jsonLd,
      ...(v.cover_image_url ? { image: v.cover_image_url } : {}),
      bodyContent: parts.join("\n"),
      lang,
      alternates: [
        { hreflang: "en", href: enUrl },
        { hreflang: "vi", href: viUrl },
        { hreflang: "x-default", href: enUrl },
      ],
      omitAutoHeader: true,
      // Guard-0: near-empty UGC stubs carry noindex,follow so they don't dilute
      // the /san cluster but still pass link equity. sitemap-venues drops them too.
      ...(isThinVenue(v) ? { extraMeta: '<meta name="robots" content="noindex, follow"/>' } : {}),
    }),
  );
}


  // City hubs are where someone searching "sân pickleball đà nẵng" lands, and
  // in 2026 two of these cities are hosting the biggest events of the year.
  // Point that visitor at the tournament article for their own city.
  //
  // `until` is the day AFTER the event ends, and the entry stops rendering by
  // itself past that date. A hardcoded event link outliving its event is the
  // predictable failure here — nobody comes back to delete it, and the hub is
  // left advertising something that already happened. Expiry is two lines;
  // remembering is not.
  // The VI article is a different slug, not a /vi prefix on the EN one — both
  // are spelled out so the link lands in one hop instead of leaning on the
  // /vi/blog/<EN-slug> redirect.
const CITY_EVENT_LINK: Record<
    string,
    { until: string; viText: string; enText: string; viSlug: string; enSlug: string }
  > = {
    "da-nang": {
      until: "2026-10-07",
      viText: "Kết quả Heineken Pickleball World Cup 2026 tại Đà Nẵng (30/8 – 6/9) — toàn bộ chung kết và bảng huy chương",
      enText: "Heineken Pickleball World Cup 2026 results in Da Nang (Aug 30 – Sep 6) — every final and the medal table",
      viSlug: "ket-qua-pickleball-world-cup-2026-da-nang",
      enSlug: "pickleball-world-cup-2026-da-nang-results",
    },
    "tp-hcm": {
      until: "2026-08-10",
      viText: "HCMC Open 2026 (6–9/8) — chặng PPA Tour Asia 500 tại TP.HCM: vé, lịch và cách xem",
      enText: "HCMC Open 2026 (Aug 6–9) — the PPA Tour Asia 500 stop in Ho Chi Minh City: tickets, schedule and how to watch",
      viSlug: "hcmc-open-2026",
      enSlug: "hcmc-open-2026-preview",
    },
  };

/** Time-boxed editorial link for a city hub. Empty once the event is over. */
export function cityEventLink(
  citySlug: string,
  lang: Lang,
  siteUrl: string,
  today: string = new Date().toISOString().slice(0, 10),
): string {
  const ev = CITY_EVENT_LINK[citySlug];
  if (!ev || today > ev.until) return "";
  const href = lang === "vi" ? `${siteUrl}/vi/blog/${ev.viSlug}` : `${siteUrl}/blog/${ev.enSlug}`;
  return `<p><a href="${href}">${escapeHtml(lang === "vi" ? ev.viText : ev.enText)}</a></p>`;
}

// ── /san/khu-vuc/:city — per-city hub ───────────────────────────────────────
const VENUE_CITY_NAME: Record<string, string> = {
  "singapore": "Singapore",
  "tp-hcm": "TP.HCM",
  "ha-noi": "Hà Nội",
  "da-nang": "Đà Nẵng",
  "bac-ninh": "Bắc Ninh",
  "ha-long": "Hạ Long",
  "vinh": "Vinh",
  "nam-dinh": "Nam Định",
  "thanh-hoa": "Thanh Hóa",
  "binh-duong": "Bình Dương",
  "can-tho": "Cần Thơ",
  "pleiku": "Pleiku",
  "vung-tau": "Vũng Tàu",
  "bac-giang": "Bắc Giang",
  "bao-loc": "Bảo Lộc",
  "cao-bang": "Cao Bằng",
  "lang-son": "Lạng Sơn",
  "buon-ma-thuot": "Buôn Ma Thuột",
  "dong-hoi": "Đồng Hới",
  "ha-tinh": "Hà Tĩnh",
  "hai-duong": "Hải Dương",
  "hai-phong": "Hải Phòng",
  "nha-trang": "Nha Trang",
  "quy-nhon": "Quy Nhơn",
  "tay-ninh": "Tây Ninh",
  "vinh-yen": "Vĩnh Yên",
  "bien-hoa": "Biên Hòa",
  "cao-lanh": "Cao Lãnh",
  "da-lat": "Đà Lạt",
  "hue": "Huế",
  "lao-cai": "Lào Cai",
  "long-xuyen": "Long Xuyên",
  "ninh-binh": "Ninh Bình",
  "phan-rang": "Phan Rang",
  "quang-ngai": "Quảng Ngãi",
  "son-la": "Sơn La",
  "thai-nguyen": "Thái Nguyên",
  "tuy-hoa": "Tuy Hòa",
  "ca-mau": "Cà Mau",
  "dien-bien-phu": "Điện Biên Phủ",
  "dong-ha": "Đông Hà",
  "phu-quoc": "Phú Quốc",
  "rach-gia": "Rạch Giá",
  "viet-tri": "Việt Trì",
  "vinh-long": "Vĩnh Long",
  "ben-tre": "Bến Tre",
  "chau-doc": "Châu Đốc",
  "dong-xoai": "Đồng Xoài",
  "ha-giang": "Hà Giang",
  "hoi-an": "Hội An",
  "my-hao": "Mỹ Hào",
  "phan-thiet": "Phan Thiết",
  "sam-son": "Sầm Sơn",
  "thai-binh": "Thái Bình",
  "tra-vinh": "Trà Vinh",
  "tuyen-quang": "Tuyên Quang",
  "uong-bi": "Uông Bí",
  "yen-bai": "Yên Bái",
  "cam-pha": "Cẩm Phả",
  "hoa-binh": "Hòa Bình",
  "hung-ha": "Hưng Hà",
  "moc-chau": "Mộc Châu",
  "my-tho": "Mỹ Tho",
  "phu-ly": "Phủ Lý",
  "sa-dec": "Sa Đéc",
  "soc-trang": "Sóc Trăng",
  "van-giang": "Văn Giang",
  "van-lam": "Văn Lâm",
  "chau-hung": "Châu Hưng",
  "chi-linh": "Chí Linh",
  "gia-nghia": "Gia Nghĩa",
  "kon-tum": "Kon Tum",
  "mai-chau": "Mai Châu",
  "phu-yen": "Phù Yên",
  "phuc-yen": "Phúc Yên",
  "quynh-phu": "Quỳnh Phụ",
  "sa-pa": "Sa Pa",
  "tam-ky": "Tam Kỳ",
  "tan-an": "Tân An",
  "thanh-son": "Thanh Sơn",
  "tran-yen": "Trấn Yên",
  "vi-xuyen": "Vị Xuyên",
  "vinh-chau": "Vĩnh Châu",
  "yen-my": "Yên Mỹ",
};

const CITY_SLUG_BY_NAME: Record<string, string> = Object.fromEntries(
  Object.entries(VENUE_CITY_NAME).map(([sl, nm]) => [nm, sl]),
);

// City -> country for international hubs. The `venues.country` column has
// always existed, so a non-VN city hub only needs a slug->country entry here.
// Default VN keeps every existing hub's copy + schema byte-for-byte unchanged.
// S1 pilot: Singapore (SEA is where a court directory has no entrenched
// competitor, unlike the US Pickleheads/Places2Play wall).
const CITY_COUNTRY: Record<string, { code: string; en: string; vi: string }> = {
  singapore: { code: "SG", en: "Singapore", vi: "Singapore" },
};
function cityCountry(citySlug: string): { code: string; en: string; vi: string } {
  return CITY_COUNTRY[citySlug] ?? { code: "VN", en: "Vietnam", vi: "Việt Nam" };
}

// -- Package D (2026-11-30): static copy layer for the Hanoi and Ho Chi
// Minh City hubs. The copy lives in src/content/venues/city-hub-copy.ts
// (approved drafts of 2026-11-29; district counts are the finalized
// figures after district normalization). Cities without an entry render
// exactly as before. Featured cards show a price only for
// partner-verified courts and hours only from those same courts
// (PRICE-01, round 2 conclusion: verified prices are sparse in both
// cities, so the hub meta carries no price promise either).
function hubRichText(text: string, siteUrl: string): string {
  return escapeHtml(text).replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_m, label: string, href: string) =>
      `<a href="${href.startsWith("/") ? siteUrl + href : href}">${label}</a>`,
  );
}

function hubPlainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

function renderCityHubBlocks(
  copy: CityHubCopy,
  lang: Lang,
  siteUrl: string,
  sanBase: string,
): { introHtml: string; districtsHtml: string; featuredHtml: string; guideHtml: string; faqHtml: string; linksHtml: string } {
  const introHtml =
    copy.intro.map((p) => `<p>${hubRichText(p, siteUrl)}</p>`).join("") +
    `<p>${hubRichText(copy.quickView, siteUrl)}</p>`;

  const districtRows = copy.districts
    .map(
      (d) =>
        `<tr><td>${escapeHtml(d.name)}</td><td>${d.count}</td></tr>`,
    )
    .join("");
  const districtsHtml =
    `<h2 id="${escapeHtml(copy.districtsAnchor)}">${escapeHtml(copy.districtsHeading)}</h2>` +
    `<table><thead><tr><th>${escapeHtml(copy.districtsColArea)}</th><th>${escapeHtml(copy.districtsColCount)}</th></tr></thead><tbody>${districtRows}</tbody></table>` +
    `<p>${hubRichText(copy.districtsFootnote, siteUrl)}</p>` +
    `<p>${hubRichText(copy.districtsAfter, siteUrl)}</p>`;

  const courtsLabel = lang === "vi" ? "Số sân con" : "Number of courts";
  const hoursLabelText = lang === "vi" ? "Giờ mở cửa" : "Opening hours";
  const priceLabel = lang === "vi" ? "Giá thuê" : "Rental price";
  const featuredHtml =
    `<h2>${escapeHtml(copy.featuredHeading)}</h2>` +
    copy.featuredDistricts
      .map((d) => {
        const cards = d.venues
          .map((v) => {
            const fields: string[] = [];
            if (v.numCourts != null) fields.push(`<li>${escapeHtml(courtsLabel)}: ${v.numCourts}</li>`);
            const hours = lang === "vi" ? v.hoursVi : v.hoursEn;
            if (hours) fields.push(`<li>${escapeHtml(hoursLabelText)}: ${escapeHtml(hours)}</li>`);
            if (v.price) fields.push(`<li>${escapeHtml(priceLabel)}: ${escapeHtml(v.price)}</li>`);
            return (
              `<p><strong><a href="${sanBase}/${escapeHtml(v.slug)}">${escapeHtml(v.name)}</a></strong></p>` +
              (fields.length > 0 ? `<ul>${fields.join("")}</ul>` : "")
            );
          })
          .join("");
        return `<h3>${escapeHtml(lang === "vi" ? d.vi : d.en)}</h3>${cards}`;
      })
      .join("");

  const guideHtml =
    `<h2>${escapeHtml(copy.guideHeading)}</h2>` +
    copy.guide
      .map((g) => `<p><strong>${escapeHtml(g.lead)}</strong> ${hubRichText(g.text, siteUrl)}</p>`)
      .join("");

  const faqHtml =
    `<h2>${escapeHtml(copy.faqHeading)}</h2>` +
    copy.faqs
      .map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${hubRichText(f.a, siteUrl)}</p>`)
      .join("");

  const linksHtml =
    `<ul>` +
    copy.links.map((l) => `<li>${hubRichText(l, siteUrl)}</li>`).join("") +
    `</ul>`;

  return { introHtml, districtsHtml, featuredHtml, guideHtml, faqHtml, linksHtml };
}

export async function renderVenuesCity(
  supabase: SupabaseClient,
  citySlug: string,
  siteUrl: string,
  lang: Lang,
): Promise<Response> {
  const cityName = VENUE_CITY_NAME[citySlug];
  if (!cityName) return render404(`/san/khu-vuc/${citySlug}`, siteUrl);
  const cc = cityCountry(citySlug);
  // City-states (Singapore) would read "Singapore, Singapore" — dedupe.
  const localeEn = cityName === cc.en ? cityName : `${cityName}, ${cc.en}`;
  const enUrl = `${siteUrl}/san/khu-vuc/${citySlug}`;
  const viUrl = `${siteUrl}/vi/san/khu-vuc/${citySlug}`;
  const canonical = lang === "vi" ? viUrl : enUrl;
  const sanBase = lang === "vi" ? `${siteUrl}/vi/san` : `${siteUrl}/san`;

  let rows: VenueListRow[] = [];
  try {
    const { data, error } = await supabase
      .from("venues")
      .select("slug, name, name_vi, district, city, num_courts, is_indoor, is_verified, address, price_min_vnd, price_max_vnd, price_source")
      .eq("city", cityName)
      .order("is_verified", { ascending: false })
      .order("num_courts", { ascending: false })
      .order("updated_at", { ascending: false })
      .limit(300);
    if (error) console.error("renderVenuesCity: query error", error);
    else rows = (data ?? []) as VenueListRow[];
  } catch (err) {
    console.error("renderVenuesCity: fatal", err);
  }

  const n = rows.length;
  const hubCopy = CITY_HUB_COPY[citySlug]?.[lang];
  const title = hubCopy
    ? `${hubCopy.metaTitle} | ThePickleHub`
    : lang === "vi"
      ? `Sân Pickleball ${cityName} — ${n} sân | ThePickleHub`
      : `Pickleball Courts in ${cityName} (${n}) | ThePickleHub`;
  const description = hubCopy
    ? hubCopy.metaDescription
    : lang === "vi"
      ? `${n} sân pickleball tại ${cityName} — địa chỉ, số sân, bản đồ và chỉ đường. Cộng đồng cùng đóng góp trên ThePickleHub.`
      : `${n} pickleball courts in ${localeEn} — address, court count, map and directions on ThePickleHub.`;

  // District-grouped comparison tables (Topical Authority proposal 3,
  // 2026-11-19): a bare <ul> of names gives a searcher - and a bot - nothing
  // to compare. Each district gets one <table> (name | address | courts |
  // indoor/outdoor | price) so the hub answers "which court near me, how
  // much" in structured form, the same table pattern the results boards use.
  // PRICE-01 still binds: only a partner/manual price may appear as this
  // venue's price; a 'default' blanket figure renders as "-" here, never as
  // a per-venue fact. Rows keep the query order (verified, then court
  // count) inside each district; venues with no district group last.
  const districtOf = (v: VenueListRow) => (v.district ?? "").trim();
  const districtOrder: string[] = [];
  const byDistrict = new Map<string, VenueListRow[]>();
  for (const v of rows) {
    const d = districtOf(v);
    if (!byDistrict.has(d)) {
      byDistrict.set(d, []);
      districtOrder.push(d);
    }
    byDistrict.get(d)!.push(v);
  }
  districtOrder.sort((a, b) => (a === "" ? 1 : b === "" ? -1 : 0));
  const itemsHtml = districtOrder
    .map((d) => {
      const group = byDistrict.get(d)!;
      const heading =
        d === ""
          ? lang === "vi"
            ? "Khu vực khác"
            : "Other areas"
          : lang === "vi"
            ? `Sân pickleball tại ${d}`
            : `Pickleball courts in ${d}`;
      // Districts with enough courts to compare get their own hub page
      // (/san/khu-vuc/<city>/<district>, proposal 3 follow-up 2026-11-19);
      // the heading links to it. Smaller groups stay a section of this
      // page only — the same threshold the sitemap and the district
      // renderer use, so the three surfaces agree on which hubs exist.
      const dslug = d ? districtSlug(d) : null;
      const headingHtml =
        dslug && group.length >= MIN_DISTRICT_HUB_VENUES
          ? `<h2><a href="${sanBase}/khu-vuc/${citySlug}/${dslug}">${escapeHtml(heading)}</a></h2>`
          : `<h2>${escapeHtml(heading)}</h2>`;
      return `${headingHtml}${venuesComparisonTable(group, lang, sanBase)}`;
    })
    .join("");

  const itemListJsonLd =
    n > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: title,
          numberOfItems: n,
          itemListElement: rows.map((v, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${siteUrl}/san/${v.slug}`,
            item: {
              "@type": "SportsActivityLocation",
              name: displayName(v, lang),
              url: `${siteUrl}/san/${v.slug}`,
              address: {
                "@type": "PostalAddress",
                addressLocality: v.city ?? cityName,
                addressCountry: cc.code,
              },
            },
          })),
        }
      : undefined;

  const homeLabel = lang === "vi" ? "Trang chủ" : "Home";
  const homeHref = lang === "vi" ? `${siteUrl}/vi` : siteUrl;
  const courtsLabel = lang === "vi" ? "Tìm sân" : "Courts";
  const bc = breadcrumb([
    { label: homeLabel, href: homeHref },
    { label: courtsLabel, href: sanBase },
    { label: cityName },
  ]);
  const h1 = lang === "vi" ? `Sân Pickleball ${cityName}` : `Pickleball courts in ${cityName}`;
  const emptyMsg = lang === "vi" ? `Chưa có sân nào tại ${cityName}.` : `No courts in ${cityName} yet.`;
  const allLabel = lang === "vi" ? "Tất cả sân pickleball" : "All pickleball courts";

  // Thin-content enrichment (anti soft-404): small cities (1-2 venues)
  // rendered ~4.5KB hubs Google flagged as soft 404 (e.g.
  // /san/khu-vuc/phuc-yen). Add a localized intro + crawlable internal
  // nav to other city hubs + discover-more links so every hub carries
  // real content and outbound links regardless of venue count.
  const totalCourts = rows.reduce((s, v) => s + (v.num_courts ?? 0), 0);
  const totalCourtsVi = totalCourts > 0 ? ` với tổng cộng ${totalCourts} sân đấu` : "";
  const totalCourtsEn = totalCourts > 0 ? ` totalling ${totalCourts} playing courts` : "";
  const introHtml =
    lang === "vi"
      ? `<p>Khám phá ${n > 0 ? `${n} ` : ""}sân pickleball tại ${escapeHtml(cityName)}${totalCourtsVi} do cộng đồng ThePickleHub đóng góp — kèm địa chỉ, số sân, sân trong nhà/ngoài trời và chỉ đường. Danh sách được cập nhật liên tục khi có sân mới.</p>`
      : `<p>Discover ${n > 0 ? `${n} ` : ""}community-contributed pickleball courts in ${escapeHtml(localeEn)}${totalCourtsEn} — address, court count, indoor/outdoor and directions. The list grows as new courts are added.</p>`;

  const FEATURED_CITY_SLUGS = [
    "tp-hcm", "ha-noi", "da-nang", "hai-phong", "can-tho", "nha-trang",
    "da-lat", "vung-tau", "hue", "bac-ninh", "quy-nhon", "buon-ma-thuot",
    "pleiku", "nam-dinh", "thanh-hoa", "bien-hoa",
  ];
  const otherCitiesHtml = FEATURED_CITY_SLUGS
    .filter((sl) => sl !== citySlug && VENUE_CITY_NAME[sl])
    .slice(0, 12)
    .map((sl) => {
      const href = lang === "vi" ? `${siteUrl}/vi/san/khu-vuc/${sl}` : `${siteUrl}/san/khu-vuc/${sl}`;
      return `<li><a href="${href}">${escapeHtml(VENUE_CITY_NAME[sl])}</a></li>`;
    })
    .join("");
  const otherCitiesHeading =
    lang === "vi" ? "Sân pickleball ở tỉnh thành khác" : "Pickleball courts in other cities";

  const eventHtml = cityEventLink(citySlug, lang, siteUrl);

  // Evergreen counterpart to the time-boxed cityEventLink: deep-link the local
  // guides a "sân pickleball <city>" searcher also wants (cost, court size,
  // rules, how-to). Permanent editorial wiring that survives past any event.
  const guidesHeading = lang === "vi" ? "Hướng dẫn chơi pickleball" : "Pickleball guides";
  const guidesHtml = `<nav><h2>${escapeHtml(guidesHeading)}</h2><ul>${venueGuideLinksHtml(siteUrl, lang)}</ul></nav>`;

  const moreHeading = lang === "vi" ? "Khám phá thêm" : "Discover more";
  const moreLinks = [
    `<li><a href="${sanBase}">${escapeHtml(allLabel)}</a></li>`,
    `<li><a href="${siteUrl}/clubs">${lang === "vi" ? "Câu lạc bộ" : "Clubs"}</a></li>`,
    `<li><a href="${siteUrl}/social">${lang === "vi" ? "Sự kiện cộng đồng" : "Community events"}</a></li>`,
    `<li><a href="${lang === "vi" ? `${siteUrl}/vi/blog` : `${siteUrl}/blog`}">${lang === "vi" ? "Blog & mẹo chơi" : "Blog & tips"}</a></li>`,
    `<li><a href="${lang === "vi" ? `${siteUrl}/vi/news` : `${siteUrl}/news`}">${lang === "vi" ? "Tin tức pickleball" : "Pickleball news"}</a></li>`,
  ].join("");

  const hub = hubCopy ? renderCityHubBlocks(hubCopy, lang, siteUrl, sanBase) : null;
  const bodyContent =
    `${bc}<h1>${escapeHtml(h1)}</h1>` +
    (hub ? hub.introHtml : introHtml) +
    eventHtml +
    (hub ? hub.districtsHtml + hub.featuredHtml : "") +
    (n > 0 ? itemsHtml : `<p>${escapeHtml(emptyMsg)}</p>`) +
    (hub ? hub.guideHtml + hub.faqHtml + hub.linksHtml : "") +
    guidesHtml +
    `<nav><h2>${escapeHtml(otherCitiesHeading)}</h2><ul>${otherCitiesHtml}</ul></nav>` +
    `<nav><h2>${escapeHtml(moreHeading)}</h2><ul>${moreLinks}</ul></nav>`;

  const faqJsonLd = hubCopy
    ? {
        "@type": "FAQPage",
        mainEntity: hubCopy.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: hubPlainText(f.a) },
        })),
      }
    : null;
  const cityJsonLd =
    hubCopy && itemListJsonLd
      ? {
          "@context": "https://schema.org",
          "@graph": [itemListJsonLd, faqJsonLd],
        }
      : hubCopy
        ? { "@context": "https://schema.org", ...faqJsonLd }
        : itemListJsonLd;

  return htmlResponse(
    buildHtml({
      title,
      description,
      url: canonical,
      siteUrl,
      lang,
      type: "website",
      jsonLd: cityJsonLd,
      bodyContent,
      alternates: [
        { hreflang: "en", href: enUrl },
        { hreflang: "vi", href: viUrl },
        { hreflang: "x-default", href: enUrl },
      ],
      omitAutoHeader: true,
    }),
  );
}

/**
 * The venue comparison table shared by the city hub and the district
 * hubs: name (linked) | address | courts | indoor/outdoor | price.
 * PRICE-01 binds here too: only a partner/manual price may appear as a
 * venue's price; the 'default' blanket figure renders as "-".
 */
function venuesComparisonTable(group: VenueListRow[], lang: Lang, sanBase: string): string {
  const th =
    lang === "vi"
      ? ["Tên sân", "Địa chỉ", "Số sân", "Loại sân", "Giá thuê"]
      : ["Court", "Address", "Courts", "Type", "Price"];
  const trs = group
    .map((v) => {
      const nm = displayName(v, lang);
      const addr = (v.address ?? "").trim();
      const courts = v.num_courts && v.num_courts > 0 ? String(v.num_courts) : "-";
      const type =
        v.is_indoor == null ? "-" : lang === "vi" ? (v.is_indoor ? "Trong nhà" : "Ngoài trời") : v.is_indoor ? "Indoor" : "Outdoor";
      const price = isVerifiedSource(v.price_source ?? null)
        ? (priceRangeText(v.price_min_vnd ?? null, v.price_max_vnd ?? null, "short") ?? "-")
        : "-";
      return `<tr><td><a href="${sanBase}/${escapeHtml(v.slug)}">${escapeHtml(nm)}</a></td><td>${escapeHtml(addr || "-")}</td><td>${courts}</td><td>${type}</td><td>${escapeHtml(price)}</td></tr>`;
    })
    .join("");
  return `<table><thead><tr>${th.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${trs}</tbody></table>`;
}

/**
 * District hub: /san/khu-vuc/<city>/<district> (+ /vi twin).
 *
 * One URL per (city, district) with enough courts to compare — the
 * district-level landing the city hub's grouped tables point at
 * (Topical Authority proposal 3 follow-up, 2026-11-19). The district is
 * resolved by slugifying every district name in the city and matching
 * the URL segment, so no hand-maintained district registry can drift
 * from the data. Unknown city or district → 404. A district below
 * MIN_DISTRICT_HUB_VENUES still renders for direct visitors but
 * carries noindex and stays out of the sitemap (Guard-0 at district
 * level); the city hub never links to it.
 */
export async function renderVenuesDistrict(
  supabase: SupabaseClient,
  citySlug: string,
  districtSlugParam: string,
  siteUrl: string,
  lang: Lang,
): Promise<Response> {
  const cityName = VENUE_CITY_NAME[citySlug];
  if (!cityName) return render404(`/san/khu-vuc/${citySlug}/${districtSlugParam}`, siteUrl);
  const cc = cityCountry(citySlug);
  const localeEn = cityName === cc.en ? cityName : `${cityName}, ${cc.en}`;
  const enUrl = `${siteUrl}/san/khu-vuc/${citySlug}/${districtSlugParam}`;
  const viUrl = `${siteUrl}/vi/san/khu-vuc/${citySlug}/${districtSlugParam}`;
  const canonical = lang === "vi" ? viUrl : enUrl;
  const sanBase = lang === "vi" ? `${siteUrl}/vi/san` : `${siteUrl}/san`;
  const cityHubUrl = `${sanBase}/khu-vuc/${citySlug}`;

  let rows: VenueListRow[] = [];
  try {
    const { data, error } = await supabase
      .from("venues")
      .select("slug, name, name_vi, district, city, num_courts, is_indoor, is_verified, address, price_min_vnd, price_max_vnd, price_source")
      .eq("city", cityName)
      .order("is_verified", { ascending: false })
      .order("num_courts", { ascending: false })
      .order("updated_at", { ascending: false })
      .limit(500);
    if (error) console.error("renderVenuesDistrict: query error", error);
    else rows = (data ?? []) as VenueListRow[];
  } catch (err) {
    console.error("renderVenuesDistrict: fatal", err);
  }

  const matched = rows.filter((v) => districtSlug((v.district ?? "").trim()) === districtSlugParam);
  if (matched.length === 0) {
    return render404(`/san/khu-vuc/${citySlug}/${districtSlugParam}`, siteUrl);
  }
  // Display name: the most common raw spelling among the rows sharing
  // this slug (spelling variants merge into one page by design).
  const rawCounts = new Map<string, number>();
  for (const v of matched) {
    const raw = (v.district ?? "").trim();
    rawCounts.set(raw, (rawCounts.get(raw) ?? 0) + 1);
  }
  const districtName = [...rawCounts.entries()].sort((a, b) => b[1] - a[1])[0][0];

  const n = matched.length;
  const thin = n < MIN_DISTRICT_HUB_VENUES;
  const title =
    lang === "vi"
      ? `Sân Pickleball ${districtName}, ${cityName} — ${n} sân | ThePickleHub`
      : `Pickleball Courts in ${districtName}, ${cityName} (${n}) | ThePickleHub`;
  const description =
    lang === "vi"
      ? `${n} sân pickleball tại ${districtName}, ${cityName} — địa chỉ, số sân, loại sân và giá thuê trên ThePickleHub.`
      : `${n} pickleball courts in ${districtName}, ${localeEn} — address, court count, type and prices on ThePickleHub.`;
  const h1 = lang === "vi" ? `Sân Pickleball ${districtName}` : `Pickleball courts in ${districtName}`;
  const totalCourts = matched.reduce((sum, v) => sum + (v.num_courts ?? 0), 0);
  const introHtml =
    lang === "vi"
      ? `<p>${n} sân pickleball tại ${escapeHtml(districtName)}, ${escapeHtml(cityName)}${totalCourts > 0 ? ` với tổng cộng ${totalCourts} sân đấu` : ""} — kèm địa chỉ, số sân, sân trong nhà/ngoài trời và giá thuê (chỉ hiện giá thật của từng sân). Xem thêm <a href="${cityHubUrl}">toàn bộ sân pickleball tại ${escapeHtml(cityName)}</a>.</p>`
      : `<p>${n} pickleball courts in ${escapeHtml(districtName)}, ${escapeHtml(localeEn)}${totalCourts > 0 ? ` totalling ${totalCourts} playing courts` : ""} — with address, court count, indoor/outdoor and prices (only each court's real price is shown). See <a href="${cityHubUrl}">all pickleball courts in ${escapeHtml(cityName)}</a>.</p>`;

  // Sibling district hubs in the same city — only districts over the
  // same threshold, so this nav never links a noindex page.
  const bySlug = new Map<string, { raw: string; count: number }>();
  for (const v of rows) {
    const raw = (v.district ?? "").trim();
    const slug = districtSlug(raw);
    if (!raw || !slug) continue;
    const cur = bySlug.get(slug) ?? { raw, count: 0 };
    cur.count += 1;
    bySlug.set(slug, cur);
  }
  const siblings = [...bySlug.entries()]
    .filter(([slug, g]) => slug !== districtSlugParam && g.count >= MIN_DISTRICT_HUB_VENUES)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 12);
  const siblingsHeading =
    lang === "vi" ? `Sân pickleball ở quận/huyện khác tại ${cityName}` : `Pickleball courts in other districts of ${cityName}`;
  const siblingsHtml =
    siblings.length > 0
      ? `<nav><h2>${escapeHtml(siblingsHeading)}</h2><ul>${siblings
          .map(([slug, g]) => `<li><a href="${sanBase}/khu-vuc/${citySlug}/${slug}">${escapeHtml(g.raw)}</a> (${g.count})</li>`)
          .join("")}</ul></nav>`
      : "";

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    numberOfItems: n,
    itemListElement: matched.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${siteUrl}/san/${v.slug}`,
      item: {
        "@type": "SportsActivityLocation",
        name: displayName(v, lang),
        url: `${siteUrl}/san/${v.slug}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: v.city ?? cityName,
          addressCountry: cc.code,
        },
      },
    })),
  };

  const homeLabel = lang === "vi" ? "Trang chủ" : "Home";
  const homeHref = lang === "vi" ? `${siteUrl}/vi` : siteUrl;
  const courtsLabel = lang === "vi" ? "Tìm sân" : "Courts";
  const bc = breadcrumb([
    { label: homeLabel, href: homeHref },
    { label: courtsLabel, href: sanBase },
    { label: cityName, href: cityHubUrl },
    { label: districtName },
  ]);
  const guidesHeading = lang === "vi" ? "Hướng dẫn chơi pickleball" : "Pickleball guides";
  const guidesHtml = `<nav><h2>${escapeHtml(guidesHeading)}</h2><ul>${venueGuideLinksHtml(siteUrl, lang)}</ul></nav>`;

  const bodyContent =
    `${bc}<h1>${escapeHtml(h1)}</h1>` +
    introHtml +
    venuesComparisonTable(matched, lang, sanBase) +
    siblingsHtml +
    guidesHtml;

  return htmlResponse(
    buildHtml({
      title,
      description,
      url: canonical,
      siteUrl,
      lang,
      type: "website",
      jsonLd: itemListJsonLd,
      bodyContent,
      alternates: [
        { hreflang: "en", href: enUrl },
        { hreflang: "vi", href: viUrl },
        { hreflang: "x-default", href: enUrl },
      ],
      omitAutoHeader: true,
      ...(thin ? { extraMeta: '<meta name="robots" content="noindex, follow"/>' } : {}),
    }),
  );
}
