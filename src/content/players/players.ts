/**
 * Pro player profiles - trial cluster (SEO expansion round 2, 2026-12-01).
 *
 * Data discipline: every field on a live profile carries a verified source
 * (pickleball.com profile system, PPA Tour, Wikipedia, or ThePickleHub's
 * own coverage) checked on the date in `wprAsOf`. Fields without a pinned
 * source stay OFF the profile - no estimates. Volatile numbers (WPR rank
 * and points) always render next to their as-of date.
 *
 * The latest-news block is a TRIAL fallback: it matches news_items by
 * slug/title token (newsSlugToken / newsTitleToken). The full entity
 * tagging mechanism is a later phase - see the trial PR description.
 */

type LocalizedText = {
  en: string;
  vi: string;
};

export interface PlayerProfile {
  slug: string;
  name: string;
  country: LocalizedText;
  countryCode: string;
  tourLabel: string;
  wprRank: number;
  wprPoints: string;
  wprAsOf: LocalizedText;
  dupr?: {
    singles: string;
    doubles: string;
    note: LocalizedText;
  };
  turnedPro: number;
  heightCm: number;
  plays: LocalizedText;
  residence: LocalizedText;
  born: LocalizedText;
  birthDateISO: string;
  tripleCrowns: number;
  heroImage: string;
  heroImage768: string;
  heroAlt: LocalizedText;
  meta: {
    en: { title: string; description: string };
    vi: { title: string; description: string };
  };
  bio: {
    en: [string, string, string];
    vi: [string, string, string];
  };
  titles: {
    year: number;
    title: LocalizedText;
    detail: LocalizedText;
  }[];
  faq: {
    en: { q: string; a: string }[];
    vi: { q: string; a: string }[];
  };
  nextEvent: {
    name: string;
    dates: LocalizedText;
    location: LocalizedText;
  };
  newsSlugToken: string;
  newsTitleToken: string;
}

// Profile facts verified on December 1, 2026 (pickleball.com rankings
// profile + league page, Wikipedia, ThePickleHub coverage).
export const ANNA_LEIGH_WATERS: PlayerProfile = {
  slug: "anna-leigh-waters",
  name: "Anna Leigh Waters",
  country: {
    en: "United States",
    vi: "Hoa Kỳ",
  },
  countryCode: "us",
  tourLabel: "PPA Tour",
  wprRank: 1,
  wprPoints: "22,010",
  wprAsOf: {
    en: "December 1, 2026",
    vi: "Ngày 1 tháng 12 năm 2026",
  },
  dupr: {
    singles: "6.704",
    doubles: "6.999",
    note: {
      en: "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      vi: "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026.",
    },
  },
  turnedPro: 2019,
  heightCm: 167,
  plays: {
    en: "Right-handed",
    vi: "Tay phải",
  },
  residence: {
    en: "Boynton Beach, Florida",
    vi: "Boynton Beach, Florida",
  },
  born: {
    en: "January 26, 2007, in Allentown, Pennsylvania",
    vi: "Ngày 26 tháng 1 năm 2007 tại Allentown, Pennsylvania",
  },
  birthDateISO: "2007-01-26",
  tripleCrowns: 46,
  heroImage: "/images/players/anna-leigh-waters-hero.webp",
  heroImage768: "/images/players/anna-leigh-waters-hero-768.webp",
  heroAlt: {
    en: "Anna Leigh Waters playing a backhand on the PPA Tour",
    vi: "Anna Leigh Waters đánh trái tay trên PPA Tour",
  },
  meta: {
    en: {
      title: "Anna Leigh Waters - Profile, Ranking and Titles",
      description:
        "Anna Leigh Waters profile: WPR world No. 1 with 22,010 points, 46 career triple crowns, titles timeline, latest news and FAQs on ThePickleHub.",
    },
    vi: {
      title: "Anna Leigh Waters - Hồ sơ, thứ hạng và danh hiệu",
      description:
        "Hồ sơ Anna Leigh Waters: số 1 thế giới WPR với 22.010 điểm, 46 cú ăn ba sự nghiệp, dòng thời gian danh hiệu, tin mới nhất và hỏi đáp.",
    },
  },
  bio: {
    en: [
      "Anna Leigh Waters is a dominant world No. 1 on the PPA Tour. As of December 1, 2026, she holds the top WPR ranking with 22,010 points.",
      "Waters turned professional in 2019 at a young age. Born on January 26, 2007, in Allentown, Pennsylvania, she resides in Boynton Beach, Florida.",
      "Her 2026 highlights include a World Championships triple crown in Dallas, her 46th career triple crown; the Hong Kong Slam mixed doubles title with Ben Johns; and two Daytona Beach Open titles, including a 19th straight women's doubles title with Anna Bright. Next is a Manila showcase on December 9, 2026.",
    ],
    vi: [
      "Anna Leigh Waters là tay vợt số 1 thế giới với phong độ áp đảo trên PPA Tour. Tính đến ngày 1 tháng 12 năm 2026, cô dẫn đầu bảng xếp hạng WPR với 22.010 điểm.",
      "Waters chuyển sang thi đấu chuyên nghiệp vào năm 2019 khi còn rất trẻ. Cô sinh ngày 26 tháng 1 năm 2007 tại Allentown, Pennsylvania và hiện sống tại Boynton Beach, Florida.",
      "Dấu ấn năm 2026 của cô gồm cú ăn ba tại World Championships ở Dallas, lần thứ 46 trong sự nghiệp; chức vô địch đôi nam nữ Hong Kong Slam cùng Ben Johns; và hai danh hiệu Daytona Beach Open, trong đó có danh hiệu đôi nữ thứ 19 liên tiếp cùng Anna Bright. Sự kiện tiếp theo là buổi thi đấu biểu diễn tại Manila ngày 9 tháng 12 năm 2026.",
    ],
  },
  titles: [
    {
      year: 2019,
      title: {
        en: "Turned professional",
        vi: "Chuyển sang thi đấu chuyên nghiệp",
      },
      detail: {
        en: "Began her professional career in 2019.",
        vi: "Bắt đầu sự nghiệp thi đấu chuyên nghiệp vào năm 2019.",
      },
    },
    {
      year: 2026,
      title: {
        en: "Hong Kong Slam mixed doubles champion",
        vi: "Vô địch đôi nam nữ Hong Kong Slam",
      },
      detail: {
        en: "October 2026 - Won with Ben Johns, defeating Patriquin/Bright 11-4, 11-3.",
        vi: "Tháng 10 năm 2026 - Vô địch cùng Ben Johns, đánh bại Patriquin/Bright với tỷ số 11-4, 11-3.",
      },
    },
    {
      year: 2026,
      title: {
        en: "World Championships triple crown",
        vi: "Cú ăn ba tại World Championships",
      },
      detail: {
        en: "November 2026 - Claimed her 46th career triple crown at the World Championships in Dallas.",
        vi: "Tháng 11 năm 2026 - Giành cú ăn ba thứ 46 trong sự nghiệp tại World Championships ở Dallas.",
      },
    },
    {
      year: 2026,
      title: {
        en: "Two Daytona Beach Open titles",
        vi: "Hai danh hiệu tại Daytona Beach Open",
      },
      detail: {
        en: "November 2026 - Won two titles, including her 19th straight women's doubles title with Anna Bright.",
        vi: "Tháng 11 năm 2026 - Giành hai danh hiệu, trong đó có danh hiệu đôi nữ thứ 19 liên tiếp cùng Anna Bright.",
      },
    },
    {
      year: 2026,
      title: {
        en: "Manila showcase (upcoming)",
        vi: "Thi đấu biểu diễn tại Manila (sắp diễn ra)",
      },
      detail: {
        en: "December 9, 2026 - Upcoming showcase in Manila.",
        vi: "Ngày 9 tháng 12 năm 2026 - Sự kiện thi đấu biểu diễn sắp diễn ra tại Manila.",
      },
    },
  ],
  faq: {
    en: [
      {
        q: "Who is Anna Leigh Waters?",
        a: "Anna Leigh Waters is an American professional pickleball player on the PPA Tour and the world No. 1 in the WPR rankings as of December 1, 2026.",
      },
      {
        q: "What is Anna Leigh Waters' world ranking?",
        a: "As of December 1, 2026, she is ranked No. 1 in the WPR with 22,010 points.",
      },
      {
        q: "When did Anna Leigh Waters turn professional?",
        a: "She turned professional in 2019.",
      },
      {
        q: "How many career triple crowns does Anna Leigh Waters have?",
        a: "She has 46 career triple crowns, reaching that total at the World Championships in Dallas in November 2026.",
      },
      {
        q: "Where is Anna Leigh Waters from?",
        a: "She was born on January 26, 2007, in Allentown, Pennsylvania. She resides in Boynton Beach, Florida.",
      },
    ],
    vi: [
      {
        q: "Anna Leigh Waters là ai?",
        a: "Anna Leigh Waters là vận động viên pickleball chuyên nghiệp người Mỹ thi đấu trên PPA Tour và giữ vị trí số 1 thế giới trên bảng xếp hạng WPR tính đến ngày 1 tháng 12 năm 2026.",
      },
      {
        q: "Anna Leigh Waters xếp hạng bao nhiêu thế giới?",
        a: "Tính đến ngày 1 tháng 12 năm 2026, cô đứng số 1 trên bảng xếp hạng WPR với 22.010 điểm.",
      },
      {
        q: "Anna Leigh Waters chuyển sang thi đấu chuyên nghiệp khi nào?",
        a: "Cô chuyển sang thi đấu chuyên nghiệp vào năm 2019.",
      },
      {
        q: "Anna Leigh Waters đã giành bao nhiêu cú ăn ba trong sự nghiệp?",
        a: "Cô đã giành 46 cú ăn ba trong sự nghiệp, đạt cột mốc này tại World Championships ở Dallas vào tháng 11 năm 2026.",
      },
      {
        q: "Anna Leigh Waters đến từ đâu?",
        a: "Cô sinh ngày 26 tháng 1 năm 2007 tại Allentown, Pennsylvania. Cô hiện sống tại Boynton Beach, Florida.",
      },
    ],
  },
  nextEvent: {
    name: "Manila showcase",
    dates: {
      en: "December 9, 2026",
      vi: "Ngày 9 tháng 12 năm 2026",
    },
    location: {
      en: "Manila",
      vi: "Manila",
    },
  },
  newsSlugToken: "waters",
  newsTitleToken: "Waters",
};

export interface PlayerIndexEntry {
  slug: string;
  name: string;
  nameVi?: string;
  countryCode: string;
  status: "live" | "upcoming";
}

export const PLAYER_INDEX: PlayerIndexEntry[] = [
  { slug: "anna-leigh-waters", name: "Anna Leigh Waters", countryCode: "us", status: "live" },
  { slug: "ben-johns", name: "Ben Johns", countryCode: "us", status: "upcoming" },
  { slug: "quang-duong", name: "Quang Duong", nameVi: "Quang Dương", countryCode: "vn", status: "upcoming" },
  { slug: "ly-hoang-nam", name: "Ly Hoang Nam", nameVi: "Lý Hoàng Nam", countryCode: "vn", status: "upcoming" },
  { slug: "anna-bright", name: "Anna Bright", countryCode: "us", status: "upcoming" },
  { slug: "gabe-tardio", name: "Gabe Tardio", countryCode: "bo", status: "upcoming" },
  { slug: "federico-staksrud", name: "Federico Staksrud", countryCode: "ar", status: "upcoming" },
  { slug: "hunter-johnson", name: "Hunter Johnson", countryCode: "us", status: "upcoming" },
  { slug: "chris-haworth", name: "Chris Haworth", countryCode: "us", status: "upcoming" },
  { slug: "phuc-huynh", name: "Phuc Huynh", nameVi: "Phúc Huỳnh", countryCode: "vn", status: "upcoming" },
];

export function getPlayerProfile(slug: string): PlayerProfile | undefined {
  return slug === ANNA_LEIGH_WATERS.slug ? ANNA_LEIGH_WATERS : undefined;
}

export const PLAYERS_HUB_PATHS = {
  en: "/players",
  vi: "/vi/van-dong-vien",
} as const;

export function playerProfilePath(slug: string, lang: "en" | "vi"): string {
  return lang === "vi" ? `/vi/van-dong-vien/${slug}` : `/players/${slug}`;
}

export const PLAYERS_HUB_COPY = {
  meta: {
    en: {
      title: "Pro Player Profiles - Rankings, Titles and News",
      description:
        "Profiles of the top professional pickleball players: world rankings, career titles, latest news and FAQs, tracked by ThePickleHub.",
    },
    vi: {
      title: "Hồ sơ vận động viên - Thứ hạng, danh hiệu và tin tức",
      description:
        "Hồ sơ các vận động viên pickleball chuyên nghiệp hàng đầu: thứ hạng thế giới, danh hiệu sự nghiệp, tin mới nhất và hỏi đáp từ ThePickleHub.",
    },
  },
  h1: {
    en: "Pro Player Profiles",
    vi: "Hồ sơ vận động viên chuyên nghiệp",
  },
  intro: {
    en: "Rankings, title timelines and the latest news for the players shaping professional pickleball.",
    vi: "Thứ hạng, dòng thời gian danh hiệu và tin tức mới nhất về những vận động viên đang định hình pickleball chuyên nghiệp.",
  },
  liveBadge: {
    en: "World No. 1",
    vi: "Số 1 thế giới",
  },
  viewProfile: {
    en: "View profile",
    vi: "Xem hồ sơ",
  },
  comingSoon: {
    en: "Profile coming soon",
    vi: "Hồ sơ sắp ra mắt",
  },
  searchPlaceholder: {
    en: "Search players by name...",
    vi: "Tìm vận động viên theo tên...",
  },
  noResults: {
    en: "No players found for \"{name}\".",
    vi: "Không tìm thấy vận động viên nào khớp \"{name}\".",
  },
  clearSearch: {
    en: "Clear search",
    vi: "Xoá tìm kiếm",
  },
} as const;
