/**
 * /sitemap-static.xml
 *
 * Hand-curated static landing/utility URLs (homepage, tools, privacy, etc.).
 * EN blog post URLs live here too — they're a known, slow-moving list that
 * doesn't justify a query, and the bilingual hreflang is computed against
 * the dynamic vi_blog_posts mapping.
 */

import { createSupabaseClient } from "./_lib/supabase";
import { EN_BLOG_ENTRIES } from "./_lib/static-blog-slugs";
import {
  SITE_URL_DEFAULT,
  SITEMAP_CACHE_HEADERS,
  buildUrlEntry,
  fetchAllRows,
  today,
  wrapUrlset,
  type UrlEntry,
} from "./_lib/sitemap-helpers";

export { EN_BLOG_SLUGS } from "./_lib/static-blog-slugs";

interface Env {
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  CANONICAL_HOST: string;
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const siteUrl = context.env.CANONICAL_HOST || SITE_URL_DEFAULT;
  const TODAY = today();

  const bilingual = (enPath: string, viPath: string) => [
    { lang: "en", href: `${siteUrl}${enPath}` },
    { lang: "vi", href: `${siteUrl}${viPath}` },
    { lang: "x-default", href: `${siteUrl}${enPath}` },
  ];

  const enOnly = (enPath: string) => [
    { lang: "en", href: `${siteUrl}${enPath}` },
    { lang: "x-default", href: `${siteUrl}${enPath}` },
  ];

  const STATIC_URLS: UrlEntry[] = [
    { loc: "/", changefreq: "daily", priority: "1.0", lastmod: TODAY, hreflang: bilingual("/", "/vi") },
    { loc: "/vi", changefreq: "daily", priority: "0.9", lastmod: TODAY, hreflang: bilingual("/", "/vi") },
    { loc: "/live", changefreq: "hourly", priority: "0.9", lastmod: TODAY, hreflang: bilingual("/live", "/vi/live") },
    { loc: "/vi/live", changefreq: "hourly", priority: "0.9", lastmod: TODAY, hreflang: bilingual("/live", "/vi/live") },
    { loc: "/tournaments", changefreq: "daily", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/tournaments", "/vi/tournaments") },
    { loc: "/vi/tournaments", changefreq: "daily", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/tournaments", "/vi/tournaments") },
    { loc: "/ppa-tour-asia", changefreq: "daily", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/ppa-tour-asia", "/vi/ppa-tour-asia") },
    { loc: "/vi/ppa-tour-asia", changefreq: "daily", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/ppa-tour-asia", "/vi/ppa-tour-asia") },
    { loc: "/videos", changefreq: "daily", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/videos", "/vi/videos") },
    { loc: "/vi/videos", changefreq: "daily", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/videos", "/vi/videos") },
    { loc: "/news", changefreq: "daily", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/news", "/vi/news") },
    { loc: "/vi/news", changefreq: "daily", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/news", "/vi/news") },
    { loc: "/forum", changefreq: "daily", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/forum", "/vi/forum") },
    { loc: "/vi/forum", changefreq: "daily", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/forum", "/vi/forum") },
    // Sprint 4 Phase 4A shipped /feed + /vi/feed (Bet #1 social entry).
    // Phase 4D: emit in sitemap so the trending discovery surface is
    // crawlable. hourly changefreq matches the engagement-weighted RPC's
    // typical refresh cadence — kudos/comments shift the order constantly.
    { loc: "/feed", changefreq: "hourly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/feed", "/vi/feed") },
    { loc: "/vi/feed", changefreq: "hourly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/feed", "/vi/feed") },
    // PR73 Phase 2B shipped these as Social Events MVP hub list pages on a
    // single canonical serving both locales. 2026-08-17 moved /clubs off
    // that pattern and 2026-08-19 moved /social — renderSocialList and
    // renderClubList now self-reference each locale, so both URLs are
    // submitted and each hreflang array points at two distinct URLs.
    { loc: "/social", changefreq: "daily", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/social", "/vi/social") },
    { loc: "/vi/social", changefreq: "daily", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/social", "/vi/social") },
    { loc: "/clubs", changefreq: "daily", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/clubs", "/vi/clubs") },
    { loc: "/vi/clubs", changefreq: "daily", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/clubs", "/vi/clubs") },
    { loc: "/tools", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/tools", "/vi/tools") },
    { loc: "/vi/tools", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/tools", "/vi/tools") },
    { loc: "/tools/create-by-chat", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/tools/create-by-chat", "/vi/tools/tao-giai-bang-chat") },
    { loc: "/vi/tools/tao-giai-bang-chat", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/tools/create-by-chat", "/vi/tools/tao-giai-bang-chat") },
    { loc: "/tools/round-robin", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/tools/round-robin", "/vi/tools/round-robin"), },
    { loc: "/players", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players", "/vi/van-dong-vien") },
    { loc: "/vi/van-dong-vien", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players", "/vi/van-dong-vien") },
    { loc: "/players/country/united-states", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/country/united-states", "/vi/van-dong-vien/quoc-gia/hoa-ky") },
    { loc: "/vi/van-dong-vien/quoc-gia/hoa-ky", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/country/united-states", "/vi/van-dong-vien/quoc-gia/hoa-ky") },
    { loc: "/players/country/vietnam", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/country/vietnam", "/vi/van-dong-vien/quoc-gia/viet-nam") },
    { loc: "/vi/van-dong-vien/quoc-gia/viet-nam", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/country/vietnam", "/vi/van-dong-vien/quoc-gia/viet-nam") },
    { loc: "/players/country/australia", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/country/australia", "/vi/van-dong-vien/quoc-gia/uc") },
    { loc: "/vi/van-dong-vien/quoc-gia/uc", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/country/australia", "/vi/van-dong-vien/quoc-gia/uc") },
    { loc: "/players/country/japan", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/country/japan", "/vi/van-dong-vien/quoc-gia/nhat-ban") },
    { loc: "/vi/van-dong-vien/quoc-gia/nhat-ban", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/country/japan", "/vi/van-dong-vien/quoc-gia/nhat-ban") },
    { loc: "/players/anna-leigh-waters", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/anna-leigh-waters", "/vi/van-dong-vien/anna-leigh-waters") },
    { loc: "/vi/van-dong-vien/anna-leigh-waters", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/anna-leigh-waters", "/vi/van-dong-vien/anna-leigh-waters") },
    { loc: "/players/ben-johns", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ben-johns", "/vi/van-dong-vien/ben-johns") },
    { loc: "/vi/van-dong-vien/ben-johns", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ben-johns", "/vi/van-dong-vien/ben-johns") },
    { loc: "/players/quang-duong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/quang-duong", "/vi/van-dong-vien/quang-duong") },
    { loc: "/vi/van-dong-vien/quang-duong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/quang-duong", "/vi/van-dong-vien/quang-duong") },
    { loc: "/players/ly-hoang-nam", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ly-hoang-nam", "/vi/van-dong-vien/ly-hoang-nam") },
    { loc: "/vi/van-dong-vien/ly-hoang-nam", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ly-hoang-nam", "/vi/van-dong-vien/ly-hoang-nam") },
    { loc: "/players/phuc-huynh", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/phuc-huynh", "/vi/van-dong-vien/phuc-huynh") },
    { loc: "/vi/van-dong-vien/phuc-huynh", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/phuc-huynh", "/vi/van-dong-vien/phuc-huynh") },
    { loc: "/players/anna-bright", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/anna-bright", "/vi/van-dong-vien/anna-bright") },
    { loc: "/vi/van-dong-vien/anna-bright", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/anna-bright", "/vi/van-dong-vien/anna-bright") },
    { loc: "/players/gabriel-tardio", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/gabriel-tardio", "/vi/van-dong-vien/gabriel-tardio") },
    { loc: "/vi/van-dong-vien/gabriel-tardio", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/gabriel-tardio", "/vi/van-dong-vien/gabriel-tardio") },
    { loc: "/players/federico-staksrud", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/federico-staksrud", "/vi/van-dong-vien/federico-staksrud") },
    { loc: "/vi/van-dong-vien/federico-staksrud", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/federico-staksrud", "/vi/van-dong-vien/federico-staksrud") },
    { loc: "/players/hunter-johnson", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/hunter-johnson", "/vi/van-dong-vien/hunter-johnson") },
    { loc: "/vi/van-dong-vien/hunter-johnson", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/hunter-johnson", "/vi/van-dong-vien/hunter-johnson") },
    { loc: "/players/chris-haworth", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/chris-haworth", "/vi/van-dong-vien/chris-haworth") },
    { loc: "/vi/van-dong-vien/chris-haworth", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/chris-haworth", "/vi/van-dong-vien/chris-haworth") },
    { loc: "/players/catherine-parenteau", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/catherine-parenteau", "/vi/van-dong-vien/catherine-parenteau") },
    { loc: "/vi/van-dong-vien/catherine-parenteau", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/catherine-parenteau", "/vi/van-dong-vien/catherine-parenteau") },
    { loc: "/players/jw-johnson", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jw-johnson", "/vi/van-dong-vien/jw-johnson") },
    { loc: "/vi/van-dong-vien/jw-johnson", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jw-johnson", "/vi/van-dong-vien/jw-johnson") },
    { loc: "/players/jack-wong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jack-wong", "/vi/van-dong-vien/jack-wong") },
    { loc: "/vi/van-dong-vien/jack-wong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jack-wong", "/vi/van-dong-vien/jack-wong") },
    { loc: "/players/alix-truong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/alix-truong", "/vi/van-dong-vien/alix-truong") },
    { loc: "/vi/van-dong-vien/alix-truong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/alix-truong", "/vi/van-dong-vien/alix-truong") },
    { loc: "/players/jonathan-truong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jonathan-truong", "/vi/van-dong-vien/jonathan-truong") },
    { loc: "/vi/van-dong-vien/jonathan-truong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jonathan-truong", "/vi/van-dong-vien/jonathan-truong") },
    { loc: "/players/hayden-patriquin", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/hayden-patriquin", "/vi/van-dong-vien/hayden-patriquin") },
    { loc: "/vi/van-dong-vien/hayden-patriquin", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/hayden-patriquin", "/vi/van-dong-vien/hayden-patriquin") },
    { loc: "/players/zane-navratil", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/zane-navratil", "/vi/van-dong-vien/zane-navratil") },
    { loc: "/vi/van-dong-vien/zane-navratil", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/zane-navratil", "/vi/van-dong-vien/zane-navratil") },
    { loc: "/players/john-lucian-goins", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/john-lucian-goins", "/vi/van-dong-vien/john-lucian-goins") },
    { loc: "/vi/van-dong-vien/john-lucian-goins", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/john-lucian-goins", "/vi/van-dong-vien/john-lucian-goins") },
    { loc: "/players/tama-shimabukuro", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/tama-shimabukuro", "/vi/van-dong-vien/tama-shimabukuro") },
    { loc: "/vi/van-dong-vien/tama-shimabukuro", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/tama-shimabukuro", "/vi/van-dong-vien/tama-shimabukuro") },
    { loc: "/players/dan-linh-huong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/dan-linh-huong", "/vi/van-dong-vien/dan-linh-huong") },
    { loc: "/vi/van-dong-vien/dan-linh-huong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/dan-linh-huong", "/vi/van-dong-vien/dan-linh-huong") },
    { loc: "/players/jorja-johnson", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jorja-johnson", "/vi/van-dong-vien/jorja-johnson") },
    { loc: "/vi/van-dong-vien/jorja-johnson", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jorja-johnson", "/vi/van-dong-vien/jorja-johnson") },
    { loc: "/players/collin-johns", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/collin-johns", "/vi/van-dong-vien/collin-johns") },
    { loc: "/vi/van-dong-vien/collin-johns", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/collin-johns", "/vi/van-dong-vien/collin-johns") },
    { loc: "/players/christian-alshon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/christian-alshon", "/vi/van-dong-vien/christian-alshon") },
    { loc: "/vi/van-dong-vien/christian-alshon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/christian-alshon", "/vi/van-dong-vien/christian-alshon") },
    { loc: "/players/tyson-mcguffin", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/tyson-mcguffin", "/vi/van-dong-vien/tyson-mcguffin") },
    { loc: "/vi/van-dong-vien/tyson-mcguffin", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/tyson-mcguffin", "/vi/van-dong-vien/tyson-mcguffin") },
    { loc: "/players/kaitlyn-christian", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/kaitlyn-christian", "/vi/van-dong-vien/kaitlyn-christian") },
    { loc: "/vi/van-dong-vien/kaitlyn-christian", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/kaitlyn-christian", "/vi/van-dong-vien/kaitlyn-christian") },
    { loc: "/players/connor-garnett", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/connor-garnett", "/vi/van-dong-vien/connor-garnett") },
    { loc: "/vi/van-dong-vien/connor-garnett", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/connor-garnett", "/vi/van-dong-vien/connor-garnett") },
    { loc: "/players/trinh-linh-giang", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/trinh-linh-giang", "/vi/van-dong-vien/trinh-linh-giang") },
    { loc: "/vi/van-dong-vien/trinh-linh-giang", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/trinh-linh-giang", "/vi/van-dong-vien/trinh-linh-giang") },
    { loc: "/players/sophia-phuong-anh", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/sophia-phuong-anh", "/vi/van-dong-vien/sophia-phuong-anh") },
    { loc: "/vi/van-dong-vien/sophia-phuong-anh", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/sophia-phuong-anh", "/vi/van-dong-vien/sophia-phuong-anh") },
    { loc: "/players/sophia-nhi-huynh", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/sophia-nhi-huynh", "/vi/van-dong-vien/sophia-nhi-huynh") },
    { loc: "/vi/van-dong-vien/sophia-nhi-huynh", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/sophia-nhi-huynh", "/vi/van-dong-vien/sophia-nhi-huynh") },
    { loc: "/players/do-minh-quan", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/do-minh-quan", "/vi/van-dong-vien/do-minh-quan") },
    { loc: "/vi/van-dong-vien/do-minh-quan", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/do-minh-quan", "/vi/van-dong-vien/do-minh-quan") },
    { loc: "/players/jack-sock", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jack-sock", "/vi/van-dong-vien/jack-sock") },
    { loc: "/vi/van-dong-vien/jack-sock", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jack-sock", "/vi/van-dong-vien/jack-sock") },
    { loc: "/players/andrei-daescu", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/andrei-daescu", "/vi/van-dong-vien/andrei-daescu") },
    { loc: "/vi/van-dong-vien/andrei-daescu", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/andrei-daescu", "/vi/van-dong-vien/andrei-daescu") },
    { loc: "/players/parris-todd", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/parris-todd", "/vi/van-dong-vien/parris-todd") },
    { loc: "/vi/van-dong-vien/parris-todd", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/parris-todd", "/vi/van-dong-vien/parris-todd") },
    { loc: "/players/rachel-rohrabacher", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/rachel-rohrabacher", "/vi/van-dong-vien/rachel-rohrabacher") },
    { loc: "/vi/van-dong-vien/rachel-rohrabacher", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/rachel-rohrabacher", "/vi/van-dong-vien/rachel-rohrabacher") },
    { loc: "/players/lea-jansen", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lea-jansen", "/vi/van-dong-vien/lea-jansen") },
    { loc: "/vi/van-dong-vien/lea-jansen", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lea-jansen", "/vi/van-dong-vien/lea-jansen") },
    { loc: "/players/tina-pisnik", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/tina-pisnik", "/vi/van-dong-vien/tina-pisnik") },
    { loc: "/vi/van-dong-vien/tina-pisnik", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/tina-pisnik", "/vi/van-dong-vien/tina-pisnik") },
    { loc: "/players/tyra-hurricane-black", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/tyra-hurricane-black", "/vi/van-dong-vien/tyra-hurricane-black") },
    { loc: "/vi/van-dong-vien/tyra-hurricane-black", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/tyra-hurricane-black", "/vi/van-dong-vien/tyra-hurricane-black") },
    { loc: "/players/kate-fahey", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/kate-fahey", "/vi/van-dong-vien/kate-fahey") },
    { loc: "/vi/van-dong-vien/kate-fahey", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/kate-fahey", "/vi/van-dong-vien/kate-fahey") },
    { loc: "/players/eric-oncins", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/eric-oncins", "/vi/van-dong-vien/eric-oncins") },
    { loc: "/vi/van-dong-vien/eric-oncins", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/eric-oncins", "/vi/van-dong-vien/eric-oncins") },
    { loc: "/players/mari-humberg", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/mari-humberg", "/vi/van-dong-vien/mari-humberg") },
    { loc: "/vi/van-dong-vien/mari-humberg", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/mari-humberg", "/vi/van-dong-vien/mari-humberg") },
    { loc: "/players/sofia-sewing", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/sofia-sewing", "/vi/van-dong-vien/sofia-sewing") },
    { loc: "/vi/van-dong-vien/sofia-sewing", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/sofia-sewing", "/vi/van-dong-vien/sofia-sewing") },
    { loc: "/players/roscoe-bellamy", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/roscoe-bellamy", "/vi/van-dong-vien/roscoe-bellamy") },
    { loc: "/vi/van-dong-vien/roscoe-bellamy", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/roscoe-bellamy", "/vi/van-dong-vien/roscoe-bellamy") },
    { loc: "/players/chao-yi-wang", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/chao-yi-wang", "/vi/van-dong-vien/chao-yi-wang") },
    { loc: "/vi/van-dong-vien/chao-yi-wang", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/chao-yi-wang", "/vi/van-dong-vien/chao-yi-wang") },
    { loc: "/players/sahra-dennehy", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/sahra-dennehy", "/vi/van-dong-vien/sahra-dennehy") },
    { loc: "/vi/van-dong-vien/sahra-dennehy", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/sahra-dennehy", "/vi/van-dong-vien/sahra-dennehy") },
    { loc: "/players/cj-klinger", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/cj-klinger", "/vi/van-dong-vien/cj-klinger") },
    { loc: "/vi/van-dong-vien/cj-klinger", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/cj-klinger", "/vi/van-dong-vien/cj-klinger") },
    { loc: "/players/noe-khlif", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/noe-khlif", "/vi/van-dong-vien/noe-khlif") },
    { loc: "/vi/van-dong-vien/noe-khlif", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/noe-khlif", "/vi/van-dong-vien/noe-khlif") },
    { loc: "/players/dylan-frazier", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/dylan-frazier", "/vi/van-dong-vien/dylan-frazier") },
    { loc: "/vi/van-dong-vien/dylan-frazier", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/dylan-frazier", "/vi/van-dong-vien/dylan-frazier") },
    { loc: "/players/lacy-schneemann", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lacy-schneemann", "/vi/van-dong-vien/lacy-schneemann") },
    { loc: "/vi/van-dong-vien/lacy-schneemann", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lacy-schneemann", "/vi/van-dong-vien/lacy-schneemann") },
    { loc: "/players/jessie-irvine", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jessie-irvine", "/vi/van-dong-vien/jessie-irvine") },
    { loc: "/vi/van-dong-vien/jessie-irvine", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jessie-irvine", "/vi/van-dong-vien/jessie-irvine") },
    { loc: "/players/jaume-martinez-vich", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jaume-martinez-vich", "/vi/van-dong-vien/jaume-martinez-vich") },
    { loc: "/vi/van-dong-vien/jaume-martinez-vich", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jaume-martinez-vich", "/vi/van-dong-vien/jaume-martinez-vich") },
    { loc: "/players/meghan-dizon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/meghan-dizon", "/vi/van-dong-vien/meghan-dizon") },
    { loc: "/vi/van-dong-vien/meghan-dizon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/meghan-dizon", "/vi/van-dong-vien/meghan-dizon") },
    { loc: "/players/len-yang", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/len-yang", "/vi/van-dong-vien/len-yang") },
    { loc: "/vi/van-dong-vien/len-yang", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/len-yang", "/vi/van-dong-vien/len-yang") },
    { loc: "/players/brooke-buckner", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/brooke-buckner", "/vi/van-dong-vien/brooke-buckner") },
    { loc: "/vi/van-dong-vien/brooke-buckner", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/brooke-buckner", "/vi/van-dong-vien/brooke-buckner") },
    { loc: "/players/augustus-ge", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/augustus-ge", "/vi/van-dong-vien/augustus-ge") },
    { loc: "/vi/van-dong-vien/augustus-ge", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/augustus-ge", "/vi/van-dong-vien/augustus-ge") },
    { loc: "/players/riley-newman", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/riley-newman", "/vi/van-dong-vien/riley-newman") },
    { loc: "/vi/van-dong-vien/riley-newman", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/riley-newman", "/vi/van-dong-vien/riley-newman") },
    { loc: "/players/ting-chieh-wei", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ting-chieh-wei", "/vi/van-dong-vien/ting-chieh-wei") },
    { loc: "/vi/van-dong-vien/ting-chieh-wei", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ting-chieh-wei", "/vi/van-dong-vien/ting-chieh-wei") },
    { loc: "/players/judit-castillo", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/judit-castillo", "/vi/van-dong-vien/judit-castillo") },
    { loc: "/vi/van-dong-vien/judit-castillo", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/judit-castillo", "/vi/van-dong-vien/judit-castillo") },
    { loc: "/players/armaan-bhatia", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/armaan-bhatia", "/vi/van-dong-vien/armaan-bhatia") },
    { loc: "/vi/van-dong-vien/armaan-bhatia", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/armaan-bhatia", "/vi/van-dong-vien/armaan-bhatia") },
    { loc: "/players/eunggwon-kim", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/eunggwon-kim", "/vi/van-dong-vien/eunggwon-kim") },
    { loc: "/vi/van-dong-vien/eunggwon-kim", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/eunggwon-kim", "/vi/van-dong-vien/eunggwon-kim") },
    { loc: "/players/danni-elle-townsend", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/danni-elle-townsend", "/vi/van-dong-vien/danni-elle-townsend") },
    { loc: "/vi/van-dong-vien/danni-elle-townsend", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/danni-elle-townsend", "/vi/van-dong-vien/danni-elle-townsend") },
    { loc: "/players/layne-sleeth", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/layne-sleeth", "/vi/van-dong-vien/layne-sleeth") },
    { loc: "/vi/van-dong-vien/layne-sleeth", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/layne-sleeth", "/vi/van-dong-vien/layne-sleeth") },
    { loc: "/players/milan-rane", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/milan-rane", "/vi/van-dong-vien/milan-rane") },
    { loc: "/vi/van-dong-vien/milan-rane", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/milan-rane", "/vi/van-dong-vien/milan-rane") },
    { loc: "/players/truong-vinh-hien", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/truong-vinh-hien", "/vi/van-dong-vien/truong-vinh-hien") },
    { loc: "/vi/van-dong-vien/truong-vinh-hien", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/truong-vinh-hien", "/vi/van-dong-vien/truong-vinh-hien") },
    { loc: "/players/yufei-long", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/yufei-long", "/vi/van-dong-vien/yufei-long") },
    { loc: "/vi/van-dong-vien/yufei-long", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/yufei-long", "/vi/van-dong-vien/yufei-long") },
    { loc: "/players/andie-dikosavljevic", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/andie-dikosavljevic", "/vi/van-dong-vien/andie-dikosavljevic") },
    { loc: "/vi/van-dong-vien/andie-dikosavljevic", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/andie-dikosavljevic", "/vi/van-dong-vien/andie-dikosavljevic") },
    { loc: "/players/yuta-funemizu", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/yuta-funemizu", "/vi/van-dong-vien/yuta-funemizu") },
    { loc: "/vi/van-dong-vien/yuta-funemizu", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/yuta-funemizu", "/vi/van-dong-vien/yuta-funemizu") },
    { loc: "/players/roos-van-reek", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/roos-van-reek", "/vi/van-dong-vien/roos-van-reek") },
    { loc: "/vi/van-dong-vien/roos-van-reek", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/roos-van-reek", "/vi/van-dong-vien/roos-van-reek") },
    { loc: "/players/grayson-goldin", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/grayson-goldin", "/vi/van-dong-vien/grayson-goldin") },
    { loc: "/vi/van-dong-vien/grayson-goldin", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/grayson-goldin", "/vi/van-dong-vien/grayson-goldin") },
    { loc: "/players/ho-tam", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ho-tam", "/vi/van-dong-vien/ho-tam") },
    { loc: "/vi/van-dong-vien/ho-tam", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ho-tam", "/vi/van-dong-vien/ho-tam") },
    { loc: "/players/lingwei-kong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lingwei-kong", "/vi/van-dong-vien/lingwei-kong") },
    { loc: "/vi/van-dong-vien/lingwei-kong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lingwei-kong", "/vi/van-dong-vien/lingwei-kong") },
    { loc: "/players/rika-fujiwara", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/rika-fujiwara", "/vi/van-dong-vien/rika-fujiwara") },
    { loc: "/vi/van-dong-vien/rika-fujiwara", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/rika-fujiwara", "/vi/van-dong-vien/rika-fujiwara") },
    { loc: "/players/thomas-yu", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/thomas-yu", "/vi/van-dong-vien/thomas-yu") },
    { loc: "/vi/van-dong-vien/thomas-yu", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/thomas-yu", "/vi/van-dong-vien/thomas-yu") },
    { loc: "/players/kenta-miyoshi", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/kenta-miyoshi", "/vi/van-dong-vien/kenta-miyoshi") },
    { loc: "/vi/van-dong-vien/kenta-miyoshi", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/kenta-miyoshi", "/vi/van-dong-vien/kenta-miyoshi") },
    { loc: "/players/daniel-moore", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/daniel-moore", "/vi/van-dong-vien/daniel-moore") },
    { loc: "/vi/van-dong-vien/daniel-moore", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/daniel-moore", "/vi/van-dong-vien/daniel-moore") },
    { loc: "/players/matt-wright", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/matt-wright", "/vi/van-dong-vien/matt-wright") },
    { loc: "/vi/van-dong-vien/matt-wright", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/matt-wright", "/vi/van-dong-vien/matt-wright") },
    { loc: "/players/kiora-kunimoto", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/kiora-kunimoto", "/vi/van-dong-vien/kiora-kunimoto") },
    { loc: "/vi/van-dong-vien/kiora-kunimoto", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/kiora-kunimoto", "/vi/van-dong-vien/kiora-kunimoto") },
    { loc: "/players/callie-smith", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/callie-smith", "/vi/van-dong-vien/callie-smith") },
    { loc: "/vi/van-dong-vien/callie-smith", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/callie-smith", "/vi/van-dong-vien/callie-smith") },
    { loc: "/players/lucy-kovalova", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lucy-kovalova", "/vi/van-dong-vien/lucy-kovalova") },
    { loc: "/vi/van-dong-vien/lucy-kovalova", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lucy-kovalova", "/vi/van-dong-vien/lucy-kovalova") },
    { loc: "/players/dekel-bar", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/dekel-bar", "/vi/van-dong-vien/dekel-bar") },
    { loc: "/vi/van-dong-vien/dekel-bar", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/dekel-bar", "/vi/van-dong-vien/dekel-bar") },
    { loc: "/players/pablo-tellez", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/pablo-tellez", "/vi/van-dong-vien/pablo-tellez") },
    { loc: "/vi/van-dong-vien/pablo-tellez", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/pablo-tellez", "/vi/van-dong-vien/pablo-tellez") },
    { loc: "/players/jade-kawamoto", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jade-kawamoto", "/vi/van-dong-vien/jade-kawamoto") },
    { loc: "/vi/van-dong-vien/jade-kawamoto", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jade-kawamoto", "/vi/van-dong-vien/jade-kawamoto") },
    { loc: "/players/jackie-kawamoto", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jackie-kawamoto", "/vi/van-dong-vien/jackie-kawamoto") },
    { loc: "/vi/van-dong-vien/jackie-kawamoto", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jackie-kawamoto", "/vi/van-dong-vien/jackie-kawamoto") },
    { loc: "/players/nicolas-acevedo", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/nicolas-acevedo", "/vi/van-dong-vien/nicolas-acevedo") },
    { loc: "/vi/van-dong-vien/nicolas-acevedo", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/nicolas-acevedo", "/vi/van-dong-vien/nicolas-acevedo") },
    { loc: "/players/luc-pham", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/luc-pham", "/vi/van-dong-vien/luc-pham") },
    { loc: "/vi/van-dong-vien/luc-pham", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/luc-pham", "/vi/van-dong-vien/luc-pham") },
    { loc: "/players/genie-bouchard", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/genie-bouchard", "/vi/van-dong-vien/genie-bouchard") },
    { loc: "/vi/van-dong-vien/genie-bouchard", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/genie-bouchard", "/vi/van-dong-vien/genie-bouchard") },
    { loc: "/players/isabella-dunlap", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/isabella-dunlap", "/vi/van-dong-vien/isabella-dunlap") },
    { loc: "/vi/van-dong-vien/isabella-dunlap", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/isabella-dunlap", "/vi/van-dong-vien/isabella-dunlap") },
    { loc: "/players/joey-wild", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/joey-wild", "/vi/van-dong-vien/joey-wild") },
    { loc: "/vi/van-dong-vien/joey-wild", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/joey-wild", "/vi/van-dong-vien/joey-wild") },
    { loc: "/players/cailyn-campbell", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/cailyn-campbell", "/vi/van-dong-vien/cailyn-campbell") },
    { loc: "/vi/van-dong-vien/cailyn-campbell", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/cailyn-campbell", "/vi/van-dong-vien/cailyn-campbell") },
    { loc: "/players/julian-arnold", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/julian-arnold", "/vi/van-dong-vien/julian-arnold") },
    { loc: "/vi/van-dong-vien/julian-arnold", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/julian-arnold", "/vi/van-dong-vien/julian-arnold") },
    { loc: "/players/will-howells", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/will-howells", "/vi/van-dong-vien/will-howells") },
    { loc: "/vi/van-dong-vien/will-howells", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/will-howells", "/vi/van-dong-vien/will-howells") },
    { loc: "/players/liz-truluck", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/liz-truluck", "/vi/van-dong-vien/liz-truluck") },
    { loc: "/vi/van-dong-vien/liz-truluck", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/liz-truluck", "/vi/van-dong-vien/liz-truluck") },
    { loc: "/players/etta-tuionetoa", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/etta-tuionetoa", "/vi/van-dong-vien/etta-tuionetoa") },
    { loc: "/vi/van-dong-vien/etta-tuionetoa", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/etta-tuionetoa", "/vi/van-dong-vien/etta-tuionetoa") },
    { loc: "/players/blaine-hovenier", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/blaine-hovenier", "/vi/van-dong-vien/blaine-hovenier") },
    { loc: "/vi/van-dong-vien/blaine-hovenier", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/blaine-hovenier", "/vi/van-dong-vien/blaine-hovenier") },
    { loc: "/players/max-freeman", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/max-freeman", "/vi/van-dong-vien/max-freeman") },
    { loc: "/vi/van-dong-vien/max-freeman", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/max-freeman", "/vi/van-dong-vien/max-freeman") },
    { loc: "/players/trang-huynh", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/trang-huynh", "/vi/van-dong-vien/trang-huynh") },
    { loc: "/vi/van-dong-vien/trang-huynh", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/trang-huynh", "/vi/van-dong-vien/trang-huynh") },
    { loc: "/players/anouar-braham", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/anouar-braham", "/vi/van-dong-vien/anouar-braham") },
    { loc: "/vi/van-dong-vien/anouar-braham", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/anouar-braham", "/vi/van-dong-vien/anouar-braham") },
    { loc: "/players/harrison-brown", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/harrison-brown", "/vi/van-dong-vien/harrison-brown") },
    { loc: "/vi/van-dong-vien/harrison-brown", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/harrison-brown", "/vi/van-dong-vien/harrison-brown") },
    { loc: "/players/mihae-kwon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/mihae-kwon", "/vi/van-dong-vien/mihae-kwon") },
    { loc: "/vi/van-dong-vien/mihae-kwon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/mihae-kwon", "/vi/van-dong-vien/mihae-kwon") },
    { loc: "/players/lauren-stratman", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lauren-stratman", "/vi/van-dong-vien/lauren-stratman") },
    { loc: "/vi/van-dong-vien/lauren-stratman", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lauren-stratman", "/vi/van-dong-vien/lauren-stratman") },
    { loc: "/players/allyce-jones", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/allyce-jones", "/vi/van-dong-vien/allyce-jones") },
    { loc: "/vi/van-dong-vien/allyce-jones", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/allyce-jones", "/vi/van-dong-vien/allyce-jones") },
    { loc: "/players/lindsey-newman", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lindsey-newman", "/vi/van-dong-vien/lindsey-newman") },
    { loc: "/vi/van-dong-vien/lindsey-newman", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lindsey-newman", "/vi/van-dong-vien/lindsey-newman") },
    { loc: "/players/tyler-loong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/tyler-loong", "/vi/van-dong-vien/tyler-loong") },
    { loc: "/vi/van-dong-vien/tyler-loong", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/tyler-loong", "/vi/van-dong-vien/tyler-loong") },
    { loc: "/players/rafael-lenhard", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/rafael-lenhard", "/vi/van-dong-vien/rafael-lenhard") },
    { loc: "/vi/van-dong-vien/rafael-lenhard", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/rafael-lenhard", "/vi/van-dong-vien/rafael-lenhard") },
    { loc: "/players/george-wall", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/george-wall", "/vi/van-dong-vien/george-wall") },
    { loc: "/vi/van-dong-vien/george-wall", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/george-wall", "/vi/van-dong-vien/george-wall") },
    { loc: "/players/nok-yiu-tang", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/nok-yiu-tang", "/vi/van-dong-vien/nok-yiu-tang") },
    { loc: "/vi/van-dong-vien/nok-yiu-tang", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/nok-yiu-tang", "/vi/van-dong-vien/nok-yiu-tang") },
    { loc: "/players/aiko-yoshitomi", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/aiko-yoshitomi", "/vi/van-dong-vien/aiko-yoshitomi") },
    { loc: "/vi/van-dong-vien/aiko-yoshitomi", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/aiko-yoshitomi", "/vi/van-dong-vien/aiko-yoshitomi") },
    { loc: "/players/kei-sawaki", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/kei-sawaki", "/vi/van-dong-vien/kei-sawaki") },
    { loc: "/vi/van-dong-vien/kei-sawaki", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/kei-sawaki", "/vi/van-dong-vien/kei-sawaki") },
    { loc: "/players/yu-chieh-hsieh", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/yu-chieh-hsieh", "/vi/van-dong-vien/yu-chieh-hsieh") },
    { loc: "/vi/van-dong-vien/yu-chieh-hsieh", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/yu-chieh-hsieh", "/vi/van-dong-vien/yu-chieh-hsieh") },
    { loc: "/players/lucas-pascoe", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lucas-pascoe", "/vi/van-dong-vien/lucas-pascoe") },
    { loc: "/vi/van-dong-vien/lucas-pascoe", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lucas-pascoe", "/vi/van-dong-vien/lucas-pascoe") },
    { loc: "/players/wyatt-stone", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/wyatt-stone", "/vi/van-dong-vien/wyatt-stone") },
    { loc: "/vi/van-dong-vien/wyatt-stone", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/wyatt-stone", "/vi/van-dong-vien/wyatt-stone") },
    { loc: "/players/michael-loyd", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/michael-loyd", "/vi/van-dong-vien/michael-loyd") },
    { loc: "/vi/van-dong-vien/michael-loyd", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/michael-loyd", "/vi/van-dong-vien/michael-loyd") },
    { loc: "/players/mitchell-hargreaves", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/mitchell-hargreaves", "/vi/van-dong-vien/mitchell-hargreaves") },
    { loc: "/vi/van-dong-vien/mitchell-hargreaves", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/mitchell-hargreaves", "/vi/van-dong-vien/mitchell-hargreaves") },
    { loc: "/players/camden-chaffin", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/camden-chaffin", "/vi/van-dong-vien/camden-chaffin") },
    { loc: "/vi/van-dong-vien/camden-chaffin", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/camden-chaffin", "/vi/van-dong-vien/camden-chaffin") },
    { loc: "/players/xiao-yi-wang-beckvall", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/xiao-yi-wang-beckvall", "/vi/van-dong-vien/xiao-yi-wang-beckvall") },
    { loc: "/vi/van-dong-vien/xiao-yi-wang-beckvall", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/xiao-yi-wang-beckvall", "/vi/van-dong-vien/xiao-yi-wang-beckvall") },
    { loc: "/players/zoey-weil", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/zoey-weil", "/vi/van-dong-vien/zoey-weil") },
    { loc: "/vi/van-dong-vien/zoey-weil", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/zoey-weil", "/vi/van-dong-vien/zoey-weil") },
    { loc: "/players/jalina-ingram", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jalina-ingram", "/vi/van-dong-vien/jalina-ingram") },
    { loc: "/vi/van-dong-vien/jalina-ingram", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jalina-ingram", "/vi/van-dong-vien/jalina-ingram") },
    { loc: "/players/hsiang-wen-huang", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/hsiang-wen-huang", "/vi/van-dong-vien/hsiang-wen-huang") },
    { loc: "/vi/van-dong-vien/hsiang-wen-huang", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/hsiang-wen-huang", "/vi/van-dong-vien/hsiang-wen-huang") },
    { loc: "/players/christa-gecheva", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/christa-gecheva", "/vi/van-dong-vien/christa-gecheva") },
    { loc: "/vi/van-dong-vien/christa-gecheva", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/christa-gecheva", "/vi/van-dong-vien/christa-gecheva") },
    { loc: "/players/genie-erokhina", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/genie-erokhina", "/vi/van-dong-vien/genie-erokhina") },
    { loc: "/vi/van-dong-vien/genie-erokhina", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/genie-erokhina", "/vi/van-dong-vien/genie-erokhina") },
    { loc: "/players/will-mackinnon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/will-mackinnon", "/vi/van-dong-vien/will-mackinnon") },
    { loc: "/vi/van-dong-vien/will-mackinnon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/will-mackinnon", "/vi/van-dong-vien/will-mackinnon") },
    { loc: "/players/mohaned-alhouni", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/mohaned-alhouni", "/vi/van-dong-vien/mohaned-alhouni") },
    { loc: "/vi/van-dong-vien/mohaned-alhouni", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/mohaned-alhouni", "/vi/van-dong-vien/mohaned-alhouni") },
    { loc: "/players/jamie-haas", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jamie-haas", "/vi/van-dong-vien/jamie-haas") },
    { loc: "/vi/van-dong-vien/jamie-haas", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jamie-haas", "/vi/van-dong-vien/jamie-haas") },
    { loc: "/players/mya-bui", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/mya-bui", "/vi/van-dong-vien/mya-bui") },
    { loc: "/vi/van-dong-vien/mya-bui", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/mya-bui", "/vi/van-dong-vien/mya-bui") },
    { loc: "/players/adam-harvey", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/adam-harvey", "/vi/van-dong-vien/adam-harvey") },
    { loc: "/vi/van-dong-vien/adam-harvey", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/adam-harvey", "/vi/van-dong-vien/adam-harvey") },
    { loc: "/players/alex-walker", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/alex-walker", "/vi/van-dong-vien/alex-walker") },
    { loc: "/vi/van-dong-vien/alex-walker", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/alex-walker", "/vi/van-dong-vien/alex-walker") },
    { loc: "/players/lina-padegimaite", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lina-padegimaite", "/vi/van-dong-vien/lina-padegimaite") },
    { loc: "/vi/van-dong-vien/lina-padegimaite", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/lina-padegimaite", "/vi/van-dong-vien/lina-padegimaite") },
    { loc: "/players/carlota-trevino", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/carlota-trevino", "/vi/van-dong-vien/carlota-trevino") },
    { loc: "/vi/van-dong-vien/carlota-trevino", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/carlota-trevino", "/vi/van-dong-vien/carlota-trevino") },
    { loc: "/players/rafa-hewett", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/rafa-hewett", "/vi/van-dong-vien/rafa-hewett") },
    { loc: "/vi/van-dong-vien/rafa-hewett", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/rafa-hewett", "/vi/van-dong-vien/rafa-hewett") },
    { loc: "/players/angie-walker", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/angie-walker", "/vi/van-dong-vien/angie-walker") },
    { loc: "/vi/van-dong-vien/angie-walker", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/angie-walker", "/vi/van-dong-vien/angie-walker") },
    { loc: "/players/hannah-blatt", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/hannah-blatt", "/vi/van-dong-vien/hannah-blatt") },
    { loc: "/vi/van-dong-vien/hannah-blatt", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/hannah-blatt", "/vi/van-dong-vien/hannah-blatt") },
    { loc: "/players/james-delgado", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/james-delgado", "/vi/van-dong-vien/james-delgado") },
    { loc: "/vi/van-dong-vien/james-delgado", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/james-delgado", "/vi/van-dong-vien/james-delgado") },
    { loc: "/players/elliott-schupp", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/elliott-schupp", "/vi/van-dong-vien/elliott-schupp") },
    { loc: "/vi/van-dong-vien/elliott-schupp", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/elliott-schupp", "/vi/van-dong-vien/elliott-schupp") },
    { loc: "/players/clayton-powell", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/clayton-powell", "/vi/van-dong-vien/clayton-powell") },
    { loc: "/vi/van-dong-vien/clayton-powell", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/clayton-powell", "/vi/van-dong-vien/clayton-powell") },
    { loc: "/players/elsie-hendershot", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/elsie-hendershot", "/vi/van-dong-vien/elsie-hendershot") },
    { loc: "/vi/van-dong-vien/elsie-hendershot", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/elsie-hendershot", "/vi/van-dong-vien/elsie-hendershot") },
    { loc: "/players/vanshik-kapadia", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/vanshik-kapadia", "/vi/van-dong-vien/vanshik-kapadia") },
    { loc: "/vi/van-dong-vien/vanshik-kapadia", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/vanshik-kapadia", "/vi/van-dong-vien/vanshik-kapadia") },
    { loc: "/players/nicola-schoeman", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/nicola-schoeman", "/vi/van-dong-vien/nicola-schoeman") },
    { loc: "/vi/van-dong-vien/nicola-schoeman", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/nicola-schoeman", "/vi/van-dong-vien/nicola-schoeman") },
    { loc: "/players/jay-devilliers", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jay-devilliers", "/vi/van-dong-vien/jay-devilliers") },
    { loc: "/vi/van-dong-vien/jay-devilliers", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jay-devilliers", "/vi/van-dong-vien/jay-devilliers") },
    { loc: "/players/megan-fudge", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/megan-fudge", "/vi/van-dong-vien/megan-fudge") },
    { loc: "/players/christopher-crouch", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/christopher-crouch", "/vi/van-dong-vien/christopher-crouch") },
    { loc: "/vi/van-dong-vien/christopher-crouch", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/christopher-crouch", "/vi/van-dong-vien/christopher-crouch") },
    { loc: "/players/victoria-dimuzio", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/victoria-dimuzio", "/vi/van-dong-vien/victoria-dimuzio") },
    { loc: "/vi/van-dong-vien/victoria-dimuzio", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/victoria-dimuzio", "/vi/van-dong-vien/victoria-dimuzio") },
    { loc: "/players/eduardo-santini-ayon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/eduardo-santini-ayon", "/vi/van-dong-vien/eduardo-santini-ayon") },
    { loc: "/vi/van-dong-vien/eduardo-santini-ayon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/eduardo-santini-ayon", "/vi/van-dong-vien/eduardo-santini-ayon") },
    { loc: "/players/marcela-aguila-ampon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/marcela-aguila-ampon", "/vi/van-dong-vien/marcela-aguila-ampon") },
    { loc: "/vi/van-dong-vien/marcela-aguila-ampon", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/marcela-aguila-ampon", "/vi/van-dong-vien/marcela-aguila-ampon") },
    { loc: "/players/braden-jacobson", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/braden-jacobson", "/vi/van-dong-vien/braden-jacobson") },
    { loc: "/vi/van-dong-vien/braden-jacobson", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/braden-jacobson", "/vi/van-dong-vien/braden-jacobson") },
    { loc: "/players/naomi-nguyen", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/naomi-nguyen", "/vi/van-dong-vien/naomi-nguyen") },
    { loc: "/vi/van-dong-vien/naomi-nguyen", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/naomi-nguyen", "/vi/van-dong-vien/naomi-nguyen") },
    { loc: "/players/joel-poland", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/joel-poland", "/vi/van-dong-vien/joel-poland") },
    { loc: "/vi/van-dong-vien/joel-poland", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/joel-poland", "/vi/van-dong-vien/joel-poland") },
    { loc: "/players/selina-turulja", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/selina-turulja", "/vi/van-dong-vien/selina-turulja") },
    { loc: "/vi/van-dong-vien/selina-turulja", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/selina-turulja", "/vi/van-dong-vien/selina-turulja") },
    { loc: "/players/wil-shaffer", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/wil-shaffer", "/vi/van-dong-vien/wil-shaffer") },
    { loc: "/vi/van-dong-vien/wil-shaffer", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/wil-shaffer", "/vi/van-dong-vien/wil-shaffer") },
    { loc: "/players/ashley-griffith", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ashley-griffith", "/vi/van-dong-vien/ashley-griffith") },
    { loc: "/players/nasa-hatakeyama", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/nasa-hatakeyama", "/vi/van-dong-vien/nasa-hatakeyama") },
    { loc: "/vi/van-dong-vien/nasa-hatakeyama", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/nasa-hatakeyama", "/vi/van-dong-vien/nasa-hatakeyama") },
    { loc: "/players/jade-rau", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jade-rau", "/vi/van-dong-vien/jade-rau") },
    { loc: "/vi/van-dong-vien/jade-rau", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/jade-rau", "/vi/van-dong-vien/jade-rau") },
    { loc: "/players/donald-young", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/donald-young", "/vi/van-dong-vien/donald-young") },
    { loc: "/vi/van-dong-vien/donald-young", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/donald-young", "/vi/van-dong-vien/donald-young") },
    { loc: "/players/olivia-mcmillan", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/olivia-mcmillan", "/vi/van-dong-vien/olivia-mcmillan") },
    { loc: "/vi/van-dong-vien/olivia-mcmillan", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/olivia-mcmillan", "/vi/van-dong-vien/olivia-mcmillan") },
    { loc: "/players/ava-cavataio", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ava-cavataio", "/vi/van-dong-vien/ava-cavataio") },
    { loc: "/vi/van-dong-vien/ava-cavataio", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ava-cavataio", "/vi/van-dong-vien/ava-cavataio") },
    { loc: "/players/luca-mack", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/luca-mack", "/vi/van-dong-vien/luca-mack") },
    { loc: "/vi/van-dong-vien/luca-mack", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/luca-mack", "/vi/van-dong-vien/luca-mack") },
    { loc: "/players/samantha-parker", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/samantha-parker", "/vi/van-dong-vien/samantha-parker") },
    { loc: "/vi/van-dong-vien/samantha-parker", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/samantha-parker", "/vi/van-dong-vien/samantha-parker") },
    { loc: "/players/matthew-barlow", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/matthew-barlow", "/vi/van-dong-vien/matthew-barlow") },
    { loc: "/vi/van-dong-vien/matthew-barlow", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/matthew-barlow", "/vi/van-dong-vien/matthew-barlow") },
    { loc: "/players/katie-morris", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/katie-morris", "/vi/van-dong-vien/katie-morris") },
    { loc: "/vi/van-dong-vien/katie-morris", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/katie-morris", "/vi/van-dong-vien/katie-morris") },
    { loc: "/players/matt-burkhardt", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/matt-burkhardt", "/vi/van-dong-vien/matt-burkhardt") },
    { loc: "/vi/van-dong-vien/matt-burkhardt", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/matt-burkhardt", "/vi/van-dong-vien/matt-burkhardt") },
    { loc: "/vi/van-dong-vien/ashley-griffith", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/ashley-griffith", "/vi/van-dong-vien/ashley-griffith") },
    { loc: "/vi/van-dong-vien/megan-fudge", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/players/megan-fudge", "/vi/van-dong-vien/megan-fudge") },
    { loc: "/tools/flex-tournament", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/tools/flex-tournament", "/vi/tools/flex-tournament") },
    { loc: "/vi/tools/flex-tournament", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/tools/flex-tournament", "/vi/tools/flex-tournament") },
    { loc: "/tools/doubles-elimination", changefreq: "weekly", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/tools/doubles-elimination", "/vi/tools/doubles-elimination") },
    { loc: "/vi/tools/doubles-elimination", changefreq: "weekly", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/tools/doubles-elimination", "/vi/tools/doubles-elimination") },
    { loc: "/tools/quick-tables", changefreq: "weekly", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/tools/quick-tables", "/vi/tools/quick-tables") },
    { loc: "/vi/tools/quick-tables", changefreq: "weekly", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/tools/quick-tables", "/vi/tools/quick-tables") },
    { loc: "/tools/team-match", changefreq: "weekly", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/tools/team-match", "/vi/tools/team-match") },
    { loc: "/vi/tools/team-match", changefreq: "weekly", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/tools/team-match", "/vi/tools/team-match") },
    { loc: "/authors/cuong-nguyen", changefreq: "monthly", priority: "0.5", lastmod: "2026-09-14", hreflang: bilingual("/authors/cuong-nguyen", "/vi/authors/cuong-nguyen") },
    { loc: "/vi/authors/cuong-nguyen", changefreq: "monthly", priority: "0.5", lastmod: "2026-09-14", hreflang: bilingual("/authors/cuong-nguyen", "/vi/authors/cuong-nguyen") },
    { loc: "/blog", changefreq: "weekly", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/blog", "/vi/blog") },
    { loc: "/vi/blog", changefreq: "weekly", priority: "0.8", lastmod: TODAY, hreflang: bilingual("/blog", "/vi/blog") },
    // SEO-1.1 (2026-05-28) — Sprint A Vietnam DUPR leaderboard SSR
    // shipped a month ago but the URL was never added to the sitemap.
    // Adding now so Google + Bing can discover the unique Vietnam-scope
    // ranking content surfaced by dupr_leaderboard_vietnam RPC.
    { loc: "/rankings", changefreq: "daily", priority: "0.9", lastmod: TODAY, hreflang: bilingual("/rankings", "/vi/rankings") },
    { loc: "/vi/rankings", changefreq: "daily", priority: "0.9", lastmod: TODAY, hreflang: bilingual("/rankings", "/vi/rankings") },
    { loc: "/rankings/ppa-tour", changefreq: "weekly", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/rankings/ppa-tour", "/vi/rankings/ppa-tour") },
    { loc: "/vi/rankings/ppa-tour", changefreq: "weekly", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/rankings/ppa-tour", "/vi/rankings/ppa-tour") },
  { loc: "/rankings/dupr", changefreq: "weekly", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/rankings/dupr", "/vi/rankings/dupr") },
  { loc: "/vi/rankings/dupr", changefreq: "weekly", priority: "0.7", lastmod: TODAY, hreflang: bilingual("/rankings/dupr", "/vi/rankings/dupr") },
    // Court directory hubs: SSR'd by renderVenuesList but never listed in any
    // sitemap (sitemap-venues.xml carries only /san/{slug} + /san/khu-vuc/{city}).
    { loc: "/san", changefreq: "daily", priority: "0.9", lastmod: TODAY, hreflang: bilingual("/san", "/vi/san") },
    { loc: "/vi/san", changefreq: "daily", priority: "0.9", lastmod: TODAY, hreflang: bilingual("/san", "/vi/san") },
    // SEO-1.1 — bracket / tournament tool public landing pages. Each has
    // a dedicated SSR handler (renderToolNewPage) but were never added
    // to the sitemap.
    { loc: "/tools/doubles-elimination/new", changefreq: "weekly", priority: "0.6", lastmod: TODAY, hreflang: bilingual("/tools/doubles-elimination/new", "/vi/tools/doubles-elimination/new") },
    { loc: "/vi/tools/doubles-elimination/new", changefreq: "weekly", priority: "0.6", lastmod: TODAY, hreflang: bilingual("/tools/doubles-elimination/new", "/vi/tools/doubles-elimination/new") },
    { loc: "/tools/flex-tournament/new", changefreq: "weekly", priority: "0.6", lastmod: TODAY, hreflang: bilingual("/tools/flex-tournament/new", "/vi/tools/flex-tournament/new") },
    { loc: "/vi/tools/flex-tournament/new", changefreq: "weekly", priority: "0.6", lastmod: TODAY, hreflang: bilingual("/tools/flex-tournament/new", "/vi/tools/flex-tournament/new") },
    { loc: "/tools/team-match/new", changefreq: "weekly", priority: "0.6", lastmod: TODAY, hreflang: bilingual("/tools/team-match/new", "/vi/tools/team-match/new") },
    { loc: "/vi/tools/team-match/new", changefreq: "weekly", priority: "0.6", lastmod: TODAY, hreflang: bilingual("/tools/team-match/new", "/vi/tools/team-match/new") },
    { loc: "/privacy", changefreq: "monthly", priority: "0.3", lastmod: TODAY, hreflang: bilingual("/privacy", "/vi/privacy") },
    { loc: "/vi/privacy", changefreq: "monthly", priority: "0.3", lastmod: TODAY, hreflang: bilingual("/privacy", "/vi/privacy") },
    { loc: "/about", changefreq: "monthly", priority: "0.4", lastmod: TODAY, hreflang: bilingual("/about", "/vi/about") },
    { loc: "/vi/about", changefreq: "monthly", priority: "0.4", lastmod: TODAY, hreflang: bilingual("/about", "/vi/about") },
    { loc: "/contact", changefreq: "monthly", priority: "0.3", lastmod: TODAY, hreflang: bilingual("/contact", "/vi/contact") },
    { loc: "/vi/contact", changefreq: "monthly", priority: "0.3", lastmod: TODAY, hreflang: bilingual("/contact", "/vi/contact") },
    { loc: "/terms", changefreq: "monthly", priority: "0.3", lastmod: TODAY, hreflang: bilingual("/terms", "/vi/terms") },
    { loc: "/vi/terms", changefreq: "monthly", priority: "0.3", lastmod: TODAY, hreflang: bilingual("/terms", "/vi/terms") },
    { loc: "/advertise", changefreq: "monthly", priority: "0.4", lastmod: TODAY, hreflang: bilingual("/advertise", "/vi/advertise") },
    { loc: "/vi/advertise", changefreq: "monthly", priority: "0.4", lastmod: TODAY, hreflang: bilingual("/advertise", "/vi/advertise") },
    // /rss.xml is deliberately NOT here. It is an RSS feed, not a page: the
    // 2026-08-25 audit found it was the only crawled URL on the site with no
    // <title>, no canonical, no H1 and no meta description, because there is
    // nothing there to have them. A sitemap lists indexable pages; the feed is
    // discovered through <link rel="alternate" type="application/rss+xml">.
  ];

  // Build EN blog post entries with optional bilingual hreflang
  const enToViSlug = new Map<string, string>();
  try {
    const supabase = createSupabaseClient(context.env);
    // CAP-01 (2026-08-25) — paged. This query had no .limit() at all, which
    // does not mean "no cap": PostgREST applies max-rows = 1000 by default and
    // reports nothing. The consequence here is quieter than a missing URL —
    // the EN entries would still be emitted, just stripped of their VI
    // hreflang, so EN and VI would compete instead of pairing. 66 rows today.
    // `slug` is the unique tie breaker.
    const viPosts = await fetchAllRows<{ slug: string; alternate_en_slug: string | null }>(
      (from, to) =>
        supabase
          .from("vi_blog_posts")
          .select("slug, alternate_en_slug")
          .eq("status", "published")
          .order("published_at", { ascending: false })
          .order("slug", { ascending: true })
          .range(from, to),
    );
    for (const p of viPosts) {
      if (p.alternate_en_slug) enToViSlug.set(p.alternate_en_slug, p.slug);
    }
  } catch (err) {
    console.error("sitemap-static: vi_blog_posts lookup failed:", err);
  }

  const staticEntries = STATIC_URLS.map((u) =>
    buildUrlEntry({ loc: `${siteUrl}${u.loc}`, lastmod: u.lastmod, changefreq: u.changefreq, priority: u.priority, hreflang: u.hreflang }),
  );

  const enBlogEntries = EN_BLOG_ENTRIES.map(({ slug, lastmod }) => {
    const viSlug = enToViSlug.get(slug);
    const hreflang = viSlug
      ? bilingual(`/blog/${slug}`, `/vi/blog/${viSlug}`)
      : enOnly(`/blog/${slug}`);
    // lastmod is the post's own updatedDate/publishedDate, never TODAY — see
    // the note on EN_BLOG_ENTRIES. These 58 URLs carried no lastmod at all.
    return buildUrlEntry({ loc: `${siteUrl}/blog/${slug}`, lastmod, changefreq: "monthly", priority: "0.7", hreflang });
  });

  const xml = wrapUrlset([...staticEntries, ...enBlogEntries]);
  return new Response(xml, { status: 200, headers: SITEMAP_CACHE_HEADERS });
};
