/**
 * Static snapshot renderer for /rankings/dupr and /vi/rankings/dupr.
 * Reads src/content/dupr-rankings.ts, parsed from dupr.com.
 * Sibling of ppa-rankings.ts, deliberately separate from the live-RPC
 * /rankings route.
 */

import { buildHtml, htmlResponse } from "../html";
import { escapeHtml, type Lang } from "../utils";
import { playerProfileSlugForName } from "../../../src/lib/player-link";
import { playerProfilePath } from "../../../src/content/players/players";
import {
  DUPR_RANKINGS,
  DUPR_LAST_UPDATED,
  DUPR_FORMATS,
  getAvailableFormats,
  type DuprFormat,
  type DuprScope,
} from "../../../src/content/dupr-rankings";

const DUPR_SOURCE_URL = "https://www.dupr.com/rankings";

const CAPTIONS: Record<"en" | "vi", Record<DuprFormat, string>> = {
  en: {
    "mens-singles":
      "The highest DUPR singles ratings in men's pickleball, from DUPR's public world leaderboard.",
    "womens-singles":
      "The highest DUPR singles ratings in women's pickleball, from DUPR's public world leaderboard.",
    "mens-doubles":
      "The highest DUPR doubles ratings in men's pickleball, from DUPR's public world leaderboard.",
    "womens-doubles":
      "The highest DUPR doubles ratings in women's pickleball, from DUPR's public world leaderboard.",
  },
  vi: {
    "mens-singles":
      "Rating DUPR đơn cao nhất của pickleball nam, từ bảng xếp hạng thế giới công khai của DUPR.",
    "womens-singles":
      "Rating DUPR đơn cao nhất của pickleball nữ, từ bảng xếp hạng thế giới công khai của DUPR.",
    "mens-doubles":
      "Rating DUPR đôi cao nhất của pickleball nam, từ bảng xếp hạng thế giới công khai của DUPR.",
    "womens-doubles":
      "Rating DUPR đôi cao nhất của pickleball nữ, từ bảng xếp hạng thế giới công khai của DUPR.",
  },
};

const VI_EXPLAINER: { heading: string; body: string }[] = [
  {
    heading: "Rating DUPR là gì?",
    body: "DUPR (Dynamic Universal Pickleball Rating) là hệ thống rating toàn cầu cho người chơi pickleball ở mọi trình độ, từ người mới chơi đến các tay vợt chuyên nghiệp hàng đầu. Mỗi người chơi có hai rating, một cho nội dung đơn và một cho nội dung đôi, trên thang điểm từ 2.000 đến 8.000. Rating được tính từ kết quả các trận đấu được các giải đấu, câu lạc bộ và chính người chơi gửi về DUPR, vì vậy cùng một thang điểm có thể so sánh một người chơi câu lạc bộ tại Việt Nam với một tay vợt chuyên nghiệp tại Mỹ.",
  },
  {
    heading: "Rating DUPR được tính như thế nào?",
    body: "DUPR cân nhắc đối thủ là ai, tỷ số trận đấu và mức độ gần đây của trận. Thắng một đối thủ có rating cao hơn sẽ giúp rating tăng nhiều hơn so với thắng đối thủ có rating thấp hơn, và một trận thua sát nút trước đối thủ mạnh hơn có thể khiến rating giảm ít hơn một trận thua đậm. Hệ thống cập nhật khi có kết quả mới, vì vậy các bảng trên trang này được dựng lại từ bảng xếp hạng công khai của DUPR mỗi tuần thay vì được xem là bảng xếp hạng cố định.",
  },
  {
    heading: "Rating DUPR và điểm PPA Tour khác nhau như thế nào?",
    body: "Hai hệ thống đo hai điều khác nhau. Bảng xếp hạng PPA Tour là cuộc đua điểm: các tay vợt chuyên nghiệp kiếm điểm xếp hạng từ thành tích tại các giải PPA Tour trong 52 tuần gần nhất, và điểm số quyết định quyền tham dự cùng vị trí hạt giống. Rating DUPR là ước lượng sức mạnh thi đấu được xây dựng từ kết quả các trận đấu ở mọi cấp độ, và đi theo người chơi ở khắp mọi nơi. Rating DUPR và thứ hạng PPA của một tay vợt chuyên nghiệp thường biến động cùng chiều, nhưng chúng không phải là cùng một con số và không quy đổi được cho nhau.",
  },
];

export function renderDuprRankings(
  siteUrl: string,
  rawPath: string,
  lang: Lang,
): Response {
  const isVi = lang === "vi";
  const scope: Exclude<DuprScope, "vietnam"> = "open";

  const title = isVi
    ? "Bảng xếp hạng DUPR: đơn và đôi | ThePickleHub"
    : "DUPR Rankings: Top Singles & Doubles Ratings | ThePickleHub";

  const description = isVi
    ? "Bảng xếp hạng DUPR: các tay vợt có rating cao nhất thế giới ở đơn và đôi, nam và nữ, đọc từ bảng công khai của DUPR."
    : "DUPR rankings for the top-rated pickleball players in the world: singles and doubles ratings for men and women, read from the public DUPR boards.";

  const heading = isVi ? "Bảng xếp hạng DUPR" : "DUPR Rankings";

  const intro = isVi
    ? "Bảng xếp hạng DUPR trên trang này liệt kê các tay vợt pickleball có rating cao nhất thế giới hiện nay, ở đơn nam, đơn nữ, đôi nam và đôi nữ. DUPR - Dynamic Universal Pickleball Rating - là hệ thống rating toàn cầu của pickleball: mỗi người chơi có kết quả được ghi nhận đều có một rating đơn và một rating đôi trên thang 2.000 đến 8.000. ThePickleHub dựng lại các bảng này từ bảng xếp hạng công khai của DUPR theo nhịp snapshot hằng tuần. Bảng DUPR của các tay vợt tại Việt Nam xem tại trang bảng xếp hạng chính."
    : "The DUPR rankings on this page list the highest-rated pickleball players in the world right now, across men's singles, women's singles, men's doubles and women's doubles. DUPR - Dynamic Universal Pickleball Rating - is the sport's global rating system: every player with recorded results carries one singles rating and one doubles rating on a 2.000 to 8.000 scale. ThePickleHub rebuilds these tables from DUPR's public leaderboards in a weekly snapshot. For the DUPR board of players based in Vietnam, see the Vietnam DUPR rankings page.";

  const enUrl = siteUrl + "/rankings/dupr";
  const viUrl = siteUrl + "/vi/rankings/dupr";
  const hreflang = [
    `<link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}">`,
    `<link rel="alternate" hreflang="vi" href="${escapeHtml(viUrl)}">`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(enUrl)}">`,
  ].join("\n");

  const formattedDate = new Intl.DateTimeFormat(isVi ? "vi-VN" : "en-GB", {
    day: isVi ? "2-digit" : "numeric",
    month: isVi ? "2-digit" : "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${DUPR_LAST_UPDATED}T00:00:00Z`));

  const captions = CAPTIONS[isVi ? "vi" : "en"];

  const boardFormats = getAvailableFormats(scope).map((key) => {
    const format = DUPR_FORMATS.find((entry) => entry.key === key)!;
    return {
      ...format,
      key: key as Exclude<DuprFormat, "singles" | "doubles">,
    };
  });

  const tables = boardFormats.map((format) => {
    const label = isVi ? format.labelVi : format.labelEn;
    const headingId = `dupr-${format.key}`;

    const entries = DUPR_RANKINGS[scope][format.key].map((player) => {
      const profile = playerProfileSlugForName(player.name);
      let profileUrl: string | undefined;

      if (profile) {
        const effectiveLang: Lang =
          lang === "vi" && profile.hasVi === false ? "en" : lang;

        profileUrl =
          siteUrl + playerProfilePath(profile.slug, effectiveLang);
      }

      return { player, profileUrl };
    });

    const rows = entries
      .map(({ player, profileUrl }) => {
        const name = escapeHtml(player.name);
        const renderedName = profileUrl
          ? `<a href="${escapeHtml(profileUrl)}">${name}</a>`
          : name;
        const age =
          player.age !== null
            ? ` - ${isVi ? "tuổi" : "age"} ${escapeHtml(String(player.age))}`
            : "";

        return `<li>#${escapeHtml(String(player.rank))} ${renderedName} - ${escapeHtml(player.rating === null ? "-" : player.rating.toFixed(3))}${age}</li>`;
      })
      .join("\n");

    const data = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `DUPR - ${format.labelEn}`,
      itemListElement: entries.map(({ player, profileUrl }) => ({
        "@type": "ListItem",
        position: player.rank,
        name: player.name,
        ...(profileUrl ? { url: profileUrl } : {}),
      })),
    };

    const jsonLd = JSON.stringify(data).replace(/</g, "\\u003c");

    return `
<section aria-labelledby="${escapeHtml(headingId)}">
  <h2 id="${escapeHtml(headingId)}">${escapeHtml(label)}</h2>
  <p>${escapeHtml(captions[format.key])}</p>
  <ol>
${rows}
  </ol>
  <script type="application/ld+json">${jsonLd}</script>
</section>`;
  }).join("\n");

  const BLOCKS: { heading: string; body: string }[] = isVi
    ? VI_EXPLAINER
    : [
        {
          heading: "What is a DUPR rating?",
          body: "DUPR (Dynamic Universal Pickleball Rating) is a global rating system for pickleball players of every level, from first-time players to the top professionals. Each player has two ratings, one for singles and one for doubles, on a scale from 2.000 to 8.000. Ratings are calculated from match results reported to DUPR by tournaments, clubs and the players themselves, so the same scale can compare a club player in Vietnam with a touring pro in the United States.",
        },
        {
          heading: "How are DUPR ratings calculated?",
          body: "DUPR weighs who you played, the score, and how recent the match is. Beating a higher-rated opponent moves a rating more than beating a lower-rated one, and a close loss to a stronger player can cost less than a heavy one. The system updates as new results come in, which is why the tables on this page are rebuilt from DUPR's public leaderboards every week rather than treated as fixed standings.",
        },
        {
          heading:
            "DUPR ratings vs PPA Tour points: what is the difference?",
          body: "The two systems measure different things. PPA Tour rankings are a points race: professionals earn ranking points from their finishes at PPA Tour events over a rolling 52 weeks, and the points decide entry and seeding. A DUPR rating is an estimate of playing strength built from match results at any level, and it follows the player everywhere. A pro's DUPR rating and PPA ranking usually move together, but they are not the same number and neither converts into the other.",
        },
      ];

  const explainer = BLOCKS.map(
    (block) => `
<section>
  <h2>${escapeHtml(block.heading)}</h2>
  <p>${escapeHtml(block.body)}</p>
</section>`,
  ).join("\n");

  const sourceLink = `<a href="${escapeHtml(DUPR_SOURCE_URL)}" rel="nofollow noopener">dupr.com</a>`;
  const sourceLine = isVi
    ? `Nguồn: bảng xếp hạng công khai của DUPR (${sourceLink}), đọc ngày ${escapeHtml(formattedDate)}. ThePickleHub trích top 25 mỗi bảng làm tư liệu tham khảo. ThePickleHub không phải kênh chính thức hay đối tác của DUPR.`
    : `Source: DUPR public leaderboards (${sourceLink}), read on ${escapeHtml(formattedDate)}. ThePickleHub excerpts the top 25 per board for reference. ThePickleHub is not an official DUPR channel or partner.`;

  const internalLinks = isVi
    ? [
        {
          path: "/vi/rankings",
          label: "Bảng xếp hạng DUPR Việt Nam",
        },
        {
          path: "/vi/rankings/ppa-tour",
          label: "Bảng xếp hạng PPA Tour",
        },
        {
          path: "/vi/van-dong-vien",
          label: "Hồ sơ vận động viên",
        },
      ]
    : [
        {
          path: "/rankings",
          label: "Vietnam DUPR rankings",
        },
        {
          path: "/rankings/ppa-tour",
          label: "PPA Tour rankings",
        },
        {
          path: "/players",
          label: "Player profiles",
        },
      ];

  const internalLinksHtml = internalLinks
    .map(
      (link) =>
        `<a href="${escapeHtml(siteUrl + link.path)}">${escapeHtml(link.label)}</a>`,
    )
    .join(" | ");

  const bodyContent = `
<main>
  <header>
    <h1>${escapeHtml(heading)}</h1>
    <p>${escapeHtml(intro)}</p>
  </header>
${tables}
${explainer}
  <p>${sourceLine}</p>
  <p>${internalLinksHtml}</p>
</main>`;

  return htmlResponse(
    buildHtml({
      title,
      description,
      url: siteUrl + rawPath,
      siteUrl,
      lang,
      extraMeta: hreflang,
      bodyContent,
      omitAutoHeader: true,
    }),
  );
}
