/**
 * SSR render handlers — tools hub + per-tool marketing/new pages.
 * SEO-04 — split from index.ts, code moved verbatim.
 */

import { buildHtml, htmlResponse } from "../html";
import { bilingualHreflang, escapeHtml } from "../utils";
import {
  TOOLS_HUB_META,
  TOOLS_FAQ_EN,
  TOOLS_FAQ_VI,
  TOOLS_HOWTO_EN,
  TOOLS_HOWTO_VI,
  TOOLS_HOWTO_META,
} from "../../../src/content/tools/hub-copy";
import {
  CREATE_BY_CHAT_COPY,
  CREATE_BY_CHAT_PATHS,
} from "../../../src/content/tools/create-by-chat-copy";
import {
  ROUND_ROBIN_COPY,
  ROUND_ROBIN_PATH,
} from "../../../src/content/tools/round-robin-copy";
import { renderNoindexShell } from "./static-pages";

// ─── Tools hub ─────────────────────────────���──────────────

// FAQ + how-to copy now lives in src/content/tools/hub-copy.ts so the SSR
// JSON-LD, the SSR body and the React page (ToolsHubFaqSection) cannot drift
// apart. Pages Functions import from src/ directly — same pattern as
// pro-calendar-2026.ts and blog-meta.ts.

export function renderTools(siteUrl: string, _rawPath = "/tools", lang: "en" | "vi" = "en"): Response {
  const isVi = lang === "vi";
  const canonical = isVi ? `${siteUrl}/vi/tools` : `${siteUrl}/tools`;
  // VI SEO (2026-07-13) — /vi/tools previously served the ENGLISH title/meta/
  // body (only the organizer-guide links switched), and NEITHER /tools nor
  // /vi/tools emitted hreflang. GSC 7d: all /tools queries are English while
  // the audience is ~95% VN — the Vietnamese keyword space ("tạo bảng đấu
  // pickleball", "chia cặp vòng tròn", "phần mềm quản lý giải pickleball")
  // has no entrenched competitor. Full VI variant below + reciprocal
  // hreflang en/vi/x-default on both URLs (sitemap-static already declares
  // the /tools ↔ /vi/tools pair; page-level tags now match it).
  return htmlResponse(buildHtml({
    title: TOOLS_HUB_META[lang].title,
    description: TOOLS_HUB_META[lang].description,
    url: canonical,
    siteUrl,
    extraMeta: bilingualHreflang(`${siteUrl}/tools`, `${siteUrl}/vi/tools`),
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "@id": `${canonical}#app`,
          name: isVi
            ? "Bracket Lab — Công cụ tạo bảng đấu pickleball miễn phí"
            : "Bracket Lab — Free Pickleball Tournament Bracket Generator",
          url: canonical,
          inLanguage: lang,
          applicationCategory: "SportsApplication",
          operatingSystem: "Web",
          browserRequirements: "Requires JavaScript. Requires HTML5.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          description: isVi
            ? "Công cụ tạo bảng đấu pickleball miễn phí — vòng tròn tính điểm, loại trực tiếp đơn và đôi, đấu đồng đội MLP, định dạng linh hoạt. Chấm điểm trực tiếp, bảng điểm chia sẻ được. Đăng nhập để tạo giải."
            : "Free pickleball tournament bracket generator — round robin, single and double elimination, MLP team match, flex format. Live scoring, shareable scoreboard. Account required to create.",
          // Note: aggregateRating intentionally omitted. Google Rich Results
          // requires verified user reviews; previous fake "4.8 / 120 reviews"
          // value (removed 2026-04-28) was non-compliant. Re-add only when we
          // ship real review collection.
        },
        {
          "@type": "ItemList",
          "@id": `${canonical}#formats`,
          itemListElement: isVi
            ? [
              { "@type": "ListItem", position: 1, name: "Bảng đấu nhanh (Vòng tròn tính điểm)", url: `${siteUrl}/vi/tools/quick-tables` },
              { "@type": "ListItem", position: 2, name: "Loại trực tiếp Đôi", url: `${siteUrl}/vi/tools/doubles-elimination` },
              { "@type": "ListItem", position: 3, name: "Giải Linh hoạt", url: `${siteUrl}/vi/tools/flex-tournament` },
              { "@type": "ListItem", position: 4, name: "Đấu đồng đội (Định dạng MLP)", url: `${siteUrl}/vi/tools/team-match` },
            ]
            : [
              { "@type": "ListItem", position: 1, name: "Quick Tables (Round Robin)", url: `${siteUrl}/tools/quick-tables` },
              { "@type": "ListItem", position: 2, name: "Doubles Elimination Bracket", url: `${siteUrl}/tools/doubles-elimination` },
              { "@type": "ListItem", position: 3, name: "Flex Tournament", url: `${siteUrl}/tools/flex-tournament` },
              { "@type": "ListItem", position: 4, name: "Team Match (MLP Format)", url: `${siteUrl}/tools/team-match` },
              { "@type": "ListItem", position: 5, name: "Round Robin Generator", url: `${siteUrl}/tools/round-robin` },
            ],
        },
        // FAQPage — every Q&A below is also rendered in bodyContent (and in
        // ToolsSeoContent.tsx for human visitors), which Google requires:
        // FAQ markup must match answers visible on the page.
        {
          "@type": "FAQPage",
          "@id": `${canonical}#faq`,
          mainEntity: (isVi ? TOOLS_FAQ_VI : TOOLS_FAQ_EN).map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
        // HowTo — SEO-GUARD-01 (2026-08-19). /tools ranked on "pickleball
        // bracket generator" (GSC pos 12.2) but held no procedural content and
        // slid to 19 while losing all 16 of its weekly clicks. Every step below
        // is also rendered as a visible <ol> in bodyContent and by
        // ToolsHubFaqSection for human visitors — HowTo markup describing steps
        // the page does not show is a structured-data policy violation.
        {
          "@type": "HowTo",
          "@id": `${canonical}#howto`,
          name: TOOLS_HOWTO_META[lang].name,
          description: TOOLS_HOWTO_META[lang].description,
          totalTime: TOOLS_HOWTO_META[lang].totalTime,
          inLanguage: lang,
          // The tool is free, so an explicit zero-cost estimate is honest and
          // lets Google render the "free" qualifier.
          estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
          supply: [],
          tool: [
            {
              "@type": "HowToTool",
              name: isVi ? "Bracket Lab của ThePickleHub" : "ThePickleHub Bracket Lab",
            },
          ],
          step: (isVi ? TOOLS_HOWTO_VI : TOOLS_HOWTO_EN).map(([name, text], i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name,
            text,
            url: `${canonical}#step-${i + 1}`,
          })),
        },
      ],
    },
    // Bot-visible body — the full /tools hub copy (2026-11-29 refresh):
    // hero, definition (with the Bracket Lab pillar copy merged in as its
    // closing paragraph, per the round-3 editorial decision), formats,
    // round robin / single elimination / double elimination sections, chat,
    // how-to, FAQ and organizer guides. The hero paragraph and the
    // definition section are mirrored in src/pages/Tools.tsx for human
    // visitors; the FAQ and how-to come from hub-copy.ts so they cannot
    // drift. Keep the EN text in sync with the approved draft if it changes.
    // H2 (not H1) here — buildHtml already emits <h1>${title}</h1>
    // at the top of <main>; a second H1 in bodyContent caused Ahrefs
    // Site Audit to flag /tools + /vi/tools as "Multiple H1 tags".
    bodyContent: isVi
      ? `<h2>60 giây để có bảng đấu pickleball.</h2>
<p>Trình tạo bảng đấu pickleball miễn phí — chia cặp vòng tròn tính điểm (round robin), loại trực tiếp đơn và đôi, đấu đồng đội kiểu MLP, và định dạng linh hoạt. Chấm điểm trực tiếp trên điện thoại, link bảng điểm chia sẻ được, bracket in được. Đăng nhập để tạo và quản lý giải. Xem bảng đấu công khai không cần tài khoản.</p>
<h2>Các định dạng giải đấu</h2>
<ul>
  <li><a href="${siteUrl}/vi/tools/quick-tables">Bảng đấu nhanh – Vòng tròn tính điểm &amp; Loại trực tiếp đơn</a></li>
  <li><a href="${siteUrl}/vi/tools/team-match">Đấu đồng đội – Định dạng MLP</a></li>
  <li><a href="${siteUrl}/vi/tools/doubles-elimination">Loại trực tiếp Đôi</a></li>
  <li><a href="${siteUrl}/vi/tools/flex-tournament">Giải Linh hoạt – Luật tùy chỉnh</a></li>
</ul>
<h2>Tạo cả giải chỉ bằng chat</h2>
<p>Công cụ tạo giải bằng chat AI đầu tiên dành riêng cho pickleball. Dán danh sách từ Zalo hoặc gửi ảnh danh sách - AI đọc tên, dựng bản nháp chia bảng và tạo bảng đấu trong khoảng 60 giây, kể cả thể thức đồng đội MLP. <a href="${siteUrl}/vi/tools/tao-giai-bang-chat">tạo giải bằng chat AI</a></p>
<h2>Phần mềm quản lý giải pickleball — Bracket Lab làm gì</h2>
<p>Bracket Lab là công cụ tạo bảng đấu và quản lý giải pickleball miễn phí, dành cho câu lạc bộ, người tổ chức giải cuối tuần và các sự kiện chuyên nghiệp tại Việt Nam và châu Á. Chọn định dạng — vòng tròn tính điểm, loại trực tiếp đơn, loại trực tiếp đôi, đấu đồng đội MLP, hay giải linh hoạt tùy chỉnh — công cụ sẽ tự chia cặp, dựng bảng đấu, xếp lịch trận, xoay sân và theo dõi tỉ số trực tiếp. Chia sẻ một link duy nhất cho người chơi và khán giả; cần thì in bracket treo tường.</p>
<p>Đăng nhập để tạo giải; xem bảng đấu công khai không cần tài khoản. Không cần tải về. Không có kiểu dùng thử 14 ngày rồi thành gói $99/tháng. Xây dựng và duy trì bởi <a href="${siteUrl}/vi">ThePickleHub</a>, nền tảng pickleball song ngữ Việt-Anh đưa tin PPA Tour Asia, MLP và các giải pro khu vực.</p>
<h2 id="cach-tao">${TOOLS_HOWTO_META.vi.heading}</h2>
<p>${TOOLS_HOWTO_META.vi.description}</p>
<ol>
${TOOLS_HOWTO_VI.map(([name, text], i) => `  <li id="step-${i + 1}"><strong>${name}.</strong> ${text}</li>`).join("\n")}
</ol>
<h2>${TOOLS_HOWTO_META.vi.faqHeading}</h2>
${TOOLS_FAQ_VI.map(([q, a]) => `<p><strong>${q}</strong> ${a}</p>`).join("\n")}
<h2>Hướng dẫn cho ban tổ chức</h2>
<ul>
  <li><a href="${siteUrl}/vi/blog/du-toan-ngan-sach-giai-pickleball">Tổ chức giải pickleball tốn bao nhiêu? Dự toán chi tiết + file mẫu miễn phí</a></li>
  <li><a href="${siteUrl}/vi/blog/huong-dan-to-chuc-giai">Hướng dẫn tổ chức giải pickleball từ A-Z</a></li>
  <li><a href="${siteUrl}/vi/blog/lich-giai-pickleball-viet-nam-2026">Lịch giải pickleball Việt Nam 2026</a></li>
</ul>`
      : `<h2>60 seconds to a pickleball bracket.</h2>
<p>Bracket Lab is a free pickleball bracket generator. Pick a format - round robin, single elimination, double elimination, MLP team match or flex - enter your players, and the tool builds the bracket, the match schedule and the scorecards for you. There is nothing to download and nothing to install, and anyone can open a public bracket and follow the scores without an account.</p>
<p>Short on time? Paste a player list into the chat builder and the whole tournament - groups, bracket and match order - is drafted in about 60 seconds, ready to play. A free account is only needed when you want to create, save and manage your own tournament; viewing is open to everyone.</p>
<h2>What is a pickleball bracket generator?</h2>
<p>A pickleball bracket generator is a tool that turns a list of players or teams into a ready-to-play tournament draw. Instead of working out pairings by hand, the generator seeds the field, places byes when the numbers do not fill a bracket, builds the match schedule and updates the standings as scores come in. On ThePickleHub, that generator is Bracket Lab: the same tool that creates the draw also hosts it on one live link, so players check fixtures, live scores and results on their phones while the event is running, and the draw connects to the wider results and court ecosystem on the platform. If your player list is ready, start with <a href="#quick-tables-card">Quick Tables</a> and your first bracket is about a minute away.</p>
<p>Bracket Lab is the free tournament bracket generator behind the tools on this page, built for clubs, weekend organizers and pro events across Asia. Pick a format - round robin, single elimination, double elimination, MLP team match or a flex workspace where you add matches by hand or generate a round robin inside the bracket - and it builds the bracket, schedules the matches and tracks live scores on one shareable link. Create and manage your tournaments with a free account; spectators can view public brackets without signing in.</p>
<h2>Tournament formats</h2>
<ul>
  <li id="quick-tables-card"><a href="${siteUrl}/tools/quick-tables">Quick Tables – Round Robin &amp; Single Elimination</a></li>
  <li><a href="${siteUrl}/tools/team-match">Team Match – MLP Format</a></li>
  <li><a href="${siteUrl}/tools/doubles-elimination">Doubles Elimination Bracket</a></li>
  <li><a href="${siteUrl}/tools/flex-tournament">Flex Tournament</a></li>
  <li><a href="${siteUrl}/tools/round-robin">Round Robin Generator</a></li>
</ul>
<h2>Round robin schedule generator for club play</h2>
<p>Most club events are round robin, so that is what Quick Tables is tuned for. Quick Tables takes from 2 to 200 players. Enter your players or teams, choose a group size, and the generator pairs everyone against everyone else in their group and keeps live standings with point differential as the tiebreaker. For group play the tool suggests 2, 3, 4, 6 or 8 groups of 3 to 6 players, which covers fields up to 48 players; bigger fields move into a large playoff format instead. Add a skill rating or DUPR score next to a name and the groups are seeded snake-style, so the strongest players are spread across groups instead of stacked in one, and declared teammates are kept out of the same group. The schedule gives every player at most one match per round and orders the matches to avoid anyone playing three in a row where the draw allows it, though back-to-back matches can still happen at busy events. For the format in full - worked examples for 8 to 24 players, the three round robin variants and the FAQ - open the <a href="${siteUrl}/tools/round-robin">pickleball round robin generator</a>.</p>
<h3>How many matches is a round robin?</h3>
<p>The math is n x (n - 1) / 2, where n is the number of players or teams in the group. A group of 6 plays 15 matches; a group of 8 plays 28. Splitting a big field into groups cuts the total fast: 32 players in one group would need 496 matches, while four groups of 8 need 28 matches each. Quick Tables runs these numbers for you and estimates the court time before the first match starts.</p>
<h2>Single elimination bracket generator</h2>
<p>Pick single elimination when your event needs a clear winner fast: one loss and a team is out. In Bracket Lab, you enter the field, set the seeds, and the tool builds the seeded bracket, places byes automatically when the field is not a power of two, and orders the rounds for you. Scores entered on the day flow straight into the same live bracket, so the draw on the venue wall and the draw on everyone's phone never drift apart. This page is about the tool itself; for the full walkthrough on seeding and running a knockout draw, see the organizer guides below.</p>
<h3>Worked examples by team count: 8, 12, 16, 24 and 32 teams</h3>
<p>The table below is worked out for one round robin group and for a standard seeded single elimination bracket. In single elimination, byes go to the top seeds.</p>
<table>
<thead><tr><th>Teams</th><th>Round robin, one group (matches)</th><th>Single elimination (matches)</th><th>Rounds</th><th>Byes</th></tr></thead>
<tbody>
<tr><td>8</td><td>28</td><td>7</td><td>3</td><td>0</td></tr>
<tr><td>12</td><td>66</td><td>11</td><td>4</td><td>4</td></tr>
<tr><td>16</td><td>120</td><td>15</td><td>4</td><td>0</td></tr>
<tr><td>24</td><td>276</td><td>23</td><td>5</td><td>8</td></tr>
<tr><td>32</td><td>496</td><td>31</td><td>5</td><td>0</td></tr>
</tbody>
</table>
<h2>Double elimination bracket generator</h2>
<p>Double elimination on Bracket Lab is built for big doubles fields, from 40 to 128 teams. It runs in stages rather than as one long winners-and-losers draw: a winners round first, then a losers round for the teams that drop their opener, then a merged round that brings both sides back together, and finally a seeded single-elimination playoff for the teams still standing. A team that loses early is not done - it keeps playing through the losers and merged rounds - but once the playoff starts, one loss ends a team's run, and the team that wins the playoff final is the champion.</p>
<h3>A note on the classic format</h3>
<p>In the classic textbook version of double elimination, the draw ends with a grand final between the winners bracket champion and the losers bracket champion, and some events add a reset match when the losers bracket champion wins that final, because the winners bracket champion has not lost a match yet. Bracket Lab does not use that ending: its playoff is single elimination, so the playoff final decides the title outright and no reset match is created.</p>
<h2>Create the whole tournament by chat</h2>
<p>The first AI chat tournament builder made specifically for pickleball. Paste any player list - a message, an email, a spreadsheet, a photo - and the AI reads the names, drafts the groups and builds the bracket in about 60 seconds, including MLP Team Matches. The draw then lives on ThePickleHub with results, livestreams and courts. <a href="${siteUrl}/tools/create-by-chat">AI bracket generator</a></p>
<h2 id="how-to">${TOOLS_HOWTO_META.en.heading}</h2>
<p>${TOOLS_HOWTO_META.en.description}</p>
<ol>
${TOOLS_HOWTO_EN.map(([name, text], i) => `  <li id="step-${i + 1}"><strong>${name}.</strong> ${text}</li>`).join("\n")}
</ol>
<h2>${TOOLS_HOWTO_META.en.faqHeading}</h2>
${TOOLS_FAQ_EN.map(([q, a]) => `<p><strong>${q}</strong> ${a}</p>`).join("\n")}
<h2>Organizer guides</h2>
<ul>
  <li><a href="${siteUrl}/blog/how-to-create-pickleball-bracket">How to create a pickleball bracket — step by step, plus bracket sizes for 4–64 players</a></li>
  <li><a href="${siteUrl}/blog/pickleball-round-robin-generator-guide">How to run a pickleball round robin — schedule, byes and tiebreakers</a></li>
  <li><a href="${siteUrl}/blog/pickleball-tournament-budget-calculator-guide">How much does a pickleball tournament cost? Full budget guide + free template</a></li>
  <li><a href="${siteUrl}/blog/vietnam-pickleball-tournament-calendar-2026">Vietnam Pickleball Tournament Calendar 2026</a></li>
  <li><a href="${siteUrl}/blog/tournament-organizer-hub">The tournament organizer hub — every guide in the order you need it</a></li>
</ul>`,
    lang,
  }));
}

type ToolCopy = { title: string; description: string; h1: string; h2: string };

const TOOL_PAGE_META: Record<string, { en: ToolCopy; vi: ToolCopy }> = {
  "quick-tables": {
    en: {
      title: "Round Robin Generator | ThePickleHub",
      description: "Free round-robin & single elimination bracket generator. Auto-scheduling, real-time scoring, shareable links. Sign in to create; public viewing is free.",
      h1: "Round Robin Generator",
      h2: "Round-robin groups and a single-elimination bracket",
    },
    vi: {
      title: "Chia bảng vòng tròn | ThePickleHub",
      description: "Công cụ miễn phí chia bảng vòng tròn và vòng loại trực tiếp. Tự xếp lịch, chấm điểm, gửi link. Đăng nhập để tạo giải.",
      h1: "Chia bảng vòng tròn",
      h2: "Tự xếp lịch, chấm điểm và gửi link",
    },
  },
  "team-match": {
    en: {
      title: "Team Match – MLP Format Pickleball | ThePickleHub",
      description: "Free MLP-style team match pickleball bracket tool. Manage team lineups, track singles and doubles results, and generate instant standings. Account required to create; public viewing needs no login.",
      h1: "Team Match",
      h2: "MLP-style lineups, singles, doubles and standings",
    },
    vi: {
      title: "Đấu đồng đội | ThePickleHub",
      description: "Công cụ miễn phí cho hai đội đấu với nhau. Xếp cặp, chấm điểm và xem thứ hạng. Đăng nhập để tạo trận.",
      h1: "Đấu đồng đội",
      h2: "Xếp cặp, chấm điểm và xem thứ hạng",
    },
  },
  "doubles-elimination": {
    en: {
      title: "Doubles Elimination Bracket Generator | ThePickleHub",
      description: "Free doubles elimination bracket generator. Auto bracket draw, live scoring, shareable results. Sign in to create; public viewing is free.",
      h1: "Doubles Elimination Bracket",
      h2: "Auto draw, live scoring and a shareable result",
    },
    vi: {
      title: "Loại trực tiếp đôi | ThePickleHub",
      description: "Công cụ miễn phí loại trực tiếp đôi. Bốc thăm, chấm điểm, gửi kết quả. Đăng nhập để tạo giải.",
      h1: "Loại trực tiếp đôi",
      h2: "Bốc thăm, chấm điểm và gửi kết quả",
    },
  },
  "flex-tournament": {
    en: {
      title: "Flex Tournament Bracket | ThePickleHub",
      description: "Free flex-format tournament generator. Custom groups, flexible scheduling, live scoring. Perfect for clubs — ThePickleHub.",
      h1: "Flex Tournament Bracket",
      h2: "Custom groups and a flexible club schedule",
    },
    vi: {
      title: "Giải linh hoạt | ThePickleHub",
      description: "Công cụ miễn phí cho giải tự chọn vòng và bảng. Chấm điểm trực tiếp. Đăng nhập để tạo giải.",
      h1: "Giải linh hoạt",
      h2: "Tự chọn vòng, bảng và chấm điểm trực tiếp",
    },
  },
};

function renderToolShell(
  meta: ToolCopy,
  siteUrl: string,
  rawPath: string,
  lang: "en" | "vi",
  enPath: string,
  backHref: string,
  backLabel: string,
): Response {
  return htmlResponse(buildHtml({
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}${rawPath}`,
    siteUrl,
    lang,
    omitAutoHeader: true,
    extraMeta: bilingualHreflang(`${siteUrl}${enPath}`, `${siteUrl}/vi${enPath}`),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: meta.h1,
      applicationCategory: "SportsApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    bodyContent: `<h1>${escapeHtml(meta.h1)}</h1>
<h2>${escapeHtml(meta.h2)}</h2>
<p>${escapeHtml(meta.description)}</p>
<p><a href="${backHref}">${escapeHtml(backLabel)}</a></p>`,
  }));
}

export function renderToolPage(toolSlug: string, siteUrl: string, rawPath: string, lang: "en" | "vi" = "en"): Response {
  const entry = TOOL_PAGE_META[toolSlug];
  if (!entry) return renderTools(siteUrl, rawPath, lang);
  const meta = entry[lang] ?? entry.en;
  const back = lang === "vi" ? `${siteUrl}/vi/tools` : `${siteUrl}/tools`;
  const backLabel = lang === "vi" ? "← Tất cả công cụ" : "← All Tournament Tools";
  return renderToolShell(meta, siteUrl, rawPath, lang, `/tools/${toolSlug}`, back, backLabel);
}

// W1.1 (2026-05-15) — page-specific metadata for /tools/{tool}/new
// setup pages. Previously these were caught by the
// /^\/(?:vi\/)?tools\/[^/]+\/new(?:\/|$)/ noindex pattern in
// _middleware.ts so bots saw the renderNoindexShell — wasting all of
// their organic SEO potential. Now the bot path serves a real
// SoftwareApplication-typed shell with create-flow copy. Quick Tables
// has no /new variant (the list page IS the create flow), so only 3
// tools are mapped here.
const TOOL_NEW_PAGE_META: Record<string, { en: ToolCopy; vi: ToolCopy }> = {
  "doubles-elimination": {
    en: {
      title: "Create Doubles Elimination Bracket | ThePickleHub",
      description: "Free doubles elimination bracket generator. Auto bracket draw, live scoring, shareable results. Sign in to create; public viewing is free.",
      h1: "Create a doubles bracket",
      h2: "Draw, score and share the result",
    },
    vi: {
      title: "Tạo Doubles Elimination Bracket | ThePickleHub",
      description: "Công cụ miễn phí tạo bracket loại kép pickleball. Bốc thăm tự động, chấm điểm trực tiếp, chia sẻ kết quả qua link. Không cần đăng ký — ThePickleHub.",
      h1: "Tạo nhánh loại trực tiếp đôi",
      h2: "Bốc thăm, chấm điểm và chia sẻ link",
    },
  },
  "flex-tournament": {
    en: {
      title: "Create Flex Tournament | ThePickleHub",
      description: "Free flexible tournament generator. Custom groups, brackets, and match formats. Sign in to create; public viewing is free.",
      h1: "Create a flex tournament",
      h2: "Groups, brackets and match formats you choose",
    },
    vi: {
      title: "Tạo Flex Tournament | ThePickleHub",
      description: "Công cụ miễn phí tạo giải đấu pickleball với cấu trúc tự do. Tự thiết kế nhóm, bracket, và thể thức trận đấu. Không cần đăng ký — ThePickleHub.",
      h1: "Tạo giải linh hoạt",
      h2: "Tự thiết kế nhóm, nhánh và thể thức",
    },
  },
  "team-match": {
    en: {
      title: "Create MLP Team Match | ThePickleHub",
      description: "Free MLP-style team match software. Lineup management, multi-round scoring, dreambreaker support. Sign in to create; public viewing is free.",
      h1: "Create an MLP team match",
      h2: "Lineups, multi-round scoring and a dreambreaker",
    },
    vi: {
      title: "Tạo Team Match (MLP) | ThePickleHub",
      description: "Phần mềm miễn phí cho đấu đồng đội theo format MLP. Quản lý lineup, chấm điểm nhiều ván, hỗ trợ dreambreaker. Không cần đăng ký — ThePickleHub.",
      h1: "Tạo trận đồng đội",
      h2: "Lineup, nhiều ván và dreambreaker",
    },
  },
};

export function renderToolNewPage(toolSlug: string, siteUrl: string, rawPath: string, lang: "en" | "vi" = "en"): Response {
  const entry = TOOL_NEW_PAGE_META[toolSlug];
  // Unknown tool → fall back to noindex shell rather than a generic
  // shell. /tools/<unknown>/new is almost certainly a typo or stale
  // link; better to signal noindex than serve a thin 200.
  if (!entry) return renderNoindexShell(siteUrl, rawPath, lang);
  const meta = entry[lang] || entry.en;
  const back = lang === "vi" ? `${siteUrl}/vi/tools/${toolSlug}` : `${siteUrl}/tools/${toolSlug}`;
  const backLabel = lang === "vi" ? "← Quay lại" : "← Back";
  return renderToolShell(meta, siteUrl, rawPath, lang, `/tools/${toolSlug}/new`, back, backLabel);
}

// ─── Round robin generator landing ───
// /tools/round-robin (EN only, package B 2026-11-30) - the format
// landing for the Quick Tables round robin engine, modeled on the
// create-by-chat landing: copy shared with the React page
// (src/pages/RoundRobin.tsx) via src/content/tools/round-robin-copy.ts.
// FAQ answers rendered in the body match the FAQPage JSON-LD verbatim.
export function renderRoundRobinPage(siteUrl: string, _rawPath: string, lang: "en" | "vi" = "en"): Response {
  const vi = lang === "vi";
  const c = ROUND_ROBIN_COPY[lang];
  const enUrl = `${siteUrl}${ROUND_ROBIN_PATH}`;
  const viUrl = `${siteUrl}/vi${ROUND_ROBIN_PATH}`;
  const canonical = `${siteUrl}${vi ? "/vi" : ""}${ROUND_ROBIN_PATH}`;
  const esc = escapeHtml;
  const inline = (t: string) =>
    esc(t).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, text: string, path: string) =>
      `<a href="${siteUrl}${path}">${text}</a>`);
  return htmlResponse(buildHtml({
    title: c.metaTitle,
    description: c.metaDescription,
    url: canonical,
    siteUrl,
    lang,
    omitAutoHeader: true,
    extraMeta: bilingualHreflang(enUrl, viUrl),
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          "@id": `${canonical}#app`,
          name: c.h1,
          url: canonical,
          inLanguage: lang,
          applicationCategory: "SportsApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          description: c.metaDescription,
        },
        {
          "@type": "FAQPage",
          "@id": `${canonical}#faq`,
          mainEntity: c.faq.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: vi ? "Trang chủ" : "Home", item: `${siteUrl}${vi ? "/vi" : ""}` },
            { "@type": "ListItem", position: 2, name: vi ? "Công cụ" : "Tools", item: `${siteUrl}${vi ? "/vi/tools" : "/tools"}` },
            { "@type": "ListItem", position: 3, name: vi ? "Tạo lịch vòng tròn pickleball" : "Round Robin Generator", item: canonical },
          ],
        },
      ],
    },
    bodyContent: `<h1>${esc(c.h1)}</h1>
<h2>${esc(c.tagline)}</h2>
<p>${inline(c.lead)}</p>
<p><a href="${siteUrl}${vi ? "/vi/tools/quick-tables" : "/tools/quick-tables"}">${esc(c.ctaPrimary)}</a> · <a href="${siteUrl}${vi ? "/vi/tools/tao-giai-bang-chat" : "/tools/create-by-chat"}">${esc(c.ctaSecondary)}</a></p>
<h2>${esc(c.definitionHeading)}</h2>
${c.definition.map((para) => `<p>${inline(para)}</p>`).join("\n")}
<h2>${esc(c.stepsHeading)}</h2>
<ol>
${c.steps.map((step, i) => `  <li id="step-${i + 1}">${inline(step)}</li>`).join("\n")}
</ol>
<p>${inline(c.stepsNote)}</p>
<h2>${esc(c.formatsHeading)}</h2>
${c.formats.map((f) => `<h3>${esc(f.heading)}</h3>\n${f.paras.map((para) => `<p>${inline(para)}</p>`).join("\n")}`).join("\n")}
<h2>${esc(c.builtForHeading)}</h2>
<ul>
${c.builtFor.map((b) => `  <li>${inline(b)}</li>`).join("\n")}
</ul>
<h2>${esc(c.examplesHeading)}</h2>
<p>${inline(c.examplesIntro)}</p>
<table>
<thead><tr>${c.examplesHeaders.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
<tbody>
${c.examplesRows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("\n")}
</tbody>
</table>
${c.examplesNotes.map((para) => `<p>${inline(para)}</p>`).join("\n")}
<h2>${esc(c.faqHeading)}</h2>
${c.faq.map(([q, a]) => `<p><strong>${esc(q)}</strong> ${inline(a)}</p>`).join("\n")}
<h2>${esc(c.exploreHeading)}</h2>
<ul>
${c.explore.map(([text, path]) => `  <li><a href="${siteUrl}${path}">${esc(text)}</a></li>`).join("\n")}
</ul>
<p><a href="${siteUrl}${vi ? "/vi/tools" : "/tools"}">${esc(c.backLabel)}</a></p>`,
  }));
}

// ─── AI-chat tournament creator landing ─────────────────────────────────────
// /tools/create-by-chat (EN) and /vi/tools/tao-giai-bang-chat (VI) - the VI
// slug differs from the EN slug, so _middleware.ts dispatches both stripped
// paths here explicitly. Copy is shared with the React page
// (src/pages/CreateByChat.tsx) via src/content/tools/create-by-chat-copy.ts,
// the hub-copy pattern: SSR body, JSON-LD and the human page cannot drift.
// FAQ answers rendered in the body match the FAQPage JSON-LD verbatim, and
// the HowTo steps match the visible <ol>, per structured-data policy.
export function renderCreateByChatPage(siteUrl: string, rawPath: string, lang: "en" | "vi" = "en"): Response {
  const c = CREATE_BY_CHAT_COPY[lang];
  const enUrl = `${siteUrl}${CREATE_BY_CHAT_PATHS.en}`;
  const viUrl = `${siteUrl}${CREATE_BY_CHAT_PATHS.vi}`;
  const canonical = `${siteUrl}${rawPath}`;
  const chatUrl = `${siteUrl}${lang === "vi" ? CREATE_BY_CHAT_PATHS.chatVi : CREATE_BY_CHAT_PATHS.chatEn}`;
  const esc = escapeHtml;
  return htmlResponse(buildHtml({
    title: c.metaTitle,
    description: c.metaDescription,
    url: canonical,
    siteUrl,
    lang,
    omitAutoHeader: true,
    extraMeta: bilingualHreflang(enUrl, viUrl),
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          "@id": `${canonical}#app`,
          name: c.h1,
          url: canonical,
          inLanguage: lang,
          applicationCategory: "SportsApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          description: c.metaDescription,
        },
        {
          "@type": "HowTo",
          "@id": `${canonical}#howto`,
          name: c.stepsHeading,
          inLanguage: lang,
          step: c.steps.map(([name, text], i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name,
            text,
            url: `${canonical}#step-${i + 1}`,
          })),
        },
        {
          "@type": "FAQPage",
          "@id": `${canonical}#faq`,
          mainEntity: c.faq.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
      ],
    },
    bodyContent: `<h1>${esc(c.h1)}</h1>
<p>${esc(c.lead)}</p>
<p><a href="${chatUrl}">${esc(c.cta)}</a></p>
<h2>${esc(c.demoTitle)}</h2>
${c.demo.map(([speaker, text]) => `<p><strong>${esc(speaker)}:</strong> ${esc(text)}</p>`).join("\n")}
<h2>${esc(c.stepsHeading)}</h2>
<ol>
${c.steps.map(([name, text], i) => `  <li id="step-${i + 1}"><strong>${esc(name)}.</strong> ${esc(text)}</li>`).join("\n")}
</ol>
<h2>${esc(c.formatsHeading)}</h2>
<ul>
${c.formats.map((f) => `  <li>${esc(f)}</li>`).join("\n")}
</ul>
<p>${esc(c.formatsNote)}</p>
<h2>${esc(c.proofHeading)}</h2>
${c.proofStats.map(([value, label]) => `<p><strong>${esc(value)}</strong> ${esc(label)}</p>`).join("\n")}
<p>${esc(c.proofText)}</p>
<h2>${esc(c.faqHeading)}</h2>
${c.faq.map(([q, a]) => `<p><strong>${esc(q)}</strong> ${esc(a)}</p>`).join("\n")}
<h2>${esc(c.closing)}</h2>
<p><a href="${chatUrl}">${esc(c.cta)}</a></p>`,
  }));
}
