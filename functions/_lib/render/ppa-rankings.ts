/**
 * SSR render handler - /rankings/ppa-tour (+ /vi/rankings/ppa-tour).
 *
 * PPA Tour World Pickleball Rankings (WPR), editorial excerpt. Reads the same
 * static content module as the SPA page (src/content/ppa-rankings.ts) at
 * module load - same precedent as blog-meta.ts importing src/content. No RPC,
 * no per-request I/O: both boards render fully so bots see the superset of
 * what the SPA shows behind its board pills.
 *
 * Includes a rankings explainer section and player profile links, with
 * English profile fallback when Vietnamese profile content is unavailable.
 *
 * Deliberately a SEPARATE route from /rankings: that page keeps its exact-match
 * "DUPR Việt Nam" title; this one owns the WPR/PPA topic (proposal
 * ppa-rankings-tab, D2). Data is a top-25 excerpt with credit - NOT a full
 * mirror; PPA's ToS forbids commercial scraping without written permission.
 */

import { buildHtml, htmlResponse } from "../html";
import { escapeHtml, type Lang } from "../utils";
import {
  PPA_WPR_BOARDS,
  PPA_WPR_FETCHED_AT,
  PPA_WPR_SOURCE_URL,
  PPA_WPR_VIET_HIGHLIGHTS,
  type PpaBoardKey,
} from "../../../src/content/ppa-rankings";
import { playerProfilePath } from "../../../src/content/players/players";
import { playerProfileSlugForName } from "../../../src/lib/player-link";

const BOARD_KEYS: PpaBoardKey[] = ["men", "women"];

export function renderPpaRankings(
  siteUrl: string,
  rawPath: string,
  lang: Lang,
): Response {
  const vi = lang === "vi";

  // Keep metadata aligned with the SPA page and within the SSR byte budgets.
  const title = vi
    ? "Bảng xếp hạng PPA Tour: Top 25 WPR | ThePickleHub"
    : "PPA Rankings: PPA Tour Points and Standings | ThePickleHub";
  const description = vi
    ? "Xếp hạng PPA Tour: top 25 nam và top 25 nữ theo điểm World Pickleball Ranking, kèm các VĐV Việt Nam và gốc Việt."
    : "PPA Tour rankings for the top men and women in singles, doubles and mixed doubles, updated weekly. How PPA points, event tiers and seeding work.";

  const heading = vi
    ? "Bảng xếp hạng PPA Tour — World Pickleball Ranking (WPR)"
    : "PPA Tour Rankings by Event";
  const intro = vi
    ? "WPR là bảng xếp hạng tổng hợp của PPA Tour: đôi 50%, đôi nam nữ 35%, đơn 15%, tính trên điểm 52 tuần gần nhất. Mỗi VĐV có một hạng duy nhất, không chia theo nội dung."
    : "The PPA Tour rankings on this page list the leading players in men's singles, women's singles, men's doubles, women's doubles and mixed doubles on the Carvana PPA Tour, the main professional pickleball tour in the United States. Each table is ranked by PPA Tour ranking points earned over the past 52 weeks. ThePickleHub rebuilds these tables from the official PPA Tour standings in a weekly snapshot, and the explainer below covers how PPA points, event tiers and seeding work.";

  const boardLabel = (key: PpaBoardKey) =>
    key === "men" ? (vi ? "Nam" : "Men") : vi ? "Nữ" : "Women";

  const numberFmt = new Intl.NumberFormat(vi ? "vi-VN" : "en-GB", {
    maximumFractionDigits: 1,
  });

  const fetchedDateFormatted = new Intl.DateTimeFormat(
    vi ? "vi-VN" : "en-GB",
    {
      day: "2-digit",
      month: vi ? "2-digit" : "short",
      year: "numeric",
      timeZone: "UTC",
    },
  ).format(new Date(`${PPA_WPR_FETCHED_AT}T00:00:00Z`));

  const playerProfileUrlForName = (name: string): string | null => {
    const profile = playerProfileSlugForName(name);
    if (!profile) return null;

    const effectiveLang: Lang = vi && !profile.hasVi ? "en" : lang;
    return `${siteUrl}${playerProfilePath(profile.slug, effectiveLang)}`;
  };

  const renderPlayerName = (name: string): string => {
    const url = playerProfileUrlForName(name);
    const label = escapeHtml(name);
    return url ? `<a href="${escapeHtml(url)}">${label}</a>` : label;
  };

  const boardSections = BOARD_KEYS.map((key) => {
    const rows = PPA_WPR_BOARDS[key];
    const caption = vi
      ? `Các tay vợt ${key === "men" ? "nam" : "nữ"} dẫn đầu PPA Tour, xếp theo điểm World Pickleball Ranking giành được trong 52 tuần gần nhất.`
      : `The top ${key === "men" ? "men's" : "women's"} players on the PPA Tour, ranked by World Pickleball Ranking points earned over the past 52 weeks.`;
    const items = rows
      .map(
        (p) =>
          `<li>${renderPlayerName(p.name)} - ${escapeHtml(p.country)} - ${numberFmt.format(p.points)} ${vi ? "điểm" : "pts"}</li>`,
      )
      .join("");

    return `<section><h2>${escapeHtml(`${boardLabel(key)} · Top ${rows.length}`)}</h2><p>${escapeHtml(caption)}</p><ol>${items}</ol></section>`;
  }).join("");

  const vietItems = PPA_WPR_VIET_HIGHLIGHTS.map(
    (p) =>
      `<li>#${p.rank} ${renderPlayerName(p.name)}${p.countryCode === "vn" ? " 🇻🇳" : ""} - ${escapeHtml(boardLabel(p.board))} - ${numberFmt.format(p.points)} ${vi ? "điểm" : "pts"}</li>`,
  ).join("");
  const vietSection = `<section><h2>${vi ? "Việt Nam &amp; gốc Việt trên bảng WPR" : "Vietnam &amp; Vietnamese-origin on the WPR board"}</h2><ul>${vietItems}</ul></section>`;

  const explainerSection = vi
    ? `
      <section>
        <h2>Bảng xếp hạng PPA Tour hoạt động như thế nào?</h2>
        <p>PPA Tour sử dụng một bảng xếp hạng tổng thể duy nhất, World Pickleball Ranking, cho mùa giải 2026-27. World Pickleball Ranking của một tay vợt tổng hợp kết quả thi đấu ở các nội dung đôi nam hoặc đôi nữ, đôi nam nữ và đơn trong 52 tuần gần nhất. Bảng xếp hạng tổng thể quyết định ai được tham dự các giải PPA Tour và ai được miễn vòng đấu. Vào cuối năm, 8 tay vợt nam và 8 tay vợt nữ đứng đầu World Pickleball Ranking giành quyền dự PPA Finals.</p>

        <h2>Điểm xếp hạng PPA được phân bổ trọng số giữa nội dung đơn và đôi như thế nào?</h2>
        <p>Ba nội dung không có trọng số ngang nhau trong World Pickleball Ranking. Đôi nam hoặc đôi nữ chiếm 50 phần trăm, đôi nam nữ chiếm 35 phần trăm và đơn chiếm 15 phần trăm. Chỉ 14 kết quả thi đấu tốt nhất của một tay vợt ở mỗi nội dung được tính vào bảng xếp hạng. Bốn giải đấu lớn nhất là ngoại lệ: Pickleball World Championships và ba giải PPA Major còn lại là các giải bắt buộc và luôn được tính, bất kể kết quả.</p>

        <h2>Một chức vô địch PPA Tour mang lại bao nhiêu điểm?</h2>
        <p>Mỗi giải PPA Tour thuộc một cấp độ, và cấp độ đó quyết định số điểm được trao. Chức vô địch Pickleball World Championships mang lại 3.000 điểm, chức vô địch Major 2.000 điểm, chức vô địch Cup 1.500 điểm và chức vô địch Open 1.000 điểm. Các giải Challenger và một số chặng quốc tế được chọn trao từ 125 đến 500 điểm. Nhà vô địch PPA Finals nhận 2.000 điểm, được tính qua thể thức vòng tròn thay vì dựa trên một vị trí chung cuộc duy nhất.</p>
        <ul>
          <li>Worlds (cấp độ 3.000 điểm): vô địch 3.000, á quân 2.400, bán kết 1.500, tứ kết 600.</li>
          <li>Majors (cấp độ 2.000 điểm): vô địch 2.000, á quân 1.600, bán kết 1.000, tứ kết 400.</li>
          <li>Cups (cấp độ 1.500 điểm): vô địch 1.500, á quân 1.200, bán kết 750, tứ kết 300.</li>
          <li>Opens (cấp độ 1.000 điểm): vô địch 1.000, á quân 800, bán kết 500, tứ kết 200.</li>
        </ul>
        <p>Các giải Challenger ở các mức 500, 250 và 125 điểm áp dụng cùng cách phân bổ ở quy mô nhỏ hơn.</p>

        <h2>World Pickleball Ranking và Current Seed khác nhau như thế nào?</h2>
        <p>World Pickleball Ranking là chỉ số tổng thể của cả ba nội dung, quyết định quyền tham dự giải và suất miễn vòng. Current Seed là một chỉ số riêng cho một nội dung duy nhất: 14 kết quả tốt nhất của một tay vợt chỉ ở nội dung đơn, chỉ ở đôi nam nữ hoặc chỉ ở đôi nam hay đôi nữ. Mỗi nhánh đấu được xếp hạt giống theo Current Seed. Ở các nội dung đôi nam, đôi nữ và đôi nam nữ, chỉ số hạt giống của hai đồng đội được cộng lại cho cặp đấu. Vì vậy, một tay vợt có thể nằm trong nhóm hạt giống hàng đầu ở nhánh đấu đơn trong khi có vị trí thấp hơn trên World Pickleball Ranking tổng thể.</p>

        <h2>Suất miễn vòng tại các giải PPA Tour được quyết định như thế nào?</h2>
        <p>Suất miễn vòng được trao dựa trên World Pickleball Ranking tổng thể, không dựa trên Current Seed. Tại các giải Cup, 8 tay vợt đứng đầu World Pickleball Ranking được miễn vòng để vào vòng 32 tay vợt. Tại các giải Open, 4 tay vợt đứng đầu được miễn vòng để vào vòng 16 tay vợt và các tay vợt xếp hạng 5 đến 8 được miễn vòng để vào vòng 32 tay vợt. Một nhánh đấu Major đủ 64 tay vợt không có suất miễn vòng.</p>
      </section>
    `
    : `
      <section>
        <h2>How do PPA Tour rankings work?</h2>
        <p>The PPA Tour uses one overall ranking, the World Pickleball Ranking, for the 2026-27 season. A player's World Pickleball Ranking blends their results in gender doubles, mixed doubles and singles over the past 52 weeks. The overall ranking decides who gets into PPA Tour events and who earns byes, and at the end of the year the top 8 men and top 8 women in the World Pickleball Ranking qualify for the PPA Finals.</p>

        <h2>How are PPA ranking points weighted across singles and doubles?</h2>
        <p>The three disciplines are not weighted equally in the World Pickleball Ranking. Gender doubles counts for 50 percent, mixed doubles for 35 percent and singles for 15 percent. Only a player's best 14 tournament results in each discipline count toward the ranking. The four biggest events are the exception: the Pickleball World Championships and the three other PPA Majors are mandatory and always count, whatever the result.</p>

        <h2>How many points is a PPA Tour title worth?</h2>
        <p>Every PPA Tour event sits in a tier, and the tier sets the points on offer. A title at the Pickleball World Championships is worth 3,000 points, a Major title 2,000 points, a Cup title 1,500 points and an Open title 1,000 points. Challenger events and select international stops award 125 to 500 points. The PPA Finals is worth 2,000 points to its champion, scored through its round robin format rather than a single finishing position.</p>
        <ul>
          <li>Worlds (3,000 tier): champion 3,000, finalist 2,400, semifinals 1,500, quarterfinals 600.</li>
          <li>Majors (2,000 tier): champion 2,000, finalist 1,600, semifinals 1,000, quarterfinals 400.</li>
          <li>Cups (1,500 tier): champion 1,500, finalist 1,200, semifinals 750, quarterfinals 300.</li>
          <li>Opens (1,000 tier): champion 1,000, finalist 800, semifinals 500, quarterfinals 200.</li>
        </ul>
        <p>Challenger events at 500, 250 and 125 points follow the same pattern at a smaller scale.</p>

        <h2>What is the difference between the World Pickleball Ranking and Current Seed?</h2>
        <p>The World Pickleball Ranking is the overall number across all three disciplines, and it decides event entry and byes. Current Seed is a separate number for one discipline only: a player's best 14 results in just singles, just mixed doubles or just gender doubles. Each event draw is seeded on Current Seed, and in doubles and mixed doubles the two partners' seed numbers are combined for the team. A player can therefore be seeded near the top of a singles draw while sitting lower in the overall World Pickleball Ranking.</p>

        <h2>How are byes decided at PPA Tour events?</h2>
        <p>Byes are awarded on the overall World Pickleball Ranking, not on Current Seed. At Cups, the top 8 players by World Pickleball Ranking receive a bye into the Round of 32. At Opens, the top 4 receive a bye into the Round of 16 and ranks 5 to 8 receive a bye into the Round of 32. A full 64-player Major draw has no byes.</p>
      </section>
    `;

  const credit = vi
    ? `Nguồn: Bảng xếp hạng chính thức của PPA Tour (ppatour.com). Bản chụp dữ liệu xếp hạng được cập nhật ngày ${escapeHtml(fetchedDateFormatted)}. Điểm được tính theo hệ thống World Pickleball Ranking áp dụng cho mùa giải PPA Tour 2026-27. Điểm WPR do PPA Tour công bố tại <a href="${escapeHtml(PPA_WPR_SOURCE_URL)}" rel="nofollow noopener">ppatour.com/rankings</a>. ThePickleHub trích top 25 mỗi bảng làm tư liệu tham khảo. ThePickleHub không phải kênh chính thức hay đối tác của PPA Tour.`
    : `Source: PPA Tour official standings (ppatour.com). Rankings data snapshot updated ${escapeHtml(fetchedDateFormatted)}. Points follow the World Pickleball Ranking system in place for the 2026-27 PPA Tour season. WPR points are published by PPA Tour at <a href="${escapeHtml(PPA_WPR_SOURCE_URL)}" rel="nofollow noopener">ppatour.com/rankings</a>. ThePickleHub excerpts the top 25 per board for reference. ThePickleHub is not an official PPA Tour channel or partner.`;

  const internalLinks = vi
    ? `<p><a href="${siteUrl}/vi/rankings">← Bảng xếp hạng DUPR Việt Nam</a> · <a href="${siteUrl}/vi/blog/bang-xep-hang-pickleball-the-gioi-wpr">WPR là gì? Đọc bài giải thích</a> · <a href="${siteUrl}/vi/rankings/dupr">Bảng xếp hạng DUPR</a> · <a href="${siteUrl}/vi/van-dong-vien">Hồ sơ vận động viên</a></p>`
    : `<p><a href="${siteUrl}/rankings">← Vietnam DUPR rankings</a> · <a href="${siteUrl}/blog/world-pickleball-rankings-wpr-explained">How WPR works - read the explainer</a> · <a href="${siteUrl}/rankings/dupr">DUPR rankings</a> · <a href="${siteUrl}/players">PPA Tour player profiles</a></p>`;

  // ItemList entries include local profile URLs when a matching profile exists.
  const itemListJsonLd = BOARD_KEYS.map((key) => {
    const data = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `PPA Tour WPR - ${boardLabel(key)}`,
      numberOfItems: PPA_WPR_BOARDS[key].length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: PPA_WPR_BOARDS[key].map((p) => {
        const url = playerProfileUrlForName(p.name);
        return {
          "@type": "ListItem",
          position: p.rank,
          name: p.name,
          ...(url ? { url } : {}),
        };
      }),
    };

    return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
  }).join("");

  const hreflang = `<link rel="alternate" hreflang="en" href="${siteUrl}/rankings/ppa-tour"/>\n<link rel="alternate" hreflang="vi" href="${siteUrl}/vi/rankings/ppa-tour"/>\n<link rel="alternate" hreflang="x-default" href="${siteUrl}/rankings/ppa-tour"/>`;

  return htmlResponse(
    buildHtml({
      title,
      description,
      url: `${siteUrl}${rawPath}`,
      siteUrl,
      lang,
      extraMeta: hreflang,
      bodyContent: `
        <header>
          <h1>${escapeHtml(heading)}</h1>
          <p>${escapeHtml(intro)}</p>
        </header>
        ${boardSections}
        ${vietSection}
        ${explainerSection}
        <p>${credit}</p>
        ${internalLinks}
        ${itemListJsonLd}
      `,
      // The body already opens with its own <h1>; without this the shared
      // auto-header adds a second one titled "<title> | ThePickleHub".
      omitAutoHeader: true,
    }),
  );
}
