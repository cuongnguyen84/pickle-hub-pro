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
// Optional fields are omitted from the page when absent.
// For English-only profiles (hasVi false), the vi slots of localized
// fields hold empty strings and are never rendered.
export interface PlayerProfile {
  slug: string;
  name: string;
  nameVi?: string;
  hasVi: boolean;
  country: LocalizedText;
  countryCode: string;
  tourLabel: string;
  wprRank?: number;
  wprPoints?: string;
  wprAsOf?: LocalizedText;
  dupr?: {
    singles?: string;
    doubles?: string;
    note: LocalizedText;
  };
  extraStats?: {
    label: LocalizedText;
    value: LocalizedText;
    sub?: LocalizedText;
  }[];
  turnedPro?: number;
  heightCm?: number;
  plays?: LocalizedText;
  residence?: LocalizedText;
  born?: LocalizedText;
  birthDateISO?: string;
  tripleCrowns?: number;
  heroImage?: string;
  heroImage768?: string;
  heroAlt?: LocalizedText;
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
  nextEvent?: {
    name: string;
    dates: LocalizedText;
    location: LocalizedText;
  };
  newsSlugToken: string;
  newsTitleToken: string;
}

export const ANNA_LEIGH_WATERS: PlayerProfile = {
  slug: "anna-leigh-waters",
  name: "Anna Leigh Waters",
  hasVi: true,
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

export const BEN_JOHNS: PlayerProfile = {
  "slug": "ben-johns",
  "name": "Ben Johns",
  "nameVi": "Ben Johns",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 1,
  "wprPoints": "17,747.5",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.437",
    "doubles": "7.032",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR lấy từ bảng xếp hạng trên dupr.com, tra cứu ngày 1 tháng 12 năm 2026."
    }
  },
  "tripleCrowns": 21,
  "turnedPro": 2016,
  "heightCm": 185,
  "plays": {
    "en": "Right-handed",
    "vi": "Thuận tay phải"
  },
  "residence": {
    "en": "Boca Raton, Florida",
    "vi": "Boca Raton, Florida"
  },
  "heroImage": "/images/players/ben-johns-hero.webp",
  "heroImage768": "/images/players/ben-johns-hero-768.webp",
  "heroAlt": {
    "en": "Ben Johns smiling on court at the 2026 Pickleball World Championships",
    "vi": "Ben Johns mỉm cười trên sân tại Pickleball World Championships 2026"
  },
  "meta": {
    "en": {
      "title": "Ben Johns - Profile, Rankings, Titles and News",
      "description": "Explore Ben Johns' profile, career titles, WPR and DUPR rankings, 2026 results with Anna Leigh Waters, and his upcoming PJ Tokyo Challenger appearance."
    },
    "vi": {
      "title": "Ben Johns - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Khám phá hồ sơ Ben Johns, các danh hiệu sự nghiệp, thứ hạng WPR và DUPR, kết quả năm 2026 cùng Anna Leigh Waters và giải PJ Tokyo Challenger sắp tới."
    }
  },
  "bio": {
    "en": [
      "Ben Johns is the sport's most successful male player by career marks. He held the No. 1 ranking in all three divisions for most of 2020-2024 and recorded a 108-match singles winning streak. His career record includes more than 150 PPA Tour titles and 21 triple crowns, more than any other man.",
      "In 2026, Johns and Anna Leigh Waters won the World Championships mixed doubles title on November 8, defeating Jorja Johnson and JW Johnson in five games. They also won mixed doubles titles at the Hong Kong Slam on October 25 and the Daytona Beach Open on November 23. Johns also won the MLP Nations Cup undefeated with Team USA at the event held October 30 - November 1.",
      "As of November 25, 2026, Johns is No. 1 in the WPR with 17,747.5 points. His DUPR ratings are 6.437 in singles and 7.032 in doubles. His next event is the PJ Tokyo Challenger on December 7-9, 2026, in Ariake, Tokyo. In his first event in Japan, he will play men's doubles with Yuta Funamizu, the first Japanese player in MLP."
    ],
    "vi": [
      "Ben Johns là tay vợt nam thành công nhất của môn pickleball xét theo thành tích sự nghiệp. Anh giữ vị trí số 1 ở cả ba nội dung trong phần lớn giai đoạn 2020-2024 và có chuỗi 108 trận thắng liên tiếp ở nội dung đơn. Thành tích sự nghiệp của anh bao gồm hơn 150 danh hiệu PPA Tour và 21 cú ăn ba, nhiều hơn bất kỳ tay vợt nam nào khác.",
      "Johns và Anna Leigh Waters giành chức vô địch đôi nam nữ tại World Championships vào ngày 8 tháng 11 năm 2026, đánh bại Jorja Johnson và JW Johnson sau 5 ván đấu. Họ cũng giành chức vô địch đôi nam nữ tại Hong Kong Slam vào ngày 25 tháng 10 năm 2026 và Daytona Beach Open vào ngày 23 tháng 11 năm 2026. Johns còn cùng Team USA vô địch MLP Nations Cup với thành tích bất bại tại giải đấu diễn ra từ ngày 30 tháng 10 đến ngày 1 tháng 11 năm 2026.",
      "Tính đến ngày 25 tháng 11 năm 2026, Johns đứng số 1 trên bảng xếp hạng WPR với 17,747.5 điểm. Điểm DUPR của anh là 6.437 ở nội dung đơn và 7.032 ở nội dung đôi. Giải đấu tiếp theo của anh là PJ Tokyo Challenger, diễn ra từ ngày 7 đến ngày 9 tháng 12 năm 2026 tại Ariake, Tokyo. Trong lần đầu thi đấu tại Nhật Bản, anh sẽ đánh đôi nam cùng Yuta Funamizu, tay vợt Nhật Bản đầu tiên thi đấu tại MLP."
    ]
  },
  "nextEvent": {
    "name": "PJ Tokyo Challenger",
    "dates": {
      "en": "Dec 7-9, 2026",
      "vi": "Ngày 7-9 tháng 12 năm 2026"
    },
    "location": {
      "en": "Ariake, Tokyo, Japan",
      "vi": "Ariake, Tokyo, Nhật Bản"
    }
  },
  "newsSlugToken": "ben-johns",
  "newsTitleToken": "Ben Johns",
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open mixed doubles champion with Anna Leigh Waters",
        "vi": "Vô địch đôi nam nữ World Championships"
      },
      "detail": {
        "en": "Beat Anna Bright and Christian Alshon 11-4, 11-8 in the final on November 23, 2026.",
        "vi": "Cùng Anna Leigh Waters, anh đánh bại Jorja Johnson và JW Johnson với tỷ số 9-11, 11-6, 11-9, 3-11, 11-4 trong trận chung kết ngày 8 tháng 11 năm 2026 tại Dallas."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "World Championships mixed doubles champion with Anna Leigh Waters",
        "vi": "Vô địch đôi nam nữ Daytona Beach Open"
      },
      "detail": {
        "en": "Beat Jorja Johnson and JW Johnson 9-11, 11-6, 11-9, 3-11, 11-4 in the final on November 8, 2026, in Dallas.",
        "vi": "Cùng Anna Leigh Waters, anh đánh bại Anna Bright và Christian Alshon với tỷ số 11-4, 11-8 trong trận chung kết ngày 23 tháng 11 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MLP Nations Cup champion with Team USA",
        "vi": "Vô địch đôi nam nữ Hong Kong Slam"
      },
      "detail": {
        "en": "The United States won the October 30 - November 1, 2026 tournament undefeated.",
        "vi": "Cùng Anna Leigh Waters, anh đánh bại Hayden Patriquin và Anna Bright với tỷ số 11-4, 11-3 trong trận chung kết ngày 25 tháng 10 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Hong Kong Slam mixed doubles champion with Anna Leigh Waters",
        "vi": "Vô địch MLP Nations Cup cùng Team USA"
      },
      "detail": {
        "en": "Beat Hayden Patriquin and Anna Bright 11-4, 11-3 in the final on October 25, 2026.",
        "vi": "Hoa Kỳ vô địch giải đấu diễn ra từ ngày 30 tháng 10 đến ngày 1 tháng 11 năm 2026 với thành tích bất bại."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Career marks through 2024",
        "vi": "Các cột mốc sự nghiệp tính đến hết năm 2024"
      },
      "detail": {
        "en": "Ranked No. 1 in all three divisions for most of 2020-2024, with a 108-match singles winning streak and more than 150 PPA Tour titles. His 21 triple crowns were the most by any male player.",
        "vi": "Giữ vị trí số 1 ở cả ba nội dung trong phần lớn giai đoạn 2020-2024, có chuỗi 108 trận thắng liên tiếp ở nội dung đơn, hơn 150 danh hiệu PPA Tour và 21 cú ăn ba, nhiều hơn bất kỳ tay vợt nam nào khác."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What is Ben Johns' world ranking?",
        "a": "He was No. 1 in the WPR with 17,747.5 points as of November 25, 2026."
      },
      {
        "q": "What are Ben Johns' DUPR ratings?",
        "a": "His ratings were 6.437 in singles and 7.032 in doubles, according to the dupr.com rankings accessed on December 1, 2026."
      },
      {
        "q": "How many triple crowns has Ben Johns won?",
        "a": "He has won 21 triple crowns, more than any other male player."
      },
      {
        "q": "Who does Ben Johns play mixed doubles with?",
        "a": "Anna Leigh Waters. Together they won the 2026 World Championships, Daytona Beach Open and Hong Kong Slam mixed doubles titles."
      },
      {
        "q": "What is Ben Johns' next event?",
        "a": "The PJ Tokyo Challenger on December 7-9, 2026, in Ariake, Tokyo. He will play men's doubles with Yuta Funamizu in his first event in Japan."
      }
    ],
    "vi": [
      {
        "q": "Ben Johns đứng thứ mấy trên bảng xếp hạng thế giới?",
        "a": "Anh đứng số 1 trên bảng xếp hạng WPR với 17,747.5 điểm, tính đến ngày 25 tháng 11 năm 2026."
      },
      {
        "q": "Điểm DUPR của Ben Johns là bao nhiêu?",
        "a": "6.437 ở nội dung đơn và 7.032 ở nội dung đôi, theo bảng xếp hạng trên dupr.com được tra cứu ngày 1 tháng 12 năm 2026."
      },
      {
        "q": "Ben Johns đã giành được bao nhiêu cú ăn ba?",
        "a": "21 cú ăn ba, nhiều hơn bất kỳ tay vợt nam nào khác."
      },
      {
        "q": "Ben Johns đánh đôi nam nữ cùng ai?",
        "a": "Anna Leigh Waters. Họ cùng nhau giành chức vô địch đôi nam nữ tại World Championships, Daytona Beach Open và Hong Kong Slam năm 2026."
      },
      {
        "q": "Giải đấu tiếp theo của Ben Johns là gì?",
        "a": "PJ Tokyo Challenger, diễn ra từ ngày 7 đến ngày 9 tháng 12 năm 2026 tại Ariake, Tokyo. Trong lần đầu thi đấu tại Nhật Bản, anh sẽ đánh đôi nam cùng Yuta Funamizu."
      }
    ]
  }
};

export const QUANG_DUONG: PlayerProfile = {
  "slug": "quang-duong",
  "name": "Quang Duong",
  "nameVi": "Quang Dương",
  "hasVi": true,
  "country": {
    "en": "Vietnam",
    "vi": "Việt Nam"
  },
  "countryCode": "vn",
  "tourLabel": "APP Tour",
  "extraStats": [
    {
      "label": {
        "en": "PPA singles rank",
        "vi": "Thứ hạng đánh đơn PPA"
      },
      "value": {
        "en": "No. 7",
        "vi": "No. 7"
      },
      "sub": {
        "en": "November 2026",
        "vi": "Tháng 11 năm 2026"
      }
    },
    {
      "label": {
        "en": "APP Asia gold medals",
        "vi": "Huy chương vàng APP Asia"
      },
      "value": {
        "en": "2",
        "vi": "2"
      },
      "sub": {
        "en": "Penang, July 2026",
        "vi": "Penang, tháng 7 năm 2026"
      }
    }
  ],
  "heroImage": "/images/players/quang-duong-hero.webp",
  "heroImage768": "/images/players/quang-duong-hero-768.webp",
  "heroAlt": {
    "en": "Quang Duong holding the champion cheque on the Sabah Open podium",
    "vi": "Quang Dương cầm tấm séc dành cho nhà vô địch trên bục trao giải Sabah Open"
  },
  "meta": {
    "en": {
      "title": "Quang Duong - Profile, Titles and News",
      "description": "Meet Quang Duong, ranked No. 7 in PPA men's singles in November 2026. Explore his titles, recent results, APP Tour contract and next event in HCMC."
    },
    "vi": {
      "title": "Quang Dương - Hồ sơ, danh hiệu và tin tức",
      "description": "Tìm hiểu về Quang Dương, hạng 7 đơn nam PPA tháng 11 năm 2026. Khám phá danh hiệu, kết quả gần đây, hợp đồng APP Tour và giải đấu sắp tới tại TP.HCM."
    }
  },
  "bio": {
    "en": [
      "Quang Duong is a 20-year-old professional pickleball player from Hanoi, Vietnam, ranked No. 7 in PPA Tour men's singles in November 2026. In 2026, he signed a multi-year, non-exclusive contract with the APP Tour covering four APP events per season and moved from Selkirk to a sponsorship with Sypik.",
      "His 2026 season included two gold medals at the APP Asia event in Penang in July, in singles and men's doubles, followed by a men's doubles bronze medal with the Vietnam team at the World Cup in Da Nang in September. He won the Sabah Open singles title in November. At the VTV9 Open on November 22, he reached the men's doubles final with Harsh Mehta and the mixed doubles final, losing both to pairs featuring Ly Hoang Nam. On November 29, Duong and Mehta finished runners-up in men's doubles at the Vietnam Masters, losing to Livornese Jr and Munro 12-10, 9-11, 11-8, 11-7.",
      "Next, Duong headlines the APP Asia HCMC Open on December 10-13, 2026, at VIAS Pickleball Academy in Ho Chi Minh City. It will be the first APP Asia event held in Vietnam."
    ],
    "vi": [
      "Quang Dương là tay vợt pickleball chuyên nghiệp 20 tuổi đến từ Hà Nội, Việt Nam, xếp hạng 7 nội dung đơn nam PPA Tour vào tháng 11 năm 2026. Trong năm 2026, anh ký hợp đồng không độc quyền có thời hạn nhiều năm với APP Tour để tham dự bốn giải APP mỗi mùa, đồng thời chuyển từ nhà tài trợ Selkirk sang Sypik.",
      "Trong mùa giải 2026, anh giành hai huy chương vàng ở các nội dung đơn và đôi nam tại giải APP Asia ở Penang vào tháng 7, sau đó giành huy chương đồng đôi nam cùng đội tuyển Việt Nam tại World Cup ở Đà Nẵng vào tháng 9. Anh giành chức vô địch đơn nam Sabah Open vào tháng 11. Tại VTV9 Open ngày 22 tháng 11, anh vào chung kết đôi nam cùng Harsh Mehta và chung kết đôi nam nữ, nhưng đều thua các cặp có Lý Hoàng Nam góp mặt. Ngày 29 tháng 11, Quang Dương và Mehta giành ngôi Á quân đôi nam tại Vietnam Masters sau khi thua Livornese Jr và Munro với tỷ số 12-10, 9-11, 11-8, 11-7.",
      "Tiếp theo, Quang Dương sẽ là gương mặt tâm điểm tại APP Asia HCMC Open, diễn ra từ ngày 10 đến ngày 13 tháng 12 năm 2026 tại VIAS Pickleball Academy ở Thành phố Hồ Chí Minh. Đây sẽ là giải APP Asia đầu tiên được tổ chức tại Việt Nam."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Vietnam Masters men's doubles finalist",
        "vi": "Á quân đôi nam Vietnam Masters"
      },
      "detail": {
        "en": "Finished runner-up with Harsh Mehta on November 29, 2026, losing to Livornese Jr and Munro 12-10, 9-11, 11-8, 11-7.",
        "vi": "Giành ngôi Á quân cùng Harsh Mehta ngày 29 tháng 11 năm 2026 sau khi thua Livornese Jr và Munro với tỷ số 12-10, 9-11, 11-8, 11-7."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "VTV9 Open two finals",
        "vi": "Hai trận chung kết tại VTV9 Open"
      },
      "detail": {
        "en": "Reached the men's doubles final with Harsh Mehta and the mixed doubles final on November 22, 2026, losing both to Ly Hoang Nam's pairs.",
        "vi": "Vào chung kết đôi nam cùng Harsh Mehta và chung kết đôi nam nữ ngày 22 tháng 11 năm 2026, nhưng đều thua các cặp có Lý Hoàng Nam góp mặt."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Sabah Open men's singles champion",
        "vi": "Vô địch đơn nam Sabah Open"
      },
      "detail": {
        "en": "Won the men's singles title at the Sabah Open, held November 6-9, 2026.",
        "vi": "Giành chức vô địch đơn nam tại Sabah Open, diễn ra từ ngày 6 đến ngày 9 tháng 11 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "World Cup Da Nang men's doubles bronze",
        "vi": "Huy chương đồng đôi nam World Cup Đà Nẵng"
      },
      "detail": {
        "en": "Earned a men's doubles bronze medal with the Vietnam team at the World Cup in Da Nang in September 2026.",
        "vi": "Giành huy chương đồng đôi nam cùng đội tuyển Việt Nam tại World Cup ở Đà Nẵng vào tháng 9 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "APP Asia Penang double gold",
        "vi": "Cú đúp huy chương vàng APP Asia Penang"
      },
      "detail": {
        "en": "Won the singles and men's doubles titles at the APP Asia event in Penang in July 2026.",
        "vi": "Giành chức vô địch ở các nội dung đơn và đôi nam tại giải APP Asia ở Penang vào tháng 7 năm 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Quang Duong from?",
        "a": "Quang Duong is from Hanoi, Vietnam. He is 20 years old."
      },
      {
        "q": "What is Quang Duong's singles ranking?",
        "a": "Quang Duong was ranked No. 7 in PPA Tour men's singles in November 2026."
      },
      {
        "q": "Which tour did Quang Duong sign with?",
        "a": "In 2026, Quang Duong signed a multi-year, non-exclusive contract with the APP Tour covering four APP events per season."
      },
      {
        "q": "Which titles did Quang Duong win in 2026?",
        "a": "He won two APP Asia gold medals in Penang in July 2026, in singles and men's doubles, and the Sabah Open men's singles title in November."
      },
      {
        "q": "What is Quang Duong's next event?",
        "a": "His next event is the APP Asia HCMC Open on December 10-13, 2026, at VIAS Pickleball Academy in Ho Chi Minh City. It will be the first APP Asia event held in Vietnam."
      }
    ],
    "vi": [
      {
        "q": "Quang Dương đến từ đâu?",
        "a": "Quang Dương đến từ Hà Nội, Việt Nam. Anh hiện 20 tuổi."
      },
      {
        "q": "Quang Dương xếp hạng bao nhiêu ở nội dung đơn?",
        "a": "Quang Dương xếp hạng 7 nội dung đơn nam PPA Tour vào tháng 11 năm 2026."
      },
      {
        "q": "Quang Dương ký hợp đồng với hệ thống giải đấu nào?",
        "a": "Trong năm 2026, Quang Dương ký hợp đồng không độc quyền có thời hạn nhiều năm với APP Tour để tham dự bốn giải APP mỗi mùa."
      },
      {
        "q": "Quang Dương giành những danh hiệu nào trong năm 2026?",
        "a": "Anh giành hai huy chương vàng APP Asia tại Penang vào tháng 7 năm 2026 ở các nội dung đơn và đôi nam, cùng chức vô địch đơn nam Sabah Open vào tháng 11."
      },
      {
        "q": "Giải đấu tiếp theo của Quang Dương là gì?",
        "a": "Giải đấu tiếp theo của anh là APP Asia HCMC Open, diễn ra từ ngày 10 đến ngày 13 tháng 12 năm 2026 tại VIAS Pickleball Academy ở Thành phố Hồ Chí Minh. Đây sẽ là giải APP Asia đầu tiên được tổ chức tại Việt Nam."
      }
    ]
  },
  "nextEvent": {
    "name": "APP Asia HCMC Open",
    "dates": {
      "en": "Dec 10-13, 2026",
      "vi": "Ngày 10-13 tháng 12 năm 2026"
    },
    "location": {
      "en": "VIAS Pickleball Academy, Ho Chi Minh City",
      "vi": "VIAS Pickleball Academy, Thành phố Hồ Chí Minh"
    }
  },
  "newsSlugToken": "quang-duong",
  "newsTitleToken": "Quang Duong"
};

export const LY_HOANG_NAM: PlayerProfile = {
  "slug": "ly-hoang-nam",
  "name": "Ly Hoang Nam",
  "nameVi": "Lý Hoàng Nam",
  "hasVi": true,
  "country": {
    "en": "Vietnam",
    "vi": "Việt Nam"
  },
  "countryCode": "vn",
  "tourLabel": "D-Joy Tour",
  "dupr": {
    "singles": "6.196",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng trên dupr.com, tra cứu ngày 1 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Vietnam Masters 2026",
        "vi": "Vietnam Masters 2026"
      },
      "value": {
        "en": "Champion",
        "vi": "Vô địch"
      },
      "sub": {
        "en": "Men's singles Pro",
        "vi": "Đơn nam Pro"
      }
    }
  ],
  "heroImage": "/images/players/ly-hoang-nam-hero.webp",
  "heroImage768": "/images/players/ly-hoang-nam-hero-768.webp",
  "heroAlt": {
    "en": "Ly Hoang Nam in action wearing a black shirt with the Vietnam flag",
    "vi": "Lý Hoàng Nam đang thi đấu, mặc áo đen có cờ Việt Nam"
  },
  "meta": {
    "en": {
      "title": "Ly Hoang Nam - Profile, Titles and News",
      "description": "Explore Ly Hoang Nam's pickleball profile, 6.196 DUPR singles rating, 2026 Vietnam Masters title, VTV9 Open victories and upcoming National Games."
    },
    "vi": {
      "title": "Lý Hoàng Nam - Hồ sơ, danh hiệu và tin tức",
      "description": "Khám phá hồ sơ pickleball Lý Hoàng Nam, điểm DUPR đơn 6.196, chức vô địch Vietnam Masters 2026, các danh hiệu VTV9 Open và Đại hội Thể thao toàn quốc sắp tới."
    }
  },
  "bio": {
    "en": [
      "Ly Hoang Nam is Vietnam's leading male pickleball player in ThePickleHub's coverage and the headline name of the CAND (People's Public Security) delegation for the 2026 National Games. His DUPR singles rating is 6.196, listed under the name Nam Ly Hoang.",
      "On November 22, 2026, he won two titles at the VTV9 Open, beating Quang Duong's pairs in both finals. He claimed men's doubles with Tong Nhat Minh after a 2-0 win over Quang Duong and Harsh Mehta, and mixed doubles with Megan Fudge.",
      "On November 29, 2026, he won the Vietnam Masters men's singles Pro title. He beat Ronan Camron 11-4, 10-12, 11-1 in the quarterfinals, Aditya Nandal 11-7, 11-4 in the semifinals and Phuc Huynh 11-2, 11-7 in the final. Next, he plays the National Games on December 5-9, 2026 at NSC The Global City in Ho Chi Minh City."
    ],
    "vi": [
      "Lý Hoàng Nam là tay vợt pickleball nam hàng đầu Việt Nam theo các bài viết của ThePickleHub và là gương mặt nổi bật nhất của đoàn Công an nhân dân (CAND) tại Đại hội Thể thao toàn quốc năm 2026. Điểm DUPR đơn của anh là 6.196, được niêm yết dưới tên Nam Ly Hoang.",
      "Ngày 22 tháng 11 năm 2026, anh giành hai chức vô địch tại VTV9 Open, đánh bại các cặp đấu của Quang Duong trong cả hai trận chung kết. Anh vô địch đôi nam cùng Tong Nhat Minh sau chiến thắng 2-0 trước Quang Duong và Harsh Mehta, đồng thời vô địch đôi nam nữ cùng Megan Fudge.",
      "Ngày 29 tháng 11 năm 2026, anh giành chức vô địch đơn nam Pro tại Vietnam Masters. Anh đánh bại Ronan Camron với tỷ số 11-4, 10-12, 11-1 ở tứ kết, Aditya Nandal với tỷ số 11-7, 11-4 ở bán kết và Phuc Huynh với tỷ số 11-2, 11-7 trong trận chung kết. Tiếp theo, anh sẽ tranh tài tại Đại hội Thể thao toàn quốc từ ngày 5 đến ngày 9 tháng 12 năm 2026 tại NSC The Global City, Thành phố Hồ Chí Minh."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Vietnam Masters men's singles Pro champion",
        "vi": "Vô địch đơn nam Pro Vietnam Masters"
      },
      "detail": {
        "en": "Beat Phuc Huynh 11-2, 11-7 in the final on November 29, 2026.",
        "vi": "Đánh bại Phuc Huynh với tỷ số 11-2, 11-7 trong trận chung kết ngày 29 tháng 11 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "VTV9 Open men's doubles champion with Tong Nhat Minh",
        "vi": "Vô địch đôi nam VTV9 Open cùng Tong Nhat Minh"
      },
      "detail": {
        "en": "Beat Quang Duong and Harsh Mehta 2-0 in the final on November 22, 2026.",
        "vi": "Đánh bại Quang Duong và Harsh Mehta với tỷ số 2-0 trong trận chung kết ngày 22 tháng 11 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "VTV9 Open mixed doubles champion with Megan Fudge",
        "vi": "Vô địch đôi nam nữ VTV9 Open cùng Megan Fudge"
      },
      "detail": {
        "en": "Beat Quang Duong's pair in the final on November 22, 2026.",
        "vi": "Đánh bại cặp đấu của Quang Duong trong trận chung kết ngày 22 tháng 11 năm 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Ly Hoang Nam?",
        "a": "Ly Hoang Nam is Vietnam's leading male pickleball player in ThePickleHub's coverage and the headline name of the CAND (People's Public Security) delegation for the 2026 National Games."
      },
      {
        "q": "What is Ly Hoang Nam's DUPR rating?",
        "a": "His DUPR singles rating is 6.196 in the dupr.com rankings read December 1, 2026, where he is listed as Nam Ly Hoang."
      },
      {
        "q": "What is Ly Hoang Nam's latest title?",
        "a": "His latest title is the 2026 Vietnam Masters men's singles Pro championship. He beat Phuc Huynh 11-2, 11-7 in the final on November 29, 2026."
      },
      {
        "q": "What were Ly Hoang Nam's results at the VTV9 Open?",
        "a": "He won two titles on November 22, 2026: men's doubles with Tong Nhat Minh and mixed doubles with Megan Fudge."
      },
      {
        "q": "What is Ly Hoang Nam's next event?",
        "a": "His next event is the National Games, December 5-9, 2026 at NSC The Global City in Ho Chi Minh City."
      }
    ],
    "vi": [
      {
        "q": "Lý Hoàng Nam là ai?",
        "a": "Lý Hoàng Nam là tay vợt pickleball nam hàng đầu Việt Nam theo các bài viết của ThePickleHub và là gương mặt nổi bật nhất của đoàn Công an nhân dân (CAND) tại Đại hội Thể thao toàn quốc năm 2026."
      },
      {
        "q": "Điểm DUPR của Lý Hoàng Nam là bao nhiêu?",
        "a": "Điểm DUPR đơn của anh là 6.196 theo bảng xếp hạng trên dupr.com được tra cứu ngày 1 tháng 12 năm 2026, trong đó anh được niêm yết dưới tên Nam Ly Hoang."
      },
      {
        "q": "Danh hiệu mới nhất của Lý Hoàng Nam là gì?",
        "a": "Danh hiệu mới nhất của anh là chức vô địch đơn nam Pro tại Vietnam Masters 2026. Anh đánh bại Phuc Huynh với tỷ số 11-2, 11-7 trong trận chung kết ngày 29 tháng 11 năm 2026."
      },
      {
        "q": "Lý Hoàng Nam đạt kết quả thế nào tại VTV9 Open?",
        "a": "Anh giành hai chức vô địch ngày 22 tháng 11 năm 2026: đôi nam cùng Tong Nhat Minh và đôi nam nữ cùng Megan Fudge."
      },
      {
        "q": "Lý Hoàng Nam sẽ tham dự sự kiện nào tiếp theo?",
        "a": "Sự kiện tiếp theo của anh là Đại hội Thể thao toàn quốc, diễn ra từ ngày 5 đến ngày 9 tháng 12 năm 2026 tại NSC The Global City, Thành phố Hồ Chí Minh."
      }
    ]
  },
  "nextEvent": {
    "name": "National Games 2026",
    "dates": {
      "en": "Dec 5-9, 2026",
      "vi": "Ngày 5-9 tháng 12 năm 2026"
    },
    "location": {
      "en": "NSC The Global City, Ho Chi Minh City",
      "vi": "NSC The Global City, Thành phố Hồ Chí Minh"
    }
  },
  "newsSlugToken": "ly-hoang-nam",
  "newsTitleToken": "Ly Hoang Nam"
};

export const ANNA_BRIGHT: PlayerProfile = {
  "slug": "anna-bright",
  "name": "Anna Bright",
  "hasVi": false,
  "country": {
    "en": "United States",
    "vi": ""
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 2,
  "wprPoints": "17,663",
  "wprAsOf": {
    "en": "December 1, 2026",
    "vi": ""
  },
  "dupr": {
    "doubles": "6.604",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": ""
    }
  },
  "turnedPro": 2022,
  "heightCm": 170,
  "plays": {
    "en": "Right-handed",
    "vi": ""
  },
  "residence": {
    "en": "Pompano Beach, Florida",
    "vi": ""
  },
  "heroImage": "/images/players/anna-bright-hero.webp",
  "heroImage768": "/images/players/anna-bright-hero-768.webp",
  "heroAlt": {
    "en": "Anna Bright at the net during a women's doubles match",
    "vi": ""
  },
  "meta": {
    "en": {
      "title": "Anna Bright - Profile, Rankings, Titles and News",
      "description": "Anna Bright's profile covers her WPR No. 2 ranking, 6.604 DUPR doubles rating, 2026 titles, recent results and upcoming PPA Tour pickleball events."
    },
    "vi": {
      "title": "",
      "description": ""
    }
  },
  "bio": {
    "en": [
      "Anna Bright is a former UC Berkeley varsity tennis player who reached a career-high No. 13 in the national college rankings. She worked as an account manager at DUPR before turning professional in 2022. Sponsored by JOOLA, she is now one of the top women's doubles players on the PPA Tour.",
      "Bright and Anna Leigh Waters won the 2026 World Championships women's doubles title. They also won the Daytona Beach Open women's doubles title on November 23, 2026, their 19th straight women's doubles title together. In mixed doubles, Bright reached the Hong Kong Slam final with Hayden Patriquin, losing to Ben Johns and Waters on October 25, 2026. She also reached the Daytona Beach Open final with Christian Alshon, losing to Waters and Johns on November 23, 2026.",
      "As of December 1, 2026, Bright holds the WPR No. 2 ranking with 17,663 points and a DUPR doubles rating of 6.604. Her next event is the PJ Tokyo Challenger on December 7-9, 2026, in Tokyo, marking her first event in Japan."
    ],
    "vi": [
      "",
      "",
      ""
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "World Championships women's doubles champion",
        "vi": ""
      },
      "detail": {
        "en": "Won the women's doubles title with Anna Leigh Waters.",
        "vi": ""
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open women's doubles champion",
        "vi": ""
      },
      "detail": {
        "en": "Won with Anna Leigh Waters on November 23, 2026, their 19th straight women's doubles title together.",
        "vi": ""
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open mixed doubles finalist",
        "vi": ""
      },
      "detail": {
        "en": "Partnered with Christian Alshon and lost to Anna Leigh Waters and Ben Johns 11-4, 11-8 in the final on November 23, 2026.",
        "vi": ""
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Hong Kong Slam mixed doubles finalist",
        "vi": ""
      },
      "detail": {
        "en": "Partnered with Hayden Patriquin and lost to Ben Johns and Anna Leigh Waters 11-4, 11-3 in the final on October 25, 2026.",
        "vi": ""
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What is Anna Bright's world ranking?",
        "a": "Anna Bright is WPR No. 2 with 17,663 points as of December 1, 2026."
      },
      {
        "q": "What is Anna Bright's DUPR rating?",
        "a": "Anna Bright has a DUPR doubles rating of 6.604, from the dupr.com rankings read December 1, 2026."
      },
      {
        "q": "Who does Anna Bright play women's doubles with?",
        "a": "Anna Bright plays women's doubles with Anna Leigh Waters. They won 19 straight women's doubles titles together through the 2026 Daytona Beach Open."
      },
      {
        "q": "What was Anna Bright's background before professional pickleball?",
        "a": "Anna Bright played varsity tennis at UC Berkeley, reaching a career-high No. 13 in the national college rankings. She also worked as an account manager at DUPR before turning professional in 2022."
      },
      {
        "q": "What is Anna Bright's next event?",
        "a": "Anna Bright's next event is the PJ Tokyo Challenger on December 7-9, 2026, in Tokyo. It will be her first event in Japan."
      }
    ],
    "vi": [
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      }
    ]
  },
  "nextEvent": {
    "name": "PJ Tokyo Challenger",
    "dates": {
      "en": "Dec 7-9, 2026",
      "vi": ""
    },
    "location": {
      "en": "Koto-ku, Tokyo, Japan",
      "vi": ""
    }
  },
  "newsSlugToken": "anna-bright",
  "newsTitleToken": "Anna Bright"
};

export const GABRIEL_TARDIO: PlayerProfile = {
  "slug": "gabriel-tardio",
  "name": "Gabriel Tardio",
  "hasVi": false,
  "country": {
    "en": "Bolivia",
    "vi": ""
  },
  "countryCode": "bo",
  "tourLabel": "PPA Tour",
  "wprRank": 2,
  "wprPoints": "13,717",
  "wprAsOf": {
    "en": "December 1, 2026",
    "vi": ""
  },
  "dupr": {
    "doubles": "6.795",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": ""
    }
  },
  "turnedPro": 2022,
  "heightCm": 187,
  "plays": {
    "en": "Right-handed",
    "vi": ""
  },
  "residence": {
    "en": "Jupiter, Florida",
    "vi": ""
  },
  "heroImage": "/images/players/gabriel-tardio-hero.webp",
  "heroImage768": "/images/players/gabriel-tardio-hero-768.webp",
  "heroAlt": {
    "en": "Gabriel Tardio in action wearing a Facolos shirt",
    "vi": ""
  },
  "meta": {
    "en": {
      "title": "Gabriel Tardio - Profile, Rankings, Titles and News",
      "description": "Explore Gabriel Tardio's profile, WPR No. 2 ranking, DUPR doubles rating, career highlights, titles and latest news from the Bolivian pickleball pro."
    },
    "vi": {
      "title": "",
      "description": ""
    }
  },
  "bio": {
    "en": [
      "Gabriel Tardio is a Bolivian professional pickleball player who was introduced to the game at age 14 by his grandfather in Bolivia. Together, they built two courts there. He turned professional in 2022 and is now based in Jupiter, Florida. He is sponsored by Facolos.",
      "Tardio partners with Ben Johns in men's doubles. They won the PPA Masters men's doubles title in Rancho Mirage in January 2025 and reached the Hong Kong Slam final on October 25, 2026, where they lost to Hayden Patriquin and Federico Staksrud 11-6, 11-8.",
      "As of December 1, 2026, Tardio is No. 2 in the WPR with 13,717 points. His DUPR doubles rating is 6.795, according to the dupr.com rankings read on December 1, 2026."
    ],
    "vi": [
      "",
      "",
      ""
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Hong Kong Slam men's doubles finalist with Ben Johns",
        "vi": ""
      },
      "detail": {
        "en": "Lost to Hayden Patriquin and Federico Staksrud 11-6, 11-8 on October 25, 2026.",
        "vi": ""
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "PPA Masters men's doubles champion with Ben Johns",
        "vi": ""
      },
      "detail": {
        "en": "Rancho Mirage, January 2025.",
        "vi": ""
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Gabriel Tardio from?",
        "a": "Gabriel Tardio is from Bolivia, where his grandfather introduced him to pickleball at age 14."
      },
      {
        "q": "What is Gabriel Tardio's world ranking?",
        "a": "As of December 1, 2026, Gabriel Tardio is No. 2 in the WPR with 13,717 points."
      },
      {
        "q": "What is Gabriel Tardio's DUPR rating?",
        "a": "Gabriel Tardio has a DUPR doubles rating of 6.795, according to the dupr.com rankings read on December 1, 2026."
      },
      {
        "q": "Who does Gabriel Tardio play men's doubles with?",
        "a": "Gabriel Tardio plays men's doubles with Ben Johns. Together, they won the 2025 PPA Masters men's doubles title and reached the 2026 Hong Kong Slam final."
      },
      {
        "q": "When did Gabriel Tardio turn professional?",
        "a": "Gabriel Tardio turned professional in 2022."
      }
    ],
    "vi": [
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      }
    ]
  },
  "newsSlugToken": "tardio",
  "newsTitleToken": "Tardio"
};

export const FEDERICO_STAKSRUD: PlayerProfile = {
  "slug": "federico-staksrud",
  "name": "Federico Staksrud",
  "hasVi": false,
  "country": {
    "en": "Argentina",
    "vi": ""
  },
  "countryCode": "ar",
  "tourLabel": "PPA Tour",
  "wprRank": 6,
  "wprPoints": "10,385",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": ""
  },
  "dupr": {
    "singles": "6.621",
    "doubles": "6.714",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": ""
    }
  },
  "turnedPro": 2021,
  "heightCm": 180,
  "plays": {
    "en": "Right-handed",
    "vi": ""
  },
  "residence": {
    "en": "West Palm Beach, Florida",
    "vi": ""
  },
  "heroImage": "/images/players/federico-staksrud-hero.webp",
  "heroImage768": "/images/players/federico-staksrud-hero-768.webp",
  "heroAlt": {
    "en": "Federico Staksrud celebrating a point at the Hong Kong Slam",
    "vi": ""
  },
  "meta": {
    "en": {
      "title": "Federico Staksrud - Profile, Rankings and News",
      "description": "Federico Staksrud's profile, WPR ranking, DUPR ratings and results, including his 2026 Hong Kong Slam doubles title and 2025 PPA Masters singles title."
    },
    "vi": {
      "title": "",
      "description": ""
    }
  },
  "bio": {
    "en": [
      "Federico Staksrud is an Argentine professional pickleball player who grew up in Buenos Aires. He played college tennis at the University of New Orleans and Tennessee Wesleyan, coached tennis, earned a master's degree in Information Systems at Florida Gulf Coast University and worked at a software company before turning to pickleball full-time in 2021. He is based in West Palm Beach, Florida.",
      "Staksrud won the Hong Kong Slam men's doubles title with Hayden Patriquin on October 25, 2026, beating Ben Johns and Gabriel Tardio 11-6, 11-8. In November 2026, he reached the Daytona Beach Open men's singles final, beating Zane Ford in the semifinal before losing the final to Hunter Johnson. He is also the 2025 PPA Masters men's singles champion.",
      "As of November 25, 2026, Staksrud was ranked No. 6 in the WPR with 10,385 points. His DUPR ratings are 6.621 in singles and 6.714 in doubles."
    ],
    "vi": [
      "",
      "",
      ""
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Hong Kong Slam men's doubles champion",
        "vi": ""
      },
      "detail": {
        "en": "Won with Hayden Patriquin, beating Ben Johns and Gabriel Tardio 11-6, 11-8 on October 25, 2026.",
        "vi": ""
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open men's singles finalist",
        "vi": ""
      },
      "detail": {
        "en": "Beat Zane Ford in the semifinal before losing the final to Hunter Johnson in November 2026.",
        "vi": ""
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "PPA Masters men's singles champion",
        "vi": ""
      },
      "detail": {
        "en": "Won the men's singles title at the 2025 PPA Masters.",
        "vi": ""
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Federico Staksrud from?",
        "a": "Federico Staksrud is from Argentina and grew up in Buenos Aires. He is based in West Palm Beach, Florida."
      },
      {
        "q": "What is Federico Staksrud's world ranking?",
        "a": "Staksrud is WPR No. 6 with 10,385 points as of November 25, 2026."
      },
      {
        "q": "What are Federico Staksrud's DUPR ratings?",
        "a": "His DUPR ratings are 6.621 in singles and 6.714 in doubles, from the dupr.com rankings read December 1, 2026."
      },
      {
        "q": "What is Federico Staksrud's biggest recent title?",
        "a": "His biggest recent title is the 2026 Hong Kong Slam men's doubles title with Hayden Patriquin. He also won the 2025 PPA Masters men's singles title."
      },
      {
        "q": "What was Federico Staksrud's background before pickleball?",
        "a": "Staksrud played college tennis at the University of New Orleans and Tennessee Wesleyan and coached tennis. He earned a master's degree in Information Systems at Florida Gulf Coast University and worked at a software company before turning to pickleball full-time in 2021."
      }
    ],
    "vi": [
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      }
    ]
  },
  "newsSlugToken": "staksrud",
  "newsTitleToken": "Staksrud"
};

export const HUNTER_JOHNSON: PlayerProfile = {
  "slug": "hunter-johnson",
  "name": "Hunter Johnson",
  "hasVi": false,
  "country": {
    "en": "United States",
    "vi": ""
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 13,
  "wprPoints": "4,421.25",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": ""
  },
  "dupr": {
    "singles": "6.637",
    "doubles": "6.306",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": ""
    }
  },
  "born": {
    "en": "June 2, 1994, in Taos, New Mexico",
    "vi": ""
  },
  "birthDateISO": "1994-06-02",
  "heroImage": "/images/players/hunter-johnson-hero.webp",
  "heroImage768": "/images/players/hunter-johnson-hero-768.webp",
  "heroAlt": {
    "en": "Hunter Johnson biting the Las Vegas Open trophy",
    "vi": ""
  },
  "meta": {
    "en": {
      "title": "Hunter Johnson - Profile, Rankings and News",
      "description": "Explore Hunter Johnson's pickleball profile, WPR No. 13 ranking, DUPR ratings, tennis background and 2026 Daytona Beach Open men's singles title."
    },
    "vi": {
      "title": "",
      "description": ""
    }
  },
  "bio": {
    "en": [
      "Hunter Johnson was born and raised in Taos, New Mexico. He played Division I tennis at SMU with his twin brother, Yates, where they became the winningest doubles team in school history. Hunter reached career-high college rankings of No. 15 in doubles and No. 30 in singles. He then spent four years on the professional tennis tour, winning 14 pro titles and reaching an ATP doubles career-high ranking of No. 198.",
      "Johnson left tennis at the end of 2021 and switched to pickleball full-time with Yates. He was at one point ranked No. 2 in the world in DUPR singles. In Major League Pickleball, he previously played for the Atlanta Bouncers and now plays for the LA Mad Drops.",
      "In November 2026, Johnson won the Daytona Beach Open men's singles title, beating Federico Staksrud in the final. As of November 25, 2026, he held the WPR No. 13 ranking with 4,421.25 points. His DUPR ratings were 6.637 in singles and 6.306 in doubles, according to the dupr.com rankings read December 1, 2026."
    ],
    "vi": [
      "",
      "",
      ""
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open men's singles champion",
        "vi": ""
      },
      "detail": {
        "en": "Beat Federico Staksrud in the final in November 2026.",
        "vi": ""
      }
    },
    {
      "year": 2021,
      "title": {
        "en": "Switched from professional tennis to pickleball",
        "vi": ""
      },
      "detail": {
        "en": "Left the tennis tour at the end of 2021 after 14 pro titles and an ATP doubles career-high ranking of 198.",
        "vi": ""
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Hunter Johnson from?",
        "a": "Hunter Johnson is from Taos, New Mexico, where he was born on June 2, 1994, and raised."
      },
      {
        "q": "What is Hunter Johnson's world ranking?",
        "a": "Hunter Johnson was ranked WPR No. 13 with 4,421.25 points as of November 25, 2026."
      },
      {
        "q": "What are Hunter Johnson's DUPR ratings?",
        "a": "Hunter Johnson's DUPR ratings were 6.637 in singles and 6.306 in doubles, according to the dupr.com rankings read December 1, 2026."
      },
      {
        "q": "What is Hunter Johnson's tennis background?",
        "a": "Hunter Johnson played Division I tennis at SMU with his twin brother, Yates. He then won 14 pro titles on the professional tennis tour and reached an ATP doubles career-high ranking of 198."
      },
      {
        "q": "What is Hunter Johnson's latest title?",
        "a": "Hunter Johnson's latest title is the 2026 Daytona Beach Open men's singles championship. He beat Federico Staksrud in the final in November 2026."
      }
    ],
    "vi": [
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      }
    ]
  },
  "newsSlugToken": "hunter-johnson",
  "newsTitleToken": "Hunter Johnson"
};

export const CHRIS_HAWORTH: PlayerProfile = {
  "slug": "chris-haworth",
  "name": "Christopher Haworth",
  "hasVi": false,
  "country": {
    "en": "United States",
    "vi": ""
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 16,
  "wprPoints": "3,370",
  "wprAsOf": {
    "en": "December 1, 2026",
    "vi": ""
  },
  "dupr": {
    "singles": "6.655",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": ""
    }
  },
  "turnedPro": 2023,
  "heightCm": 193,
  "residence": {
    "en": "Edmond, Oklahoma",
    "vi": ""
  },
  "heroImage": "/images/players/chris-haworth-hero.webp",
  "heroImage768": "/images/players/chris-haworth-hero-768.webp",
  "heroAlt": {
    "en": "Christopher Haworth hitting a two-handed backhand",
    "vi": ""
  },
  "meta": {
    "en": {
      "title": "Christopher Haworth - Profile, Rankings and News",
      "description": "Explore Christopher Haworth's pickleball profile, including his WPR ranking, DUPR singles rating, career milestones and 2024 Orange County Cup title."
    },
    "vi": {
      "title": "",
      "description": ""
    }
  },
  "bio": {
    "en": [
      "Christopher Haworth is an American professional pickleball player from Edmond, Oklahoma. He began playing pickleball in 2022, turned professional in 2023 and joined the PPA Tour in 2025. He played for the California Black Bears in Major League Pickleball in 2024 and is sponsored by Luzz.",
      "Haworth's breakthrough result was the men's singles gold medal at the 2024 Orange County Cup in San Clemente. In November 2026, he reached the men's singles semifinals at the Daytona Beach Open.",
      "As of December 1, 2026, Haworth is ranked No. 16 in the WPR with 3,370 points. His DUPR singles rating is 6.655."
    ],
    "vi": [
      "",
      "",
      ""
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open men's singles semifinalist",
        "vi": ""
      },
      "detail": {
        "en": "Reached the last four in November 2026.",
        "vi": ""
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Joined the PPA Tour",
        "vi": ""
      },
      "detail": {
        "en": "His first season on the tour.",
        "vi": ""
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Orange County Cup men's singles champion",
        "vi": ""
      },
      "detail": {
        "en": "Gold medal in San Clemente.",
        "vi": ""
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Christopher Haworth from?",
        "a": "Christopher Haworth is from Edmond, Oklahoma, United States."
      },
      {
        "q": "What is Christopher Haworth's world ranking?",
        "a": "He is ranked No. 16 in the WPR with 3,370 points as of December 1, 2026."
      },
      {
        "q": "What is Christopher Haworth's DUPR rating?",
        "a": "His DUPR singles rating is 6.655, from the dupr.com rankings read December 1, 2026."
      },
      {
        "q": "When did Christopher Haworth start playing pickleball?",
        "a": "He began playing pickleball in 2022, turned professional in 2023 and joined the PPA Tour in 2025."
      },
      {
        "q": "What is Christopher Haworth's biggest title?",
        "a": "His biggest title is the men's singles gold medal at the 2024 Orange County Cup in San Clemente."
      }
    ],
    "vi": [
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      },
      {
        "q": "",
        "a": ""
      }
    ]
  },
  "newsSlugToken": "haworth",
  "newsTitleToken": "Haworth"
};

export const PHUC_HUYNH: PlayerProfile = {
  "slug": "phuc-huynh",
  "name": "Phuc Huynh",
  "nameVi": "Phúc Huỳnh",
  "hasVi": true,
  "country": {
    "en": "Vietnam",
    "vi": "Việt Nam"
  },
  "countryCode": "vn",
  "tourLabel": "D-Joy Tour",
  "dupr": {
    "singles": "6.070",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng trên dupr.com, tra cứu ngày 1 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "D-Joy 2026 points",
        "vi": "Điểm D-Joy 2026"
      },
      "value": {
        "en": "3,625",
        "vi": "3,625"
      },
      "sub": {
        "en": "Season No. 1, men's singles",
        "vi": "Số 1 mùa giải, nội dung đơn nam"
      }
    }
  ],
  "meta": {
    "en": {
      "title": "Phuc Huynh - Profile, Titles and News",
      "description": "Phuc Huynh is the D-Joy 2026 men's singles No. 1 with 3,625 points, a Vietnam Masters finalist and Ho Chi Minh City's National Games delegation leader."
    },
    "vi": {
      "title": "Phúc Huỳnh - Hồ sơ, danh hiệu và tin tức",
      "description": "Phúc Huỳnh đứng số 1 đơn nam D-Joy 2026 với 3,625 điểm, là Á quân Vietnam Masters và dẫn đầu đoàn TP.HCM tại Đại hội Thể thao toàn quốc 2026."
    }
  },
  "bio": {
    "en": [
      "Phuc Huynh is a Ho Chi Minh City pickleball player who finished the 2026 D-Joy season as the men's singles No. 1 with 3,625 points. His DUPR singles rating is 6.070, and he headlines the Ho Chi Minh City delegation for the 2026 National Games.",
      "He entered Vietnam Masters week with 2,025 points and reached the men's singles Pro final on November 29, 2026. In the semifinal, he beat Ammar Wazir 11-0, 4-11, 13-11 before losing the final to Ly Hoang Nam 11-2, 11-7. His runner-up finish added 1,600 points and confirmed his season-ending total of 3,625.",
      "At the Vietnam Masters, Huynh played men's doubles with Mackonner Dy. Next, he leads the Ho Chi Minh City delegation at the National Games on December 5-9, 2026 at NSC The Global City."
    ],
    "vi": [
      "Phúc Huỳnh là tay vợt pickleball của Thành phố Hồ Chí Minh, khép lại mùa giải D-Joy 2026 ở vị trí số 1 đơn nam với 3,625 điểm. Anh có điểm DUPR đơn là 6.070 và là gương mặt chủ lực của đoàn Thành phố Hồ Chí Minh tại Đại hội Thể thao toàn quốc 2026.",
      "Bước vào tuần thi đấu Vietnam Masters với 2,025 điểm, anh giành quyền vào chung kết đơn nam Pro ngày 29 tháng 11 năm 2026. Ở bán kết, anh đánh bại Ammar Wazir với tỷ số 11-0, 4-11, 13-11, trước khi thua Ly Hoang Nam ở chung kết với tỷ số 11-2, 11-7. Thành tích Á quân mang về thêm 1,600 điểm, ấn định tổng điểm cuối mùa của anh là 3,625.",
      "Tại Vietnam Masters, Phúc Huỳnh thi đấu đôi nam cùng Mackonner Dy. Tiếp theo, anh dẫn đầu đoàn Thành phố Hồ Chí Minh tham dự Đại hội Thể thao toàn quốc, diễn ra từ ngày 5 đến ngày 9 tháng 12 năm 2026 tại NSC The Global City."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "D-Joy 2026 season men's singles No. 1",
        "vi": "Số 1 đơn nam mùa giải D-Joy 2026"
      },
      "detail": {
        "en": "Finished the season with 3,625 points.",
        "vi": "Kết thúc mùa giải với 3,625 điểm."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Vietnam Masters men's singles Pro finalist",
        "vi": "Á quân đơn nam Pro Vietnam Masters"
      },
      "detail": {
        "en": "Beat Ammar Wazir in the semifinal, then lost the final to Ly Hoang Nam 11-2, 11-7 on November 29, 2026.",
        "vi": "Đánh bại Ammar Wazir ở bán kết, sau đó thua Ly Hoang Nam ở chung kết với tỷ số 11-2, 11-7 ngày 29 tháng 11 năm 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Phuc Huynh?",
        "a": "Phuc Huynh is Ho Chi Minh City's leading pickleball player and the D-Joy 2026 men's singles No. 1."
      },
      {
        "q": "How many D-Joy points did Phuc Huynh finish the 2026 season with?",
        "a": "He finished the 2026 season with 3,625 points, adding 1,600 as Vietnam Masters runner-up to the 2,025 he held entering the week."
      },
      {
        "q": "What is Phuc Huynh's DUPR rating?",
        "a": "His DUPR singles rating is 6.070, according to the dupr.com rankings read December 1, 2026."
      },
      {
        "q": "What was Phuc Huynh's Vietnam Masters result?",
        "a": "He was the men's singles Pro finalist, losing to Ly Hoang Nam 11-2, 11-7 on November 29, 2026."
      },
      {
        "q": "What is Phuc Huynh's next event?",
        "a": "He next leads the Ho Chi Minh City delegation at the National Games, December 5-9, 2026 at NSC The Global City."
      }
    ],
    "vi": [
      {
        "q": "Phúc Huỳnh là ai?",
        "a": "Phúc Huỳnh là tay vợt pickleball hàng đầu của Thành phố Hồ Chí Minh và là tay vợt số 1 đơn nam D-Joy 2026."
      },
      {
        "q": "Phúc Huỳnh kết thúc mùa giải D-Joy 2026 với bao nhiêu điểm?",
        "a": "Anh kết thúc mùa giải 2026 với 3,625 điểm, gồm 2,025 điểm trước tuần thi đấu Vietnam Masters và 1,600 điểm có thêm nhờ thành tích Á quân tại giải."
      },
      {
        "q": "Điểm DUPR của Phúc Huỳnh là bao nhiêu?",
        "a": "Điểm DUPR đơn của anh là 6.070, theo bảng xếp hạng trên dupr.com được tra cứu ngày 1 tháng 12 năm 2026."
      },
      {
        "q": "Phúc Huỳnh đạt kết quả gì tại Vietnam Masters?",
        "a": "Anh giành ngôi Á quân đơn nam Pro sau khi thua Ly Hoang Nam với tỷ số 11-2, 11-7 ở chung kết ngày 29 tháng 11 năm 2026."
      },
      {
        "q": "Giải đấu tiếp theo của Phúc Huỳnh là gì?",
        "a": "Anh sẽ dẫn đầu đoàn Thành phố Hồ Chí Minh tham dự Đại hội Thể thao toàn quốc, diễn ra từ ngày 5 đến ngày 9 tháng 12 năm 2026 tại NSC The Global City."
      }
    ]
  },
  "nextEvent": {
    "name": "National Games 2026",
    "dates": {
      "en": "Dec 5-9, 2026",
      "vi": "Ngày 5-9 tháng 12 năm 2026"
    },
    "location": {
      "en": "NSC The Global City, Ho Chi Minh City",
      "vi": "NSC The Global City, Thành phố Hồ Chí Minh"
    }
  },
  "newsSlugToken": "phuc-huynh",
  "newsTitleToken": "Phuc Huynh"
};

export interface PlayerIndexEntry {
  slug: string;
  name: string;
  nameVi?: string;
  countryCode: string;
  status: "live" | "upcoming";
  hasVi: boolean;
}

export const PLAYER_INDEX: PlayerIndexEntry[] = [
  { slug: "anna-leigh-waters", name: "Anna Leigh Waters", countryCode: "us", status: "live", hasVi: true },
  { slug: "ben-johns", name: "Ben Johns", countryCode: "us", status: "live", hasVi: true },
  { slug: "quang-duong", name: "Quang Duong", nameVi: "Quang Dương", countryCode: "vn", status: "live", hasVi: true },
  { slug: "ly-hoang-nam", name: "Ly Hoang Nam", nameVi: "Lý Hoàng Nam", countryCode: "vn", status: "live", hasVi: true },
  { slug: "anna-bright", name: "Anna Bright", countryCode: "us", status: "live", hasVi: false },
  { slug: "gabriel-tardio", name: "Gabriel Tardio", countryCode: "bo", status: "live", hasVi: false },
  { slug: "federico-staksrud", name: "Federico Staksrud", countryCode: "ar", status: "live", hasVi: false },
  { slug: "hunter-johnson", name: "Hunter Johnson", countryCode: "us", status: "live", hasVi: false },
  { slug: "chris-haworth", name: "Chris Haworth", countryCode: "us", status: "live", hasVi: false },
  { slug: "phuc-huynh", name: "Phuc Huynh", nameVi: "Phúc Huỳnh", countryCode: "vn", status: "live", hasVi: true },
];

const PROFILES: Record<string, PlayerProfile> = {
  [ANNA_LEIGH_WATERS.slug]: ANNA_LEIGH_WATERS,
  [BEN_JOHNS.slug]: BEN_JOHNS,
  [QUANG_DUONG.slug]: QUANG_DUONG,
  [LY_HOANG_NAM.slug]: LY_HOANG_NAM,
  [ANNA_BRIGHT.slug]: ANNA_BRIGHT,
  [GABRIEL_TARDIO.slug]: GABRIEL_TARDIO,
  [FEDERICO_STAKSRUD.slug]: FEDERICO_STAKSRUD,
  [HUNTER_JOHNSON.slug]: HUNTER_JOHNSON,
  [CHRIS_HAWORTH.slug]: CHRIS_HAWORTH,
  [PHUC_HUYNH.slug]: PHUC_HUYNH,
};

export function getPlayerProfile(slug: string): PlayerProfile | undefined {
  return PROFILES[slug];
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
    en: "Live profile",
    vi: "Hồ sơ đã đăng",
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
