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
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 2,
  "wprPoints": "17,663",
  "wprAsOf": {
    "en": "December 1, 2026",
    "vi": "Ngày 1 tháng 12 năm 2026"
  },
  "dupr": {
    "doubles": "6.604",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2022,
  "heightCm": 170,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Pompano Beach, Florida",
    "vi": "Pompano Beach, Florida"
  },
  "heroImage": "/images/players/anna-bright-hero.webp",
  "heroImage768": "/images/players/anna-bright-hero-768.webp",
  "heroAlt": {
    "en": "Anna Bright at the net during a women's doubles match",
    "vi": "Anna Bright ở sát lưới trong một trận đấu đôi nữ"
  },
  "meta": {
    "en": {
      "title": "Anna Bright - Profile, Rankings, Titles and News",
      "description": "Anna Bright's profile covers her WPR No. 2 ranking, 6.604 DUPR doubles rating, 2026 titles, recent results and upcoming PPA Tour pickleball events."
    },
    "vi": {
      "title": "Anna Bright - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Hồ sơ của Anna Bright đề cập đến thứ hạng WPR No. 2, điểm DUPR đôi 6.604, các danh hiệu năm 2026, kết quả gần đây và những sự kiện pickleball PPA Tour sắp tới."
    }
  },
  "bio": {
    "en": [
      "Anna Bright is a former UC Berkeley varsity tennis player who reached a career-high No. 13 in the national college rankings. She worked as an account manager at DUPR before turning professional in 2022. Sponsored by JOOLA, she is now one of the top women's doubles players on the PPA Tour.",
      "Bright and Anna Leigh Waters won the 2026 World Championships women's doubles title. They also won the Daytona Beach Open women's doubles title on November 23, 2026, their 19th straight women's doubles title together. In mixed doubles, Bright reached the Hong Kong Slam final with Hayden Patriquin, losing to Ben Johns and Waters on October 25, 2026. She also reached the Daytona Beach Open final with Christian Alshon, losing to Waters and Johns on November 23, 2026.",
      "As of December 1, 2026, Bright holds the WPR No. 2 ranking with 17,663 points and a DUPR doubles rating of 6.604. Her next event is the PJ Tokyo Challenger on December 7-9, 2026, in Tokyo, marking her first event in Japan."
    ],
    "vi": [
      "Anna Bright từng là vận động viên tennis varsity tại UC Berkeley và đạt thứ hạng cao nhất trong sự nghiệp là No. 13 trên bảng xếp hạng đại học toàn quốc. Cô từng làm quản lý khách hàng tại DUPR trước khi chuyển sang thi đấu chuyên nghiệp vào năm 2022. Được JOOLA tài trợ, hiện cô là một trong những tay vợt đôi nữ hàng đầu trên PPA Tour.",
      "Bright và Anna Leigh Waters giành danh hiệu đôi nữ tại World Championships 2026. Họ cũng vô địch nội dung đôi nữ tại Daytona Beach Open vào ngày 23 tháng 11 năm 2026, đây là danh hiệu đôi nữ thứ 19 liên tiếp họ giành được cùng nhau. Ở nội dung đôi nam nữ, Bright vào chung kết Hong Kong Slam cùng Hayden Patriquin nhưng để thua Ben Johns và Waters vào ngày 25 tháng 10 năm 2026. Cô cũng vào chung kết Daytona Beach Open cùng Christian Alshon nhưng để thua Waters và Johns vào ngày 23 tháng 11 năm 2026.",
      "Tính đến ngày 1 tháng 12 năm 2026, Bright xếp hạng No. 2 WPR với 17,663 điểm và có điểm DUPR đôi là 6.604. Sự kiện tiếp theo của cô là PJ Tokyo Challenger, diễn ra từ ngày 7-9 tháng 12 năm 2026 tại Tokyo, đánh dấu sự kiện đầu tiên của cô tại Nhật Bản."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "World Championships women's doubles champion",
        "vi": "2026: Vô địch đôi nữ World Championships"
      },
      "detail": {
        "en": "Won the women's doubles title with Anna Leigh Waters.",
        "vi": "Giành chức vô địch đôi nữ cùng Anna Leigh Waters."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open women's doubles champion",
        "vi": "2026: Vô địch đôi nữ Daytona Beach Open"
      },
      "detail": {
        "en": "Won with Anna Leigh Waters on November 23, 2026, their 19th straight women's doubles title together.",
        "vi": "Giành chức vô địch cùng Anna Leigh Waters vào ngày 23 tháng 11 năm 2026, đánh dấu danh hiệu đôi nữ thứ 19 liên tiếp của họ khi thi đấu cùng nhau."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open mixed doubles finalist",
        "vi": "2026: Lọt vào chung kết đôi nam nữ Daytona Beach Open"
      },
      "detail": {
        "en": "Partnered with Christian Alshon and lost to Anna Leigh Waters and Ben Johns 11-4, 11-8 in the final on November 23, 2026.",
        "vi": "Đánh cặp với Christian Alshon và thua Anna Leigh Waters và Ben Johns với tỷ số 11-4, 11-8 trong trận chung kết vào ngày 23 tháng 11 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Hong Kong Slam mixed doubles finalist",
        "vi": "2026: Lọt vào chung kết đôi nam nữ Hong Kong Slam"
      },
      "detail": {
        "en": "Partnered with Hayden Patriquin and lost to Ben Johns and Anna Leigh Waters 11-4, 11-3 in the final on October 25, 2026.",
        "vi": "Đánh cặp với Hayden Patriquin và thua Ben Johns và Anna Leigh Waters với tỷ số 11-4, 11-3 trong trận chung kết vào ngày 25 tháng 10 năm 2026."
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
        "q": "Thứ hạng thế giới của Anna Bright là bao nhiêu?",
        "a": "Tính đến ngày 1 tháng 12 năm 2026, Anna Bright xếp hạng No. 2 WPR với 17,663 điểm."
      },
      {
        "q": "Điểm DUPR của Anna Bright là bao nhiêu?",
        "a": "Anna Bright có điểm DUPR đôi là 6.604, theo bảng xếp hạng trên dupr.com được xem vào ngày 1 tháng 12 năm 2026."
      },
      {
        "q": "Anna Bright đánh đôi nữ cùng ai?",
        "a": "Anna Bright đánh đôi nữ cùng Anna Leigh Waters. Họ đã giành 19 danh hiệu đôi nữ liên tiếp cùng nhau tính đến Daytona Beach Open 2026."
      },
      {
        "q": "Anna Bright có nền tảng gì trước khi thi đấu pickleball chuyên nghiệp?",
        "a": "Anna Bright thi đấu tennis varsity tại UC Berkeley và đạt thứ hạng cao nhất trong sự nghiệp là No. 13 trên bảng xếp hạng đại học toàn quốc. Cô cũng từng làm quản lý khách hàng tại DUPR trước khi chuyển sang thi đấu chuyên nghiệp vào năm 2022."
      },
      {
        "q": "Giải đấu tiếp theo của Anna Bright là gì?",
        "a": "Giải đấu tiếp theo của Anna Bright là PJ Tokyo Challenger, diễn ra từ ngày 7 đến ngày 9 tháng 12 năm 2026 tại Tokyo. Đây sẽ là giải đấu đầu tiên của cô tại Nhật Bản."
      }
    ]
  },
  "nextEvent": {
    "name": "PJ Tokyo Challenger",
    "dates": {
      "en": "Dec 7-9, 2026",
      "vi": "Ngày 7-9 tháng 12 năm 2026"
    },
    "location": {
      "en": "Koto-ku, Tokyo, Japan",
      "vi": "Koto-ku, Tokyo, Nhật Bản"
    }
  },
  "newsSlugToken": "anna-bright",
  "newsTitleToken": "Anna Bright"
};

export const GABRIEL_TARDIO: PlayerProfile = {
  "slug": "gabriel-tardio",
  "name": "Gabriel Tardio",
  "hasVi": true,
  "country": {
    "en": "Bolivia",
    "vi": "Bolivia"
  },
  "countryCode": "bo",
  "tourLabel": "PPA Tour",
  "wprRank": 2,
  "wprPoints": "13,717",
  "wprAsOf": {
    "en": "December 1, 2026",
    "vi": "Ngày 1 tháng 12 năm 2026"
  },
  "dupr": {
    "doubles": "6.795",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2022,
  "heightCm": 187,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Jupiter, Florida",
    "vi": "Jupiter, Florida"
  },
  "heroImage": "/images/players/gabriel-tardio-hero.webp",
  "heroImage768": "/images/players/gabriel-tardio-hero-768.webp",
  "heroAlt": {
    "en": "Gabriel Tardio in action wearing a Facolos shirt",
    "vi": "Gabriel Tardio đang thi đấu trong chiếc áo Facolos"
  },
  "meta": {
    "en": {
      "title": "Gabriel Tardio - Profile, Rankings, Titles and News",
      "description": "Explore Gabriel Tardio's profile, WPR No. 2 ranking, DUPR doubles rating, career highlights, titles and latest news from the Bolivian pickleball pro."
    },
    "vi": {
      "title": "Gabriel Tardio - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Khám phá hồ sơ của Gabriel Tardio, vị trí số 2 trên bảng xếp hạng WPR, điểm DUPR nội dung đôi, những dấu ấn trong sự nghiệp, các danh hiệu và tin tức mới nhất về tay vợt pickleball chuyên nghiệp người Bolivia."
    }
  },
  "bio": {
    "en": [
      "Gabriel Tardio is a Bolivian professional pickleball player who was introduced to the game at age 14 by his grandfather in Bolivia. Together, they built two courts there. He turned professional in 2022 and is now based in Jupiter, Florida. He is sponsored by Facolos.",
      "Tardio partners with Ben Johns in men's doubles. They won the PPA Masters men's doubles title in Rancho Mirage in January 2025 and reached the Hong Kong Slam final on October 25, 2026, where they lost to Hayden Patriquin and Federico Staksrud 11-6, 11-8.",
      "As of December 1, 2026, Tardio is No. 2 in the WPR with 13,717 points. His DUPR doubles rating is 6.795, according to the dupr.com rankings read on December 1, 2026."
    ],
    "vi": [
      "Gabriel Tardio là tay vợt pickleball chuyên nghiệp người Bolivia, được ông của mình giới thiệu môn thể thao này khi 14 tuổi tại Bolivia. Hai ông cháu đã cùng xây dựng hai sân tại đó. Anh bắt đầu thi đấu chuyên nghiệp vào năm 2022 và hiện sinh sống tại Jupiter, Florida. Anh được Facolos tài trợ.",
      "Tardio đánh cặp với Ben Johns ở nội dung đôi nam. Họ đã giành chức vô địch đôi nam PPA Masters tại Rancho Mirage vào tháng 1 năm 2025 và lọt vào trận chung kết Hong Kong Slam vào ngày 25 tháng 10 năm 2026, nơi họ để thua Hayden Patriquin và Federico Staksrud với tỷ số 11-6, 11-8.",
      "Tính đến ngày 1 tháng 12 năm 2026, Tardio đứng thứ 2 trên bảng xếp hạng WPR với 13,717 điểm. Điểm DUPR nội dung đôi của anh là 6.795, theo bảng xếp hạng trên dupr.com được tra cứu vào ngày 1 tháng 12 năm 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Hong Kong Slam men's doubles finalist with Ben Johns",
        "vi": "2026 - Lọt vào chung kết đôi nam Hong Kong Slam cùng Ben Johns"
      },
      "detail": {
        "en": "Lost to Hayden Patriquin and Federico Staksrud 11-6, 11-8 on October 25, 2026.",
        "vi": "Thua Hayden Patriquin và Federico Staksrud với tỷ số 11-6, 11-8 vào ngày 25 tháng 10 năm 2026."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "PPA Masters men's doubles champion with Ben Johns",
        "vi": "2025 - Vô địch đôi nam PPA Masters cùng Ben Johns"
      },
      "detail": {
        "en": "Rancho Mirage, January 2025.",
        "vi": "Rancho Mirage, tháng 1 năm 2025."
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
        "q": "Gabriel Tardio đến từ đâu?",
        "a": "Gabriel Tardio đến từ Bolivia, nơi anh được ông giới thiệu môn pickleball khi 14 tuổi."
      },
      {
        "q": "Thứ hạng thế giới của Gabriel Tardio là bao nhiêu?",
        "a": "Tính đến ngày 1 tháng 12 năm 2026, Gabriel Tardio đứng thứ 2 trên bảng xếp hạng WPR với 13,717 điểm."
      },
      {
        "q": "Điểm DUPR của Gabriel Tardio là bao nhiêu?",
        "a": "Gabriel Tardio có điểm DUPR nội dung đôi là 6.795, theo bảng xếp hạng trên dupr.com được tra cứu vào ngày 1 tháng 12 năm 2026."
      },
      {
        "q": "Gabriel Tardio thi đấu đôi nam cùng ai?",
        "a": "Gabriel Tardio thi đấu đôi nam cùng Ben Johns. Họ đã cùng nhau giành chức vô địch đôi nam PPA Masters năm 2025 và lọt vào trận chung kết Hong Kong Slam năm 2026."
      },
      {
        "q": "Gabriel Tardio chuyển sang thi đấu chuyên nghiệp khi nào?",
        "a": "Gabriel Tardio chuyển sang thi đấu chuyên nghiệp vào năm 2022."
      }
    ]
  },
  "newsSlugToken": "tardio",
  "newsTitleToken": "Tardio"
};

export const FEDERICO_STAKSRUD: PlayerProfile = {
  "slug": "federico-staksrud",
  "name": "Federico Staksrud",
  "hasVi": true,
  "country": {
    "en": "Argentina",
    "vi": "Argentina"
  },
  "countryCode": "ar",
  "tourLabel": "PPA Tour",
  "wprRank": 6,
  "wprPoints": "10,385",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.621",
    "doubles": "6.714",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2021,
  "heightCm": 180,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "West Palm Beach, Florida",
    "vi": "West Palm Beach, Florida"
  },
  "heroImage": "/images/players/federico-staksrud-hero.webp",
  "heroImage768": "/images/players/federico-staksrud-hero-768.webp",
  "heroAlt": {
    "en": "Federico Staksrud celebrating a point at the Hong Kong Slam",
    "vi": "Federico Staksrud ăn mừng một điểm số tại Hong Kong Slam"
  },
  "meta": {
    "en": {
      "title": "Federico Staksrud - Profile, Rankings and News",
      "description": "Federico Staksrud's profile, WPR ranking, DUPR ratings and results, including his 2026 Hong Kong Slam doubles title and 2025 PPA Masters singles title."
    },
    "vi": {
      "title": "Federico Staksrud - Hồ sơ, thứ hạng và tin tức",
      "description": "Hồ sơ của Federico Staksrud, thứ hạng WPR, điểm DUPR và kết quả thi đấu, bao gồm chức vô địch đôi Hong Kong Slam 2026 và chức vô địch đơn PPA Masters 2025."
    }
  },
  "bio": {
    "en": [
      "Federico Staksrud is an Argentine professional pickleball player who grew up in Buenos Aires. He played college tennis at the University of New Orleans and Tennessee Wesleyan, coached tennis, earned a master's degree in Information Systems at Florida Gulf Coast University and worked at a software company before turning to pickleball full-time in 2021. He is based in West Palm Beach, Florida.",
      "Staksrud won the Hong Kong Slam men's doubles title with Hayden Patriquin on October 25, 2026, beating Ben Johns and Gabriel Tardio 11-6, 11-8. In November 2026, he reached the Daytona Beach Open men's singles final, beating Zane Ford in the semifinal before losing the final to Hunter Johnson. He is also the 2025 PPA Masters men's singles champion.",
      "As of November 25, 2026, Staksrud was ranked No. 6 in the WPR with 10,385 points. His DUPR ratings are 6.621 in singles and 6.714 in doubles."
    ],
    "vi": [
      "Federico Staksrud là vận động viên pickleball chuyên nghiệp người Argentina, lớn lên tại Buenos Aires. Anh từng thi đấu quần vợt ở cấp đại học tại University of New Orleans và Tennessee Wesleyan, huấn luyện quần vợt, lấy bằng thạc sĩ ngành Hệ thống thông tin tại Florida Gulf Coast University và làm việc tại một công ty phần mềm trước khi chuyển sang chơi pickleball toàn thời gian vào năm 2021. Anh hiện sinh sống tại West Palm Beach, Florida.",
      "Staksrud cùng Hayden Patriquin giành chức vô địch đôi nam tại Hong Kong Slam vào ngày 25 tháng 10 năm 2026, đánh bại Ben Johns và Gabriel Tardio với tỷ số 11-6, 11-8. Vào tháng 11 năm 2026, anh vào chung kết đơn nam tại Daytona Beach Open, đánh bại Zane Ford ở bán kết trước khi thua Hunter Johnson trong trận chung kết. Anh cũng là nhà vô địch đơn nam PPA Masters 2025.",
      "Tính đến ngày 25 tháng 11 năm 2026, Staksrud xếp hạng 6 trên bảng xếp hạng WPR với 10,385 điểm. Điểm DUPR của anh là 6.621 ở nội dung đơn và 6.714 ở nội dung đôi."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Hong Kong Slam men's doubles champion",
        "vi": "2026: Vô địch đôi nam Hong Kong Slam"
      },
      "detail": {
        "en": "Won with Hayden Patriquin, beating Ben Johns and Gabriel Tardio 11-6, 11-8 on October 25, 2026.",
        "vi": "Giành chức vô địch cùng Hayden Patriquin, đánh bại Ben Johns và Gabriel Tardio với tỷ số 11-6, 11-8 vào ngày 25 tháng 10 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open men's singles finalist",
        "vi": "2026: Lọt vào chung kết đơn nam Daytona Beach Open"
      },
      "detail": {
        "en": "Beat Zane Ford in the semifinal before losing the final to Hunter Johnson in November 2026.",
        "vi": "Đánh bại Zane Ford ở bán kết trước khi thua Hunter Johnson trong trận chung kết vào tháng 11 năm 2026."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "PPA Masters men's singles champion",
        "vi": "2025: Vô địch đơn nam PPA Masters"
      },
      "detail": {
        "en": "Won the men's singles title at the 2025 PPA Masters.",
        "vi": "Giành chức vô địch đơn nam tại giải 2025 PPA Masters."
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
        "q": "Federico Staksrud đến từ đâu?",
        "a": "Federico Staksrud đến từ Argentina và lớn lên tại Buenos Aires. Anh hiện sinh sống tại West Palm Beach, Florida."
      },
      {
        "q": "Federico Staksrud xếp hạng bao nhiêu thế giới?",
        "a": "Staksrud xếp hạng 6 trên bảng xếp hạng WPR với 10,385 điểm, tính đến ngày 25 tháng 11 năm 2026."
      },
      {
        "q": "Điểm DUPR của Federico Staksrud là bao nhiêu?",
        "a": "Điểm DUPR của anh là 6.621 ở nội dung đơn và 6.714 ở nội dung đôi, theo bảng xếp hạng trên dupr.com được tra cứu vào ngày 1 tháng 12 năm 2026."
      },
      {
        "q": "Danh hiệu lớn nhất gần đây của Federico Staksrud là gì?",
        "a": "Danh hiệu lớn nhất gần đây của anh là chức vô địch đôi nam Hong Kong Slam 2026 cùng Hayden Patriquin. Anh cũng giành chức vô địch đơn nam PPA Masters 2025."
      },
      {
        "q": "Trước khi chơi pickleball, Federico Staksrud có nền tảng như thế nào?",
        "a": "Staksrud từng thi đấu quần vợt ở bậc đại học tại Đại học New Orleans và Đại học Tennessee Wesleyan, cũng như từng làm huấn luyện viên quần vợt. Anh lấy bằng thạc sĩ ngành Hệ thống thông tin tại Đại học Florida Gulf Coast và làm việc tại một công ty phần mềm trước khi chuyển sang chơi pickleball toàn thời gian vào năm 2021."
      }
    ]
  },
  "newsSlugToken": "staksrud",
  "newsTitleToken": "Staksrud"
};

export const HUNTER_JOHNSON: PlayerProfile = {
  "slug": "hunter-johnson",
  "name": "Hunter Johnson",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 13,
  "wprPoints": "4,421.25",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.637",
    "doubles": "6.306",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "born": {
    "en": "June 2, 1994, in Taos, New Mexico",
    "vi": "Ngày 2 tháng 6 năm 1994, tại Taos, New Mexico"
  },
  "birthDateISO": "1994-06-02",
  "heroImage": "/images/players/hunter-johnson-hero.webp",
  "heroImage768": "/images/players/hunter-johnson-hero-768.webp",
  "heroAlt": {
    "en": "Hunter Johnson biting the Las Vegas Open trophy",
    "vi": "Hunter Johnson cắn chiếc cúp Las Vegas Open"
  },
  "meta": {
    "en": {
      "title": "Hunter Johnson - Profile, Rankings and News",
      "description": "Explore Hunter Johnson's pickleball profile, WPR No. 13 ranking, DUPR ratings, tennis background and 2026 Daytona Beach Open men's singles title."
    },
    "vi": {
      "title": "Hunter Johnson - Hồ sơ, thứ hạng và tin tức",
      "description": "Khám phá hồ sơ pickleball của Hunter Johnson, vị trí số 13 trên bảng xếp hạng WPR, điểm DUPR, nền tảng quần vợt và chức vô địch đơn nam Daytona Beach Open 2026."
    }
  },
  "bio": {
    "en": [
      "Hunter Johnson was born and raised in Taos, New Mexico. He played Division I tennis at SMU with his twin brother, Yates, where they became the winningest doubles team in school history. Hunter reached career-high college rankings of No. 15 in doubles and No. 30 in singles. He then spent four years on the professional tennis tour, winning 14 pro titles and reaching an ATP doubles career-high ranking of No. 198.",
      "Johnson left tennis at the end of 2021 and switched to pickleball full-time with Yates. He was at one point ranked No. 2 in the world in DUPR singles. In Major League Pickleball, he previously played for the Atlanta Bouncers and now plays for the LA Mad Drops.",
      "In November 2026, Johnson won the Daytona Beach Open men's singles title, beating Federico Staksrud in the final. As of November 25, 2026, he held the WPR No. 13 ranking with 4,421.25 points. His DUPR ratings were 6.637 in singles and 6.306 in doubles, according to the dupr.com rankings read December 1, 2026."
    ],
    "vi": [
      "Hunter Johnson sinh ra và lớn lên tại Taos, New Mexico. Anh thi đấu quần vợt ở Division I tại SMU cùng người anh em sinh đôi Yates, nơi họ trở thành bộ đôi giành nhiều chiến thắng nhất trong lịch sử trường. Thứ hạng cao nhất của Hunter ở cấp đại học là vị trí số 15 ở nội dung đôi và số 30 ở nội dung đơn. Sau đó, anh thi đấu bốn năm trên hệ thống quần vợt chuyên nghiệp, giành 14 danh hiệu chuyên nghiệp và đạt thứ hạng đôi ATP cao nhất trong sự nghiệp là vị trí số 198.",
      "Johnson rời quần vợt vào cuối năm 2021 và cùng Yates chuyển sang thi đấu pickleball toàn thời gian. Anh từng đứng thứ 2 thế giới ở nội dung đơn theo bảng xếp hạng DUPR. Tại Major League Pickleball, anh từng thi đấu cho Atlanta Bouncers và hiện thi đấu cho LA Mad Drops.",
      "Vào tháng 11 năm 2026, Johnson giành chức vô địch đơn nam Daytona Beach Open sau khi đánh bại Federico Staksrud trong trận chung kết. Tính đến ngày 25 tháng 11 năm 2026, anh đứng thứ 13 trên bảng xếp hạng WPR với 4,421.25 điểm. Điểm DUPR của anh là 6.637 ở nội dung đơn và 6.306 ở nội dung đôi, theo bảng xếp hạng trên dupr.com được tra cứu ngày 1 tháng 12 năm 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open men's singles champion",
        "vi": "2026: Vô địch đơn nam Daytona Beach Open"
      },
      "detail": {
        "en": "Beat Federico Staksrud in the final in November 2026.",
        "vi": "Đánh bại Federico Staksrud trong trận chung kết vào tháng 11 năm 2026."
      }
    },
    {
      "year": 2021,
      "title": {
        "en": "Switched from professional tennis to pickleball",
        "vi": "2021: Chuyển từ quần vợt chuyên nghiệp sang pickleball"
      },
      "detail": {
        "en": "Left the tennis tour at the end of 2021 after 14 pro titles and an ATP doubles career-high ranking of 198.",
        "vi": "Rời hệ thống giải đấu quần vợt vào cuối năm 2021 sau khi giành 14 danh hiệu chuyên nghiệp và đạt thứ hạng đôi ATP cao nhất sự nghiệp là 198."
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
        "q": "Hunter Johnson đến từ đâu?",
        "a": "Hunter Johnson đến từ Taos, New Mexico, nơi anh sinh ra vào ngày 2 tháng 6 năm 1994 và lớn lên."
      },
      {
        "q": "Thứ hạng thế giới của Hunter Johnson là bao nhiêu?",
        "a": "Hunter Johnson đứng thứ 13 trên bảng xếp hạng WPR với 4,421.25 điểm tính đến ngày 25 tháng 11 năm 2026."
      },
      {
        "q": "Điểm DUPR của Hunter Johnson là bao nhiêu?",
        "a": "Điểm DUPR của Hunter Johnson là 6.637 ở nội dung đơn và 6.306 ở nội dung đôi, theo bảng xếp hạng trên dupr.com được tra cứu ngày 1 tháng 12 năm 2026."
      },
      {
        "q": "Hunter Johnson có nền tảng quần vợt như thế nào?",
        "a": "Hunter Johnson thi đấu quần vợt ở Division I tại SMU cùng người anh em sinh đôi Yates. Sau đó, anh giành 14 danh hiệu chuyên nghiệp trên hệ thống quần vợt chuyên nghiệp và đạt thứ hạng đôi ATP cao nhất trong sự nghiệp là vị trí số 198."
      },
      {
        "q": "Danh hiệu mới nhất của Hunter Johnson là gì?",
        "a": "Danh hiệu mới nhất của Hunter Johnson là chức vô địch đơn nam tại Daytona Beach Open 2026. Anh đánh bại Federico Staksrud trong trận chung kết vào tháng 11 năm 2026."
      }
    ]
  },
  "newsSlugToken": "hunter-johnson",
  "newsTitleToken": "Hunter Johnson"
};

export const CHRIS_HAWORTH: PlayerProfile = {
  "slug": "chris-haworth",
  "name": "Christopher Haworth",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 16,
  "wprPoints": "3,370",
  "wprAsOf": {
    "en": "December 1, 2026",
    "vi": "Ngày 1 tháng 12 năm 2026"
  },
  "dupr": {
    "singles": "6.655",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2023,
  "heightCm": 193,
  "residence": {
    "en": "Edmond, Oklahoma",
    "vi": "Edmond, Oklahoma"
  },
  "heroImage": "/images/players/chris-haworth-hero.webp",
  "heroImage768": "/images/players/chris-haworth-hero-768.webp",
  "heroAlt": {
    "en": "Christopher Haworth hitting a two-handed backhand",
    "vi": "Christopher Haworth thực hiện cú đánh trái tay bằng hai tay"
  },
  "meta": {
    "en": {
      "title": "Christopher Haworth - Profile, Rankings and News",
      "description": "Explore Christopher Haworth's pickleball profile, including his WPR ranking, DUPR singles rating, career milestones and 2024 Orange County Cup title."
    },
    "vi": {
      "title": "Christopher Haworth - Hồ sơ, thứ hạng và tin tức",
      "description": "Khám phá hồ sơ pickleball của Christopher Haworth, bao gồm thứ hạng WPR, chỉ số DUPR nội dung đơn, các cột mốc sự nghiệp và danh hiệu Orange County Cup năm 2024."
    }
  },
  "bio": {
    "en": [
      "Christopher Haworth is an American professional pickleball player from Edmond, Oklahoma. He began playing pickleball in 2022, turned professional in 2023 and joined the PPA Tour in 2025. He played for the California Black Bears in Major League Pickleball in 2024 and is sponsored by Luzz.",
      "Haworth's breakthrough result was the men's singles gold medal at the 2024 Orange County Cup in San Clemente. In November 2026, he reached the men's singles semifinals at the Daytona Beach Open.",
      "As of December 1, 2026, Haworth is ranked No. 16 in the WPR with 3,370 points. His DUPR singles rating is 6.655."
    ],
    "vi": [
      "Christopher Haworth là vận động viên pickleball chuyên nghiệp người Mỹ đến từ Edmond, Oklahoma. Anh bắt đầu chơi pickleball vào năm 2022, chuyển sang thi đấu chuyên nghiệp vào năm 2023 và gia nhập PPA Tour vào năm 2025. Anh thi đấu cho California Black Bears tại Major League Pickleball vào năm 2024 và được Luzz tài trợ.",
      "Thành tích đột phá của Haworth là tấm huy chương vàng nội dung đơn nam tại Orange County Cup năm 2024 ở San Clemente. Vào tháng 11 năm 2026, anh lọt vào bán kết đơn nam tại Daytona Beach Open.",
      "Tính đến ngày 1 tháng 12 năm 2026, Haworth xếp thứ 16 trên bảng xếp hạng WPR với 3,370 điểm. Chỉ số DUPR nội dung đơn của anh là 6.655."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open men's singles semifinalist",
        "vi": "2026: Lọt vào bán kết đơn nam Daytona Beach Open"
      },
      "detail": {
        "en": "Reached the last four in November 2026.",
        "vi": "Lọt vào bán kết vào tháng 11 năm 2026."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Joined the PPA Tour",
        "vi": "2025: Gia nhập PPA Tour"
      },
      "detail": {
        "en": "His first season on the tour.",
        "vi": "Mùa giải đầu tiên của anh tại hệ thống giải đấu này."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Orange County Cup men's singles champion",
        "vi": "2024: Vô địch đơn nam Orange County Cup"
      },
      "detail": {
        "en": "Gold medal in San Clemente.",
        "vi": "Huy chương vàng tại San Clemente."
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
        "q": "Christopher Haworth đến từ đâu?",
        "a": "Christopher Haworth đến từ Edmond, Oklahoma, Hoa Kỳ."
      },
      {
        "q": "Christopher Haworth xếp hạng bao nhiêu trên thế giới?",
        "a": "Anh xếp thứ 16 trên bảng xếp hạng WPR với 3,370 điểm tính đến ngày 1 tháng 12 năm 2026."
      },
      {
        "q": "Chỉ số DUPR của Christopher Haworth là bao nhiêu?",
        "a": "Chỉ số DUPR nội dung đơn của anh là 6.655, theo bảng xếp hạng trên dupr.com được tra cứu ngày 1 tháng 12 năm 2026."
      },
      {
        "q": "Christopher Haworth bắt đầu chơi pickleball khi nào?",
        "a": "Anh bắt đầu chơi pickleball vào năm 2022, chuyển sang thi đấu chuyên nghiệp vào năm 2023 và gia nhập PPA Tour vào năm 2025."
      },
      {
        "q": "Danh hiệu lớn nhất của Christopher Haworth là gì?",
        "a": "Danh hiệu lớn nhất của anh là huy chương vàng đơn nam tại Orange County Cup 2024 ở San Clemente."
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
  "heroImage": "/images/players/phuc-huynh-hero.webp",
  "heroImage768": "/images/players/phuc-huynh-hero-768.webp",
  "heroAlt": {
    "en": "Phuc Huynh lifted by Vietnam teammates at the 2026 Pickleball World Cup in Da Nang",
    "vi": "Phúc Huỳnh được đồng đội tuyển Việt Nam công kênh tại Pickleball World Cup 2026 ở Đà Nẵng"
  },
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
      "Bước vào tuần thi đấu Vietnam Masters với 2,025 điểm, anh giành quyền vào chung kết đơn nam Pro ngày 29 tháng 11 năm 2026. Ở bán kết, anh đánh bại Ammar Wazir với tỷ số 11-0, 4-11, 13-11, trước khi thua Lý Hoàng Nam ở chung kết với tỷ số 11-2, 11-7. Thành tích Á quân mang về thêm 1,600 điểm, ấn định tổng điểm cuối mùa của anh là 3,625.",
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
        "vi": "Đánh bại Ammar Wazir ở bán kết, sau đó thua Lý Hoàng Nam ở chung kết với tỷ số 11-2, 11-7 ngày 29 tháng 11 năm 2026."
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
        "a": "Anh giành ngôi Á quân đơn nam Pro sau khi thua Lý Hoàng Nam với tỷ số 11-2, 11-7 ở chung kết ngày 29 tháng 11 năm 2026."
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

export const CATHERINE_PARENTEAU: PlayerProfile = {
  "slug": "catherine-parenteau",
  "name": "Catherine Parenteau",
  "hasVi": true,
  "country": {
    "en": "Canada",
    "vi": "Canada"
  },
  "countryCode": "ca",
  "tourLabel": "PPA Tour",
  "wprRank": 6,
  "wprPoints": "8,920",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.784",
    "doubles": "6.155",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2016,
  "heightCm": 165,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Miami, Florida",
    "vi": "Miami, Florida"
  },
  "heroImage": "/images/players/catherine-parenteau-hero.webp",
  "heroImage768": "/images/players/catherine-parenteau-hero-768.webp",
  "heroAlt": {
    "en": "Catherine Parenteau crouches at the kitchen line, reaching for a low ball with a Selkirk net banner behind her.",
    "vi": "Catherine Parenteau hạ thấp người tại vạch bếp để đón bóng thấp, phía sau là băng rôn Selkirk trên lưới."
  },
  "meta": {
    "en": {
      "title": "Catherine Parenteau - Profile, Rankings, Titles and News",
      "description": "Catherine Parenteau is WPR No. 6 with 8,920 points and reached the 2026 World Championships women's doubles final."
    },
    "vi": {
      "title": "Catherine Parenteau - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Catherine Parenteau xếp thứ 6 trên bảng xếp hạng WPR với 8,920 điểm và đã vào chung kết đôi nữ World Championships 2026."
    }
  },
  "bio": {
    "en": [
      "Catherine Parenteau is a Canadian pro from Miami, Florida, and a longtime elite doubles and singles player on the PPA Tour. On the November 25, 2026 snapshot, she was WPR No. 6 with 8,920 points. Her DUPR ratings are 5.784 in singles and 6.155 in doubles.",
      "In 2026, Parenteau reached the women's doubles final at the World Championships with Sofia Sewing. They lost the Dallas final to Anna Leigh Waters and Anna Bright, 11-4, 11-9, 11-5, on November 8. At the Daytona Beach Open, she reached the women's singles semi-finals as defending champion, beating 14-year-old Kelly Goodnow 9-11, 11-1, 11-1 in the round of 16 before losing to Kiora Kunimoto.",
      "Parenteau won the Daytona Beach Open women's singles title in 2025 and returned to Daytona in 2026 as the defending champion."
    ],
    "vi": [
      "Catherine Parenteau là tay vợt chuyên nghiệp người Canada đến từ Miami, Florida, và từ lâu đã là một trong những tay vợt hàng đầu ở cả nội dung đôi và đơn trên PPA Tour. Theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026, cô xếp thứ 6 trên bảng xếp hạng WPR với 8,920 điểm. Điểm DUPR của cô là 5.784 ở nội dung đơn và 6.155 ở nội dung đôi.",
      "Năm 2026, Parenteau cùng Sofia Sewing vào chung kết đôi nữ tại World Championships. Họ thua Anna Leigh Waters và Anna Bright trong trận chung kết tại Dallas với tỷ số 11-4, 11-9, 11-5 vào ngày 8 tháng 11. Tại Daytona Beach Open, cô vào bán kết đơn nữ với tư cách đương kim vô địch, đánh bại Kelly Goodnow, 14 tuổi, với tỷ số 9-11, 11-1, 11-1 ở vòng 16 tay vợt trước khi thua Kiora Kunimoto.",
      "Parenteau giành chức vô địch đơn nữ Daytona Beach Open năm 2025 và trở lại Daytona vào năm 2026 với tư cách đương kim vô địch."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "World Championships women's doubles finalist",
        "vi": "Vào chung kết đôi nữ World Championships 2026"
      },
      "detail": {
        "en": "With Sofia Sewing - lost the Dallas final to Anna Leigh Waters and Anna Bright, 11-4, 11-9, 11-5, on November 8, 2026.",
        "vi": "Cùng Sofia Sewing - thua Anna Leigh Waters và Anna Bright trong trận chung kết tại Dallas với tỷ số 11-4, 11-9, 11-5 vào ngày 8 tháng 11 năm 2026."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Daytona Beach Open women's singles champion",
        "vi": "Vô địch đơn nữ Daytona Beach Open 2025"
      },
      "detail": {
        "en": "Won the 2025 title at Daytona Beach and returned in 2026 as the defending champion.",
        "vi": "Giành chức vô địch năm 2025 tại Daytona Beach và trở lại vào năm 2026 với tư cách đương kim vô địch."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open women's singles semi-finalist",
        "vi": "Vào bán kết đơn nữ Daytona Beach Open 2026"
      },
      "detail": {
        "en": "Beat 14-year-old Kelly Goodnow 9-11, 11-1, 11-1 in the round of 16 before losing her semi-final to Kiora Kunimoto.",
        "vi": "Đánh bại Kelly Goodnow, 14 tuổi, với tỷ số 9-11, 11-1, 11-1 ở vòng 16 tay vợt trước khi thua Kiora Kunimoto trong trận bán kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What is Catherine Parenteau's current ranking and DUPR rating?",
        "a": "On the November 25, 2026 snapshot, she was WPR No. 6 with 8,920 points. Her DUPR ratings are 5.784 in singles and 6.155 in doubles."
      },
      {
        "q": "What was Catherine Parenteau's biggest 2026 result?",
        "a": "She reached the World Championships women's doubles final with Sofia Sewing. They lost to Anna Leigh Waters and Anna Bright, 11-4, 11-9, 11-5, on November 8, 2026."
      },
      {
        "q": "Where is Catherine Parenteau from?",
        "a": "She is a Canadian pro from Miami, Florida."
      },
      {
        "q": "Where can I follow Catherine Parenteau's latest results?",
        "a": "Her latest news and results are collected on this page and on ThePickleHub."
      }
    ],
    "vi": [
      {
        "q": "Thứ hạng và điểm DUPR hiện tại của Catherine Parenteau là bao nhiêu?",
        "a": "Theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026, cô xếp thứ 6 trên bảng xếp hạng WPR với 8,920 điểm. Điểm DUPR của cô là 5.784 ở nội dung đơn và 6.155 ở nội dung đôi."
      },
      {
        "q": "Thành tích nổi bật nhất của Catherine Parenteau trong năm 2026 là gì?",
        "a": "Cô cùng Sofia Sewing vào chung kết đôi nữ World Championships. Họ thua Anna Leigh Waters và Anna Bright với tỷ số 11-4, 11-9, 11-5 vào ngày 8 tháng 11 năm 2026."
      },
      {
        "q": "Catherine Parenteau đến từ đâu?",
        "a": "Cô là tay vợt chuyên nghiệp người Canada đến từ Miami, Florida."
      },
      {
        "q": "Tôi có thể theo dõi các kết quả mới nhất của Catherine Parenteau ở đâu?",
        "a": "Tin tức và kết quả mới nhất của cô được tổng hợp trên trang này và trên ThePickleHub."
      }
    ]
  },
  "newsSlugToken": "parenteau",
  "newsTitleToken": "Parenteau"
};

export const JW_JOHNSON: PlayerProfile = {
  "slug": "jw-johnson",
  "name": "JW Johnson",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 5,
  "wprPoints": "10,569.375",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.217",
    "doubles": "7.047",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2020,
  "heightCm": 180,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Boynton Beach, Florida",
    "vi": "Boynton Beach, Florida"
  },
  "heroImage": "/images/players/jw-johnson-hero.webp",
  "heroImage768": "/images/players/jw-johnson-hero-768.webp",
  "heroAlt": {
    "en": "JW Johnson celebrates at the 2026 World Championships in Dallas",
    "vi": "JW Johnson ăn mừng tại Giải Vô địch Thế giới 2026 ở Dallas"
  },
  "meta": {
    "en": {
      "title": "JW Johnson - Profile, Rankings, Titles and News",
      "description": "JW Johnson is WPR No. 5 with 10,569.375 points and won the 2026 World Championships men's doubles title."
    },
    "vi": {
      "title": "JW Johnson - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "JW Johnson đứng thứ 5 trên bảng xếp hạng WPR với 10,569.375 điểm và giành chức vô địch đôi nam World Championships 2026."
    }
  },
  "bio": {
    "en": [
      "JW Johnson is an American professional pickleball player from Boynton Beach, Florida. In the November 25, 2026 WPR snapshot, he was No. 5 with 10,569.375 points. His DUPR ratings were 6.217 in singles and 7.047 in doubles, and he reached DUPR world No. 1 in November 2026.",
      "In 2026, Johnson won the World Championships men's doubles title with 15-year-old Tama Shimabukuro. In the Dallas final on November 8, they came back from two games down to beat Christian Alshon and Andrei Daescu after not dropping a game before the final. Johnson also reached the World Championships mixed doubles final with his sister Jorja Johnson, losing to Anna Leigh Waters and Ben Johns in five games. At the Daytona Beach Open on November 23, he and Augie Ge beat the No. 1 seeds Andrei Daescu and Christian Alshon 11-8, 11-3, defending the title he won the year before.",
      "Johnson is the older brother of Jorja Johnson. His 2026 season included two men's doubles titles in three weeks in November, at the World Championships and the Daytona Beach Open."
    ],
    "vi": [
      "JW Johnson là vận động viên pickleball chuyên nghiệp người Mỹ đến từ Boynton Beach, Florida. Trong bản cập nhật WPR ngày 25 tháng 11 năm 2026, anh đứng thứ 5 với 10,569.375 điểm. Điểm xếp hạng DUPR của anh là 6.217 ở nội dung đơn và 7.047 ở nội dung đôi, và anh vươn lên vị trí số 1 thế giới trên bảng xếp hạng DUPR vào tháng 11 năm 2026.",
      "Năm 2026, Johnson giành chức vô địch đôi nam World Championships cùng Tama Shimabukuro, 15 tuổi. Sau khi không để thua ván nào trước trận chung kết, họ đã lội ngược dòng từ thế bị dẫn trước hai ván để đánh bại Christian Alshon và Andrei Daescu trong trận chung kết tại Dallas ngày 8 tháng 11. Johnson cũng vào chung kết đôi nam nữ World Championships cùng em gái Jorja Johnson, để thua Anna Leigh Waters và Ben Johns sau năm ván. Tại Daytona Beach Open ngày 23 tháng 11, anh và Augie Ge đánh bại cặp hạt giống số 1 Andrei Daescu và Christian Alshon với tỷ số 11-8, 11-3, bảo vệ danh hiệu anh đã giành được vào năm trước.",
      "Johnson là anh trai của Jorja Johnson. Trong mùa giải 2026, anh giành hai danh hiệu đôi nam trong ba tuần của tháng 11, tại World Championships và Daytona Beach Open."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "World Championships men's doubles champion",
        "vi": "Vô địch đôi nam World Championships 2026"
      },
      "detail": {
        "en": "With Tama Shimabukuro - came back from two games down to beat Christian Alshon and Andrei Daescu in the Dallas final on November 8, 2026, without dropping a game before the final.",
        "vi": "Cùng Tama Shimabukuro - lội ngược dòng từ thế bị dẫn trước hai ván để đánh bại Christian Alshon và Andrei Daescu trong trận chung kết tại Dallas ngày 8 tháng 11 năm 2026, sau khi không để thua ván nào trước trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "World Championships mixed doubles finalist",
        "vi": "Vào chung kết đôi nam nữ World Championships 2026"
      },
      "detail": {
        "en": "With his sister Jorja Johnson - lost the final to Anna Leigh Waters and Ben Johns in five games on November 8, 2026.",
        "vi": "Cùng em gái Jorja Johnson - thua Anna Leigh Waters và Ben Johns trong trận chung kết sau năm ván vào ngày 8 tháng 11 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open men's doubles champion",
        "vi": "Vô địch đôi nam Daytona Beach Open 2026"
      },
      "detail": {
        "en": "With Augie Ge - beat the No. 1 seeds Andrei Daescu and Christian Alshon 11-8, 11-3 on November 23, 2026, defending the title he won the year before.",
        "vi": "Cùng Augie Ge - đánh bại cặp hạt giống số 1 Andrei Daescu và Christian Alshon với tỷ số 11-8, 11-3 vào ngày 23 tháng 11 năm 2026, bảo vệ danh hiệu anh đã giành được vào năm trước."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Reached DUPR world No. 1",
        "vi": "Đạt vị trí số 1 thế giới trên bảng xếp hạng DUPR năm 2026"
      },
      "detail": {
        "en": "Rose to the top of the DUPR world rankings in November 2026.",
        "vi": "Vươn lên dẫn đầu bảng xếp hạng thế giới DUPR vào tháng 11 năm 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What are JW Johnson's current ranking and DUPR ratings?",
        "a": "In the November 25, 2026 WPR snapshot, Johnson was No. 5 with 10,569.375 points. His DUPR ratings were 6.217 in singles and 7.047 in doubles, and he reached DUPR world No. 1 in November 2026."
      },
      {
        "q": "What was JW Johnson's biggest 2026 result?",
        "a": "Johnson won the 2026 World Championships men's doubles title with 15-year-old Tama Shimabukuro. They came back from two games down to beat Christian Alshon and Andrei Daescu in the Dallas final on November 8, 2026."
      },
      {
        "q": "Where is JW Johnson from, and who is his family connection in pickleball?",
        "a": "Johnson is from Boynton Beach, Florida, and is the older brother of Jorja Johnson. They reached the 2026 World Championships mixed doubles final together."
      },
      {
        "q": "Where can readers follow JW Johnson's latest results?",
        "a": "His latest news and results are collected on this page and on ThePickleHub."
      }
    ],
    "vi": [
      {
        "q": "Thứ hạng và điểm xếp hạng DUPR hiện tại của JW Johnson là bao nhiêu?",
        "a": "Trong bản cập nhật WPR ngày 25 tháng 11 năm 2026, Johnson đứng thứ 5 với 10,569.375 điểm. Điểm xếp hạng DUPR của anh là 6.217 ở nội dung đơn và 7.047 ở nội dung đôi, và anh vươn lên vị trí số 1 thế giới trên bảng xếp hạng DUPR vào tháng 11 năm 2026."
      },
      {
        "q": "Thành tích lớn nhất của JW Johnson trong năm 2026 là gì?",
        "a": "Johnson giành chức vô địch đôi nam World Championships 2026 cùng Tama Shimabukuro, 15 tuổi. Họ đã lội ngược dòng từ thế bị dẫn trước hai ván để đánh bại Christian Alshon và Andrei Daescu trong trận chung kết tại Dallas ngày 8 tháng 11 năm 2026."
      },
      {
        "q": "JW Johnson đến từ đâu và có người thân nào trong môn pickleball?",
        "a": "Johnson đến từ Boynton Beach, Florida và là anh trai của Jorja Johnson. Họ cùng nhau vào chung kết đôi nam nữ World Championships 2026."
      },
      {
        "q": "Độc giả có thể theo dõi kết quả mới nhất của JW Johnson ở đâu?",
        "a": "Tin tức và kết quả mới nhất của anh được tổng hợp trên trang này và trên ThePickleHub."
      }
    ]
  },
  "newsSlugToken": "jw-johnson",
  "newsTitleToken": "JW Johnson"
};

export const JACK_WONG: PlayerProfile = {
  "slug": "jack-wong",
  "name": "Jack Wong",
  "hasVi": true,
  "country": {
    "en": "Hong Kong",
    "vi": "Hồng Kông"
  },
  "countryCode": "hk",
  "tourLabel": "PPA Tour",
  "wprRank": 18,
  "wprPoints": "3,257.1",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "turnedPro": 2025,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Hong Kong",
    "vi": "Hồng Kông"
  },
  "heroImage": "/images/players/jack-wong-hero.webp",
  "heroImage768": "/images/players/jack-wong-hero-768.webp",
  "heroAlt": {
    "en": "Jack Wong wears a pink shirt and raises one finger in celebration on court at the Hong Kong Slam.",
    "vi": "Jack Wong mặc áo hồng, giơ một ngón tay ăn mừng trên sân tại Hong Kong Slam."
  },
  "meta": {
    "en": {
      "title": "Jack Wong - Profile, Rankings, Titles and News",
      "description": "Jack Wong was No. 18 in the PPA world rankings on November 25, 2026, and reached the 2026 World Championships men's singles quarter-finals."
    },
    "vi": {
      "title": "Jack Wong - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Jack Wong đứng hạng 18 trên bảng xếp hạng thế giới PPA vào ngày 25 tháng 11 năm 2026 và lọt vào tứ kết đơn nam của World Championships 2026."
    }
  },
  "bio": {
    "en": [
      "Jack Wong is a Hong Kong professional pickleball player whose full name is Hong Kit Wong. Listed as Hong Kit Wong in the PPA world rankings, he was No. 18 with 3,257.1 points in the November 25, 2026 snapshot.",
      "In 2026, Wong reached the men's singles quarter-finals at the World Championships and the Hong Kong Slam. At the World Championships in Dallas, he lost to Hunter Johnson 11-3, 11-6. At the Hong Kong Slam, he led the deciding game against Federico Staksrud before losing it 12-10.",
      "Wong returned to competition in November 2026 after a severe car crash. He plays for the Hong Kong Cannons in MLP Asia. On November 26, 2026, in Kuala Lumpur, he won the final turn of the DreamBreaker against Truong Vinh Hien to seal the Cannons' 3-2 win over the Viet Panthers."
    ],
    "vi": [
      "Jack Wong là một tay vợt pickleball chuyên nghiệp người Hong Kong có tên đầy đủ là Hong Kit Wong. Được ghi tên là Hong Kit Wong trong bảng xếp hạng thế giới PPA, anh đứng hạng 18 với 3,257.1 điểm trong bảng xếp hạng cập nhật ngày 25 tháng 11 năm 2026.",
      "Năm 2026, Wong lọt vào tứ kết đơn nam tại World Championships và Hong Kong Slam. Tại World Championships ở Dallas, anh thua Hunter Johnson với các tỷ số 11-3, 11-6. Tại Hong Kong Slam, anh dẫn trước Federico Staksrud trong ván quyết định trước khi để thua ván đó với tỷ số 12-10.",
      "Wong trở lại thi đấu vào tháng 11 năm 2026 sau một vụ tai nạn xe hơi nghiêm trọng. Anh thi đấu cho Hong Kong Cannons tại MLP Asia. Ngày 26 tháng 11 năm 2026, tại Kuala Lumpur, anh giành chiến thắng ở lượt đấu cuối cùng của DreamBreaker trước Trương Vinh Hiển, qua đó giúp Cannons ấn định chiến thắng 3-2 trước Viet Panthers."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "World Championships men's singles quarter-finalist",
        "vi": "2026: World Championships - lọt vào tứ kết đơn nam"
      },
      "detail": {
        "en": "Lost to Hunter Johnson 11-3, 11-6 in the Dallas quarter-finals.",
        "vi": "Thua Hunter Johnson với tỷ số 11-3, 11-6 ở tứ kết tại Dallas."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Hong Kong Slam men's singles quarter-finalist",
        "vi": "2026: Hong Kong Slam - lọt vào tứ kết đơn nam"
      },
      "detail": {
        "en": "Led the deciding game against Federico Staksrud before losing it 12-10.",
        "vi": "Dẫn trước Federico Staksrud trong ván quyết định trước khi để thua ván đó với tỷ số 12-10."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MLP Asia DreamBreaker winner for Hong Kong Cannons",
        "vi": "2026: MLP Asia DreamBreaker - người chiến thắng cho Hong Kong Cannons"
      },
      "detail": {
        "en": "Won the final turn of the DreamBreaker against Truong Vinh Hien to seal the Cannons' 3-2 win over the Viet Panthers in Kuala Lumpur on November 26, 2026.",
        "vi": "Giành chiến thắng ở lượt đấu cuối cùng của DreamBreaker trước Trương Vinh Hiển để ấn định chiến thắng 3-2 của Cannons trước Viet Panthers tại Kuala Lumpur vào ngày 26 tháng 11 năm 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What is Jack Wong's current ranking?",
        "a": "In the November 25, 2026 PPA world rankings snapshot, Wong was listed as Hong Kit Wong at No. 18 with 3,257.1 points."
      },
      {
        "q": "What was Jack Wong's biggest result in 2026?",
        "a": "Wong reached the men's singles quarter-finals at the 2026 World Championships in Dallas, where he lost to Hunter Johnson 11-3, 11-6. He also reached the men's singles quarter-finals at the 2026 Hong Kong Slam."
      },
      {
        "q": "Where is Jack Wong from, and which team does he play for?",
        "a": "Wong is a Hong Kong professional pickleball player and plays for the Hong Kong Cannons in MLP Asia."
      },
      {
        "q": "Where can fans follow Jack Wong's latest results?",
        "a": "Jack Wong's latest news and results are collected on this page and on ThePickleHub."
      }
    ],
    "vi": [
      {
        "q": "Thứ hạng hiện tại của Jack Wong là gì?",
        "a": "Trong bảng xếp hạng thế giới PPA cập nhật ngày 25 tháng 11 năm 2026, Wong được ghi tên là Hong Kit Wong ở hạng 18 với 3,257.1 điểm."
      },
      {
        "q": "Thành tích lớn nhất của Jack Wong trong năm 2026 là gì?",
        "a": "Wong lọt vào tứ kết đơn nam tại World Championships năm 2026 ở Dallas, nơi anh thua Hunter Johnson với các tỷ số 11-3, 11-6. Anh cũng lọt vào tứ kết đơn nam tại Hong Kong Slam năm 2026."
      },
      {
        "q": "Jack Wong đến từ đâu và thi đấu cho đội nào?",
        "a": "Wong là một tay vợt pickleball chuyên nghiệp người Hong Kong và thi đấu cho Hong Kong Cannons tại MLP Asia."
      },
      {
        "q": "Người hâm mộ có thể theo dõi các kết quả mới nhất của Jack Wong ở đâu?",
        "a": "Tin tức và kết quả mới nhất của Jack Wong được tổng hợp trên trang này và ThePickleHub."
      }
    ]
  },
  "nextEvent": {
    "name": "MLP Asia Finals - Semi-final: Hong Kong Cannons vs THE DOTS TOKYO",
    "dates": {
      "en": "December 11, 2026",
      "vi": "Ngày 11 tháng 12 năm 2026"
    },
    "location": {
      "en": "Tomaz Pickleball Club, Kuala Lumpur",
      "vi": "Tomaz Pickleball Club, Kuala Lumpur"
    }
  },
  "newsSlugToken": "jack-wong",
  "newsTitleToken": "Jack Wong"
};

export const ALIX_TRUONG: PlayerProfile = {
  "slug": "alix-truong",
  "name": "Alix Truong",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 15,
  "wprPoints": "4,015",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "5.823",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career medals",
        "vi": "Huy chương sự nghiệp"
      },
      "value": {
        "en": "23",
        "vi": "23"
      },
      "sub": {
        "en": "Open and pro events",
        "vi": "Các giải mở rộng và chuyên nghiệp"
      }
    }
  ],
  "turnedPro": 2022,
  "heightCm": 160,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Delray Beach, Florida",
    "vi": "Delray Beach, Florida"
  },
  "heroImage": "/images/players/alix-truong-hero.webp",
  "heroImage768": "/images/players/alix-truong-hero-768.webp",
  "heroAlt": {
    "en": "Alix Truong holds her Kamito paddle in a ready stance, wearing white against a dark studio background.",
    "vi": "Alix Truong mặc trang phục trắng, cầm vợt Kamito trong tư thế sẵn sàng trước phông nền tối trong phòng chụp."
  },
  "meta": {
    "en": {
      "title": "Alix Truong - Profile, Rankings, Titles and News",
      "description": "Alix Truong ranked WPR No. 15 on November 25, 2026 and won the 2026 PPA Asia Kuala Lumpur mixed doubles title with Tama Shimabukuro."
    },
    "vi": {
      "title": "Alix Truong - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Alix Truong xếp hạng No. 15 trên WPR vào ngày 25 tháng 11 năm 2026 và giành danh hiệu đôi nam nữ PPA Asia Kuala Lumpur 2026 cùng Tama Shimabukuro."
    }
  },
  "bio": {
    "en": [
      "Alix Truong is a Vietnamese-origin American professional pickleball player who turned pro in 2022. She has won 23 open and pro career medals. In the November 25, 2026 WPR snapshot, she ranked No. 15 with 4,015 points. Her DUPR doubles rating is 5.823.",
      "In 2026, Truong won the PPA Asia mixed doubles title in Kuala Lumpur with Tama Shimabukuro. At the World Championships in Dallas, she was seeded No. 7 in women's doubles with Jessie Irvine. They lost in the round of 16 to Brooke Buckner and Kaitlyn Christian, 6-11, 12-10, 11-6.",
      "Truong is based in Florida and is the sister of Jonathan Truong. She is scheduled to appear at the IAM EXPERIENCE showcase in Manila on December 9, 2026, alongside Anna Leigh Waters and Tama Shimabukuro."
    ],
    "vi": [
      "Alix Truong là vận động viên pickleball chuyên nghiệp người Mỹ gốc Việt, chuyển sang thi đấu chuyên nghiệp vào năm 2022. Cô đã giành 23 huy chương trong sự nghiệp ở các nội dung open và pro. Trong bảng xếp hạng WPR ngày 25 tháng 11 năm 2026, cô xếp hạng No. 15 với 4,015 điểm. Điểm DUPR đôi của cô là 5.823.",
      "Năm 2026, Truong giành danh hiệu đôi nam nữ PPA Asia tại Kuala Lumpur cùng Tama Shimabukuro. Tại World Championships ở Dallas, cô được xếp hạt giống No. 7 ở nội dung đôi nữ cùng Jessie Irvine. Họ để thua Brooke Buckner và Kaitlyn Christian ở vòng 16 với tỷ số 6-11, 12-10, 11-6.",
      "Truong hiện sống tại Florida và là chị gái của Jonathan Truong. Cô dự kiến xuất hiện tại showcase IAM EXPERIENCE ở Manila vào ngày 9 tháng 12 năm 2026, cùng với Anna Leigh Waters và Tama Shimabukuro."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "PPA Asia Kuala Lumpur mixed doubles champion",
        "vi": "2026: Nhà vô địch đôi nam nữ PPA Asia Kuala Lumpur"
      },
      "detail": {
        "en": "With Tama Shimabukuro - won the mixed doubles title on the PPA Asia tour in Kuala Lumpur.",
        "vi": "Cùng Tama Shimabukuro - giành danh hiệu đôi nam nữ trong chặng PPA Asia tại Kuala Lumpur."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "World Championships women's doubles round of 16",
        "vi": "2026: Vòng 16 nội dung đôi nữ World Championships"
      },
      "detail": {
        "en": "Seeded No. 7 with Jessie Irvine - lost to Brooke Buckner and Kaitlyn Christian 6-11, 12-10, 11-6 in Dallas.",
        "vi": "Hạt giống No. 7 cùng Jessie Irvine - để thua Brooke Buckner và Kaitlyn Christian với tỷ số 6-11, 12-10, 11-6 tại Dallas."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What are Alix Truong's current ranking and DUPR rating?",
        "a": "In the November 25, 2026 WPR snapshot, Alix Truong ranked No. 15 with 4,015 points. Her DUPR doubles rating is 5.823."
      },
      {
        "q": "What was Alix Truong's biggest title in 2026?",
        "a": "Alix Truong won the 2026 PPA Asia mixed doubles title in Kuala Lumpur with Tama Shimabukuro."
      },
      {
        "q": "What is Alix Truong's background?",
        "a": "Alix Truong is a Vietnamese-origin American professional pickleball player based in Florida. She is the sister of Jonathan Truong."
      },
      {
        "q": "Where can Alix Truong's latest news and results be found?",
        "a": "Alix Truong's latest news and results are collected on this page and on ThePickleHub."
      }
    ],
    "vi": [
      {
        "q": "Thứ hạng hiện tại và điểm DUPR của Alix Truong là bao nhiêu?",
        "a": "Trong bảng xếp hạng WPR ngày 25 tháng 11 năm 2026, Alix Truong xếp hạng No. 15 với 4,015 điểm. Điểm DUPR đôi của cô là 5.823."
      },
      {
        "q": "Danh hiệu lớn nhất của Alix Truong trong năm 2026 là gì?",
        "a": "Alix Truong giành danh hiệu đôi nam nữ PPA Asia 2026 tại Kuala Lumpur cùng Tama Shimabukuro."
      },
      {
        "q": "Alix Truong có xuất thân như thế nào?",
        "a": "Alix Truong là vận động viên pickleball chuyên nghiệp người Mỹ gốc Việt, hiện sống tại Florida. Cô là chị gái của Jonathan Truong."
      },
      {
        "q": "Có thể tìm tin tức và kết quả mới nhất của Alix Truong ở đâu?",
        "a": "Tin tức và kết quả mới nhất của Alix Truong được tổng hợp trên trang này và trên ThePickleHub."
      }
    ]
  },
  "nextEvent": {
    "name": "IAM EXPERIENCE: Anna Leigh Waters - Manila showcase",
    "dates": {
      "en": "December 9, 2026",
      "vi": "Ngày 9 tháng 12 năm 2026"
    },
    "location": {
      "en": "Smart Araneta Coliseum, Manila",
      "vi": "Smart Araneta Coliseum, Manila"
    }
  },
  "newsSlugToken": "alix-truong",
  "newsTitleToken": "Alix Truong"
};

export const JONATHAN_TRUONG: PlayerProfile = {
  "slug": "jonathan-truong",
  "name": "Jonathan Truong",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "dupr": {
    "doubles": "6.244",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "MLP Nations Cup 2026",
        "vi": "MLP Nations Cup 2026"
      },
      "value": {
        "en": "Semi-finalist",
        "vi": "Bán kết"
      },
      "sub": {
        "en": "With Asia Domestic",
        "vi": "Cùng đội Asia Domestic"
      }
    }
  ],
  "turnedPro": 2025,
  "heightCm": 177,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Boca Raton, Florida",
    "vi": "Boca Raton, Florida"
  },
  "heroImage": "/images/players/jonathan-truong-hero.webp",
  "heroImage768": "/images/players/jonathan-truong-hero-768.webp",
  "heroAlt": {
    "en": "Jonathan Truong appears in profile on court at the World Championships, wearing reflective sunglasses and a navy Joola shirt.",
    "vi": "Jonathan Truong được chụp nghiêng trên sân tại World Championships, đeo kính râm phản quang và mặc áo Joola xanh hải quân."
  },
  "meta": {
    "en": {
      "title": "Jonathan Truong - Profile, Rankings, Titles and News",
      "description": "Jonathan Truong has a DUPR doubles rating of 6.244 and was a 2026 MLP Nations Cup semi-finalist with Asia Domestic."
    },
    "vi": {
      "title": "Jonathan Truong - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Jonathan Truong có xếp hạng đôi DUPR là 6.244 và từng vào bán kết MLP Nations Cup 2026 cùng Asia Domestic."
    }
  },
  "bio": {
    "en": [
      "Jonathan Truong is a Vietnamese-origin American pickleball pro based in Boca Raton, Florida. He has a DUPR doubles rating of 6.244.",
      "In 2026, Truong was an MLP Nations Cup semi-finalist with Asia Domestic in Dallas. Asia Domestic was the only team to force Team USA into a DreamBreaker, losing 21-18. At the World Championships, Truong took a game off eventual finalist Jack Sock in men's singles before losing 11-2, 9-11, 11-4. He also reached the men's doubles round of 32 with Max Freeman before losing to Matt Wright and John Lucian Goins 8-11, 11-5, 11-0.",
      "Truong is the younger brother of Alix Truong and was the only Vietnamese player at the MLP Nations Cup in Dallas."
    ],
    "vi": [
      "Jonathan Truong là tay vợt pickleball chuyên nghiệp người Mỹ gốc Việt, hiện sống tại Boca Raton, Florida. Anh có xếp hạng đôi DUPR là 6.244.",
      "Năm 2026, Truong vào bán kết MLP Nations Cup cùng Asia Domestic tại Dallas. Asia Domestic là đội duy nhất buộc Team USA phải thi đấu DreamBreaker, nhưng để thua với tỷ số 21-18. Tại World Championships, Truong đã thắng một ván trước Jack Sock, người sau đó vào chung kết, ở nội dung đơn nam trước khi thua với tỷ số 11-2, 9-11, 11-4. Anh cũng lọt vào vòng 32 đôi nam cùng Max Freeman trước khi thua Matt Wright và John Lucian Goins với tỷ số 8-11, 11-5, 11-0.",
      "Truong là em trai của Alix Truong và là tay vợt Việt Nam duy nhất tại MLP Nations Cup ở Dallas."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "MLP Nations Cup semi-finalist",
        "vi": "2026: Vào bán kết MLP Nations Cup"
      },
      "detail": {
        "en": "With Asia Domestic in Dallas - the only team to force Team USA into a DreamBreaker, losing it narrowly 21-18.",
        "vi": "Cùng Asia Domestic tại Dallas - đội duy nhất buộc Team USA phải bước vào DreamBreaker, rồi để thua sít sao 21-18."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "World Championships men's singles round of 64",
        "vi": "2026: Vòng 64 đơn nam World Championships"
      },
      "detail": {
        "en": "Took a game off eventual finalist Jack Sock before losing 11-2, 9-11, 11-4.",
        "vi": "Giành một ván thắng trước Jack Sock, người sau đó vào chung kết, trước khi thua 11-2, 9-11, 11-4."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "World Championships men's doubles round of 32",
        "vi": "2026: Vòng 32 đôi nam World Championships"
      },
      "detail": {
        "en": "With Max Freeman - lost to Matt Wright and John Lucian Goins 8-11, 11-5, 11-0.",
        "vi": "Cùng Max Freeman - thua Matt Wright và John Lucian Goins 8-11, 11-5, 11-0."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What is Jonathan Truong's current ranking and DUPR rating?",
        "a": "His DUPR doubles rating is 6.244. No current ranking is provided in the verified facts."
      },
      {
        "q": "What was Jonathan Truong's biggest 2026 result?",
        "a": "He reached the MLP Nations Cup semi-finals with Asia Domestic in Dallas. The team was the only one to force Team USA into a DreamBreaker, losing 21-18."
      },
      {
        "q": "Where is Jonathan Truong from, and who is he related to?",
        "a": "He is a Vietnamese-origin American based in Boca Raton, Florida, and the younger brother of Alix Truong."
      },
      {
        "q": "Where can readers follow Jonathan Truong's latest results?",
        "a": "His latest news and results are collected on this page and on ThePickleHub."
      }
    ],
    "vi": [
      {
        "q": "Thứ hạng hiện tại và xếp hạng DUPR của Jonathan Truong là bao nhiêu?",
        "a": "Xếp hạng đôi DUPR của anh là 6.244. Không có thứ hạng hiện tại nào được cung cấp trong các thông tin đã được xác minh."
      },
      {
        "q": "Thành tích lớn nhất của Jonathan Truong trong năm 2026 là gì?",
        "a": "Anh đã vào bán kết MLP Nations Cup cùng Asia Domestic tại Dallas. Đây là đội duy nhất buộc Team USA phải thi đấu DreamBreaker, nhưng để thua với tỷ số 21-18."
      },
      {
        "q": "Jonathan Truong đến từ đâu và có quan hệ với ai?",
        "a": "Anh là người Mỹ gốc Việt sống tại Boca Raton, Florida, và là em trai của Alix Truong."
      },
      {
        "q": "Độc giả có thể theo dõi những kết quả mới nhất của Jonathan Truong ở đâu?",
        "a": "Tin tức và kết quả mới nhất của anh được tổng hợp trên trang này và trên ThePickleHub."
      }
    ]
  },
  "newsSlugToken": "jonathan-truong",
  "newsTitleToken": "Jonathan Truong"
};

export const HAYDEN_PATRIQUIN: PlayerProfile = {
  "slug": "hayden-patriquin",
  "name": "Hayden Patriquin",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 3,
  "wprPoints": "13,145",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "6.888",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2022,
  "heightCm": 175,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Boca Raton, Florida",
    "vi": "Boca Raton, Florida"
  },
  "heroImage": "/images/players/hayden-patriquin-hero.webp",
  "heroImage768": "/images/players/hayden-patriquin-hero-768.webp",
  "heroAlt": {
    "en": "Hayden Patriquin (right) in mixed doubles action at the 2026 World Championships",
    "vi": "Hayden Patriquin (phải) trong trận đôi nam nữ tại Giải Vô địch Thế giới 2026"
  },
  "meta": {
    "en": {
      "title": "Hayden Patriquin - Profile, Rankings, Titles and News",
      "description": "Hayden Patriquin was WPR No. 3 on November 25, 2026, and won the Hong Kong Slam men's doubles title with Federico Staksrud."
    },
    "vi": {
      "title": "Hayden Patriquin - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Hayden Patriquin xếp hạng 3 trên bảng xếp hạng WPR vào ngày 25 tháng 11 năm 2026 và giành chức vô địch đôi nam Hong Kong Slam cùng Federico Staksrud."
    }
  },
  "bio": {
    "en": [
      "Hayden Patriquin is an American professional pickleball player. He was ranked No. 3 in the WPR standings with 13,145 points in the November 25, 2026 snapshot. His DUPR doubles rating is 6.888.",
      "Patriquin won the 2026 Hong Kong Slam men's doubles title with Federico Staksrud. They defeated Ben Johns and Gabriel Tardio 11-6, 11-8 in the final on October 25, 2026. He also reached the mixed doubles final with Anna Bright, where they lost to Ben Johns and Anna Leigh Waters 11-4, 11-3.",
      "Patriquin is from Boca Raton, Florida."
    ],
    "vi": [
      "Hayden Patriquin là một vận động viên pickleball chuyên nghiệp người Mỹ. Anh xếp hạng 3 trên bảng xếp hạng WPR với 13,145 điểm trong bản cập nhật ngày 25 tháng 11 năm 2026. Điểm xếp hạng DUPR nội dung đôi của anh là 6.888.",
      "Patriquin giành chức vô địch đôi nam Hong Kong Slam 2026 cùng Federico Staksrud. Họ đánh bại Ben Johns và Gabriel Tardio với tỷ số 11-6, 11-8 trong trận chung kết vào ngày 25 tháng 10 năm 2026. Anh cũng lọt vào trận chung kết đôi nam nữ cùng Anna Bright, nơi họ thua Ben Johns và Anna Leigh Waters với tỷ số 11-4, 11-3.",
      "Patriquin đến từ Boca Raton, Florida."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Hong Kong Slam men's doubles champion",
        "vi": "2026: Vô địch đôi nam Hong Kong Slam"
      },
      "detail": {
        "en": "With Federico Staksrud - beat Ben Johns and Gabriel Tardio 11-6, 11-8 in the final on October 25, 2026.",
        "vi": "Cùng Federico Staksrud - đánh bại Ben Johns và Gabriel Tardio với tỷ số 11-6, 11-8 trong trận chung kết vào ngày 25 tháng 10 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Hong Kong Slam mixed doubles finalist",
        "vi": "2026: Lọt vào chung kết đôi nam nữ Hong Kong Slam"
      },
      "detail": {
        "en": "With Anna Bright - lost the final to Ben Johns and Anna Leigh Waters 11-4, 11-3.",
        "vi": "Cùng Anna Bright - thua Ben Johns và Anna Leigh Waters trong trận chung kết với tỷ số 11-4, 11-3."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What are Hayden Patriquin's current WPR ranking and DUPR rating?",
        "a": "In the November 25, 2026 WPR snapshot, Patriquin was ranked No. 3 with 13,145 points. His DUPR doubles rating is 6.888."
      },
      {
        "q": "What was Hayden Patriquin's biggest 2026 title?",
        "a": "Patriquin won the Hong Kong Slam men's doubles title with Federico Staksrud. They beat Ben Johns and Gabriel Tardio 11-6, 11-8 in the final on October 25, 2026."
      },
      {
        "q": "Where is Hayden Patriquin from?",
        "a": "Patriquin is an American player from Boca Raton, Florida."
      },
      {
        "q": "Where can fans follow Hayden Patriquin's latest results?",
        "a": "Hayden Patriquin's latest news and results are collected on this page and on ThePickleHub."
      }
    ],
    "vi": [
      {
        "q": "Thứ hạng WPR và điểm xếp hạng DUPR hiện tại của Hayden Patriquin là bao nhiêu?",
        "a": "Trong bản cập nhật WPR ngày 25 tháng 11 năm 2026, Patriquin xếp hạng 3 với 13,145 điểm. Điểm xếp hạng DUPR nội dung đôi của anh là 6.888."
      },
      {
        "q": "Danh hiệu lớn nhất trong năm 2026 của Hayden Patriquin là gì?",
        "a": "Patriquin giành chức vô địch đôi nam Hong Kong Slam cùng Federico Staksrud. Họ đánh bại Ben Johns và Gabriel Tardio với tỷ số 11-6, 11-8 trong trận chung kết vào ngày 25 tháng 10 năm 2026."
      },
      {
        "q": "Hayden Patriquin đến từ đâu?",
        "a": "Patriquin là một vận động viên người Mỹ đến từ Boca Raton, Florida."
      },
      {
        "q": "Người hâm mộ có thể theo dõi kết quả mới nhất của Hayden Patriquin ở đâu?",
        "a": "Tin tức và kết quả mới nhất của Hayden Patriquin được tổng hợp trên trang này và trên ThePickleHub."
      }
    ]
  },
  "newsSlugToken": "patriquin",
  "newsTitleToken": "Patriquin"
};

export const ZANE_NAVRATIL: PlayerProfile = {
  "slug": "zane-navratil",
  "name": "Zane Navratil",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "dupr": {
    "doubles": "6.235",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "PicklePod episodes",
        "vi": "Số tập PicklePod"
      },
      "value": {
        "en": "165",
        "vi": "165"
      },
      "sub": {
        "en": "As host, final episode Nov 2026",
        "vi": "Trong vai trò dẫn chương trình, tập cuối tháng 11/2026"
      }
    }
  ],
  "turnedPro": 2020,
  "heightCm": 175,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Austin, Texas",
    "vi": "Austin, Texas"
  },
  "heroImage": "/images/players/zane-navratil-hero.webp",
  "heroImage768": "/images/players/zane-navratil-hero-768.webp",
  "heroAlt": {
    "en": "Zane Navratil smiles beside the stone plaque for the pickleball courts named in his honor at Pritchard Park in Racine.",
    "vi": "Zane Navratil mỉm cười bên bia đá tại cụm sân pickleball mang tên anh ở Công viên Pritchard, Racine."
  },
  "meta": {
    "en": {
      "title": "Zane Navratil - Profile, Rankings, Titles and News",
      "description": "Zane Navratil has a 6.235 DUPR doubles rating and won the 2026 PPA Canada Toronto 125 men's doubles title."
    },
    "vi": {
      "title": "Zane Navratil - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Zane Navratil có điểm DUPR đôi là 6.235 và giành danh hiệu đôi nam tại PPA Canada Toronto 125 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Zane Navratil is an American professional pickleball player from Austin, Texas, who turned pro in 2020. His DUPR doubles rating is 6.235; no ranking is provided in the available facts.",
      "In 2026, Navratil won the PPA Canada Toronto 125 men's doubles title with John Lucian Goins. They beat Matt Burkhardt and Radermacher 11-7, 11-1 in the final in November.",
      "Navratil is widely followed for his technique and etiquette content and was the longtime host of the PicklePod podcast. He recorded the 165th and final episode on November 17, 2026, denying rumours that he would become MLP commissioner."
    ],
    "vi": [
      "Zane Navratil là vận động viên pickleball chuyên nghiệp người Mỹ đến từ Austin, Texas, chuyển sang thi đấu chuyên nghiệp vào năm 2020. Điểm DUPR đôi của anh là 6.235; các thông tin hiện có không cung cấp thứ hạng.",
      "Năm 2026, Navratil giành danh hiệu đôi nam tại PPA Canada Toronto 125 cùng John Lucian Goins. Họ đánh bại Matt Burkhardt và Radermacher với tỷ số 11-7, 11-1 trong trận chung kết vào tháng 11.",
      "Navratil được nhiều người theo dõi nhờ nội dung về kỹ thuật và phép lịch sự, đồng thời là người dẫn chương trình lâu năm của podcast PicklePod. Anh thu âm tập thứ 165, cũng là tập cuối cùng, vào ngày 17 tháng 11 năm 2026, đồng thời phủ nhận tin đồn rằng anh sẽ trở thành ủy viên MLP."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "PPA Canada Toronto 125 men's doubles champion",
        "vi": "Nhà vô địch đôi nam PPA Canada Toronto 125 năm 2026"
      },
      "detail": {
        "en": "With John Lucian Goins - beat Matt Burkhardt and Radermacher 11-7, 11-1 in the final.",
        "vi": "Cùng John Lucian Goins - đánh bại Matt Burkhardt và Radermacher với tỷ số 11-7, 11-1 trong trận chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What is Zane Navratil's current ranking and DUPR rating?",
        "a": "No current ranking is provided in the available facts. His DUPR doubles rating is 6.235."
      },
      {
        "q": "What is Zane Navratil's biggest 2026 result?",
        "a": "He won the 2026 PPA Canada Toronto 125 men's doubles title with John Lucian Goins, beating Matt Burkhardt and Radermacher 11-7, 11-1 in the final."
      },
      {
        "q": "Where is Zane Navratil from?",
        "a": "He is from Austin, Texas, and turned pro in 2020."
      },
      {
        "q": "Where can readers follow Zane Navratil's latest results?",
        "a": "His latest news and results are collected on this page and on ThePickleHub."
      }
    ],
    "vi": [
      {
        "q": "Thứ hạng hiện tại và điểm DUPR của Zane Navratil là bao nhiêu?",
        "a": "Các thông tin hiện có không cung cấp thứ hạng hiện tại. Điểm DUPR đôi của anh là 6.235."
      },
      {
        "q": "Thành tích nổi bật nhất của Zane Navratil trong năm 2026 là gì?",
        "a": "Anh giành danh hiệu đôi nam tại PPA Canada Toronto 125 năm 2026 cùng John Lucian Goins, đánh bại Matt Burkhardt và Radermacher với tỷ số 11-7, 11-1 trong trận chung kết."
      },
      {
        "q": "Zane Navratil đến từ đâu?",
        "a": "Anh đến từ Austin, Texas và chuyển sang thi đấu chuyên nghiệp vào năm 2020."
      },
      {
        "q": "Độc giả có thể theo dõi kết quả mới nhất của Zane Navratil ở đâu?",
        "a": "Tin tức và kết quả mới nhất của anh được tổng hợp trên trang này và trên ThePickleHub."
      }
    ]
  },
  "newsSlugToken": "navratil",
  "newsTitleToken": "Navratil"
};

export const JOHN_LUCIAN_GOINS: PlayerProfile = {
  "slug": "john-lucian-goins",
  "name": "John Lucian Goins",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 24,
  "wprPoints": "2,763.125",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.614",
    "doubles": "6.314",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Age at first PPA singles title",
        "vi": "Tuổi khi giành danh hiệu đơn PPA đầu tiên"
      },
      "value": {
        "en": "18",
        "vi": "18"
      },
      "sub": {
        "en": "2026 World Championships",
        "vi": "Giải Vô địch Thế giới 2026"
      }
    }
  ],
  "turnedPro": 2024,
  "heightCm": 187,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Bradenton, Florida",
    "vi": "Bradenton, Florida"
  },
  "heroImage": "/images/players/john-lucian-goins-hero.webp",
  "heroImage768": "/images/players/john-lucian-goins-hero-768.webp",
  "heroAlt": {
    "en": "John Lucian Goins at the 2026 World Championships in Dallas",
    "vi": "John Lucian Goins tại Giải Vô địch Thế giới 2026 ở Dallas"
  },
  "meta": {
    "en": {
      "title": "John Lucian Goins - Profile, Rankings, Titles and News",
      "description": "John Lucian Goins won the 2026 World Championships men's singles title at 18 and ranked WPR No. 24 on November 25, 2026."
    },
    "vi": {
      "title": "John Lucian Goins - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "John Lucian Goins giành chức vô địch đơn nam World Championships 2026 ở tuổi 18 và xếp hạng 24 WPR vào ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "John Lucian Goins is an American professional pickleball player from Bradenton, Florida. In the November 25, 2026 WPR snapshot, he ranked No. 24 with 2,763.125 points. His DUPR ratings are 6.614 in singles and 6.314 in doubles.",
      "Goins won his first PPA Tour singles title at the 2026 World Championships at age 18. He defeated No. 1 seed Chris Haworth in the quarter-finals and Christian Alshon in the semi-finals before beating Jack Sock 11-5, 12-10 in the Dallas final on November 8, 2026.",
      "Weeks later, Goins won the PPA Canada Toronto 125 men's doubles title with Zane Navratil, defeating Matt Burkhardt and Radermacher 11-7, 11-1 in the final. He also reached the Daytona Beach Open men's singles semi-finals, where he lost to Hunter Johnson, who won 11-7, 11-7."
    ],
    "vi": [
      "John Lucian Goins là vận động viên pickleball chuyên nghiệp người Mỹ đến từ Bradenton, Florida. Trong bản cập nhật bảng xếp hạng WPR ngày 25 tháng 11 năm 2026, anh xếp hạng 24 với 2,763.125 điểm. Điểm DUPR của anh là 6.614 ở nội dung đơn và 6.314 ở nội dung đôi.",
      "Goins giành danh hiệu đơn PPA Tour đầu tiên tại World Championships 2026 ở tuổi 18. Anh đánh bại hạt giống số 1 Chris Haworth ở tứ kết và Christian Alshon ở bán kết trước khi thắng Jack Sock 11-5, 12-10 trong trận chung kết tại Dallas vào ngày 8 tháng 11 năm 2026.",
      "Vài tuần sau, Goins giành chức vô địch đôi nam PPA Canada Toronto 125 cùng Zane Navratil, đánh bại Matt Burkhardt và Radermacher 11-7, 11-1 trong trận chung kết. Anh cũng vào bán kết đơn nam Daytona Beach Open, nơi anh thua Hunter Johnson, người giành chiến thắng với tỷ số 11-7, 11-7."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "World Championships men's singles champion",
        "vi": "2026: Vô địch đơn nam World Championships"
      },
      "detail": {
        "en": "Beat Jack Sock 11-5, 12-10 in the Dallas final on November 8, 2026 - his first PPA singles title at 18, after beating No. 1 seed Chris Haworth in the quarter-finals and Christian Alshon in the semi-finals.",
        "vi": "Đánh bại Jack Sock 11-5, 12-10 trong trận chung kết tại Dallas vào ngày 8 tháng 11 năm 2026 - danh hiệu đơn PPA đầu tiên của anh ở tuổi 18, sau khi đánh bại hạt giống số 1 Chris Haworth ở tứ kết và Christian Alshon ở bán kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA Canada Toronto 125 men's doubles champion",
        "vi": "2026: Vô địch đôi nam PPA Canada Toronto 125"
      },
      "detail": {
        "en": "With Zane Navratil - beat Matt Burkhardt and Radermacher 11-7, 11-1 in the final.",
        "vi": "Cùng Zane Navratil - đánh bại Matt Burkhardt và Radermacher 11-7, 11-1 trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Daytona Beach Open men's singles semi-finalist",
        "vi": "2026: Vào bán kết đơn nam Daytona Beach Open"
      },
      "detail": {
        "en": "Lost to Hunter Johnson 11-7, 11-7, ending his bid for a third straight PPA singles title.",
        "vi": "Để thua Hunter Johnson, người thắng với tỷ số 11-7, 11-7, chấm dứt nỗ lực giành danh hiệu đơn PPA thứ ba liên tiếp của Goins."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What are John Lucian Goins's ranking and DUPR ratings?",
        "a": "In the November 25, 2026 WPR snapshot, Goins ranked No. 24 with 2,763.125 points. His DUPR ratings are 6.614 in singles and 6.314 in doubles."
      },
      {
        "q": "What is John Lucian Goins's biggest title?",
        "a": "Goins won the 2026 World Championships men's singles title at 18, his first PPA Tour singles title. He beat Chris Haworth and Christian Alshon before defeating Jack Sock 11-5, 12-10 in the Dallas final on November 8, 2026."
      },
      {
        "q": "Where is John Lucian Goins from?",
        "a": "Goins is an American professional pickleball player from Bradenton, Florida."
      },
      {
        "q": "Where can I follow John Lucian Goins's latest results?",
        "a": "His latest news and results are collected on this page and on ThePickleHub."
      }
    ],
    "vi": [
      {
        "q": "Thứ hạng và điểm DUPR của John Lucian Goins là bao nhiêu?",
        "a": "Trong bản cập nhật bảng xếp hạng WPR ngày 25 tháng 11 năm 2026, Goins xếp hạng 24 với 2,763.125 điểm. Điểm DUPR của anh là 6.614 ở nội dung đơn và 6.314 ở nội dung đôi."
      },
      {
        "q": "Danh hiệu lớn nhất của John Lucian Goins là gì?",
        "a": "Goins giành chức vô địch đơn nam World Championships 2026 ở tuổi 18, danh hiệu đơn PPA Tour đầu tiên của anh. Anh đánh bại Chris Haworth và Christian Alshon trước khi thắng Jack Sock 11-5, 12-10 trong trận chung kết tại Dallas vào ngày 8 tháng 11 năm 2026."
      },
      {
        "q": "John Lucian Goins đến từ đâu?",
        "a": "Goins là vận động viên pickleball chuyên nghiệp người Mỹ đến từ Bradenton, Florida."
      },
      {
        "q": "Tôi có thể theo dõi các kết quả mới nhất của John Lucian Goins ở đâu?",
        "a": "Tin tức và kết quả mới nhất của anh được tổng hợp trên trang này và trên ThePickleHub."
      }
    ]
  },
  "newsSlugToken": "goins",
  "newsTitleToken": "Goins"
};

export const TAMA_SHIMABUKURO: PlayerProfile = {
  "slug": "tama-shimabukuro",
  "name": "Tama Shimabukuro",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 8,
  "wprPoints": "7,740",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.319",
    "doubles": "6.124",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Viet Panthers draft",
        "vi": "Lượt chọn của Viet Panthers"
      },
      "value": {
        "en": "No. 1 pick",
        "vi": "Lựa chọn số 1"
      },
      "sub": {
        "en": "MLP Asia 2026",
        "vi": "MLP Asia 2026"
      }
    }
  ],
  "turnedPro": 2025,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Honolulu, Hawaii",
    "vi": "Honolulu, Hawaii"
  },
  "heroImage": "/images/players/tama-shimabukuro-hero.webp",
  "heroImage768": "/images/players/tama-shimabukuro-hero-768.webp",
  "heroAlt": {
    "en": "Tama Shimabukuro (right) and JW Johnson with the 2026 World Championships trophy",
    "vi": "Tama Shimabukuro (phải) và JW Johnson với cúp Vô địch Thế giới 2026"
  },
  "meta": {
    "en": {
      "title": "Tama Shimabukuro - Profile, Rankings, Titles and News",
      "description": "Tama Shimabukuro ranked WPR No. 8 on November 25, 2026, and won the 2026 World Championships men's doubles title with JW Johnson at 15."
    },
    "vi": {
      "title": "Tama Shimabukuro - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Tama Shimabukuro xếp hạng 8 WPR vào ngày 25 tháng 11 năm 2026 và giành chức vô địch đôi nam World Championships 2026 cùng JW Johnson ở tuổi 15."
    }
  },
  "bio": {
    "en": [
      "Tama Shimabukuro is an American professional pickleball player from Honolulu, Hawaii. In the November 25, 2026 WPR snapshot, he ranked No. 8 with 7,740 points. His DUPR ratings are 6.319 in singles and 6.124 in doubles. He was the Viet Panthers' No. 1 draft pick in MLP Asia and helped the team reach the Finals.",
      "On November 8, 2026, Shimabukuro won the World Championships men's doubles title in Dallas with JW Johnson. They came back from two games down to beat Christian Alshon and Andrei Daescu in the final, giving Shimabukuro his first PPA doubles title at 15. He also won the 2026 PPA Asia Kuala Lumpur mixed doubles title with Alix Truong.",
      "A former skateboarder, Shimabukuro taught himself pickleball in a garage. The \"TAMA TIME\" chant dates to the Atlanta event in May 2026, where he beat Federico Staksrud and Hunter Johnson back to back. He is scheduled to make his Manila debut at the IAM EXPERIENCE showcase on December 9, 2026."
    ],
    "vi": [
      "Tama Shimabukuro là vận động viên pickleball chuyên nghiệp người Mỹ đến từ Honolulu, Hawaii. Trong bảng xếp hạng WPR ngày 25 tháng 11 năm 2026, anh xếp hạng 8 với 7,740 điểm. Điểm DUPR của anh là 6.319 ở nội dung đơn và 6.124 ở nội dung đôi. Anh là lựa chọn số 1 của Viet Panthers trong kỳ tuyển chọn vận động viên tại MLP Asia và đã góp phần giúp đội vào vòng chung kết.",
      "Ngày 8 tháng 11 năm 2026, Shimabukuro giành chức vô địch đôi nam World Championships tại Dallas cùng JW Johnson. Họ lội ngược dòng sau khi bị dẫn trước hai ván để đánh bại Christian Alshon và Andrei Daescu trong trận chung kết, mang về cho Shimabukuro danh hiệu đôi PPA đầu tiên ở tuổi 15. Anh cũng giành chức vô địch đôi nam nữ PPA Asia Kuala Lumpur 2026 cùng Alix Truong.",
      "Từng là người chơi trượt ván, Shimabukuro đã tự học pickleball trong một nhà để xe. Tiếng hô cổ vũ \"TAMA TIME\" có từ sự kiện tại Atlanta vào tháng 5 năm 2026, nơi anh liên tiếp đánh bại Federico Staksrud và Hunter Johnson. Anh dự kiến sẽ có màn ra mắt tại Manila trong sự kiện biểu diễn IAM EXPERIENCE vào ngày 9 tháng 12 năm 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "World Championships men's doubles champion",
        "vi": "Vô địch đôi nam World Championships 2026"
      },
      "detail": {
        "en": "With JW Johnson - came back from two games down to beat Christian Alshon and Andrei Daescu in the Dallas final on November 8, 2026; his first PPA doubles title, at 15.",
        "vi": "Cùng JW Johnson - lội ngược dòng sau khi bị dẫn trước hai ván để đánh bại Christian Alshon và Andrei Daescu trong trận chung kết tại Dallas vào ngày 8 tháng 11 năm 2026; danh hiệu đôi PPA đầu tiên của anh, ở tuổi 15."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA Asia Kuala Lumpur mixed doubles champion",
        "vi": "Vô địch đôi nam nữ PPA Asia Kuala Lumpur 2026"
      },
      "detail": {
        "en": "With Alix Truong - won the mixed doubles title on the PPA Asia tour in Kuala Lumpur.",
        "vi": "Cùng Alix Truong - giành chức vô địch đôi nam nữ trong hệ thống giải PPA Asia tại Kuala Lumpur."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What are Tama Shimabukuro's current ranking and DUPR ratings?",
        "a": "In the November 25, 2026 WPR snapshot, Shimabukuro ranked No. 8 with 7,740 points. His DUPR ratings are 6.319 in singles and 6.124 in doubles."
      },
      {
        "q": "What is Tama Shimabukuro's biggest title?",
        "a": "Shimabukuro won the 2026 World Championships men's doubles title with JW Johnson at 15. They recovered from two games down to beat Christian Alshon and Andrei Daescu in the Dallas final on November 8, 2026. It was his first PPA doubles title."
      },
      {
        "q": "Where is Tama Shimabukuro from?",
        "a": "Shimabukuro is from Honolulu, Hawaii, and represents the United States. A former skateboarder, he taught himself pickleball in a garage."
      },
      {
        "q": "Where can fans follow Tama Shimabukuro's latest results?",
        "a": "Tama Shimabukuro's latest news and results are collected on this page and on ThePickleHub."
      }
    ],
    "vi": [
      {
        "q": "Thứ hạng và điểm DUPR hiện tại của Tama Shimabukuro là bao nhiêu?",
        "a": "Trong bảng xếp hạng WPR ngày 25 tháng 11 năm 2026, Shimabukuro xếp hạng 8 với 7,740 điểm. Điểm DUPR của anh là 6.319 ở nội dung đơn và 6.124 ở nội dung đôi."
      },
      {
        "q": "Danh hiệu lớn nhất của Tama Shimabukuro là gì?",
        "a": "Shimabukuro giành chức vô địch đôi nam World Championships 2026 cùng JW Johnson ở tuổi 15. Họ lội ngược dòng sau khi bị dẫn trước hai ván để đánh bại Christian Alshon và Andrei Daescu trong trận chung kết tại Dallas vào ngày 8 tháng 11 năm 2026. Đây là danh hiệu đôi PPA đầu tiên của anh."
      },
      {
        "q": "Tama Shimabukuro đến từ đâu?",
        "a": "Shimabukuro đến từ Honolulu, Hawaii và đại diện cho Hoa Kỳ. Anh từng chơi trượt ván và đã tự học pickleball trong một nhà để xe."
      },
      {
        "q": "Người hâm mộ có thể theo dõi kết quả mới nhất của Tama Shimabukuro ở đâu?",
        "a": "Tin tức và kết quả mới nhất của Tama Shimabukuro được tổng hợp trên trang này và trên ThePickleHub."
      }
    ]
  },
  "nextEvent": {
    "name": "IAM EXPERIENCE: Anna Leigh Waters - Manila showcase",
    "dates": {
      "en": "December 9, 2026",
      "vi": "Ngày 9 tháng 12 năm 2026"
    },
    "location": {
      "en": "Smart Araneta Coliseum, Manila",
      "vi": "Smart Araneta Coliseum, Manila"
    }
  },
  "newsSlugToken": "shimabukuro",
  "newsTitleToken": "Shimabukuro"
};

export const DAN_LINH_HUONG: PlayerProfile = {
  "slug": "dan-linh-huong",
  "name": "Dan Linh Huong",
  "nameVi": "Đan Linh Hương",
  "hasVi": true,
  "country": {
    "en": "Vietnam",
    "vi": "Việt Nam"
  },
  "countryCode": "vn",
  "tourLabel": "Vietnam Juniors",
  "dupr": {
    "singles": "5.059",
    "doubles": "4.742",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 1, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 1 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Bestmix scholarship",
        "vi": "Học bổng Bestmix"
      },
      "value": {
        "en": "VND 250 million",
        "vi": "250 triệu đồng"
      },
      "sub": {
        "en": "Awarded Nov 1, 2026",
        "vi": "Trao ngày 1 tháng 11 năm 2026"
      }
    }
  ],
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Da Nang",
    "vi": "Đà Nẵng"
  },
  "heroImage": "/images/players/dan-linh-huong-hero.webp",
  "heroImage768": "/images/players/dan-linh-huong-hero-768.webp",
  "heroAlt": {
    "en": "Close portrait of Dan Linh Huong wearing a white Bestmix shirt and medal ribbons from the 2026 World Championships around her neck.",
    "vi": "Ảnh chân dung cận cảnh Đan Linh Hương mặc áo Bestmix trắng và đeo dây huy chương của World Championships 2026 quanh cổ."
  },
  "meta": {
    "en": {
      "title": "Dan Linh Huong - Profile, Rankings, Titles and News",
      "description": "Dan Linh Huong has a 5.059 singles DUPR rating and won the 2026 NTV-Bia Sao Vang Cup professional mixed doubles title."
    },
    "vi": {
      "title": "Đan Linh Hương - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Đan Linh Hương có điểm DUPR đánh đơn là 5.059 và đã giành chức vô địch đôi nam nữ chuyên nghiệp tại NTV-Bia Sao Vang Cup năm 2026."
    }
  },
  "bio": {
    "en": [
      "Dan Linh Huong is a Vietnamese junior pickleball player from Da Nang. On the junior rankings, she holds DUPR ratings of 5.059 in singles and 4.742 in doubles. In 2025, she and Tran Duc Khang won mixed doubles silver at the World Junior Championships in Dallas, a historic medal for Vietnamese youth pickleball.",
      "In 2026, Huong won the professional mixed doubles title at the NTV-Bia Sao Vang Cup in Vietnam and claimed the Empire NextGen Series U14 girls' singles title undefeated. She also collected three gold and two silver medals at VPC Future Stars and played for the Vietnam Junior team at the World Cup in Da Nang. At the 2026 World Championships, she lost to Sofia Sewing in the women's singles round of 64.",
      "Huong is coached by Tran Dinh Dat, who accompanied her to the World Junior Championships in the United States for her second consecutive year at the event. On November 1, 2026, Bestmix awarded her a VND 250 million scholarship for her World Junior Championship trip."
    ],
    "vi": [
      "Đan Linh Hương là một tay vợt pickleball trẻ người Việt Nam đến từ Đà Nẵng. Trên bảng xếp hạng trẻ, cô có điểm DUPR là 5.059 ở nội dung đơn và 4.742 ở nội dung đôi. Năm 2025, cô cùng Trần Đức Khang giành huy chương bạc đôi nam nữ tại World Junior Championships ở Dallas, một tấm huy chương lịch sử cho pickleball trẻ Việt Nam.",
      "Năm 2026, Hương giành chức vô địch đôi nam nữ chuyên nghiệp tại NTV-Bia Sao Vang Cup ở Việt Nam và đoạt chức vô địch đơn nữ U14 tại Empire NextGen Series với thành tích bất bại. Cô cũng giành ba huy chương vàng và hai huy chương bạc tại VPC Future Stars và thi đấu cho đội Vietnam Junior tại World Cup ở Đà Nẵng. Tại World Championships năm 2026, cô thua Sofia Sewing ở vòng 64 tay vợt nội dung đơn nữ.",
      "Hương được huấn luyện bởi Trần Đình Đạt, người đã đồng hành cùng cô đến World Junior Championships tại Hoa Kỳ trong năm thứ hai liên tiếp cô tham dự giải đấu này. Ngày 1 tháng 11 năm 2026, Bestmix trao cho cô suất học bổng trị giá 250 triệu VND cho chuyến tham dự World Junior Championship."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "World Junior Championships mixed doubles silver medallist",
        "vi": "2025: Huy chương bạc đôi nam nữ tại World Junior Championships"
      },
      "detail": {
        "en": "With Tran Duc Khang in Dallas - a historic silver medal for Vietnamese youth pickleball.",
        "vi": "Cùng Trần Đức Khang tại Dallas - một tấm huy chương bạc lịch sử cho pickleball trẻ Việt Nam."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "NTV-Bia Sao Vang Cup professional mixed doubles champion",
        "vi": "2026: Nhà vô địch đôi nam nữ chuyên nghiệp tại NTV-Bia Sao Vang Cup"
      },
      "detail": {
        "en": "Won the professional mixed doubles title at the NTV-Bia Sao Vang Cup in Vietnam.",
        "vi": "Giành chức vô địch đôi nam nữ chuyên nghiệp tại NTV-Bia Sao Vang Cup ở Việt Nam."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Empire NextGen Series U14 girls' singles champion",
        "vi": "2026: Nhà vô địch đơn nữ U14 tại Empire NextGen Series"
      },
      "detail": {
        "en": "Won the U14 girls' singles title undefeated.",
        "vi": "Giành chức vô địch đơn nữ U14 với thành tích bất bại."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "VPC Future Stars - three gold and two silver medals",
        "vi": "2026: VPC Future Stars - ba huy chương vàng và hai huy chương bạc"
      },
      "detail": {
        "en": "Collected five medals at the VPC Future Stars junior event.",
        "vi": "Giành năm huy chương tại giải trẻ VPC Future Stars."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What are Dan Linh Huong's DUPR ratings on the junior rankings?",
        "a": "Her DUPR ratings on the junior rankings are 5.059 in singles and 4.742 in doubles."
      },
      {
        "q": "What are Dan Linh Huong's biggest titles and results?",
        "a": "She won a historic mixed doubles silver medal with Tran Duc Khang at the 2025 World Junior Championships in Dallas. In 2026, she won the NTV-Bia Sao Vang Cup professional mixed doubles title and the Empire NextGen Series U14 girls' singles title."
      },
      {
        "q": "Where is Dan Linh Huong from, and who coaches her?",
        "a": "She is a Vietnamese junior from Da Nang and is coached by Tran Dinh Dat."
      },
      {
        "q": "Where can Dan Linh Huong's latest results be followed?",
        "a": "Her latest news and results are collected on this page and on ThePickleHub."
      }
    ],
    "vi": [
      {
        "q": "Điểm DUPR của Đan Linh Hương trên bảng xếp hạng trẻ là bao nhiêu?",
        "a": "Điểm DUPR của cô trên bảng xếp hạng trẻ là 5.059 ở nội dung đơn và 4.742 ở nội dung đôi."
      },
      {
        "q": "Những danh hiệu và thành tích lớn nhất của Đan Linh Hương là gì?",
        "a": "Cô đã giành tấm huy chương bạc đôi nam nữ lịch sử cùng Trần Đức Khang tại World Junior Championships năm 2025 ở Dallas. Năm 2026, cô giành chức vô địch đôi nam nữ chuyên nghiệp tại NTV-Bia Sao Vang Cup và chức vô địch đơn nữ U14 tại Empire NextGen Series."
      },
      {
        "q": "Đan Linh Hương đến từ đâu và ai huấn luyện cô?",
        "a": "Cô là một tay vợt trẻ người Việt Nam đến từ Đà Nẵng và được huấn luyện bởi Trần Đình Đạt."
      },
      {
        "q": "Có thể theo dõi các kết quả mới nhất của Đan Linh Hương ở đâu?",
        "a": "Tin tức và kết quả mới nhất của cô được tổng hợp trên trang này và trên ThePickleHub."
      }
    ]
  },
  "nextEvent": {
    "name": "VPF Cup - National Games celebration event",
    "dates": {
      "en": "December 3-4, 2026",
      "vi": "Ngày 3-4 tháng 12 năm 2026"
    },
    "location": {
      "en": "NSC The Global City, Ho Chi Minh City",
      "vi": "NSC The Global City, TP. Hồ Chí Minh"
    }
  },
  "newsSlugToken": "dan-linh-huong",
  "newsTitleToken": "Dan Linh Huong"
};

export const JORJA_JOHNSON: PlayerProfile = {
  "slug": "jorja-johnson",
  "name": "Jorja Johnson",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 4,
  "wprPoints": "10,883.75",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "6.322",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "First APP Triple Crown",
        "vi": "Cú ăn ba đầu tiên tại APP"
      },
      "value": {
        "en": "Age 17",
        "vi": "17 tuổi"
      },
      "sub": {
        "en": "Sacramento, March 2024 - youngest ever",
        "vi": "Sacramento, tháng 3 năm 2024 - trẻ nhất lịch sử"
      }
    },
    {
      "label": {
        "en": "MLP Premier Level MVP",
        "vi": "MVP MLP Premier Level"
      },
      "value": {
        "en": "2025",
        "vi": "2025"
      }
    }
  ],
  "turnedPro": 2020,
  "heightCm": 175,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Boynton Beach, Florida",
    "vi": "Boynton Beach, Florida"
  },
  "heroImage": "/images/players/jorja-johnson-hero.webp",
  "heroImage768": "/images/players/jorja-johnson-hero-768.webp",
  "heroAlt": {
    "en": "Jorja Johnson is seen from behind sitting courtside at The Finals, wearing a red cap and a white top marked JOHNSON, with a blue court visible.",
    "vi": "Ảnh chụp từ phía sau cho thấy Jorja Johnson đang ngồi bên sân tại The Finals, đội mũ lưỡi trai đỏ và mặc áo trắng có chữ JOHNSON; trong khung hình có sân màu xanh lam."
  },
  "meta": {
    "en": {
      "title": "Jorja Johnson - Profile, Rankings, Titles and News",
      "description": "Jorja Johnson is an American PPA Tour professional ranked #4 in the women's World Pickleball Rankings as of November 25, 2026."
    },
    "vi": {
      "title": "Jorja Johnson - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Jorja Johnson là vận động viên chuyên nghiệp người Hoa Kỳ thi đấu tại PPA Tour, xếp hạng #4 trên bảng xếp hạng pickleball thế giới dành cho nữ tính đến ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Jorja Johnson is an American professional pickleball player ranked #4 in the women's World Pickleball Rankings, with 10,883.75 points in the November 25, 2026 snapshot. Her DUPR women's doubles rating is 6.322.",
      "Johnson turned professional in 2020 and won a Triple Crown at the APP Sacramento Open in March 2024, taking singles, women's doubles with Lea Jansen and mixed doubles with JW Johnson. She also won the 2024 MLP Premier Level championship with the Dallas Flash and was named the fan-voted 2025 MLP Premier Level MVP. In 2026, she won the Australia Pickleball Cup women's doubles title with Tyra Hurricane Black and reached the World Championships mixed doubles final with JW Johnson.",
      "Based in Boynton Beach, FL, Johnson plays right-handed and stands 175 cm. Her older brother, JW Johnson, is her mixed doubles partner. She continues to compete on the PPA Tour and for the Dallas Flash in MLP."
    ],
    "vi": [
      "Jorja Johnson là vận động viên pickleball chuyên nghiệp người Hoa Kỳ, xếp hạng #4 trên bảng xếp hạng pickleball thế giới dành cho nữ, với 10,883.75 điểm trong bản cập nhật ngày 25 tháng 11 năm 2026. Điểm DUPR đôi nữ của cô là 6.322.",
      "Johnson chuyển sang thi đấu chuyên nghiệp vào năm 2020 và giành cú ăn ba tại APP Sacramento Open vào tháng 3 năm 2024, vô địch nội dung đơn, đôi nữ cùng Lea Jansen và đôi nam nữ cùng JW Johnson. Cô cũng giành chức vô địch MLP Premier Level năm 2024 cùng Dallas Flash và được người hâm mộ bình chọn là MVP MLP Premier Level năm 2025. Năm 2026, cô giành chức vô địch đôi nữ Australia Pickleball Cup cùng Tyra Hurricane Black và vào chung kết đôi nam nữ Giải vô địch thế giới cùng JW Johnson.",
      "Sinh sống tại Boynton Beach, FL, Johnson thuận tay phải và cao 175 cm. Anh trai cô, JW Johnson, là đồng đội của cô ở nội dung đôi nam nữ. Cô tiếp tục thi đấu tại PPA Tour và khoác áo Dallas Flash tại MLP."
    ]
  },
  "titles": [
    {
      "year": 2024,
      "title": {
        "en": "APP Sacramento Open Triple Crown",
        "vi": "Cú ăn ba tại APP Sacramento Open"
      },
      "detail": {
        "en": "Won singles, women's doubles with Lea Jansen and mixed doubles with JW Johnson in March 2024.",
        "vi": "Vô địch nội dung đơn, đôi nữ cùng Lea Jansen và đôi nam nữ cùng JW Johnson vào tháng 3 năm 2024."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "MLP Premier Level champion",
        "vi": "Nhà vô địch MLP Premier Level"
      },
      "detail": {
        "en": "Won the MLP Premier Level championship with the Dallas Flash.",
        "vi": "Giành chức vô địch MLP Premier Level cùng Dallas Flash."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "MLP Premier Level MVP",
        "vi": "MVP MLP Premier Level"
      },
      "detail": {
        "en": "Named the fan-voted MLP Premier Level Most Valuable Player in August 2025.",
        "vi": "Được người hâm mộ bình chọn là Vận động viên xuất sắc nhất MLP Premier Level vào tháng 8 năm 2025."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Australia Pickleball Cup women's doubles champion",
        "vi": "Nhà vô địch đôi nữ Australia Pickleball Cup"
      },
      "detail": {
        "en": "Won the PPA Brisbane title with Tyra Hurricane Black, defeating Parris Todd and Danni-Elle Townsend 11-5, 11-6 in the final.",
        "vi": "Giành danh hiệu PPA Brisbane cùng Tyra Hurricane Black, đánh bại Parris Todd và Danni-Elle Townsend với tỷ số 11-5, 11-6 trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "World Championships mixed doubles finalist",
        "vi": "Á quân đôi nam nữ Giải vô địch thế giới"
      },
      "detail": {
        "en": "Reached the final with JW Johnson, losing a five-game final to Ben Johns and Anna Leigh Waters.",
        "vi": "Vào chung kết cùng JW Johnson, để thua Ben Johns và Anna Leigh Waters trong trận chung kết kéo dài năm ván."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Hong Kong Slam women's doubles finalist",
        "vi": "Á quân đôi nữ Hong Kong Slam"
      },
      "detail": {
        "en": "Reached the final with Tyra Hurricane Black, finishing runner-up to Anna Leigh Waters and Anna Bright.",
        "vi": "Vào chung kết cùng Tyra Hurricane Black, giành ngôi á quân sau Anna Leigh Waters và Anna Bright."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Jorja Johnson's mixed doubles partner?",
        "a": "Her mixed doubles partner is her older brother, JW Johnson. They reached the 2026 World Championships final together."
      },
      {
        "q": "What did Jorja Johnson win at the APP Sacramento Open?",
        "a": "She won a Triple Crown in March 2024, sweeping singles, women's doubles and mixed doubles."
      },
      {
        "q": "What is Jorja Johnson's world ranking?",
        "a": "She is #4 in the women's World Pickleball Rankings with 10,883.75 points in the 2026-11-25 snapshot."
      },
      {
        "q": "What is Jorja Johnson's DUPR rating?",
        "a": "Her DUPR women's doubles rating is 6.322."
      },
      {
        "q": "Which MLP team does Jorja Johnson play for, and did she win an award?",
        "a": "She plays for the Dallas Flash and was voted the 2025 MLP Premier Level MVP. She also won the 2024 Premier Level championship with the team."
      }
    ],
    "vi": [
      {
        "q": "Đồng đội của Jorja Johnson ở nội dung đôi nam nữ là ai?",
        "a": "Đồng đội của cô ở nội dung đôi nam nữ là anh trai cô, JW Johnson. Họ cùng nhau vào chung kết Giải vô địch thế giới năm 2026."
      },
      {
        "q": "Jorja Johnson đã giành được gì tại APP Sacramento Open?",
        "a": "Cô giành cú ăn ba vào tháng 3 năm 2024, vô địch cả ba nội dung đơn, đôi nữ và đôi nam nữ."
      },
      {
        "q": "Jorja Johnson xếp hạng bao nhiêu trên thế giới?",
        "a": "Cô xếp hạng #4 trên bảng xếp hạng pickleball thế giới dành cho nữ với 10,883.75 điểm trong bản cập nhật ngày 25 tháng 11 năm 2026."
      },
      {
        "q": "Điểm DUPR của Jorja Johnson là bao nhiêu?",
        "a": "Điểm DUPR đôi nữ của cô là 6.322."
      },
      {
        "q": "Jorja Johnson thi đấu cho đội MLP nào và cô có giành được giải thưởng nào không?",
        "a": "Cô thi đấu cho Dallas Flash và được bình chọn là MVP MLP Premier Level năm 2025. Cô cũng giành chức vô địch Premier Level năm 2024 cùng đội."
      }
    ]
  },
  "newsSlugToken": "jorja-johnson",
  "newsTitleToken": "Jorja Johnson"
};

export const COLLIN_JOHNS: PlayerProfile = {
  "slug": "collin-johns",
  "name": "Collin Johns",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "extraStats": [
    {
      "label": {
        "en": "Career PPA men's doubles titles",
        "vi": "Danh hiệu đôi nam PPA trong sự nghiệp"
      },
      "value": {
        "en": "35",
        "vi": "35"
      }
    },
    {
      "label": {
        "en": "World No. 1 doubles team",
        "vi": "Cặp đôi số 1 thế giới"
      },
      "value": {
        "en": "2022-2024",
        "vi": "2022-2024"
      },
      "sub": {
        "en": "With his brother Ben Johns",
        "vi": "Cùng em trai Ben Johns"
      }
    }
  ],
  "turnedPro": 2018,
  "heightCm": 180,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Austin, Texas",
    "vi": "Austin, Texas"
  },
  "born": {
    "en": "June 15, 1993",
    "vi": "Ngày 15 tháng 6 năm 1993"
  },
  "birthDateISO": "1993-06-15",
  "heroImage": "/images/players/collin-johns-hero.webp",
  "heroImage768": "/images/players/collin-johns-hero-768.webp",
  "heroAlt": {
    "en": "Collin Johns stands ready at the kitchen line in a white JOOLA kit and cap, wearing sunglasses and holding his paddle low.",
    "vi": "Collin Johns đứng trong tư thế sẵn sàng tại vạch giới hạn khu vực cấm vô lê, mặc trang phục JOOLA màu trắng, đội mũ trắng, đeo kính râm và giữ vợt ở vị trí thấp."
  },
  "meta": {
    "en": {
      "title": "Collin Johns - Profile, Rankings, Titles and News",
      "description": "Collin Johns is a PPA Tour professional from the United States with 35 career PPA men's doubles titles."
    },
    "vi": {
      "title": "Collin Johns - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Collin Johns là tay vợt PPA Tour người Hoa Kỳ với 35 danh hiệu đôi nam PPA trong sự nghiệp."
    }
  },
  "bio": {
    "en": [
      "Collin Johns is a professional pickleball player from the United States who competes on the PPA Tour. Born June 15, 1993, he is right-handed, stands 180 cm and lives in Austin, Texas. He and his younger brother Ben Johns finished the 2022-2024 seasons as the world's No. 1 men's doubles team.",
      "Johns turned professional in 2018 after a professional tennis career and reached the Men's Pro Singles semifinals at the 2019 US Open. With Ben, he won the US Open men's doubles title in 2021 and USAP National Championships gold in 2022. Their partnership concluded with a title at the 2025 PPA Masters in January 2025. Johns has 35 career PPA men's doubles titles.",
      "His reset blocks and forehand dink draw on professional tennis and high-level table tennis, and he is also a coach. The chapter since his partnership with Ben has included PPA Tour Asia men's doubles titles with Len Yang at the Kuala Lumpur Open, Singapore Open and Shenzhen Open in 2026. He also earned men's doubles silver with Vietnam's Ly Hoang Nam at the PPA Asia 500 HCMC Open."
    ],
    "vi": [
      "Collin Johns là tay vợt pickleball chuyên nghiệp người Hoa Kỳ thi đấu trên PPA Tour. Sinh ngày 15 tháng 6 năm 1993, anh thuận tay phải, cao 180 cm và sống tại Austin, Texas. Anh cùng em trai Ben Johns kết thúc các mùa giải 2022-2024 với tư cách là cặp đôi nam số 1 thế giới.",
      "Johns chuyển sang thi đấu chuyên nghiệp vào năm 2018 sau sự nghiệp quần vợt chuyên nghiệp và vào bán kết đơn nam chuyên nghiệp tại US Open năm 2019. Đánh cặp cùng Ben, anh vô địch đôi nam US Open năm 2021 và giành huy chương vàng tại USAP National Championships năm 2022. Hành trình đánh đôi của họ khép lại bằng chức vô địch tại 2025 PPA Masters vào tháng 1 năm 2025. Johns có 35 danh hiệu đôi nam PPA trong sự nghiệp.",
      "Các cú chặn bóng nhằm đưa pha bóng về thế cân bằng và các cú bỏ nhỏ thuận tay của Johns được phát triển từ nền tảng quần vợt chuyên nghiệp và bóng bàn trình độ cao; anh cũng là huấn luyện viên. Ở chặng đường sau thời gian đánh đôi cùng Ben, anh giành các danh hiệu đôi nam PPA Tour Asia với Len Yang tại Kuala Lumpur Open, Singapore Open và Shenzhen Open trong năm 2026. Anh cũng giành huy chương bạc đôi nam cùng Ly Hoang Nam của Việt Nam tại PPA Asia 500 HCMC Open."
    ]
  },
  "titles": [
    {
      "year": 2022,
      "title": {
        "en": "World No. 1 men's doubles team",
        "vi": "Cặp đôi nam số 1 thế giới"
      },
      "detail": {
        "en": "Finished the 2022-2024 seasons as the world's No. 1 men's doubles team alongside younger brother Ben Johns.",
        "vi": "Kết thúc các mùa giải 2022-2024 với tư cách là cặp đôi nam số 1 thế giới cùng em trai Ben Johns."
      }
    },
    {
      "year": 2021,
      "title": {
        "en": "US Open men's doubles champion",
        "vi": "Vô địch đôi nam US Open"
      },
      "detail": {
        "en": "Won the US Open men's doubles title with Ben Johns.",
        "vi": "Giành chức vô địch đôi nam US Open cùng Ben Johns."
      }
    },
    {
      "year": 2022,
      "title": {
        "en": "USAP National Championships gold",
        "vi": "Huy chương vàng USAP National Championships"
      },
      "detail": {
        "en": "Won gold at the USAP National Championships alongside Ben Johns.",
        "vi": "Giành huy chương vàng tại USAP National Championships cùng Ben Johns."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Final title with Ben Johns at the 2025 PPA Masters",
        "vi": "Danh hiệu cuối cùng với Ben Johns tại 2025 PPA Masters"
      },
      "detail": {
        "en": "Won their final title together in January 2025, concluding a partnership that earned 43 medals.",
        "vi": "Giành danh hiệu cuối cùng cùng nhau vào tháng 1 năm 2025, khép lại hành trình đánh đôi mang về 43 huy chương."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Kuala Lumpur Open and Singapore Open men's doubles titles",
        "vi": "Vô địch đôi nam Kuala Lumpur Open và Singapore Open"
      },
      "detail": {
        "en": "Won both PPA Tour Asia events with Len Yang, defeating Truong Vinh Hien / Kenta Miyoshi in the Singapore Open final.",
        "vi": "Vô địch cả hai giải thuộc PPA Tour Asia cùng Len Yang, đánh bại Truong Vinh Hien / Kenta Miyoshi trong trận chung kết Singapore Open."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Shenzhen Open men's doubles title",
        "vi": "Vô địch đôi nam Shenzhen Open"
      },
      "detail": {
        "en": "Won with Len Yang in August 2026, defeating Eunggwon Kim / Hong Kit Wong 11-7, 11-8 in the final.",
        "vi": "Vô địch cùng Len Yang vào tháng 8 năm 2026, đánh bại Eunggwon Kim / Hong Kit Wong với tỷ số 11-7, 11-8 trong trận chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Is Collin Johns related to Ben Johns?",
        "a": "Yes, Collin is Ben Johns's older brother. Together they were the world's No. 1 men's doubles team for the 2022-2024 seasons."
      },
      {
        "q": "How many PPA titles has Collin Johns won?",
        "a": "Collin Johns has won 35 PPA men's doubles titles, most alongside Ben Johns."
      },
      {
        "q": "When and why did Collin and Ben Johns stop playing together?",
        "a": "Their partnership concluded at the 2025 PPA Masters in January 2025 after 43 medals together. Both brothers described the split as mutual."
      },
      {
        "q": "What is Collin Johns known for on court?",
        "a": "He is known for his reset blocks and forehand dink, adapted from professional tennis and high-level table tennis. He is also a respected coach."
      },
      {
        "q": "Where does Collin Johns live and train?",
        "a": "He lives in Austin, Texas, where he moved in 2022 to train full-time at the Austin Pickle Ranch."
      }
    ],
    "vi": [
      {
        "q": "Collin Johns có quan hệ gia đình với Ben Johns không?",
        "a": "Có, Collin là anh trai của Ben Johns. Họ là cặp đôi nam số 1 thế giới trong các mùa giải 2022-2024."
      },
      {
        "q": "Collin Johns đã giành bao nhiêu danh hiệu PPA?",
        "a": "Collin Johns đã giành 35 danh hiệu đôi nam PPA, phần lớn khi đánh cặp cùng Ben Johns."
      },
      {
        "q": "Collin và Ben Johns ngừng đánh đôi cùng nhau khi nào và vì sao?",
        "a": "Hành trình đánh đôi của họ khép lại tại 2025 PPA Masters vào tháng 1 năm 2025, sau 43 huy chương cùng nhau. Cả hai anh em đều cho biết đây là quyết định chung."
      },
      {
        "q": "Collin Johns được biết đến nhờ điều gì trên sân?",
        "a": "Anh được biết đến với các cú chặn bóng nhằm đưa pha bóng về thế cân bằng và các cú bỏ nhỏ thuận tay, được điều chỉnh từ các kỹ thuật trong quần vợt chuyên nghiệp và bóng bàn trình độ cao. Anh cũng là một huấn luyện viên được đánh giá cao."
      },
      {
        "q": "Collin Johns sống và tập luyện ở đâu?",
        "a": "Anh sống tại Austin, Texas, nơi anh chuyển đến vào năm 2022 để tập luyện toàn thời gian tại Austin Pickle Ranch."
      }
    ]
  },
  "newsSlugToken": "collin-johns",
  "newsTitleToken": "Collin Johns"
};

export const CHRISTIAN_ALSHON: PlayerProfile = {
  "slug": "christian-alshon",
  "name": "Christian Alshon",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 4,
  "wprPoints": "12,547.5",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.568",
    "doubles": "6.827",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA titles",
        "vi": "Danh hiệu PPA trong sự nghiệp"
      },
      "value": {
        "en": "11",
        "vi": "11"
      }
    }
  ],
  "heightCm": 187,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Boca Raton, Florida",
    "vi": "Boca Raton, Florida"
  },
  "born": {
    "en": "July 8, 2000",
    "vi": "Ngày 8 tháng 7 năm 2000"
  },
  "birthDateISO": "2000-07-08",
  "heroImage": "/images/players/christian-alshon-hero.webp",
  "heroImage768": "/images/players/christian-alshon-hero-768.webp",
  "heroAlt": {
    "en": "A player celebrates with a fist pump, wearing a navy and red Mizuno shirt and holding a red paddle in his left hand.",
    "vi": "Một vận động viên giơ nắm đấm ăn mừng, mặc áo Mizuno màu xanh hải quân và đỏ, tay trái cầm vợt đỏ."
  },
  "meta": {
    "en": {
      "title": "Christian Alshon - Profile, Rankings, Titles and News",
      "description": "Christian Alshon is ranked #4 in the World Pickleball Rankings with 12,547.5 points and has 11 career PPA titles."
    },
    "vi": {
      "title": "Christian Alshon - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Christian Alshon đứng hạng #4 trên World Pickleball Rankings với 12,547.5 điểm và có 11 danh hiệu PPA trong sự nghiệp."
    }
  },
  "bio": {
    "en": [
      "Christian Alshon is a professional pickleball player from the United States who competes on the PPA Tour and in MLP. Born July 8, 2000, he is based in Boca Raton, Florida. In the snapshot dated November 25, 2026, he ranks #4 in the World Pickleball Rankings with 12,547.5 points; his DUPR ratings are 6.568 in singles and 6.827 in doubles.",
      "Before pickleball, Alshon won the NCAA Division III tennis championship with the University of Chicago, going 18-0 in singles that season. He was MVP of the 2023 MLP Dallas team championship and became the first player in MLP history to win championships at both the Challenger and Premier levels. His first PPA Tour men's doubles title came with Quang Duong at the 2024 IHG Hotels Bristol Open. In 2026, he won back-to-back PPA men's doubles titles with Andrei Daescu in Mesa and Las Vegas, then reached the World Championships men's doubles final.",
      "Alshon's signature between-the-legs trick shots earned him the nickname “Tweener King.” He is 187 cm (6 ft 2) and right-handed. Alongside his PPA Tour play, he was part of Brooklyn Pickleball Team in MLP during the 2026 season."
    ],
    "vi": [
      "Christian Alshon là vận động viên pickleball chuyên nghiệp người Hoa Kỳ, thi đấu ở PPA Tour và MLP. Sinh ngày 8 tháng 7 năm 2000, anh hiện sống tại Boca Raton, Florida. Theo dữ liệu chốt ngày 25 tháng 11 năm 2026, anh đứng hạng #4 trên World Pickleball Rankings với 12,547.5 điểm; DUPR của anh là 6.568 ở nội dung đơn và 6.827 ở nội dung đôi.",
      "Trước khi chơi pickleball, Alshon giành chức vô địch quần vợt NCAA Division III cùng University of Chicago, với thành tích đơn 18-0 trong mùa giải đó. Anh là MVP tại giải vô địch đồng đội MLP Dallas năm 2023 và trở thành người đầu tiên trong lịch sử MLP vô địch ở cả cấp Challenger lẫn Premier. Anh giành danh hiệu đôi nam PPA Tour đầu tiên cùng Quang Duong tại IHG Hotels Bristol Open năm 2024. Năm 2026, anh giành hai danh hiệu đôi nam PPA liên tiếp cùng Andrei Daescu ở Mesa và Las Vegas, rồi vào chung kết đôi nam World Championships.",
      "Những cú đánh qua hai chân đặc trưng giúp Alshon có biệt danh “Tweener King”. Anh cao 187 cm (6 ft 2) và thuận tay phải. Bên cạnh thi đấu ở PPA Tour, anh còn là thành viên Brooklyn Pickleball Team tại MLP trong mùa giải 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Las Vegas Open men's doubles champion",
        "vi": "Vô địch đôi nam Las Vegas Open"
      },
      "detail": {
        "en": "Alshon and Andrei Daescu beat Ben Johns and Gabriel Tardio 11-6, 11-8 in the final on October 4, 2026.",
        "vi": "Alshon và Andrei Daescu đánh bại Ben Johns và Gabriel Tardio với tỷ số 11-6, 11-8 ở trận chung kết ngày 4 tháng 10 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA men's doubles title in Mesa",
        "vi": "Danh hiệu đôi nam PPA tại Mesa"
      },
      "detail": {
        "en": "Alshon won the title with Andrei Daescu as part of their back-to-back PPA men's doubles championships in 2026.",
        "vi": "Alshon giành danh hiệu này cùng Andrei Daescu; đây là một trong hai chức vô địch đôi nam PPA liên tiếp của họ trong năm 2026."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "MLP championships at Challenger and Premier levels",
        "vi": "Vô địch MLP ở cả cấp Challenger và Premier"
      },
      "detail": {
        "en": "He became the first player in MLP history to win championships at both levels.",
        "vi": "Anh trở thành người đầu tiên trong lịch sử MLP giành chức vô địch ở cả hai cấp độ."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "MLP Dallas team champion and MVP",
        "vi": "Vô địch đồng đội MLP Dallas và MVP"
      },
      "detail": {
        "en": "Alshon won the MLP Dallas team championship and was named the event's MVP.",
        "vi": "Alshon giành chức vô địch đồng đội MLP Dallas và được trao danh hiệu MVP của sự kiện."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "First PPA Tour men's doubles title at IHG Hotels Bristol Open",
        "vi": "Danh hiệu đôi nam PPA Tour đầu tiên tại IHG Hotels Bristol Open"
      },
      "detail": {
        "en": "He won the title with Quang Duong.",
        "vi": "Anh giành danh hiệu này cùng Quang Duong."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What is Christian Alshon's nickname?",
        "a": "His nickname is “Tweener King,” referring to the between-the-legs trick shots that are his signature on court."
      },
      {
        "q": "What did Christian Alshon do before pickleball?",
        "a": "He was a college tennis player who won the NCAA Division III championship with the University of Chicago, going 18-0 in singles in his final season."
      },
      {
        "q": "What is Christian Alshon's world ranking?",
        "a": "He was #4 in the World Pickleball Rankings with 12,547.5 points in the snapshot dated November 25, 2026, and has 11 career PPA titles."
      },
      {
        "q": "What are Christian Alshon's DUPR ratings?",
        "a": "His DUPR ratings are 6.568 in singles and 6.827 in doubles."
      },
      {
        "q": "What MLP record does Christian Alshon hold?",
        "a": "He is the first player in MLP history to win championships at both the Challenger and Premier levels. He was also MVP of MLP Dallas in 2023."
      }
    ],
    "vi": [
      {
        "q": "Biệt danh của Christian Alshon là gì?",
        "a": "Biệt danh của anh là “Tweener King”, gắn với những cú đánh qua hai chân đặc trưng trên sân."
      },
      {
        "q": "Christian Alshon làm gì trước khi chơi pickleball?",
        "a": "Anh từng là vận động viên quần vợt đại học và vô địch NCAA Division III cùng University of Chicago, với thành tích đơn 18-0 trong mùa giải cuối."
      },
      {
        "q": "Thứ hạng thế giới của Christian Alshon là bao nhiêu?",
        "a": "Trong dữ liệu chốt ngày 25 tháng 11 năm 2026, anh đứng hạng #4 trên World Pickleball Rankings với 12,547.5 điểm và có 11 danh hiệu PPA trong sự nghiệp."
      },
      {
        "q": "Điểm DUPR của Christian Alshon là bao nhiêu?",
        "a": "DUPR của anh là 6.568 ở nội dung đơn và 6.827 ở nội dung đôi."
      },
      {
        "q": "Christian Alshon nắm giữ thành tích nào trong MLP?",
        "a": "Anh là người đầu tiên trong lịch sử MLP vô địch ở cả cấp Challenger và Premier. Anh cũng là MVP của MLP Dallas năm 2023."
      }
    ]
  },
  "newsSlugToken": "christian-alshon",
  "newsTitleToken": "Christian Alshon"
};

export const TYSON_MCGUFFIN: PlayerProfile = {
  "slug": "tyson-mcguffin",
  "name": "Tyson McGuffin",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 36,
  "wprPoints": "1,997.5",
  "wprAsOf": {
    "en": "December 1, 2026",
    "vi": "Ngày 1 tháng 12 năm 2026"
  },
  "dupr": {
    "singles": "6.097",
    "doubles": "6.263",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career titles",
        "vi": "Danh hiệu trong sự nghiệp"
      },
      "value": {
        "en": "13",
        "vi": "13"
      }
    }
  ],
  "turnedPro": 2016,
  "heightCm": 177,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Coeur d'Alene, Idaho",
    "vi": "Coeur d'Alene, Idaho"
  },
  "born": {
    "en": "December 16, 1989",
    "vi": "Ngày 16 tháng 12 năm 1989"
  },
  "birthDateISO": "1989-12-16",
  "heroImage": "/images/players/tyson-mcguffin-hero.webp",
  "heroImage768": "/images/players/tyson-mcguffin-hero-768.webp",
  "heroAlt": {
    "en": "Tyson McGuffin wears a black Skechers cap in a tight close-up portrait, with the PPA Tour Australia logo in the top corner of the image.",
    "vi": "Tyson McGuffin đội mũ Skechers màu đen trong ảnh chân dung cận mặt, với logo PPA Tour Australia ở góc trên của ảnh."
  },
  "meta": {
    "en": {
      "title": "Tyson McGuffin - Profile, Rankings, Titles and News",
      "description": "Tyson McGuffin is a United States pickleball professional who turned pro in 2016 and has 13 career titles."
    },
    "vi": {
      "title": "Tyson McGuffin - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Tyson McGuffin là vận động viên pickleball Hoa Kỳ, thi đấu chuyên nghiệp từ năm 2016 và có 13 danh hiệu trong sự nghiệp."
    }
  },
  "bio": {
    "en": [
      "Tyson McGuffin is a right-handed professional pickleball player from the United States who competes on the PPA Tour. His PPA Tour athlete page, read in December 2026, lists him at World No. 36 in the men's rankings with 1,997.5 WPR points and 13 career titles. His DUPR ratings are 6.097 in singles and 6.263 in doubles.",
      "A former tennis professional, McGuffin discovered pickleball in 2015 while working as Head Tennis Pro at the Yakima Tennis Club. He turned professional in pickleball in 2016, just six months after first playing, and won his first major title by beating Ben Johns at the 2017 USA Pickleball National Championships. US Open singles and doubles titles followed in 2019, before a Triple Crown at the 2023 Tournament of Champions and a PPA Tour Australia men's doubles title with Gabe Tardio in February 2025.",
      "Born on December 16, 1989, in Lake Chelan, Washington, McGuffin is 177 cm tall and lives in Coeur d'Alene, Idaho, with his wife Megan and their four children. His career now includes a place with the Palm Beach Royals, the MLP expansion team that drafted him 12th overall in 2026, alongside his continued singles and doubles play on the PPA Tour."
    ],
    "vi": [
      "Tyson McGuffin là vận động viên pickleball chuyên nghiệp thuận tay phải đến từ Hoa Kỳ, thi đấu trên PPA Tour. Theo thông tin ghi nhận từ trang vận động viên PPA Tour vào tháng 12 năm 2026, anh đứng thứ 36 trên bảng xếp hạng WPR nam thế giới với 1,997.5 điểm và có 13 danh hiệu trong sự nghiệp. Điểm DUPR của anh là 6.097 ở nội dung đơn và 6.263 ở nội dung đôi.",
      "Từng thi đấu quần vợt chuyên nghiệp, McGuffin biết đến pickleball vào năm 2015 khi đang làm huấn luyện viên trưởng quần vợt tại Yakima Tennis Club. Anh chuyển sang thi đấu pickleball chuyên nghiệp vào năm 2016, chỉ sáu tháng sau khi bắt đầu chơi, rồi giành danh hiệu lớn đầu tiên khi đánh bại Ben Johns tại USA Pickleball National Championships năm 2017. Anh tiếp tục vô địch đơn và đôi tại US Open năm 2019, giành cú ăn ba tại Tournament of Champions năm 2023 và vô địch đôi nam PPA Tour Australia cùng Gabe Tardio vào tháng 2 năm 2025.",
      "Sinh ngày 16 tháng 12 năm 1989 tại Lake Chelan, Washington, McGuffin cao 177 cm và sống ở Coeur d'Alene, Idaho, cùng vợ là Megan và bốn người con. Anh hiện còn khoác áo Palm Beach Royals, đội mới gia nhập MLP trong đợt mở rộng giải. Đội đã chọn anh ở vị trí thứ 12 trong kỳ tuyển quân năm 2026; anh đồng thời tiếp tục thi đấu đơn và đôi trên PPA Tour."
    ]
  },
  "titles": [
    {
      "year": 2023,
      "title": {
        "en": "Tournament of Champions Triple Crown",
        "vi": "Cú ăn ba tại Tournament of Champions"
      },
      "detail": {
        "en": "Won singles, men's doubles and mixed doubles at the Tournament of Champions.",
        "vi": "Vô địch đơn, đôi nam và đôi nam nữ tại Tournament of Champions."
      }
    },
    {
      "year": 2019,
      "title": {
        "en": "US Open singles and doubles champion",
        "vi": "Vô địch đơn và đôi tại US Open"
      },
      "detail": {
        "en": "Won both the singles and doubles titles at the US Open.",
        "vi": "Giành danh hiệu vô địch ở cả nội dung đơn và đôi tại US Open."
      }
    },
    {
      "year": 2017,
      "title": {
        "en": "USA Pickleball National Championships men's singles champion",
        "vi": "Vô địch đơn nam tại USA Pickleball National Championships"
      },
      "detail": {
        "en": "Beat Ben Johns 11-7, 12-10 in the men's singles final to win his first major title.",
        "vi": "Đánh bại Ben Johns với tỷ số 11-7, 12-10 trong trận chung kết đơn nam để giành danh hiệu lớn đầu tiên."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "PPA Tour Australia men's doubles champion",
        "vi": "Vô địch đôi nam tại PPA Tour Australia"
      },
      "detail": {
        "en": "Partnered with Gabe Tardio to beat CJ Klinger / Quang Duong 4-11, 12-10, 6-11, 11-8, 11-9 in the final.",
        "vi": "Cùng Gabe Tardio đánh bại CJ Klinger / Quang Duong với tỷ số 4-11, 12-10, 6-11, 11-8, 11-9 trong trận chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What did Tyson McGuffin do before pickleball?",
        "a": "He played professional tennis, reaching the ATP top 1500, and later worked as Head Tennis Pro at the Yakima Tennis Club. He discovered pickleball in 2015."
      },
      {
        "q": "How many PPA Tour titles has Tyson McGuffin won?",
        "a": "His PPA Tour athlete page lists 13 career titles: 6 in singles, 5 in men's doubles and 2 in mixed doubles."
      },
      {
        "q": "Has Tyson McGuffin won a Triple Crown?",
        "a": "Yes. He won singles, men's doubles and mixed doubles at the 2023 Tournament of Champions."
      },
      {
        "q": "What are Tyson McGuffin's DUPR ratings?",
        "a": "His DUPR ratings are 6.097 in singles and 6.263 in doubles."
      },
      {
        "q": "Where does Tyson McGuffin live, and what is his family life like?",
        "a": "He lives in Coeur d'Alene, Idaho, with his wife Megan and their four children."
      }
    ],
    "vi": [
      {
        "q": "Trước khi chơi pickleball, Tyson McGuffin làm gì?",
        "a": "Anh từng thi đấu quần vợt chuyên nghiệp, lọt vào nhóm 1.500 tay vợt hàng đầu trên bảng xếp hạng ATP, rồi làm huấn luyện viên trưởng quần vợt tại Yakima Tennis Club. Anh biết đến pickleball vào năm 2015."
      },
      {
        "q": "Tyson McGuffin đã giành bao nhiêu danh hiệu PPA Tour?",
        "a": "Trang vận động viên PPA Tour của anh ghi nhận 13 danh hiệu trong sự nghiệp: 6 ở nội dung đơn, 5 ở đôi nam và 2 ở đôi nam nữ."
      },
      {
        "q": "Tyson McGuffin đã từng lập cú ăn ba chưa?",
        "a": "Có. Anh vô địch nội dung đơn, đôi nam và đôi nam nữ tại Tournament of Champions năm 2023."
      },
      {
        "q": "Điểm DUPR của Tyson McGuffin là bao nhiêu?",
        "a": "Điểm DUPR của anh là 6.097 ở nội dung đơn và 6.263 ở nội dung đôi."
      },
      {
        "q": "Tyson McGuffin sống ở đâu và cuộc sống gia đình của anh như thế nào?",
        "a": "Anh sống tại Coeur d'Alene, Idaho, cùng vợ là Megan và bốn người con."
      }
    ]
  },
  "newsSlugToken": "tyson-mcguffin",
  "newsTitleToken": "Tyson McGuffin"
};

export const KAITLYN_CHRISTIAN: PlayerProfile = {
  "slug": "kaitlyn-christian",
  "name": "Kaitlyn Christian",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP Asia",
  "wprRank": 10,
  "wprPoints": "4,867.5",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.890",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "MLP Asia draft",
        "vi": "Kỳ tuyển quân MLP Asia"
      },
      "value": {
        "en": "No. 8 pick",
        "vi": "Lượt chọn số 8"
      },
      "sub": {
        "en": "Viet Panthers",
        "vi": "Viet Panthers"
      }
    },
    {
      "label": {
        "en": "WTA doubles career high",
        "vi": "Thứ hạng đôi WTA cao nhất sự nghiệp"
      },
      "value": {
        "en": "No. 38",
        "vi": "Số 38"
      }
    }
  ],
  "turnedPro": 2023,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Los Angeles, California",
    "vi": "Los Angeles, California"
  },
  "born": {
    "en": "January 13, 1992, in Orange, California",
    "vi": "Ngày 13 tháng 1 năm 1992 tại Orange, California"
  },
  "birthDateISO": "1992-01-13",
  "heroImage": "/images/players/kaitlyn-christian-hero.webp",
  "heroImage768": "/images/players/kaitlyn-christian-hero-768.webp",
  "heroAlt": {
    "en": "Kaitlyn Christian plays a two-handed backhand at the net, wearing a white kit and cap on a blue court.",
    "vi": "Kaitlyn Christian thực hiện cú trái tay hai tay sát lưới trên sân xanh dương, trong trang phục thi đấu và mũ màu trắng."
  },
  "meta": {
    "en": {
      "title": "Kaitlyn Christian - Profile, Rankings, Titles and News",
      "description": "Kaitlyn Christian is a United States pickleball pro ranked No. 10 in WPR with 4,867.5 points in the November 25, 2026 snapshot."
    },
    "vi": {
      "title": "Kaitlyn Christian - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Kaitlyn Christian là tay vợt pickleball chuyên nghiệp Hoa Kỳ, hạng 10 WPR với 4,867.5 điểm theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Kaitlyn Christian is a United States pickleball professional on the PPA Tour, based in Los Angeles, California. She holds No. 10 in the composite World Pickleball Ranking (WPR), with 4,867.5 points in the November 25, 2026 snapshot. She is also No. 3 in PPA women's singles points and has a DUPR singles rating of 5.890.",
      "A former WTA tennis professional, Christian won the NCAA women's doubles title at USC with Sabrina Santamaria in 2013 and reached a WTA doubles career-high of No. 38 in February 2019. She turned pro in pickleball in 2023 and switched to the sport full-time in January 2024. In February 2026, she defeated Eugenie Bouchard at the Zimmer Biomet Cape Coral Open to earn her fifth career PPA women's singles gold. Her September 2026 victory at the Leapmotor Kuala Lumpur Cup was her third straight PPA Tour Asia singles title.",
      "Born on January 13, 1992, in Orange, California, Christian plays right-handed. She represents the Viet Panthers in MLP Asia, having been selected at pick No. 8, and partners with Tama Shimabukuro in mixed doubles. Her next event is the MLP Asia Finals semi-final between the Viet Panthers and Dragon Warriors on December 11, 2026, at Tomaz Kuala Lumpur."
    ],
    "vi": [
      "Kaitlyn Christian là tay vợt pickleball chuyên nghiệp Hoa Kỳ thi đấu trên PPA Tour, hiện sống tại Los Angeles, California. Cô xếp hạng 10 trên bảng xếp hạng tổng hợp World Pickleball Ranking (WPR), với 4,867.5 điểm theo dữ liệu ngày 25 tháng 11 năm 2026. Cô cũng đứng hạng 3 về điểm đơn nữ PPA và có chỉ số DUPR đơn là 5.890.",
      "Từng là tay vợt quần vợt chuyên nghiệp WTA, Christian giành chức vô địch đôi nữ NCAA cùng Sabrina Santamaria khi thi đấu cho USC năm 2013 và đạt thứ hạng đôi WTA cao nhất sự nghiệp là hạng 38 vào tháng 2 năm 2019. Cô trở thành vận động viên pickleball chuyên nghiệp năm 2023 và chuyển sang thi đấu toàn thời gian từ tháng 1 năm 2024. Tháng 2 năm 2026, cô đánh bại Eugenie Bouchard tại Zimmer Biomet Cape Coral Open để giành huy chương vàng đơn nữ PPA thứ năm trong sự nghiệp. Chiến thắng tại Leapmotor Kuala Lumpur Cup vào tháng 9 năm 2026 là danh hiệu đơn thứ ba liên tiếp của cô trên PPA Tour Asia.",
      "Christian sinh ngày 13 tháng 1 năm 1992 tại Orange, California và thuận tay phải. Cô thi đấu cho Viet Panthers tại MLP Asia sau khi được chọn ở lượt số 8, đồng thời đánh cặp cùng Tama Shimabukuro ở nội dung đôi nam nữ. Sự kiện tiếp theo của cô là trận bán kết MLP Asia Finals giữa Viet Panthers và Dragon Warriors vào ngày 11 tháng 12 năm 2026 tại Tomaz Kuala Lumpur."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Zimmer Biomet Cape Coral Open women's singles champion",
        "vi": "Vô địch đơn nữ Zimmer Biomet Cape Coral Open"
      },
      "detail": {
        "en": "Defeated Eugenie Bouchard 13-15, 11-6, 11-2 in the final to claim her fifth career PPA women's singles gold.",
        "vi": "Đánh bại Eugenie Bouchard 13-15, 11-6, 11-2 ở chung kết để giành huy chương vàng đơn nữ PPA thứ năm trong sự nghiệp."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Leapmotor Kuala Lumpur Cup women's singles champion",
        "vi": "Vô địch đơn nữ Leapmotor Kuala Lumpur Cup"
      },
      "detail": {
        "en": "Won her third straight PPA Tour Asia singles title at the September event.",
        "vi": "Giành danh hiệu đơn thứ ba liên tiếp trên PPA Tour Asia tại giải đấu diễn ra vào tháng 9 năm 2026."
      }
    },
    {
      "year": 2021,
      "title": {
        "en": "Open de Santo-Malo doubles champion",
        "vi": "Vô địch nội dung đôi Open de Santo-Malo"
      },
      "detail": {
        "en": "Won the WTA Tour doubles title in France with Sabrina Santamaria in May 2021.",
        "vi": "Cùng Sabrina Santamaria giành danh hiệu đôi WTA Tour tại Pháp vào tháng 5 năm 2021."
      }
    },
    {
      "year": 2013,
      "title": {
        "en": "NCAA women's doubles champion",
        "vi": "Vô địch đôi nữ NCAA"
      },
      "detail": {
        "en": "Won the NCAA women's doubles title with Sabrina Santamaria while representing USC.",
        "vi": "Cùng Sabrina Santamaria giành chức vô địch đôi nữ NCAA khi thi đấu cho USC."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What did Kaitlyn Christian do before pickleball?",
        "a": "Christian was a professional tennis player and an NCAA doubles champion at USC. She reached WTA doubles world No. 38 in February 2019 and won a WTA Tour doubles title in 2021."
      },
      {
        "q": "When did Kaitlyn Christian turn to pickleball full-time?",
        "a": "She signed with the PPA Tour in August 2023 and switched to pickleball full-time in January 2024. She had previously made a one-off professional pickleball debut in 2018."
      },
      {
        "q": "Which MLP Asia team does Kaitlyn Christian play for?",
        "a": "She plays for the Viet Panthers of Vietnam, who selected her at pick No. 8 in the MLP Asia 2026 International Draft."
      },
      {
        "q": "What is Kaitlyn Christian's biggest pickleball title so far?",
        "a": "She earned her fifth career PPA women's singles gold at the 2026 Zimmer Biomet Cape Coral Open, defeating Eugenie Bouchard in the final. She was also named PPA Player of the Month for February 2026."
      },
      {
        "q": "How is Kaitlyn Christian ranked?",
        "a": "Christian is No. 10 in the composite WPR with 4,867.5 points in the November 25, 2026 snapshot. She is also No. 3 in PPA women's singles points and has a DUPR singles rating of 5.890."
      }
    ],
    "vi": [
      {
        "q": "Kaitlyn Christian làm gì trước khi thi đấu pickleball?",
        "a": "Christian từng là tay vợt quần vợt chuyên nghiệp và vô địch đôi NCAA khi thi đấu cho USC. Cô đạt hạng 38 thế giới ở nội dung đôi WTA vào tháng 2 năm 2019 và giành một danh hiệu đôi WTA Tour năm 2021."
      },
      {
        "q": "Kaitlyn Christian chuyển sang thi đấu pickleball toàn thời gian khi nào?",
        "a": "Cô ký hợp đồng với PPA Tour vào tháng 8 năm 2023 và chuyển sang thi đấu pickleball toàn thời gian vào tháng 1 năm 2024. Trước đó, cô đã có lần đầu thi đấu pickleball chuyên nghiệp vào năm 2018, nhưng lúc ấy chỉ tham dự một giải duy nhất."
      },
      {
        "q": "Kaitlyn Christian thi đấu cho đội nào tại MLP Asia?",
        "a": "Cô thi đấu cho Viet Panthers của Việt Nam, đội đã chọn cô ở lượt số 8 tại MLP Asia 2026 International Draft."
      },
      {
        "q": "Danh hiệu pickleball lớn nhất của Kaitlyn Christian tính đến nay là gì?",
        "a": "Cô giành huy chương vàng đơn nữ PPA thứ năm trong sự nghiệp tại Zimmer Biomet Cape Coral Open năm 2026, sau khi đánh bại Eugenie Bouchard ở chung kết. Cô cũng được PPA vinh danh là tay vợt xuất sắc nhất tháng 2 năm 2026."
      },
      {
        "q": "Kaitlyn Christian hiện có thứ hạng như thế nào?",
        "a": "Christian xếp hạng 10 trên bảng xếp hạng WPR tổng hợp với 4,867.5 điểm theo dữ liệu ngày 25 tháng 11 năm 2026. Cô cũng xếp hạng 3 về điểm đơn nữ PPA và có chỉ số DUPR đơn là 5.890."
      }
    ]
  },
  "nextEvent": {
    "dates": {
      "en": "December 11, 2026",
      "vi": "Ngày 11 tháng 12 năm 2026"
    },
    "location": {
      "en": "Tomaz Pickleball Club, Kuala Lumpur",
      "vi": "Tomaz Pickleball Club, Kuala Lumpur"
    },
    "name": "MLP Asia Finals - semi-final, Viet Panthers vs Dragon Warriors"
  },
  "newsSlugToken": "kaitlyn-christian",
  "newsTitleToken": "Kaitlyn Christian"
};

export const CONNOR_GARNETT: PlayerProfile = {
  "slug": "connor-garnett",
  "name": "Connor Garnett",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 14,
  "wprPoints": "4,237.5",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.165",
    "doubles": "6.542",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "PPA Tour Asia Triple Crown",
        "vi": "Cú ăn ba tại PPA Tour Asia"
      },
      "value": {
        "en": "Sansan Fukuoka Open",
        "vi": "Sansan Fukuoka Open"
      },
      "sub": {
        "en": "August 31, 2025 - first in PPA Asia history",
        "vi": "Ngày 31 tháng 8 năm 2025 - đầu tiên trong lịch sử PPA Asia"
      }
    }
  ],
  "turnedPro": 2022,
  "heightCm": 180,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Bellevue, Washington",
    "vi": "Bellevue, Washington"
  },
  "heroImage": "/images/players/connor-garnett-hero.webp",
  "heroImage768": "/images/players/connor-garnett-hero-768.webp",
  "heroAlt": {
    "en": "Connor Garnett poses indoors wearing a black Paddletek shirt and a TWOEY NATION cap, holding a paddle and a ball.",
    "vi": "Connor Garnett chụp ảnh trong nhà, mặc áo Paddletek màu đen và đội mũ TWOEY NATION, cầm một cây vợt và một quả bóng."
  },
  "meta": {
    "en": {
      "title": "Connor Garnett - Profile, Rankings, Titles and News",
      "description": "Connor Garnett is a United States pro pickleball player, creator of the Twoey and winner of the first Triple Crown in PPA Asia history."
    },
    "vi": {
      "title": "Connor Garnett - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Connor Garnett là tay vợt pickleball chuyên nghiệp người Hoa Kỳ, người tạo ra Twoey và giành cú ăn ba đầu tiên trong lịch sử PPA Asia."
    }
  },
  "bio": {
    "en": [
      "Connor Garnett is a professional pickleball player from the United States who competes on the PPA Tour. The November 25, 2026 composite World Pickleball Ranking snapshot places him at No. 14 with 4,237.5 points. His DUPR ratings are 6.165 in singles and 6.542 in doubles.",
      "Garnett turned professional in 2022, taking silver in both singles and doubles at his first pro tournament. He left investment banking in January 2023 to play pickleball full-time. On August 31, 2025, he won singles, doubles and mixed at the Sansan Fukuoka Open, completing the first Triple Crown in PPA Asia history. His career tally includes 5 PPA gold medals and 20+ PPA medals.",
      "Before pickleball, Garnett played Division I tennis at Santa Clara University, spent time as a hitting partner for Novak Djokovic and earned a master's degree at the University of Nottingham. Based in Bellevue, WA, the 180 cm right-hander created the Twoey, the two-handed backhand attack behind his Twoey Nation brand. Alongside his PPA Tour career, his official site lists him with the LA Mad Drops in MLP, alongside Ben Johns and Catherine Parenteau."
    ],
    "vi": [
      "Connor Garnett là tay vợt pickleball chuyên nghiệp người Hoa Kỳ thi đấu trên PPA Tour. Theo dữ liệu bảng xếp hạng tổng hợp World Pickleball Ranking ngày 25 tháng 11 năm 2026, anh đứng thứ 14 với 4,237.5 điểm. Điểm DUPR của anh là 6.165 ở nội dung đơn và 6.542 ở nội dung đôi.",
      "Garnett chuyển sang thi đấu chuyên nghiệp năm 2022 và giành huy chương bạc ở cả nội dung đơn lẫn đôi ngay tại giải chuyên nghiệp đầu tiên. Anh rời công việc trong lĩnh vực ngân hàng đầu tư vào tháng 1 năm 2023 để thi đấu pickleball toàn thời gian. Ngày 31 tháng 8 năm 2025, anh vô địch các nội dung đơn, đôi và đôi nam nữ tại Sansan Fukuoka Open, hoàn thành cú ăn ba đầu tiên trong lịch sử PPA Asia. Thành tích sự nghiệp của anh gồm 5 huy chương vàng PPA và 20+ huy chương PPA.",
      "Trước khi theo đuổi pickleball, Garnett chơi quần vợt Division I tại Santa Clara University, từng làm bạn tập cho Novak Djokovic và lấy bằng thạc sĩ tại University of Nottingham. Sống tại Bellevue, WA, tay vợt thuận tay phải cao 180 cm này là người tạo ra Twoey, cú đánh tấn công trái tay bằng hai tay làm nền tảng cho thương hiệu Twoey Nation của anh. Bên cạnh sự nghiệp trên PPA Tour, trang web chính thức của anh còn ghi nhận anh thuộc đội LA Mad Drops tại MLP, cùng Ben Johns và Catherine Parenteau."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "First Triple Crown in PPA Asia history",
        "vi": "Cú ăn ba đầu tiên trong lịch sử PPA Asia"
      },
      "detail": {
        "en": "Won singles, doubles and mixed at the Sansan Fukuoka Open on August 31, 2025.",
        "vi": "Vô địch các nội dung đơn, đôi và đôi nam nữ tại Sansan Fukuoka Open ngày 31 tháng 8 năm 2025."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Career PPA medal milestones",
        "vi": "Các cột mốc huy chương PPA trong sự nghiệp"
      },
      "detail": {
        "en": "Reached 5 career PPA gold medals and 20+ career PPA medals across singles, doubles and mixed.",
        "vi": "Đạt 5 huy chương vàng PPA và 20+ huy chương PPA trong sự nghiệp ở các nội dung đơn, đôi và đôi nam nữ."
      }
    },
    {
      "year": 2022,
      "title": {
        "en": "Silver in singles and doubles on pro debut",
        "vi": "Huy chương bạc đơn và đôi tại giải chuyên nghiệp đầu tiên"
      },
      "detail": {
        "en": "Took silver in both singles and doubles at his very first professional tournament.",
        "vi": "Giành huy chương bạc ở cả nội dung đơn lẫn đôi ngay tại giải chuyên nghiệp đầu tiên."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Move to full-time pickleball",
        "vi": "Chuyển sang thi đấu pickleball toàn thời gian"
      },
      "detail": {
        "en": "Left investment banking in January 2023 to play pickleball full-time.",
        "vi": "Rời công việc trong lĩnh vực ngân hàng đầu tư vào tháng 1 năm 2023 để thi đấu pickleball toàn thời gian."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What did Connor Garnett do before pickleball?",
        "a": "He played Division I tennis at Santa Clara University, was a hitting partner for Novak Djokovic and earned a master's degree at the University of Nottingham. He also worked two years as an investment banker before moving to pickleball full-time in January 2023."
      },
      {
        "q": "What is the \"Twoey\"?",
        "a": "The Twoey is the signature two-handed backhand attack Garnett created. It is the shot his Twoey Nation brand is built around."
      },
      {
        "q": "What is Connor Garnett's biggest achievement?",
        "a": "He completed the first Triple Crown in PPA Asia history at the 2025 Sansan Fukuoka Open, winning singles, doubles and mixed at the same event. His career tally includes 5 PPA gold medals and 20+ PPA medals."
      },
      {
        "q": "How did Garnett start his pro career?",
        "a": "He turned professional in 2022 and took silver in both singles and doubles at his first pro tournament."
      },
      {
        "q": "How is Connor Garnett ranked?",
        "a": "He was No. 14 in the composite World Pickleball Ranking with 4,237.5 points in the November 25, 2026 snapshot. His DUPR ratings are 6.165 in singles and 6.542 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Connor Garnett làm gì trước khi theo đuổi pickleball?",
        "a": "Anh chơi quần vợt Division I tại Santa Clara University, từng làm bạn tập cho Novak Djokovic và lấy bằng thạc sĩ tại University of Nottingham. Anh cũng từng làm chuyên viên ngân hàng đầu tư trong hai năm trước khi chuyển sang thi đấu pickleball toàn thời gian vào tháng 1 năm 2023."
      },
      {
        "q": "\"Twoey\" là gì?",
        "a": "Twoey là cú đánh tấn công trái tay bằng hai tay đặc trưng do Garnett tạo ra. Đây là cú đánh làm nền tảng cho thương hiệu Twoey Nation của anh."
      },
      {
        "q": "Thành tích lớn nhất của Connor Garnett là gì?",
        "a": "Anh hoàn thành cú ăn ba đầu tiên trong lịch sử PPA Asia tại Sansan Fukuoka Open năm 2025, vô địch các nội dung đơn, đôi và đôi nam nữ trong cùng một giải. Thành tích sự nghiệp của anh gồm 5 huy chương vàng PPA và 20+ huy chương PPA."
      },
      {
        "q": "Garnett bắt đầu sự nghiệp chuyên nghiệp như thế nào?",
        "a": "Anh chuyển sang thi đấu chuyên nghiệp năm 2022 và giành huy chương bạc ở cả nội dung đơn lẫn đôi tại giải chuyên nghiệp đầu tiên."
      },
      {
        "q": "Connor Garnett đang có thứ hạng như thế nào?",
        "a": "Anh đứng thứ 14 trên bảng xếp hạng tổng hợp World Pickleball Ranking với 4,237.5 điểm theo dữ liệu ngày 25 tháng 11 năm 2026. Điểm DUPR của anh là 6.165 ở nội dung đơn và 6.542 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "connor-garnett",
  "newsTitleToken": "Connor Garnett"
};

export const TRINH_LINH_GIANG: PlayerProfile = {
  "slug": "trinh-linh-giang",
  "name": "Trinh Linh Giang",
  "nameVi": "Trịnh Linh Giang",
  "hasVi": true,
  "country": {
    "en": "Vietnam",
    "vi": "Việt Nam"
  },
  "countryCode": "vn",
  "tourLabel": "PPA Tour Asia",
  "extraStats": [
    {
      "label": {
        "en": "PPA Tour Asia men's singles ranking",
        "vi": "Thứ hạng đơn nam PPA Tour Asia"
      },
      "value": {
        "en": "No. 1",
        "vi": "Số 1"
      },
      "sub": {
        "en": "July 2025, after the Malaysia Open title",
        "vi": "Tháng 7 năm 2025, sau chức vô địch Malaysia Open"
      }
    }
  ],
  "heightCm": 183,
  "plays": {
    "en": "Right-handed, two-handed backhand",
    "vi": "Thuận tay phải, đánh trái tay bằng hai tay"
  },
  "residence": {
    "en": "Tay Ninh, Vietnam",
    "vi": "Tây Ninh, Việt Nam"
  },
  "born": {
    "en": "August 3, 1997, in Hanoi",
    "vi": "Ngày 3 tháng 8 năm 1997 tại Hà Nội"
  },
  "birthDateISO": "1997-08-03",
  "heroImage": "/images/players/trinh-linh-giang-hero.webp",
  "heroImage768": "/images/players/trinh-linh-giang-hero-768.webp",
  "heroAlt": {
    "en": "Trinh Linh Giang stands ready on court in a red Vietnam team shirt and black shorts, holding a paddle with a pink edge, with an arena crowd behind him.",
    "vi": "Trịnh Linh Giang đứng trong tư thế sẵn sàng trên sân, mặc áo đội tuyển Việt Nam màu đỏ và quần đùi đen, cầm vợt có viền hồng, phía sau là khán giả trong nhà thi đấu."
  },
  "meta": {
    "en": {
      "title": "Trịnh Linh Giang - Profile, Rankings, Titles and News",
      "description": "Trịnh Linh Giang is a former No. 1 in Vietnamese men's tennis and the first Vietnamese man to win a PPA Tour Asia singles title."
    },
    "vi": {
      "title": "Trịnh Linh Giang - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Trịnh Linh Giang là cựu số 1 quần vợt nam Việt Nam và tay vợt nam Việt Nam đầu tiên giành danh hiệu đơn PPA Tour Asia."
    }
  },
  "bio": {
    "en": [
      "Trịnh Linh Giang is a Vietnamese pickleball player competing on PPA Tour Asia and in domestic tournaments. He reached No. 1 on the PPA Tour Asia men's singles rankings in July 2025 after winning the Panas Malaysia Open men's singles title.",
      "Before switching to pickleball, Giang was Vietnam's men's tennis No. 1 and represented his country in the Davis Cup. He won men's singles silver and men's doubles bronze at the 2021 SEA Games. His pickleball results include the 2025 national men's doubles title with Lý Hoàng Nam and the Panas Malaysia Open victory that made him the first Vietnamese man to win a PPA Tour Asia singles title.",
      "Born on August 3, 1997, in Hanoi, Giang lives in Tây Ninh, Vietnam. He is 183 cm tall and plays right-handed with a two-handed backhand. His next event is the 10th Vietnam National Games, scheduled for December 5-9, 2026, at NSC The Global City in Ho Chi Minh City, where he will represent the People's Public Security delegation."
    ],
    "vi": [
      "Trịnh Linh Giang là tay vợt pickleball Việt Nam, thi đấu trên PPA Tour Asia và tại các giải trong nước. Anh vươn lên số 1 bảng xếp hạng đơn nam PPA Tour Asia vào tháng 7 năm 2025 sau khi giành chức vô địch đơn nam Panas Malaysia Open.",
      "Trước khi chuyển sang pickleball, Giang từng đứng số 1 quần vợt nam Việt Nam và đại diện Việt Nam thi đấu tại Davis Cup. Anh giành huy chương bạc đơn nam và huy chương đồng đôi nam tại SEA Games 2021. Trong pickleball, anh vô địch đôi nam quốc gia năm 2025 cùng Lý Hoàng Nam và trở thành tay vợt nam Việt Nam đầu tiên giành danh hiệu đơn trên PPA Tour Asia nhờ chiến thắng tại Panas Malaysia Open.",
      "Giang sinh ngày 3 tháng 8 năm 1997 tại Hà Nội và hiện sống ở Tây Ninh, Việt Nam. Anh cao 183 cm, thuận tay phải và đánh trái tay bằng hai tay. Giải đấu tiếp theo của anh là Đại hội TDTT toàn quốc lần thứ X, diễn ra từ ngày 5 tháng 12 năm 2026 đến ngày 9 tháng 12 năm 2026 tại NSC The Global City, Thành phố Hồ Chí Minh, nơi anh sẽ thi đấu cho đoàn Công an nhân dân."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Panas Malaysia Open men's singles champion",
        "vi": "Vô địch đơn nam Panas Malaysia Open"
      },
      "detail": {
        "en": "Defeated Vanshik Kapadia in the final in Kuala Lumpur on July 6, 2025, becoming the first Vietnamese man to win a PPA Tour Asia singles title.",
        "vi": "Thắng Vanshik Kapadia ở chung kết tại Kuala Lumpur ngày 6 tháng 7 năm 2025, trở thành tay vợt nam Việt Nam đầu tiên giành danh hiệu đơn trên PPA Tour Asia."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "National Pickleball Championships men's doubles gold",
        "vi": "Huy chương vàng đôi nam tại National Pickleball Championships"
      },
      "detail": {
        "en": "Won the national men's doubles title with Lý Hoàng Nam.",
        "vi": "Giành chức vô địch đôi nam quốc gia cùng Lý Hoàng Nam."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "National Pickleball Clubs Championship men's singles and men's doubles gold",
        "vi": "Huy chương vàng đơn nam và đôi nam tại National Pickleball Clubs Championship"
      },
      "detail": {
        "en": "Representing D-Joy in Thái Bình, won men's pro singles gold and men's pro doubles U35 gold with Trương Vinh Hiển.",
        "vi": "Thi đấu cho D-Joy tại Thái Bình, giành huy chương vàng đơn nam chuyên nghiệp và huy chương vàng đôi nam chuyên nghiệp U35 cùng Trương Vinh Hiển."
      }
    },
    {
      "year": 2021,
      "title": {
        "en": "SEA Games tennis silver and bronze",
        "vi": "Huy chương bạc và huy chương đồng quần vợt SEA Games"
      },
      "detail": {
        "en": "Represented Vietnam in tennis, earning silver in men's singles and bronze in men's doubles.",
        "vi": "Đại diện Việt Nam thi đấu quần vợt, giành huy chương bạc đơn nam và huy chương đồng đôi nam."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What sport did Trịnh Linh Giang play before pickleball?",
        "a": "He played tennis, reaching Vietnam's men's No. 1 ranking and representing Vietnam in the Davis Cup. He also won men's singles silver and men's doubles bronze at the 2021 SEA Games."
      },
      {
        "q": "What is Trịnh Linh Giang's biggest pickleball title?",
        "a": "His biggest pickleball title is the men's singles championship at the 2025 Panas Malaysia Open, the opening stop of PPA Tour Asia. The victory made him the first Vietnamese man to win a PPA Tour Asia singles title and took him to No. 1 on its men's singles rankings."
      },
      {
        "q": "Which team does Trịnh Linh Giang play for?",
        "a": "He competes with the Jogarbola team."
      },
      {
        "q": "Who does Trịnh Linh Giang partner in doubles?",
        "a": "He won the 2025 national men's doubles title with Lý Hoàng Nam and the 2024 national clubs men's doubles title with Trương Vinh Hiển."
      },
      {
        "q": "Which delegation will Trịnh Linh Giang represent at the 10th Vietnam National Games in 2026?",
        "a": "He will represent the CAND (People's Public Security) delegation."
      }
    ],
    "vi": [
      {
        "q": "Trịnh Linh Giang chơi môn thể thao nào trước khi chuyển sang pickleball?",
        "a": "Anh từng chơi quần vợt, đứng số 1 quần vợt nam Việt Nam và đại diện Việt Nam thi đấu tại Davis Cup. Anh cũng giành huy chương bạc đơn nam và huy chương đồng đôi nam tại SEA Games 2021."
      },
      {
        "q": "Danh hiệu pickleball lớn nhất của Trịnh Linh Giang là gì?",
        "a": "Danh hiệu pickleball lớn nhất của anh là chức vô địch đơn nam Panas Malaysia Open 2025, chặng mở màn của PPA Tour Asia. Chiến thắng giúp anh trở thành tay vợt nam Việt Nam đầu tiên giành danh hiệu đơn trên PPA Tour Asia và vươn lên số 1 bảng xếp hạng đơn nam của hệ thống này."
      },
      {
        "q": "Trịnh Linh Giang thi đấu cho đội nào?",
        "a": "Anh thi đấu cho đội Jogarbola."
      },
      {
        "q": "Trịnh Linh Giang đánh cặp với ai ở nội dung đôi?",
        "a": "Anh vô địch đôi nam quốc gia năm 2025 cùng Lý Hoàng Nam và vô địch đôi nam các câu lạc bộ quốc gia năm 2024 cùng Trương Vinh Hiển."
      },
      {
        "q": "Trịnh Linh Giang sẽ đại diện đoàn nào tại Đại hội TDTT toàn quốc lần thứ X năm 2026?",
        "a": "Anh sẽ thi đấu cho đoàn Công an nhân dân (CAND)."
      }
    ]
  },
  "nextEvent": {
    "dates": {
      "en": "December 5-9, 2026",
      "vi": "Ngày 5-9 tháng 12 năm 2026"
    },
    "location": {
      "en": "NSC The Global City, Ho Chi Minh City",
      "vi": "NSC The Global City, TP. Hồ Chí Minh"
    },
    "name": "Vietnam National Games X - pickleball"
  },
  "newsSlugToken": "trinh-linh-giang",
  "newsTitleToken": "Trinh Linh Giang"
};

export const SOPHIA_PHUONG_ANH: PlayerProfile = {
  "slug": "sophia-phuong-anh",
  "name": "Sophia Phuong Anh",
  "nameVi": "Sophia Phương Anh",
  "hasVi": true,
  "country": {
    "en": "Vietnam",
    "vi": "Việt Nam"
  },
  "countryCode": "vn",
  "tourLabel": "PPA Tour Asia",
  "wprRank": 70,
  "wprPoints": "946",
  "wprAsOf": {
    "en": "December 2, 2026",
    "vi": "Ngày 2 tháng 12 năm 2026"
  },
  "dupr": {
    "singles": "5.032",
    "doubles": "4.998",
    "note": {
      "en": "DUPR ratings from the dupr.com junior rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng trẻ của dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "WPR women's singles rank",
        "vi": "Thứ hạng đơn nữ WPR"
      },
      "value": {
        "en": "No. 36",
        "vi": "Hạng 36"
      }
    },
    {
      "label": {
        "en": "Vietnam Pickleball Awards",
        "vi": "Vietnam Pickleball Awards"
      },
      "value": {
        "en": "Female Athlete of the Year 2025",
        "vi": "Nữ vận động viên xuất sắc nhất năm 2025"
      }
    }
  ],
  "residence": {
    "en": "Ho Chi Minh City",
    "vi": "TP. Hồ Chí Minh"
  },
  "born": {
    "en": "2008",
    "vi": "Năm 2008"
  },
  "heroImage": "/images/players/sophia-phuong-anh-hero.webp",
  "heroImage768": "/images/players/sophia-phuong-anh-hero-768.webp",
  "heroAlt": {
    "en": "Sophia Phuong Anh stands ready for a two-handed backhand at the net in a mint-green kit and grey arm sleeves, with a blue court banner behind her.",
    "vi": "Sophia Phương Anh đứng ở lưới trong tư thế sẵn sàng đánh trái tay bằng hai tay, mặc trang phục màu xanh bạc hà và ống tay màu xám, phía sau là biểu ngữ màu xanh dương bên sân."
  },
  "meta": {
    "en": {
      "title": "Sophia Phương Anh - Profile, Rankings, Titles and News",
      "description": "Sophia Phương Anh is a Vietnamese pickleball player ranked No. 70 overall and No. 36 in women's singles in the November 2026 WPR."
    },
    "vi": {
      "title": "Sophia Phương Anh - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Sophia Phương Anh là tay vợt pickleball Việt Nam, xếp hạng 70 trên bảng xếp hạng tổng hợp và hạng 36 đơn nữ của WPR tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Sophia Phương Anh, whose real name is Trần Phương Anh, is an 18-year-old Vietnamese pickleball player born in 2008. Based in Ho Chi Minh City, she plays for Team Pickleball Jogarbola. In the November 2026 WPR, she is world No. 70 overall with 946 points and No. 36 in women's singles.",
      "A labrum injury in her right shoulder prompted her move from tennis to pickleball, which she largely taught herself when Vietnam had almost no courts. During the 2026 season, she won women's singles Pro and women's doubles Pro titles at PPA 1250 level and reached the top 4 in women's singles at PPA 1500 level. She also played in Vietnam's run to the Pickleball World Cup team final, where the team finished runners-up to the United States. She was named Female Athlete of the Year 2025 at the Vietnam Pickleball Awards.",
      "The daughter of actress Thu Phương, she is a first-year university student in Business Administration. Her next event is the Vietnam National Games, scheduled for December 5-9, 2026, at NSC The Global City, where she will compete for the People's Public Security delegation."
    ],
    "vi": [
      "Sophia Phương Anh, tên thật là Trần Phương Anh, là tay vợt pickleball Việt Nam sinh năm 2008, hiện 18 tuổi. Cô sống tại Thành phố Hồ Chí Minh và thi đấu cho Team Pickleball Jogarbola. Theo WPR tháng 11 năm 2026, cô xếp hạng 70 thế giới trên bảng tổng hợp với 946 điểm và hạng 36 ở nội dung đơn nữ.",
      "Chấn thương sụn viền ở vai phải khiến cô chuyển từ quần vợt sang pickleball; cô chủ yếu tự học khi Việt Nam gần như chưa có sân chơi môn này. Trong mùa giải 2026, cô giành chức vô địch đơn nữ chuyên nghiệp và đôi nữ chuyên nghiệp ở cấp độ PPA 1250, đồng thời lọt vào nhóm 4 tay vợt dẫn đầu nội dung đơn nữ ở cấp độ PPA 1500. Cô cũng góp mặt trong hành trình vào chung kết đồng đội của Việt Nam tại Pickleball World Cup, nơi đội giành ngôi á quân sau Hoa Kỳ. Cô được vinh danh là Nữ vận động viên xuất sắc nhất năm 2025 tại Vietnam Pickleball Awards.",
      "Là con gái của diễn viên Thu Phương, cô hiện là sinh viên năm nhất ngành Quản trị kinh doanh. Giải đấu tiếp theo của cô là Đại hội Thể thao toàn quốc, diễn ra từ ngày 5 tháng 12 năm 2026 đến ngày 9 tháng 12 năm 2026 tại NSC The Global City, nơi cô sẽ thi đấu cho đoàn Công an nhân dân."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Pickleball World Cup team runners-up",
        "vi": "Á quân đồng đội Pickleball World Cup"
      },
      "detail": {
        "en": "Played in Vietnam's run to the team final against the United States, where Vietnam finished runners-up.",
        "vi": "Góp mặt cùng Việt Nam trên hành trình vào chung kết đồng đội gặp Hoa Kỳ; đội kết thúc giải với ngôi á quân."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA 1250 women's singles and doubles titles",
        "vi": "Vô địch đơn nữ và đôi nữ ở cấp độ PPA 1250"
      },
      "detail": {
        "en": "Won women's singles Pro and women's doubles Pro titles at PPA 1250 level during the 2026 season.",
        "vi": "Giành chức vô địch đơn nữ chuyên nghiệp và đôi nữ chuyên nghiệp ở cấp độ PPA 1250 trong mùa giải 2026."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Vietnam Pickleball Awards Female Athlete of the Year",
        "vi": "Nữ vận động viên xuất sắc nhất năm tại Vietnam Pickleball Awards"
      },
      "detail": {
        "en": "Named Female Athlete of the Year 2025 at the Vietnam Pickleball Awards.",
        "vi": "Được vinh danh là Nữ vận động viên xuất sắc nhất năm 2025 tại Vietnam Pickleball Awards."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA 1500 women's singles top 4",
        "vi": "Lọt vào nhóm 4 tay vợt dẫn đầu nội dung đơn nữ ở cấp độ PPA 1500"
      },
      "detail": {
        "en": "Reached the top 4 in women's singles at PPA 1500 level during the 2026 season.",
        "vi": "Lọt vào nhóm 4 tay vợt dẫn đầu nội dung đơn nữ ở cấp độ PPA 1500 trong mùa giải 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Sophia Phương Anh?",
        "a": "Sophia Phương Anh, whose real name is Trần Phương Anh, is an 18-year-old Vietnamese pickleball player who came from tennis. She plays for Team Pickleball Jogarbola and will represent the People's Public Security delegation at the 2026 Vietnam National Games."
      },
      {
        "q": "Is Sophia Phương Anh in the world top 60?",
        "a": "In the November 2026 WPR, she is No. 70 overall with 946 points and No. 36 in women's singles. Her singles position places her inside the top 60 in that discipline."
      },
      {
        "q": "What award did Sophia Phương Anh win in 2025?",
        "a": "She was named Female Athlete of the Year 2025 at the Vietnam Pickleball Awards. She was also voted \"Hoa khôi pickleball\" at the VTV Cup 2025."
      },
      {
        "q": "Is Sophia Phương Anh on the Viet Panthers?",
        "a": "No. The Viet Panthers' Sophia is Sophia Nhi Huỳnh; Sophia Phương Anh plays for Team Pickleball Jogarbola and will represent the People's Public Security delegation at the 2026 Vietnam National Games."
      },
      {
        "q": "What is Sophia Phương Anh's DUPR rating?",
        "a": "In DUPR's public junior tables, she has a singles rating of 5.032 and a doubles rating of 4.998 as of December 2, 2026."
      }
    ],
    "vi": [
      {
        "q": "Sophia Phương Anh là ai?",
        "a": "Sophia Phương Anh, tên thật là Trần Phương Anh, là tay vợt pickleball Việt Nam 18 tuổi, xuất thân từ quần vợt. Cô thi đấu cho Team Pickleball Jogarbola và sẽ đại diện đoàn Công an nhân dân tại Đại hội Thể thao toàn quốc 2026."
      },
      {
        "q": "Sophia Phương Anh có nằm trong nhóm 60 tay vợt hàng đầu thế giới không?",
        "a": "Theo WPR tháng 11 năm 2026, cô xếp hạng 70 trên bảng xếp hạng tổng hợp với 946 điểm và hạng 36 đơn nữ. Thứ hạng đơn nữ đưa cô vào nhóm 60 tay vợt hàng đầu của nội dung này."
      },
      {
        "q": "Sophia Phương Anh giành giải thưởng nào trong năm 2025?",
        "a": "Cô được vinh danh là Nữ vận động viên xuất sắc nhất năm 2025 tại Vietnam Pickleball Awards. Cô cũng được bình chọn là \"Hoa khôi pickleball\" tại VTV Cup 2025."
      },
      {
        "q": "Sophia Phương Anh có thuộc Viet Panthers không?",
        "a": "Không. Sophia của Viet Panthers là Sophia Nhi Huỳnh; Sophia Phương Anh thi đấu cho Team Pickleball Jogarbola và sẽ đại diện đoàn Công an nhân dân tại Đại hội Thể thao toàn quốc 2026."
      },
      {
        "q": "Điểm DUPR của Sophia Phương Anh là bao nhiêu?",
        "a": "Tính đến ngày 2 tháng 12 năm 2026, cô có điểm DUPR 5.032 ở nội dung đơn và 4.998 ở nội dung đôi trong các bảng xếp hạng trẻ công khai."
      }
    ]
  },
  "nextEvent": {
    "dates": {
      "en": "December 5-9, 2026",
      "vi": "Ngày 5-9 tháng 12 năm 2026"
    },
    "location": {
      "en": "NSC The Global City, Ho Chi Minh City",
      "vi": "NSC The Global City, TP. Hồ Chí Minh"
    },
    "name": "Vietnam National Games X - pickleball"
  },
  "newsSlugToken": "sophia-phuong-anh",
  "newsTitleToken": "Sophia Phuong Anh"
};

export const SOPHIA_NHI_HUYNH: PlayerProfile = {
  "slug": "sophia-nhi-huynh",
  "name": "Sophia Nhi Huynh",
  "nameVi": "Sophia Nhi Huỳnh",
  "hasVi": true,
  "country": {
    "en": "Vietnam",
    "vi": "Việt Nam"
  },
  "countryCode": "vn",
  "tourLabel": "MLP Asia / PPA Tour Asia",
  "dupr": {
    "singles": "5.243",
    "doubles": "5.407",
    "note": {
      "en": "DUPR ratings from the dupr.com Asia continental rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng châu Á của dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2026,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Ho Chi Minh City",
    "vi": "TP. Hồ Chí Minh"
  },
  "heroImage": "/images/players/sophia-nhi-huynh-hero.webp",
  "heroImage768": "/images/players/sophia-nhi-huynh-hero-768.webp",
  "heroAlt": {
    "en": "Sophia Nhi Huynh plays a two-handed backhand at the net in a white team shirt, with a Hong Kong Slam 2026 badge in the top corner.",
    "vi": "Sophia Nhi Huynh đánh trái tay bằng hai tay ở vị trí sát lưới, mặc áo đấu màu trắng của đội, với huy hiệu Hong Kong Slam 2026 ở góc trên của ảnh."
  },
  "meta": {
    "en": {
      "title": "Sophia Nhi Huynh - Profile, Rankings, Titles and News",
      "description": "Sophia Nhi Huynh is a Vietnamese pickleball player for Viet Panthers and a Skechers Shenzhen Open 2026 women's doubles champion."
    },
    "vi": {
      "title": "Sophia Nhi Huynh - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Sophia Nhi Huynh là tay vợt pickleball Việt Nam thuộc Viet Panthers, vô địch đôi nữ tại Skechers Shenzhen Open 2026."
    }
  },
  "bio": {
    "en": [
      "Sophia Huynh Tran Ngoc Nhi, known on tour as Sophia Nhi Huynh, is a right-handed Vietnamese professional pickleball player living in Ho Chi Minh City. She turned pro in 2026 and plays for Viet Panthers in MLP Asia. As of December 2, 2026, DUPR's public Asia continental tables list her singles rating at 5.243 and her doubles rating at 5.407, placing her No. 14 in Asia women's singles and No. 16 in Asia women's doubles.",
      "She won mixed doubles gold with Trương Vinh Hiển at the Asian Pickleball Championship in 2024, followed by a national mixed doubles title with him in 2025. On August 23, 2026, she and Ken Tam won women's doubles at the Skechers Shenzhen Open 2026, securing the first women's doubles gold won by Vietnamese women on PPA Tour Asia. She also earned mixed doubles silver with Trương Vinh Hiển at the same event. On November 26, 2026, she won women's doubles alongside Kaitlyn Christian against the Hong Kong Cannons for Viet Panthers.",
      "She comes from a four-generation Vietnamese tennis family, and her father is coach Huynh Phu Qui. Before switching to pickleball, she won a USTA junior title and represented Vietnam in tennis at the SEA Games. Her next event is the Vietnam National Games, scheduled for December 5-9, 2026, at NSC The Global City, where she is entered with the People's Public Security delegation."
    ],
    "vi": [
      "Sophia Huynh Tran Ngoc Nhi, được biết đến tại các giải đấu với tên Sophia Nhi Huynh, là tay vợt pickleball chuyên nghiệp Việt Nam thuận tay phải, sinh sống tại Thành phố Hồ Chí Minh. Cô chuyển sang thi đấu chuyên nghiệp năm 2026 và khoác áo Viet Panthers tại MLP Asia. Theo các bảng xếp hạng châu Á công khai của DUPR được tra cứu ngày 2 tháng 12 năm 2026, cô có điểm đơn 5.243 và điểm đôi 5.407, đứng thứ 14 ở nội dung đơn nữ châu Á và thứ 16 ở nội dung đôi nữ châu Á.",
      "Cô giành huy chương vàng đôi nam nữ cùng Trương Vinh Hiển tại Asian Pickleball Championship năm 2024, sau đó cùng anh vô địch quốc gia nội dung đôi nam nữ năm 2025. Ngày 23 tháng 8 năm 2026, cô và Ken Tam vô địch đôi nữ tại Skechers Shenzhen Open 2026, mang về huy chương vàng đôi nữ đầu tiên của các tay vợt nữ Việt Nam trên PPA Tour Asia. Cô cũng giành huy chương bạc đôi nam nữ cùng Trương Vinh Hiển tại giải này. Ngày 26 tháng 11 năm 2026, cô cùng Kaitlyn Christian thắng trận đôi nữ trước Hong Kong Cannons trong màu áo Viet Panthers.",
      "Cô xuất thân từ gia đình có bốn thế hệ theo quần vợt tại Việt Nam, với cha là huấn luyện viên Huynh Phu Qui. Trước khi chuyển sang pickleball, cô từng vô địch một giải trẻ của USTA và đại diện Việt Nam thi đấu quần vợt tại SEA Games. Giải đấu tiếp theo của cô là Đại hội Thể thao toàn quốc, diễn ra từ ngày 5 tháng 12 năm 2026 đến ngày 9 tháng 12 năm 2026 tại NSC The Global City, nơi cô đăng ký thi đấu cho đoàn Công an nhân dân."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Skechers Shenzhen Open 2026 - Women's doubles gold",
        "vi": "Skechers Shenzhen Open 2026 - Huy chương vàng đôi nữ"
      },
      "detail": {
        "en": "Won with Ken Tam on August 23, 2026, defeating Kong/Turulja 11-9, 3-11, 11-6 in the final for the first women's doubles gold won by Vietnamese women on PPA Tour Asia.",
        "vi": "Giành huy chương vàng cùng Ken Tam ngày 23 tháng 8 năm 2026, thắng Kong/Turulja 11-9, 3-11, 11-6 trong trận chung kết để mang về huy chương vàng đôi nữ đầu tiên của các tay vợt nữ Việt Nam trên PPA Tour Asia."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Asian Pickleball Championship - Mixed doubles gold",
        "vi": "Asian Pickleball Championship - Huy chương vàng đôi nam nữ"
      },
      "detail": {
        "en": "Won mixed doubles gold with Trương Vinh Hiển at the event held in Vietnam in April 2024.",
        "vi": "Giành huy chương vàng đôi nam nữ cùng Trương Vinh Hiển tại giải tổ chức ở Việt Nam vào tháng 4 năm 2024."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "National mixed doubles title (19+)",
        "vi": "Vô địch quốc gia đôi nam nữ (19+)"
      },
      "detail": {
        "en": "Won the 19+ mixed doubles national title with Trương Vinh Hiển.",
        "vi": "Giành chức vô địch quốc gia đôi nam nữ 19+ cùng Trương Vinh Hiển."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Vietnam National Club Championship 2026 - Women's singles title",
        "vi": "Vietnam National Club Championship 2026 - Vô địch đơn nữ"
      },
      "detail": {
        "en": "Won the women's singles title early in the 2026 season.",
        "vi": "Giành chức vô địch đơn nữ vào đầu mùa giải 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA Asia 1500 Hang Seng Bank Hong Kong Slam 2026 - Pro mixed doubles bronze",
        "vi": "PPA Asia 1500 Hang Seng Bank Hong Kong Slam 2026 - Huy chương đồng đôi nam nữ chuyên nghiệp"
      },
      "detail": {
        "en": "Won bronze in pro mixed doubles in October 2026.",
        "vi": "Giành huy chương đồng đôi nam nữ chuyên nghiệp vào tháng 10 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA Tour Asia Tokyo Open - Women's doubles bronze",
        "vi": "PPA Tour Asia Tokyo Open - Huy chương đồng đôi nữ"
      },
      "detail": {
        "en": "Won women's doubles bronze with Yu-Chieh Hsieh in July 2026.",
        "vi": "Giành huy chương đồng đôi nữ cùng Yu-Chieh Hsieh vào tháng 7 năm 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What is Sophia Nhi Huynh's full name?",
        "a": "Her full name is Sophia Huynh Tran Ngoc Nhi."
      },
      {
        "q": "Which team does Sophia Nhi Huynh play for in MLP Asia?",
        "a": "She plays for Viet Panthers, Vietnam's MLP Asia franchise."
      },
      {
        "q": "What is Sophia Nhi Huynh's DUPR rating?",
        "a": "Her DUPR ratings are 5.407 in doubles and 5.243 in singles on the public Asia continental tables, read on December 2, 2026. She is No. 16 in Asia women's doubles and No. 14 in Asia women's singles on those tables."
      },
      {
        "q": "What was Sophia Nhi Huynh's breakthrough result?",
        "a": "She won women's doubles with Ken Tam at the Skechers Shenzhen Open 2026 on August 23, 2026. It was the first women's doubles gold won by Vietnamese women on PPA Tour Asia."
      },
      {
        "q": "Did Sophia Nhi Huynh come from tennis?",
        "a": "Yes. She comes from a four-generation Vietnamese tennis family, won a USTA junior title and represented Vietnam in tennis at the SEA Games before switching to pickleball."
      }
    ],
    "vi": [
      {
        "q": "Tên đầy đủ của Sophia Nhi Huynh là gì?",
        "a": "Tên đầy đủ của cô là Sophia Huynh Tran Ngoc Nhi."
      },
      {
        "q": "Sophia Nhi Huynh thi đấu cho đội nào tại MLP Asia?",
        "a": "Cô thi đấu cho Viet Panthers, đội đại diện Việt Nam tại MLP Asia."
      },
      {
        "q": "Điểm DUPR của Sophia Nhi Huynh là bao nhiêu?",
        "a": "Theo các bảng xếp hạng châu Á công khai của DUPR được tra cứu ngày 2 tháng 12 năm 2026, điểm đôi của cô là 5.407 và điểm đơn là 5.243. Cô đứng thứ 16 ở nội dung đôi nữ châu Á và thứ 14 ở nội dung đơn nữ châu Á trên các bảng này."
      },
      {
        "q": "Thành tích đột phá của Sophia Nhi Huynh là gì?",
        "a": "Cô cùng Ken Tam giành huy chương vàng đôi nữ tại Skechers Shenzhen Open 2026 vào ngày 23 tháng 8 năm 2026. Đây là huy chương vàng đôi nữ đầu tiên của các tay vợt nữ Việt Nam trên PPA Tour Asia."
      },
      {
        "q": "Sophia Nhi Huynh có xuất thân từ quần vợt không?",
        "a": "Có. Cô xuất thân từ gia đình có bốn thế hệ theo quần vợt tại Việt Nam, từng vô địch một giải trẻ của USTA và đại diện Việt Nam thi đấu quần vợt tại SEA Games trước khi chuyển sang pickleball."
      }
    ]
  },
  "nextEvent": {
    "dates": {
      "en": "December 5-9, 2026",
      "vi": "Ngày 5-9 tháng 12 năm 2026"
    },
    "location": {
      "en": "NSC The Global City, Ho Chi Minh City",
      "vi": "NSC The Global City, TP. Hồ Chí Minh"
    },
    "name": "Vietnam National Games X - pickleball"
  },
  "newsSlugToken": "sophia-nhi-huynh",
  "newsTitleToken": "Sophia Nhi Huynh"
};

export const DO_MINH_QUAN: PlayerProfile = {
  "slug": "do-minh-quan",
  "name": "Do Minh Quan",
  "nameVi": "Đỗ Minh Quân",
  "hasVi": true,
  "country": {
    "en": "Vietnam",
    "vi": "Việt Nam"
  },
  "countryCode": "vn",
  "tourLabel": "MLP Asia",
  "dupr": {
    "doubles": "6.001",
    "note": {
      "en": "DUPR ratings from the dupr.com Asia continental rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng châu Á của dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Viet Panthers role",
        "vi": "Vai trò tại Viet Panthers"
      },
      "value": {
        "en": "Team captain",
        "vi": "Đội trưởng"
      }
    },
    {
      "label": {
        "en": "DUPR Asia men's doubles rank",
        "vi": "Thứ hạng đôi nam DUPR châu Á"
      },
      "value": {
        "en": "No. 9",
        "vi": "Hạng 9"
      }
    }
  ],
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "heroImage": "/images/players/do-minh-quan-hero.webp",
  "heroImage768": "/images/players/do-minh-quan-hero-768.webp",
  "heroAlt": {
    "en": "Quan Do is at the net in a white SYPIK shirt and black cap, ready to play a forehand with the ball in front of him.",
    "vi": "Đỗ Minh Quân đứng sát lưới trong áo SYPIK trắng và mũ đen, sẵn sàng đánh thuận tay với bóng ở phía trước."
  },
  "meta": {
    "en": {
      "title": "Quan Do - Profile, Rankings, Titles and News",
      "description": "Quan Do is a Vietnamese men's doubles specialist, Viet Panthers captain and three-time PPA Tour Asia gold medallist."
    },
    "vi": {
      "title": "Đỗ Minh Quân - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Đỗ Minh Quân là tay vợt pickleball Việt Nam chuyên đôi nam, đội trưởng Viet Panthers và chủ nhân ba HCV PPA Tour Asia."
    }
  },
  "bio": {
    "en": [
      "Quan Do, whose full name is Đỗ Minh Quân, is a Vietnamese professional pickleball player specializing in men's doubles on PPA Tour Asia. As of 2 December 2026, his DUPR doubles rating is 6.001, placing him No. 9 on DUPR's public Asia men's doubles table.",
      "His partnership with Truong Vinh Hien produced Vietnam's first-ever PPA Tour Asia men's doubles title at Vibrant Linping Hangzhou Open 2025. They added gold at Capital Securities Beijing Open 2026 and MB Ho Chi Minh City Open 2026, taking their total to three PPA Tour Asia titles. The pair also reached the Hong Kong Slam quarter-finals.",
      "The right-handed player captains Viet Panthers in MLP Asia and led Vietnam's Open squad at the Heineken Pickleball World Cup 2026 in Da Nang. He is also a Team Pickleball Jogarbola roster member. He will next represent the People's Public Security delegation at the Vietnam National Games, scheduled for 5-9 December 2026 at NSC The Global City."
    ],
    "vi": [
      "Quan Do, tên đầy đủ là Đỗ Minh Quân, là tay vợt pickleball chuyên nghiệp Việt Nam chuyên nội dung đôi nam trên PPA Tour Asia. Tính đến ngày 2 tháng 12 năm 2026, điểm DUPR đôi của anh là 6.001, xếp thứ 9 trên bảng xếp hạng đôi nam châu Á công khai của DUPR.",
      "Cùng Trương Vinh Hiển, anh giành danh hiệu đôi nam PPA Tour Asia đầu tiên cho Việt Nam tại Vibrant Linping Hangzhou Open 2025. Cặp đôi tiếp tục giành HCV tại Capital Securities Beijing Open 2026 và MB Ho Chi Minh City Open 2026, nâng tổng số danh hiệu PPA Tour Asia lên ba. Cả hai cũng vào tứ kết Hong Kong Slam.",
      "Tay vợt thuận tay phải này là đội trưởng Viet Panthers tại MLP Asia và từng dẫn dắt đội tuyển Việt Nam ở hạng mở rộng tại Heineken Pickleball World Cup 2026 ở Đà Nẵng. Anh cũng có tên trong đội hình Team Pickleball Jogarbola. Giải đấu tiếp theo của anh là Đại hội Thể thao toàn quốc, diễn ra từ ngày 5 tháng 12 năm 2026 đến ngày 9 tháng 12 năm 2026 tại NSC The Global City, nơi anh sẽ đại diện đoàn Công an nhân dân."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Men's doubles gold - Vibrant Linping Hangzhou Open 2025",
        "vi": "HCV đôi nam - Vibrant Linping Hangzhou Open 2025"
      },
      "detail": {
        "en": "He won Vietnam's first-ever PPA Tour Asia men's doubles title with Truong Vinh Hien on 6 December 2025, beating top seeds Federico Staksrud / Akshay Bhatia 10-12, 11-6, 11-5.",
        "vi": "Ngày 6 tháng 12 năm 2025, anh cùng Trương Vinh Hiển giành danh hiệu đôi nam PPA Tour Asia đầu tiên cho Việt Nam, thắng cặp hạt giống hàng đầu Federico Staksrud / Akshay Bhatia 10-12, 11-6, 11-5."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Men's doubles gold - MB Ho Chi Minh City Open 2026",
        "vi": "HCV đôi nam - MB Ho Chi Minh City Open 2026"
      },
      "detail": {
        "en": "He and Truong Vinh Hien won their third PPA Tour Asia gold on 9 August 2026, beating Lý Hoàng Nam / Collin Johns 11-13, 11-6, 11-4 in the home final.",
        "vi": "Ngày 9 tháng 8 năm 2026, anh cùng Trương Vinh Hiển giành HCV PPA Tour Asia thứ ba của cặp đôi, thắng Lý Hoàng Nam / Collin Johns 11-13, 11-6, 11-4 trong trận chung kết trên sân nhà."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Men's doubles gold - Capital Securities Beijing Open 2026",
        "vi": "HCV đôi nam - Capital Securities Beijing Open 2026"
      },
      "detail": {
        "en": "He won men's doubles gold with Truong Vinh Hien on 21 June 2026, beating Kenta Miyoshi / Robert Stirling 11-9, 11-7 for the pair's second PPA Asia title in China.",
        "vi": "Ngày 21 tháng 6 năm 2026, anh cùng Trương Vinh Hiển thắng Kenta Miyoshi / Robert Stirling 11-9, 11-7 để giành HCV đôi nam và danh hiệu PPA Asia thứ hai của cặp đôi trên đất Trung Quốc."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Vietnam captain - Heineken Pickleball World Cup 2026",
        "vi": "Đội trưởng Việt Nam - Heineken Pickleball World Cup 2026"
      },
      "detail": {
        "en": "The national coaching staff named him captain of Vietnam's 10-player Open squad on 17 August 2026 for the home World Cup in Da Nang.",
        "vi": "Ngày 17 tháng 8 năm 2026, ban huấn luyện quốc gia bổ nhiệm anh làm đội trưởng đội tuyển Việt Nam ở hạng mở rộng gồm 10 vận động viên dự World Cup trên sân nhà tại Đà Nẵng."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Viet Panthers captain - MLP Asia home debut",
        "vi": "Đội trưởng Viet Panthers - Ra mắt sân nhà tại MLP Asia"
      },
      "detail": {
        "en": "On 21 November 2026, he captained Viet Panthers to home wins over Malayan Stripes (3-2) and THE DOTS TOKYO (4-0) at AP Sports Club 2. He and Tama Shimabukuro won their men's doubles match against Malayan Stripes 11-4.",
        "vi": "Ngày 21 tháng 11 năm 2026, anh dẫn dắt Viet Panthers thắng Malayan Stripes 3-2 và THE DOTS TOKYO 4-0 trên sân nhà tại AP Sports Club 2. Anh cùng Tama Shimabukuro thắng trận đôi nam trước Malayan Stripes với tỷ số 11-4."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Quan Do?",
        "a": "Quan Do, whose full name is Đỗ Minh Quân, is a Vietnamese professional pickleball player specializing in men's doubles. He captains Viet Panthers in MLP Asia and captained Vietnam's Open squad at the Heineken Pickleball World Cup 2026 in Da Nang."
      },
      {
        "q": "How many PPA Tour Asia titles has Quan Do won?",
        "a": "He has won 3 men's doubles golds on PPA Tour Asia, all with Truong Vinh Hien: Vibrant Linping Hangzhou Open 2025, Capital Securities Beijing Open 2026 and MB Ho Chi Minh City Open 2026."
      },
      {
        "q": "What is Quan Do's DUPR rating?",
        "a": "As of 2 December 2026, his DUPR doubles rating is 6.001, placing him No. 9 on DUPR's public Asia men's doubles table."
      },
      {
        "q": "Was Quan Do Vietnam's captain at the 2026 World Cup?",
        "a": "Yes. The national coaching staff named him captain of Vietnam's 10-player Open squad on 17 August 2026 for the Heineken Pickleball World Cup 2026 in Da Nang."
      },
      {
        "q": "Who is Quan Do's doubles partner?",
        "a": "His men's doubles partner is Truong Vinh Hien, with whom he has won 3 PPA Tour Asia men's doubles golds."
      }
    ],
    "vi": [
      {
        "q": "Đỗ Minh Quân là ai?",
        "a": "Quan Do, tên đầy đủ là Đỗ Minh Quân, là vận động viên pickleball chuyên nghiệp Việt Nam chuyên nội dung đôi nam. Anh là đội trưởng Viet Panthers tại MLP Asia và từng làm đội trưởng đội tuyển Việt Nam ở hạng mở rộng tại Heineken Pickleball World Cup 2026 ở Đà Nẵng."
      },
      {
        "q": "Đỗ Minh Quân đã giành bao nhiêu danh hiệu PPA Tour Asia?",
        "a": "Anh đã giành 3 HCV đôi nam PPA Tour Asia, đều cùng Trương Vinh Hiển: Vibrant Linping Hangzhou Open 2025, Capital Securities Beijing Open 2026 và MB Ho Chi Minh City Open 2026."
      },
      {
        "q": "Điểm DUPR của Đỗ Minh Quân là bao nhiêu?",
        "a": "Theo bảng đôi nam châu Á công khai của DUPR được kiểm tra ngày 2 tháng 12 năm 2026, anh có điểm DUPR đôi 6.001 và xếp thứ 9."
      },
      {
        "q": "Đỗ Minh Quân có phải đội trưởng Việt Nam tại World Cup 2026 không?",
        "a": "Có. Ban huấn luyện quốc gia bổ nhiệm anh làm đội trưởng đội tuyển Việt Nam ở hạng mở rộng gồm 10 vận động viên vào ngày 17 tháng 8 năm 2026 để dự Heineken Pickleball World Cup 2026 tại Đà Nẵng."
      },
      {
        "q": "Bạn đánh đôi của Đỗ Minh Quân là ai?",
        "a": "Bạn đánh đôi nam của anh là Trương Vinh Hiển, người cùng anh giành 3 HCV đôi nam PPA Tour Asia."
      }
    ]
  },
  "nextEvent": {
    "dates": {
      "en": "December 5-9, 2026",
      "vi": "Ngày 5-9 tháng 12 năm 2026"
    },
    "location": {
      "en": "NSC The Global City, Ho Chi Minh City",
      "vi": "NSC The Global City, TP. Hồ Chí Minh"
    },
    "name": "Vietnam National Games X - pickleball"
  },
  "newsSlugToken": "do-minh-quan",
  "newsTitleToken": "Do Minh Quan"
};

export const JACK_SOCK: PlayerProfile = {
  "slug": "jack-sock",
  "name": "Jack Sock",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 24,
  "wprPoints": "2,743.75",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.356",
    "doubles": "6.428",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Olympic mixed doubles gold (tennis)",
        "vi": "Huy chương vàng đôi nam nữ Olympic (quần vợt)"
      },
      "value": {
        "en": "Rio 2016",
        "vi": "Rio 2016"
      }
    },
    {
      "label": {
        "en": "Career-high ATP singles ranking (tennis)",
        "vi": "Thứ hạng đơn ATP cao nhất sự nghiệp (quần vợt)"
      },
      "value": {
        "en": "No. 8",
        "vi": "Số 8"
      }
    }
  ],
  "turnedPro": 2024,
  "heightCm": 190,
  "plays": {
    "en": "Right-handed, two-handed backhand",
    "vi": "Thuận tay phải, đánh trái tay bằng hai tay"
  },
  "residence": {
    "en": "Kansas City, Kansas",
    "vi": "Kansas City, Kansas"
  },
  "born": {
    "en": "September 24, 1992, in Lincoln, Nebraska",
    "vi": "Ngày 24 tháng 9 năm 1992 tại Lincoln, Nebraska"
  },
  "birthDateISO": "1992-09-24",
  "heroImage": "/images/players/jack-sock-hero.webp",
  "heroImage768": "/images/players/jack-sock-hero-768.webp",
  "heroAlt": {
    "en": "Jack Sock pumps his fist at the net in an all-white kit and backward white cap, with a paddle in his left hand, J.SOCK printed on his sleeve and a green Masters banner behind him.",
    "vi": "Jack Sock giơ nắm tay ăn mừng bên lưới trong bộ trang phục toàn trắng và mũ trắng đội ngược, tay trái cầm vợt, tay áo in chữ J.SOCK và phía sau là biểu ngữ Masters màu xanh lá."
  },
  "meta": {
    "en": {
      "title": "Jack Sock - Profile, Rankings, Titles and News",
      "description": "Jack Sock is a United States pickleball player ranked No. 24 in the men's WPR as of November 25, 2026."
    },
    "vi": {
      "title": "Jack Sock - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Jack Sock là tay vợt pickleball Hoa Kỳ, xếp hạng 24 WPR nam theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Jack Sock is a United States pickleball player on the PPA Tour. In the November 25, 2026 snapshot, he ranks No. 24 in the men's composite World Pickleball Ranking with 2,743.75 points. His DUPR ratings are 6.356 in singles and 6.428 in doubles.",
      "Sock retired from tennis in 2023 with four Grand Slam doubles titles, mixed doubles gold and men's doubles bronze from the 2016 Rio Olympics, and ATP career highs of No. 8 in singles and No. 2 in doubles. His pickleball debut at the 2023 OS1st North Carolina Open brought mixed doubles gold with Anna Leigh Waters. He turned professional in pickleball in 2024 and signed with the PPA Tour in August 2024. He went on to reach the men's singles finals at the PPA Masters in January 2026 and the Opendoor Pickleball World Championships in November 2026.",
      "Born on September 24, 1992, in Lincoln, Nebraska, Sock lives in Kansas City, Kansas. He is 190 cm tall and plays right-handed with a two-handed backhand. He also plays for the Phoenix Flames in Major League Pickleball. Following his 2026 runner-up finishes, a first PPA singles title remains a milestone he has yet to reach."
    ],
    "vi": [
      "Jack Sock là tay vợt pickleball Hoa Kỳ thi đấu trên PPA Tour. Theo dữ liệu ngày 25 tháng 11 năm 2026, anh xếp hạng 24 trên bảng World Pickleball Ranking tổng hợp nam với 2,743.75 điểm. Chỉ số DUPR của anh là 6.356 ở nội dung đơn và 6.428 ở nội dung đôi.",
      "Sock giải nghệ quần vợt năm 2023 với bốn danh hiệu Grand Slam ở các nội dung đôi, huy chương vàng đôi nam nữ và huy chương đồng đôi nam tại Rio Olympics năm 2016, cùng thứ hạng ATP cao nhất là số 8 đơn nam và số 2 đôi nam. Anh ra mắt pickleball tại OS1st North Carolina Open năm 2023 và giành huy chương vàng đôi nam nữ cùng Anna Leigh Waters. Anh chuyển sang thi đấu pickleball chuyên nghiệp năm 2024 và ký hợp đồng với PPA Tour vào tháng 8 năm 2024. Sau đó, anh vào chung kết đơn nam PPA Masters vào tháng 1 năm 2026 và Opendoor Pickleball World Championships vào tháng 11 năm 2026.",
      "Sock sinh ngày 24 tháng 9 năm 1992 tại Lincoln, Nebraska và hiện sống ở Kansas City, Kansas. Anh cao 190 cm, thuận tay phải và đánh trái tay bằng hai tay. Anh cũng thi đấu cho Phoenix Flames tại Major League Pickleball. Sau những lần về nhì trong năm 2026, danh hiệu đơn nam PPA đầu tiên vẫn là cột mốc anh chưa đạt được."
    ]
  },
  "titles": [
    {
      "year": 2016,
      "title": {
        "en": "Olympic mixed doubles gold and men's doubles bronze",
        "vi": "Huy chương vàng đôi nam nữ và huy chương đồng đôi nam tại Thế vận hội"
      },
      "detail": {
        "en": "At the Rio Olympics, Sock won mixed doubles gold with Bethanie Mattek-Sands and men's doubles bronze with Steve Johnson.",
        "vi": "Tại Rio Olympics, Sock giành huy chương vàng đôi nam nữ cùng Bethanie Mattek-Sands và huy chương đồng đôi nam cùng Steve Johnson."
      }
    },
    {
      "year": 2018,
      "title": {
        "en": "Wimbledon and US Open men's doubles titles",
        "vi": "Các danh hiệu đôi nam tại Wimbledon và US Open"
      },
      "detail": {
        "en": "Sock won the Wimbledon and US Open men's doubles titles with Mike Bryan in 2018. He also won the ATP Finals doubles title that year.",
        "vi": "Sock giành danh hiệu đôi nam Wimbledon và US Open cùng Mike Bryan năm 2018. Anh cũng vô địch đôi nam ATP Finals trong năm đó."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Mixed doubles gold at the OS1st North Carolina Open",
        "vi": "Huy chương vàng đôi nam nữ tại OS1st North Carolina Open"
      },
      "detail": {
        "en": "Won mixed doubles gold with Anna Leigh Waters on his pickleball debut at the OS1st North Carolina Open.",
        "vi": "Anh giành huy chương vàng đôi nam nữ cùng Anna Leigh Waters ngay khi ra mắt pickleball tại OS1st North Carolina Open."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Men's singles runner-up at the Opendoor Pickleball World Championships",
        "vi": "Á quân đơn nam tại Opendoor Pickleball World Championships"
      },
      "detail": {
        "en": "Beat Federico Staksrud, Roscoe Bellamy and Hunter Johnson before losing to John Lucian Goins 11-5, 12-10 in the final on November 8, 2026.",
        "vi": "Sau các chiến thắng trước Federico Staksrud, Roscoe Bellamy và Hunter Johnson, anh thua John Lucian Goins 11-5, 12-10 ở chung kết ngày 8 tháng 11 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Men's singles finalist at the PPA Masters",
        "vi": "Vào chung kết đơn nam tại PPA Masters"
      },
      "detail": {
        "en": "Reached the men's singles final in Rancho Mirage in January 2026, losing to Chris Haworth 11-8, 11-8.",
        "vi": "Anh vào chung kết đơn nam tại Rancho Mirage vào tháng 1 năm 2026 và thua Chris Haworth 11-8, 11-8."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What did Jack Sock achieve in tennis before pickleball?",
        "a": "He won four Grand Slam doubles titles and, at the 2016 Rio Olympics, mixed doubles gold and men's doubles bronze. His ATP career highs were No. 8 in singles and No. 2 in doubles, and he retired from tennis in 2023."
      },
      {
        "q": "When did Jack Sock turn pro in pickleball?",
        "a": "He became a full-time pickleball professional in 2024 and signed with the PPA Tour in August 2024. He had made his debut at the 2023 OS1st North Carolina Open, winning mixed doubles gold with Anna Leigh Waters."
      },
      {
        "q": "Has Jack Sock won a PPA singles title?",
        "a": "Not yet - he lost the men's singles final to Chris Haworth at the PPA Masters in January 2026 and to John Lucian Goins at the Opendoor Pickleball World Championships in November 2026."
      },
      {
        "q": "Which MLP team does Jack Sock play for?",
        "a": "He plays for the Phoenix Flames in Major League Pickleball."
      },
      {
        "q": "How is Jack Sock ranked?",
        "a": "In the November 25, 2026 snapshot, he is No. 24 in the men's composite World Pickleball Ranking with 2,743.75 points. His DUPR ratings are 6.356 in singles and 6.428 in doubles, and his 5,450 PPA singles points place him 8th."
      }
    ],
    "vi": [
      {
        "q": "Jack Sock đã đạt những thành tích gì trong quần vợt trước khi chơi pickleball?",
        "a": "Anh giành bốn danh hiệu Grand Slam ở các nội dung đôi cùng huy chương vàng đôi nam nữ và huy chương đồng đôi nam tại Rio Olympics năm 2016. Anh từng đạt thứ hạng ATP cao nhất là số 8 đơn nam và số 2 đôi nam trước khi giải nghệ quần vợt năm 2023."
      },
      {
        "q": "Jack Sock chuyển sang thi đấu pickleball chuyên nghiệp khi nào?",
        "a": "Anh trở thành tay vợt pickleball chuyên nghiệp toàn thời gian năm 2024 và ký hợp đồng với PPA Tour vào tháng 8 năm 2024. Trước đó, anh ra mắt tại OS1st North Carolina Open năm 2023 và giành huy chương vàng đôi nam nữ cùng Anna Leigh Waters."
      },
      {
        "q": "Jack Sock đã giành danh hiệu đơn PPA chưa?",
        "a": "Chưa - anh thua Chris Haworth ở chung kết đơn nam PPA Masters vào tháng 1 năm 2026 và thua John Lucian Goins ở chung kết đơn nam Opendoor Pickleball World Championships vào tháng 11 năm 2026."
      },
      {
        "q": "Jack Sock thi đấu cho đội nào tại MLP?",
        "a": "Anh thi đấu cho Phoenix Flames tại Major League Pickleball."
      },
      {
        "q": "Jack Sock hiện có thứ hạng như thế nào?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, anh xếp hạng 24 trên bảng World Pickleball Ranking tổng hợp nam với 2,743.75 điểm. Chỉ số DUPR của anh là 6.356 ở nội dung đơn và 6.428 ở nội dung đôi; 5,450 điểm đơn nam PPA giúp anh đứng thứ 8 ở nội dung này."
      }
    ]
  },
  "newsSlugToken": "jack-sock",
  "newsTitleToken": "Jack Sock"
};

export const ANDREI_DAESCU: PlayerProfile = {
  "slug": "andrei-daescu",
  "name": "Andrei Daescu",
  "hasVi": true,
  "country": {
    "en": "Romania",
    "vi": "Romania"
  },
  "countryCode": "ro",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 7,
  "wprPoints": "10,310",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "6.844",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA titles",
        "vi": "Danh hiệu PPA trong sự nghiệp"
      },
      "value": {
        "en": "12",
        "vi": "12"
      },
      "sub": {
        "en": "11 in men's doubles",
        "vi": "11 ở nội dung đôi nam"
      }
    }
  ],
  "turnedPro": 2018,
  "heightCm": 193,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Palm Beach Gardens, Florida",
    "vi": "Palm Beach Gardens, Florida"
  },
  "heroImage": "/images/players/andrei-daescu-hero.webp",
  "heroImage768": "/images/players/andrei-daescu-hero-768.webp",
  "heroAlt": {
    "en": "Andrei Daescu lunges for a forehand in a yellow Orlando Squeeze kit and yellow cap, with the ball in frame against a dark LED backdrop.",
    "vi": "Andrei Daescu rướn người đánh thuận tay trong trang phục Orlando Squeeze màu vàng và mũ vàng, với quả bóng trong khung hình trên nền LED tối."
  },
  "meta": {
    "en": {
      "title": "Andrei Daescu - Profile, Rankings, Titles and News",
      "description": "Andrei Daescu is a Romanian pickleball player with 12 career PPA titles and a No. 7 men's WPR ranking as of November 25, 2026."
    },
    "vi": {
      "title": "Andrei Daescu - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Andrei Daescu là tay vợt pickleball người Romania với 12 danh hiệu PPA trong sự nghiệp, xếp thứ 7 trên bảng xếp hạng WPR nam tính đến ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Andrei Daescu is a Romanian professional pickleball player on the PPA Tour. In the men's composite World Pickleball Ranking snapshot dated November 25, 2026, he ranks No. 7 with 10,310 points. His DUPR doubles rating is 6.844.",
      "Daescu came to pickleball after a professional tennis career in which he reached a career-high No. 120 in ATP doubles, represented Romania in the Davis Cup and played the 2015 US Open. He discovered pickleball in 2017 while working at BallenIsles Country Club in Florida and turned professional in the sport in 2018. His record includes 12 career PPA titles, 11 in men's doubles, along with MLP titles at MLP Atlanta with the Orlando Squeeze in 2023 and the MLP Championship with the Columbus Sliders in 2025.",
      "A scholarship tennis player at the University of Oklahoma, Daescu graduated in 2010 as an All-American in his senior year. He lives in Palm Beach Gardens, Florida, stands 193 cm tall and plays right-handed. Following men's doubles silver alongside Christian Alshon at the PPA Proton Daytona Beach Open in November 2026, he continues to compete on the PPA Tour and with the Columbus Sliders in MLP."
    ],
    "vi": [
      "Andrei Daescu là tay vợt pickleball chuyên nghiệp người Romania thi đấu trên PPA Tour. Theo dữ liệu ngày 25 tháng 11 năm 2026, anh đứng thứ 7 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nam với 10,310 điểm. Điểm DUPR đôi của anh là 6.844.",
      "Trước khi chuyển sang pickleball, Daescu từng thi đấu quần vợt chuyên nghiệp, đạt thứ hạng cao nhất là 120 ở nội dung đôi ATP, đại diện Romania tại Davis Cup và tham dự US Open 2015. Anh biết đến pickleball năm 2017 khi làm việc tại BallenIsles Country Club ở Florida và bắt đầu thi đấu chuyên nghiệp ở môn này năm 2018. Thành tích của anh gồm 12 danh hiệu PPA trong sự nghiệp, trong đó 11 danh hiệu đôi nam, cùng chức vô địch MLP Atlanta với Orlando Squeeze năm 2023 và MLP Championship với Columbus Sliders năm 2025.",
      "Daescu thi đấu quần vợt theo diện học bổng tại University of Oklahoma, tốt nghiệp năm 2010 và được vinh danh là một trong những tay vợt đại học tiêu biểu toàn nước Mỹ (All-American) trong năm học cuối. Anh sống tại Palm Beach Gardens, Florida, cao 193 cm và thuận tay phải. Sau khi giành huy chương bạc đôi nam cùng Christian Alshon tại PPA Proton Daytona Beach Open vào tháng 11 năm 2026, anh tiếp tục thi đấu trên PPA Tour và khoác áo Columbus Sliders tại MLP."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "MLP Championship title with Columbus Sliders",
        "vi": "Vô địch MLP Championship cùng Columbus Sliders"
      },
      "detail": {
        "en": "Won the MLP Championship with the Columbus Sliders, his second MLP title.",
        "vi": "Giành chức vô địch MLP Championship cùng Columbus Sliders, danh hiệu MLP thứ hai trong sự nghiệp."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "MLP Atlanta title with Orlando Squeeze",
        "vi": "Vô địch MLP Atlanta cùng Orlando Squeeze"
      },
      "detail": {
        "en": "Won MLP Atlanta with the Orlando Squeeze.",
        "vi": "Giành chức vô địch MLP Atlanta cùng Orlando Squeeze."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "PPA Mesa Open men's doubles title",
        "vi": "Vô địch đôi nam PPA Mesa Open"
      },
      "detail": {
        "en": "Defeated Ben Johns and Gabriel Tardio in a five-game final to claim one of his four men's doubles gold medals in the 2025 PPA season.",
        "vi": "Đánh bại Ben Johns và Gabriel Tardio sau năm ván ở chung kết, giành một trong bốn huy chương vàng đôi nam của anh trong mùa PPA 2025."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA Proton Daytona Beach Open men's doubles silver",
        "vi": "Huy chương bạc đôi nam PPA Proton Daytona Beach Open"
      },
      "detail": {
        "en": "Won men's doubles silver alongside Christian Alshon in November 2026.",
        "vi": "Giành huy chương bạc đôi nam cùng Christian Alshon vào tháng 11 năm 2026."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "PPA Mesa Open silver",
        "vi": "Huy chương bạc PPA Mesa Open"
      },
      "detail": {
        "en": "Won a silver medal at the PPA Mesa Open.",
        "vi": "Giành huy chương bạc tại PPA Mesa Open."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Andrei Daescu from?",
        "a": "He is originally from Bucharest, Romania, and now lives in Palm Beach Gardens, Florida."
      },
      {
        "q": "What is Andrei Daescu's tennis background?",
        "a": "He was a University of Oklahoma All-American, graduating in 2010, and spent five years on the professional tennis circuit. He reached a career-high No. 120 in ATP doubles, represented Romania in the Davis Cup and played the 2015 US Open."
      },
      {
        "q": "How did Daescu find pickleball?",
        "a": "He discovered pickleball in 2017 while working at BallenIsles Country Club in Florida and turned professional in the sport in 2018."
      },
      {
        "q": "What are Andrei Daescu's biggest pickleball titles?",
        "a": "He has 12 career PPA titles, including 11 in men's doubles. His MLP titles came with the Orlando Squeeze at MLP Atlanta in 2023 and the Columbus Sliders at the MLP Championship in 2025."
      },
      {
        "q": "How is Andrei Daescu ranked?",
        "a": "He is No. 7 in the men's composite World Pickleball Ranking with 10,310 points in the November 25, 2026 snapshot. His DUPR doubles rating is 6.844."
      }
    ],
    "vi": [
      {
        "q": "Andrei Daescu đến từ đâu?",
        "a": "Anh đến từ Bucharest, Romania và hiện sống tại Palm Beach Gardens, Florida."
      },
      {
        "q": "Andrei Daescu có nền tảng quần vợt như thế nào?",
        "a": "Anh từng được vinh danh là một trong những tay vợt đại học tiêu biểu toàn nước Mỹ (All-American) khi theo học tại University of Oklahoma, tốt nghiệp năm 2010 và thi đấu quần vợt chuyên nghiệp trong năm năm. Anh đạt thứ hạng cao nhất là 120 ở nội dung đôi ATP, đại diện Romania tại Davis Cup và tham dự US Open 2015."
      },
      {
        "q": "Daescu biết đến pickleball như thế nào?",
        "a": "Anh biết đến pickleball năm 2017 khi làm việc tại BallenIsles Country Club ở Florida và bắt đầu thi đấu chuyên nghiệp ở môn này năm 2018."
      },
      {
        "q": "Những danh hiệu pickleball lớn nhất của Andrei Daescu là gì?",
        "a": "Anh có 12 danh hiệu PPA trong sự nghiệp, trong đó 11 danh hiệu ở nội dung đôi nam. Anh còn giành danh hiệu MLP Atlanta năm 2023 cùng Orlando Squeeze và MLP Championship năm 2025 cùng Columbus Sliders."
      },
      {
        "q": "Andrei Daescu có thứ hạng như thế nào?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, anh xếp thứ 7 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nam với 10,310 điểm. Điểm DUPR đôi của anh là 6.844."
      }
    ]
  },
  "newsSlugToken": "andrei-daescu",
  "newsTitleToken": "Andrei Daescu"
};

export const PARRIS_TODD: PlayerProfile = {
  "slug": "parris-todd",
  "name": "Parris Todd",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 8,
  "wprPoints": "8,627.5",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "6.288",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Triple Crowns",
        "vi": "Cú ăn ba"
      },
      "value": {
        "en": "2",
        "vi": "2"
      },
      "sub": {
        "en": "2023 US Open and APP Newport Beach",
        "vi": "US Open 2023 và APP Newport Beach"
      }
    },
    {
      "label": {
        "en": "Career medals (APP + PPA)",
        "vi": "Huy chương trong sự nghiệp (APP + PPA)"
      },
      "value": {
        "en": "45+",
        "vi": "45+"
      }
    }
  ],
  "turnedPro": 2021,
  "heightCm": 170,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Newport Beach, California",
    "vi": "Newport Beach, California"
  },
  "heroImage": "/images/players/parris-todd-hero.webp",
  "heroImage768": "/images/players/parris-todd-hero-768.webp",
  "heroAlt": {
    "en": "A player is mid-swing on a two-handed backhand in a light-blue set and white visor on a blue court, with an orange Selkirk banner behind her and the ball in frame.",
    "vi": "Một vận động viên mặc bộ đồ xanh nhạt và đội mũ nửa đầu màu trắng đang vung vợt thực hiện cú đánh trái tay bằng hai tay trên sân màu xanh; phía sau cô là biểu ngữ Selkirk màu cam và quả bóng xuất hiện trong khung hình."
  },
  "meta": {
    "en": {
      "title": "Parris Todd - Profile, Rankings, Titles and News",
      "description": "Parris Todd is ranked No. 8 in the WPR with 8,627.5 points as of Nov 25, 2026, and has a DUPR doubles rating of 6.288."
    },
    "vi": {
      "title": "Parris Todd - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Parris Todd đứng hạng 8 WPR với 8,627.5 điểm theo mốc ngày 25 tháng 11 năm 2026 và có điểm DUPR đôi 6.288."
    }
  },
  "bio": {
    "en": [
      "Parris Todd is a United States pickleball player ranked No. 8 in the women's composite WPR, with 8,627.5 points in the Nov 25, 2026 snapshot. She lives in Newport Beach, California, is 170 cm tall, plays right-handed and turned pro in 2021; her DUPR doubles rating is 6.288.",
      "Before pickleball, Todd was ranked No. 1 nationally in the USTA girls 10s and 12s, became an ITF pro at fourteen and won over 85 tennis titles before leaving the sport to found the fashion brand Waisted, USA. She took up pickleball during the pandemic and turned pro in 2021, later winning two MLP titles with Team BLQK in 2022, Triple Crowns at the 2023 Minto US Open Pickleball Championships and APP Newport Beach Open, over 45 career medals across the APP and PPA, and women's doubles bronze at the Opendoor Pickleball World Championships in Nov 2026 with Rachel Rohrabacher.",
      "Todd's path into pickleball followed a career in tennis and founding Waisted, USA. She now competes on the PPA Tour with the Franklin C45 Parris Todd Signature paddle."
    ],
    "vi": [
      "Parris Todd là vận động viên pickleball của Hoa Kỳ, đứng hạng 8 trên bảng xếp hạng WPR tổng hợp nữ với 8,627.5 điểm theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026. Cô sống ở Newport Beach, California, cao 170 cm, thuận tay phải và bắt đầu thi đấu chuyên nghiệp năm 2021; điểm DUPR đôi của cô là 6.288.",
      "Trước khi chơi pickleball, Todd từng đứng số 1 toàn quốc ở các nhóm nữ 10 tuổi trở xuống và 12 tuổi trở xuống của USTA, trở thành tay vợt chuyên nghiệp ITF ở tuổi 14 và giành hơn 85 danh hiệu quần vợt trước khi rời môn này để thành lập thương hiệu thời trang Waisted, USA. Cô bắt đầu chơi pickleball trong đại dịch và trở thành vận động viên chuyên nghiệp năm 2021, sau đó giành hai danh hiệu MLP cùng Team BLQK năm 2022, các cú ăn ba tại Minto US Open Pickleball Championships và APP Newport Beach Open năm 2023, hơn 45 huy chương trong sự nghiệp trên các hệ thống giải APP và PPA, cùng huy chương đồng đôi nữ tại Opendoor Pickleball World Championships vào tháng 11 năm 2026 với Rachel Rohrabacher.",
      "Con đường đến với pickleball của Todd nối tiếp sự nghiệp quần vợt và việc thành lập Waisted, USA. Hiện cô thi đấu trên PPA Tour với cây vợt Franklin C45 Parris Todd Signature."
    ]
  },
  "titles": [
    {
      "year": 2023,
      "title": {
        "en": "Minto US Open Pickleball Championships Triple Crown",
        "vi": "Cú ăn ba tại Minto US Open Pickleball Championships"
      },
      "detail": {
        "en": "Won singles, doubles and mixed doubles.",
        "vi": "Giành danh hiệu đơn, đôi và đôi hỗn hợp."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "APP Newport Beach Open Triple Crown",
        "vi": "Cú ăn ba tại APP Newport Beach Open"
      },
      "detail": {
        "en": "Won singles, doubles and mixed doubles, becoming the first woman in APP history with multiple Triple Crowns.",
        "vi": "Giành danh hiệu đơn, đôi và đôi hỗn hợp, trở thành nữ vận động viên đầu tiên trong lịch sử APP giành nhiều cú ăn ba."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Opendoor Pickleball World Championships bronze",
        "vi": "Huy chương đồng tại Opendoor Pickleball World Championships"
      },
      "detail": {
        "en": "Won women's doubles bronze with Rachel Rohrabacher.",
        "vi": "Giành huy chương đồng đôi nữ cùng Rachel Rohrabacher."
      }
    },
    {
      "year": 2022,
      "title": {
        "en": "Two MLP titles with Team BLQK",
        "vi": "Hai danh hiệu MLP cùng Team BLQK"
      },
      "detail": {
        "en": "Won two MLP titles with Team BLQK.",
        "vi": "Giành hai danh hiệu MLP cùng Team BLQK."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What did Parris Todd do before pickleball?",
        "a": "She was a junior tennis standout, ranked No. 1 nationally in the girls 10s and 12s, became an ITF pro at fourteen and won over 85 tennis titles. She left tennis to found Waisted, USA before taking up pickleball in late 2021."
      },
      {
        "q": "What is a Parris Todd Triple Crown?",
        "a": "A Triple Crown means winning singles, doubles and mixed doubles at one event. Todd did so at the 2023 Minto US Open Pickleball Championships and the APP Newport Beach Open, becoming the first woman in APP history with multiple Triple Crowns."
      },
      {
        "q": "How many medals has Parris Todd won?",
        "a": "She has won over 45 medals across the APP and PPA tours, plus two MLP titles with Team BLQK in 2022."
      },
      {
        "q": "What paddle does Parris Todd use?",
        "a": "She plays with the Franklin C45 Parris Todd Signature."
      },
      {
        "q": "How is Parris Todd ranked?",
        "a": "She was ranked No. 8 in the women's composite WPR with 8,627.5 points in the Nov 25, 2026 snapshot, and her DUPR doubles rating is 6.288."
      }
    ],
    "vi": [
      {
        "q": "Parris Todd đã làm gì trước khi chơi pickleball?",
        "a": "Cô từng là một tài năng quần vợt trẻ, đứng số 1 toàn quốc ở các nhóm nữ 10 tuổi trở xuống và 12 tuổi trở xuống, trở thành tay vợt chuyên nghiệp ITF ở tuổi 14 và giành hơn 85 danh hiệu quần vợt. Cô rời quần vợt để thành lập Waisted, USA trước khi bắt đầu chơi pickleball vào cuối năm 2021."
      },
      {
        "q": "Cú ăn ba của Parris Todd là gì?",
        "a": "Một cú ăn ba là việc giành chiến thắng ở các nội dung đơn, đôi và đôi hỗn hợp tại cùng một sự kiện. Todd đạt thành tích này tại Minto US Open Pickleball Championships năm 2023 và APP Newport Beach Open, trở thành nữ vận động viên đầu tiên trong lịch sử APP giành nhiều cú ăn ba."
      },
      {
        "q": "Parris Todd đã giành bao nhiêu huy chương?",
        "a": "Cô đã giành hơn 45 huy chương trên các hệ thống giải APP và PPA, cùng hai danh hiệu MLP với Team BLQK năm 2022."
      },
      {
        "q": "Parris Todd sử dụng cây vợt nào?",
        "a": "Cô thi đấu với cây vợt Franklin C45 Parris Todd Signature."
      },
      {
        "q": "Parris Todd xếp hạng ra sao?",
        "a": "Theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026, cô đứng hạng 8 trên bảng xếp hạng WPR tổng hợp nữ với 8,627.5 điểm; điểm DUPR đôi của cô là 6.288."
      }
    ]
  },
  "newsSlugToken": "parris-todd",
  "newsTitleToken": "Parris Todd"
};

export const RACHEL_ROHABACHER: PlayerProfile = {
  "slug": "rachel-rohrabacher",
  "name": "Rachel Rohrabacher",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 6,
  "wprPoints": "9,055",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "6.259",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA doubles titles",
        "vi": "Danh hiệu đôi PPA trong sự nghiệp"
      },
      "value": {
        "en": "10",
        "vi": "10"
      }
    }
  ],
  "turnedPro": 2023,
  "heightCm": 162,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Tampa, Florida",
    "vi": "Tampa, Florida"
  },
  "born": {
    "en": "October 4, 1997, in Tampa, Florida",
    "vi": "Ngày 4 tháng 10 năm 1997 tại Tampa, Florida"
  },
  "birthDateISO": "1997-10-04",
  "heroImage": "/images/players/rachel-rohrabacher-hero.webp",
  "heroImage768": "/images/players/rachel-rohrabacher-hero-768.webp",
  "heroAlt": {
    "en": "Rachel Rohrabacher winds up for a two-handed backhand on court in a navy top and white skirt, wearing a white alo visor and sports glasses, with a long braid and her SLK paddle raised.",
    "vi": "Rachel Rohrabacher chuẩn bị đánh trái tay bằng hai tay trên sân, mặc áo xanh hải quân và váy trắng, đội mũ lưỡi trai hở chóp alo màu trắng, đeo kính thể thao, tóc tết thành bím dài và giơ cao vợt SLK."
  },
  "meta": {
    "en": {
      "title": "Rachel Rohrabacher - Profile, Rankings, Titles and News",
      "description": "Rachel Rohrabacher has 10 career PPA doubles titles and is #6 in the women's WPR snapshot of November 25, 2026."
    },
    "vi": {
      "title": "Rachel Rohrabacher - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Rachel Rohrabacher có 10 danh hiệu đôi PPA trong sự nghiệp và đứng thứ 6 trên WPR nữ theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Rachel Rohrabacher is a professional pickleball player from the United States who competes on the PPA Tour and lives in Tampa, Florida. In the women's composite World Pickleball Ranking snapshot dated November 25, 2026, she is #6 with 9,055 points. Her DUPR doubles rating is 6.259.",
      "A former University of South Carolina tennis player, Rohrabacher earned a national top-10 doubles ranking with the Gamecocks. She took up pickleball after graduation at her former junior tennis coach's suggestion and turned professional in 2023. She has won 10 career PPA doubles titles, while her former partnership with Anna Bright, known as \"The Girlies,\" collected eight gold medals. In November 2026, she won women's doubles bronze alongside Parris Todd at the Opendoor Pickleball World Championships.",
      "Born on October 4, 1997, in Tampa, Florida, Rohrabacher is right-handed and stands 162 cm tall. Away from the court, she has earned a Master's in Social Work from the University of South Florida and enjoys playing Apex Legends. She announced a new women's doubles partnership with Catherine Parenteau for the 2026 season, while her longer-term ambition is to become a therapist."
    ],
    "vi": [
      "Rachel Rohrabacher là nữ vận động viên pickleball chuyên nghiệp của Hoa Kỳ, thi đấu trên PPA Tour và sinh sống tại Tampa, Florida. Theo dữ liệu bảng xếp hạng tổng hợp nữ World Pickleball Ranking ngày 25 tháng 11 năm 2026, cô đứng thứ 6 với 9,055 điểm. Điểm DUPR đôi của cô là 6.259.",
      "Từng thi đấu quần vợt cho University of South Carolina, Rohrabacher đạt thứ hạng trong nhóm 10 dẫn đầu toàn quốc ở nội dung đôi trong màu áo Gamecocks. Cô bắt đầu chơi pickleball sau khi tốt nghiệp theo gợi ý của huấn luyện viên quần vợt thời thiếu niên và chuyển sang thi đấu chuyên nghiệp năm 2023. Cô có 10 danh hiệu đôi PPA trong sự nghiệp, còn cặp đôi trước đây với Anna Bright, mang biệt danh \"The Girlies,\" đã giành tám huy chương vàng. Vào tháng 11 năm 2026, cô giành huy chương đồng đôi nữ cùng Parris Todd tại Opendoor Pickleball World Championships.",
      "Sinh ngày 4 tháng 10 năm 1997 tại Tampa, Florida, Rohrabacher thuận tay phải và cao 162 cm. Ngoài sân đấu, cô có bằng thạc sĩ công tác xã hội tại University of South Florida và thích chơi Apex Legends. Cô đã công bố cặp đôi nữ mới với Catherine Parenteau cho mùa giải 2026, còn mục tiêu lâu dài là trở thành nhà trị liệu."
    ]
  },
  "titles": [
    {
      "year": 2023,
      "title": {
        "en": "Eight gold medals with Anna Bright",
        "vi": "Tám huy chương vàng cùng Anna Bright"
      },
      "detail": {
        "en": "The partnership known as \"The Girlies\" won eight gold medals together, including at the CIBC Atlanta Slam and the Pickleball World Championships.",
        "vi": "Cặp đôi mang biệt danh \"The Girlies\" cùng giành tám huy chương vàng, trong đó có các chiến thắng tại CIBC Atlanta Slam và Pickleball World Championships."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Opendoor Pickleball World Championships bronze",
        "vi": "Huy chương đồng tại Opendoor Pickleball World Championships"
      },
      "detail": {
        "en": "Won women's doubles bronze alongside Parris Todd in November 2026.",
        "vi": "Giành huy chương đồng đôi nữ cùng Parris Todd vào tháng 11 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "New women's doubles partnership with Catherine Parenteau",
        "vi": "Cặp đôi nữ mới với Catherine Parenteau"
      },
      "detail": {
        "en": "Announced a new women's doubles partnership with Catherine Parenteau for the 2026 season.",
        "vi": "Công bố cặp đôi nữ mới với Catherine Parenteau cho mùa giải 2026."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Turned professional",
        "vi": "Bắt đầu thi đấu chuyên nghiệp"
      },
      "detail": {
        "en": "Turned professional in pickleball and joined Selkirk Sport's professional roster.",
        "vi": "Chuyển sang thi đấu pickleball chuyên nghiệp và gia nhập đội ngũ vận động viên chuyên nghiệp của Selkirk Sport."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Rachel Rohrabacher from?",
        "a": "She is from Tampa, Florida, and still lives there."
      },
      {
        "q": "What is Rachel Rohrabacher's tennis background?",
        "a": "She played tennis at the University of South Carolina, earning a national top-10 doubles ranking with the Gamecocks. She took up pickleball after graduation at the suggestion of her former junior tennis coach."
      },
      {
        "q": "Who are \"The Girlies\"?",
        "a": "\"The Girlies\" is the nickname for Rohrabacher's former women's doubles partnership with Anna Bright. They won eight gold medals together."
      },
      {
        "q": "What does Rachel Rohrabacher do off the court?",
        "a": "She earned a Master's in Social Work from the University of South Florida and hopes to become a therapist. She is also a keen Apex Legends player."
      },
      {
        "q": "How is Rachel Rohrabacher ranked?",
        "a": "She is #6 in the women's composite World Pickleball Ranking snapshot dated November 25, 2026, with 9,055 points. Her DUPR doubles rating is 6.259."
      }
    ],
    "vi": [
      {
        "q": "Rachel Rohrabacher đến từ đâu?",
        "a": "Cô quê ở Tampa, Florida và hiện vẫn sinh sống tại đây."
      },
      {
        "q": "Rachel Rohrabacher có nền tảng quần vợt như thế nào?",
        "a": "Cô từng thi đấu quần vợt cho University of South Carolina, đạt thứ hạng trong nhóm 10 dẫn đầu toàn quốc ở nội dung đôi trong màu áo Gamecocks. Cô bắt đầu chơi pickleball sau khi tốt nghiệp theo gợi ý của huấn luyện viên quần vợt thời thiếu niên."
      },
      {
        "q": "\"The Girlies\" là ai?",
        "a": "\"The Girlies\" là biệt danh của cặp đôi nữ trước đây gồm Rohrabacher và Anna Bright. Họ đã cùng giành tám huy chương vàng."
      },
      {
        "q": "Rachel Rohrabacher làm gì ngoài sân đấu?",
        "a": "Cô có bằng thạc sĩ công tác xã hội tại University of South Florida và mong muốn trở thành nhà trị liệu. Cô cũng rất thích chơi Apex Legends."
      },
      {
        "q": "Rachel Rohrabacher có thứ hạng như thế nào?",
        "a": "Cô đứng thứ 6 trên bảng xếp hạng tổng hợp nữ World Pickleball Ranking theo dữ liệu ngày 25 tháng 11 năm 2026, với 9,055 điểm. Điểm DUPR đôi của cô là 6.259."
      }
    ]
  },
  "newsSlugToken": "rachel-rohrabacher",
  "newsTitleToken": "Rachel Rohrabacher"
};

export const LEA_JANSEN: PlayerProfile = {
  "slug": "lea-jansen",
  "name": "Lea Jansen",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 17,
  "wprPoints": "3,865",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.755",
    "doubles": "5.787",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA singles titles",
        "vi": "Danh hiệu đơn PPA trong sự nghiệp"
      },
      "value": {
        "en": "4",
        "vi": "4"
      }
    }
  ],
  "turnedPro": 2020,
  "heightCm": 177,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Austin, Texas",
    "vi": "Austin, Texas"
  },
  "heroImage": "/images/players/lea-jansen-hero.webp",
  "heroImage768": "/images/players/lea-jansen-hero-768.webp",
  "heroAlt": {
    "en": "Lea Jansen winds up for a forehand in a white JOOLA tank top and coral shorts against a blue tournament backdrop.",
    "vi": "Lea Jansen đang lấy đà cho cú đánh thuận tay, mặc áo ba lỗ JOOLA màu trắng và quần short màu san hô trước phông nền giải đấu màu xanh dương."
  },
  "meta": {
    "en": {
      "title": "Lea Jansen - Profile, Rankings, Titles and News",
      "description": "Lea Jansen is a United States pickleball professional ranked No. 17 in the women's World Pickleball Ranking, with 4 PPA singles titles."
    },
    "vi": {
      "title": "Lea Jansen - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Lea Jansen là tay vợt pickleball chuyên nghiệp người Hoa Kỳ, đứng thứ 17 trên bảng xếp hạng World Pickleball Ranking dành cho nữ và có 4 danh hiệu đơn PPA."
    }
  },
  "bio": {
    "en": [
      "Lea Jansen is a professional pickleball player from the United States, based in Austin, Texas. The 177 cm right-hander competes on the PPA Tour and is No. 17 in the women's composite World Pickleball Ranking with 3,865 points in the November 25, 2026 snapshot. She ranks 5th in PPA women's singles with 7,900 points, while her DUPR ratings are 5.755 in singles and 5.787 in doubles.",
      "Tyson McGuffin, a childhood friend, persuaded Jansen to try pickleball in the summer of 2019. She turned pro in 2020 and began touring full-time at the beginning of 2021. Her PPA Tour career includes 4 singles titles, 21 singles finals and 2 doubles titles, and she won the 2025 MLP championship with the Columbus Sliders.",
      "Raised in Spokane, Washington, Jansen was the Pacific Northwest's top-ranked junior tennis player in every age group. She played at Washington State University before becoming a conference player of the year and first-team NAIA All-American, and holds an accounting degree and an MBA in healthcare management. She has type 1 diabetes and enjoys cooking and sugar-free baking. Her next MLP chapter came with the Texas Ranchers, who drafted her at No. 4 for the 2026 season."
    ],
    "vi": [
      "Lea Jansen là tay vợt pickleball chuyên nghiệp người Hoa Kỳ, hiện sinh sống tại Austin, Texas. Tay vợt thuận tay phải cao 177 cm này thi đấu trên PPA Tour và đứng thứ 17 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nữ với 3,865 điểm, theo dữ liệu chốt ngày 25 tháng 11 năm 2026. Cô đứng thứ 5 về điểm đơn nữ PPA với 7,900 điểm, còn chỉ số DUPR là 5.755 ở nội dung đơn và 5.787 ở nội dung đôi.",
      "Tyson McGuffin, người bạn thời thơ ấu, đã thuyết phục Jansen thử chơi pickleball vào mùa hè năm 2019. Cô chuyển sang thi đấu chuyên nghiệp vào năm 2020 và bắt đầu thi đấu toàn thời gian trên hệ thống giải từ đầu năm 2021. Thành tích trên PPA Tour của cô gồm 4 danh hiệu đơn, 21 lần vào chung kết đơn và 2 danh hiệu đôi; cô cũng giành chức vô địch MLP năm 2025 cùng Columbus Sliders.",
      "Lớn lên tại Spokane, Washington, Jansen từng dẫn đầu bảng xếp hạng quần vợt trẻ vùng Tây Bắc Thái Bình Dương ở mọi nhóm tuổi. Cô thi đấu cho Washington State University trước khi giành danh hiệu tay vợt xuất sắc nhất năm của một liên đoàn thể thao đại học và được chọn vào đội hình một NAIA All-American, đồng thời có bằng kế toán và bằng MBA về quản lý y tế. Cô mắc đái tháo đường tuýp 1 và thích nấu ăn, làm bánh không đường. Chặng đường MLP tiếp theo đưa cô đến Texas Ranchers, đội chọn cô ở lượt thứ 4 cho mùa giải 2026."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "MLP champion with the Columbus Sliders",
        "vi": "Vô địch MLP cùng Columbus Sliders"
      },
      "detail": {
        "en": "Jansen was part of the Columbus Sliders team that won the MLP title.",
        "vi": "Jansen là thành viên của Columbus Sliders khi đội giành chức vô địch MLP."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Selected No. 4 by the Texas Ranchers",
        "vi": "Được Texas Ranchers chọn ở lượt thứ 4"
      },
      "detail": {
        "en": "The Texas Ranchers drafted Jansen at No. 4 for the 2026 MLP season after the defending champion Columbus Sliders did not retain her.",
        "vi": "Texas Ranchers chọn Jansen ở lượt thứ 4 cho mùa giải MLP 2026 sau khi đương kim vô địch Columbus Sliders không giữ cô lại."
      }
    },
    {
      "year": 2020,
      "title": {
        "en": "Turning professional",
        "vi": "Chuyển sang thi đấu chuyên nghiệp"
      },
      "detail": {
        "en": "Jansen turned pro in 2020 and began touring full-time at the beginning of 2021. She also moved to Austin, Texas to train with other professionals.",
        "vi": "Jansen chuyển sang thi đấu chuyên nghiệp vào năm 2020 và bắt đầu thi đấu toàn thời gian trên hệ thống giải từ đầu năm 2021. Cô cũng chuyển đến Austin, Texas để tập luyện cùng các tay vợt chuyên nghiệp khác."
      }
    },
    {
      "year": 2019,
      "title": {
        "en": "Introduction to pickleball",
        "vi": "Bắt đầu chơi pickleball"
      },
      "detail": {
        "en": "Her childhood friend Tyson McGuffin persuaded her to try pickleball in the summer of 2019.",
        "vi": "Người bạn thời thơ ấu Tyson McGuffin đã thuyết phục cô thử chơi pickleball vào mùa hè năm 2019."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "How did Lea Jansen get into pickleball?",
        "a": "Her childhood friend, pro Tyson McGuffin, persuaded her to try pickleball in the summer of 2019. She turned pro in 2020 and began touring full-time in 2021."
      },
      {
        "q": "What is Lea Jansen's tennis and education background?",
        "a": "She was the Pacific Northwest's top-ranked junior in every age group and played at Washington State University before becoming a conference player of the year and first-team NAIA All-American. She holds an accounting degree and an MBA in healthcare management."
      },
      {
        "q": "What is Lea Jansen's best event?",
        "a": "Singles is her best event: she ranks 5th in PPA women's singles with 7,900 points, 4 career PPA singles titles and 21 singles finals."
      },
      {
        "q": "Which MLP team does Lea Jansen play for?",
        "a": "She plays for the Texas Ranchers, who drafted her at No. 4 for the 2026 MLP season after she won the 2025 MLP title with the Columbus Sliders."
      },
      {
        "q": "How is Lea Jansen ranked?",
        "a": "She is No. 17 in the women's composite World Pickleball Ranking with 3,865 points in the November 25, 2026 snapshot. Her DUPR ratings are 5.755 in singles and 5.787 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Lea Jansen đến với pickleball như thế nào?",
        "a": "Người bạn thời thơ ấu của cô, tay vợt chuyên nghiệp Tyson McGuffin, đã thuyết phục cô thử chơi pickleball vào mùa hè năm 2019. Cô chuyển sang thi đấu chuyên nghiệp vào năm 2020 và bắt đầu thi đấu toàn thời gian trên hệ thống giải vào năm 2021."
      },
      {
        "q": "Lea Jansen có nền tảng quần vợt và học vấn như thế nào?",
        "a": "Cô từng dẫn đầu bảng xếp hạng quần vợt trẻ vùng Tây Bắc Thái Bình Dương ở mọi nhóm tuổi và thi đấu cho Washington State University trước khi giành danh hiệu tay vợt xuất sắc nhất năm của một liên đoàn thể thao đại học và được chọn vào đội hình một NAIA All-American. Cô có bằng kế toán và bằng MBA về quản lý y tế."
      },
      {
        "q": "Nội dung sở trường của Lea Jansen là gì?",
        "a": "Đó là đánh đơn: cô đứng thứ 5 về điểm đơn nữ PPA với 7,900 điểm, có 4 danh hiệu đơn PPA trong sự nghiệp và 21 lần vào chung kết đơn."
      },
      {
        "q": "Lea Jansen thi đấu cho đội MLP nào?",
        "a": "Cô thi đấu cho Texas Ranchers, đội đã chọn cô ở lượt thứ 4 cho mùa giải MLP 2026 sau khi cô giành chức vô địch MLP năm 2025 cùng Columbus Sliders."
      },
      {
        "q": "Lea Jansen được xếp hạng như thế nào?",
        "a": "Theo dữ liệu chốt ngày 25 tháng 11 năm 2026, cô đứng thứ 17 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nữ với 3,865 điểm. Chỉ số DUPR của cô là 5.755 ở nội dung đơn và 5.787 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "lea-jansen",
  "newsTitleToken": "Lea Jansen"
};

export const TINA_PISNIK: PlayerProfile = {
  "slug": "tina-pisnik",
  "name": "Tina Pisnik",
  "hasVi": true,
  "country": {
    "en": "Slovenia",
    "vi": "Slovenia"
  },
  "countryCode": "si",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 9,
  "wprPoints": "6,517.5",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "6.175",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "WTA singles career high (tennis)",
        "vi": "Thứ hạng đơn WTA cao nhất sự nghiệp (quần vợt)"
      },
      "value": {
        "en": "No. 29",
        "vi": "Số 29"
      }
    },
    {
      "label": {
        "en": "Olympic appearances (tennis)",
        "vi": "Số lần tham dự Olympic (quần vợt)"
      },
      "value": {
        "en": "2",
        "vi": "2"
      },
      "sub": {
        "en": "Sydney 2000 and Athens 2004",
        "vi": "Sydney 2000 và Athens 2004"
      }
    }
  ],
  "turnedPro": 2023,
  "heightCm": 172,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Bradenton, Florida",
    "vi": "Bradenton, Florida"
  },
  "born": {
    "en": "February 19, 1981, in Maribor, Slovenia",
    "vi": "Ngày 19 tháng 2 năm 1981 tại Maribor, Slovenia"
  },
  "birthDateISO": "1981-02-19",
  "heroImage": "/images/players/tina-pisnik-hero.webp",
  "heroImage768": "/images/players/tina-pisnik-hero-768.webp",
  "heroAlt": {
    "en": "Tina Pisnik makes a forehand swing in a black kit, black cap and sunglasses, her tattooed right arm raised with the paddle in front of a red CIBC backdrop.",
    "vi": "Tina Pisnik vung vợt thuận tay trong trang phục đen, đội mũ đen và đeo kính râm, với cánh tay phải có hình xăm giơ cao cùng vợt trước phông nền CIBC màu đỏ."
  },
  "meta": {
    "en": {
      "title": "Tina Pisnik - Profile, Rankings, Titles and News",
      "description": "Tina Pisnik is a Slovenian pickleball player ranked No. 9 in the November 25, 2026 WPR snapshot and a member of the Palm Beach Royals."
    },
    "vi": {
      "title": "Tina Pisnik - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Tina Pisnik là tay vợt pickleball Slovenia, xếp số 9 WPR theo dữ liệu ngày 25 tháng 11 năm 2026 và thi đấu cho Palm Beach Royals."
    }
  },
  "bio": {
    "en": [
      "Tina Pisnik is a Slovenian professional pickleball player on the PPA Tour who competes in doubles only. She is No. 9 in the women's composite World Pickleball Ranking (WPR), with 6,517.5 points in the November 25, 2026 snapshot. Her DUPR doubles rating is 6.175. Born on February 19, 1981, in Maribor, Slovenia, she is based in Bradenton, Florida, stands 172 cm tall and plays right-handed.",
      "Pisnik's first professional career was in tennis, where she reached WTA career highs of No. 29 in singles and No. 63 in doubles, won one WTA singles title and two doubles titles, and represented Slovenia at the Sydney 2000 and Athens 2004 Olympics. Injuries from a car accident ended her tennis career in 2005. A friend introduced her to pickleball in November 2022, and she turned pro in 2023. Her first pro year brought mixed doubles silver at the Vulcan Tournament of Champions with Pat Smith and gold at APP Chicago. Her pickleball results also include a PPA Selkirk Open women's doubles title with Lea Jansen and two PPA mixed doubles titles.",
      "She moved to the United States in 2015 and relocated to central Florida in 2021. She founded Smash Tennis and coaches privately at the Bradenton Tennis Center. Her MLP career now continues with the Palm Beach Royals following a February 2026 trade from the Texas Ranchers, for whom she played from 2023 to 2025."
    ],
    "vi": [
      "Tina Pisnik là tay vợt pickleball chuyên nghiệp người Slovenia, thi đấu trên PPA Tour và chỉ chơi nội dung đôi. Theo dữ liệu ngày 25 tháng 11 năm 2026, cô xếp hạng 9 với 6,517.5 điểm trên bảng xếp hạng tổng hợp nữ World Pickleball Ranking (WPR). Chỉ số DUPR đôi của cô là 6.175. Sinh ngày 19 tháng 2 năm 1981 tại Maribor, Slovenia, cô hiện sống ở Bradenton, Florida, cao 172 cm và thuận tay phải.",
      "Pisnik khởi đầu sự nghiệp thể thao chuyên nghiệp ở môn quần vợt, từng đạt thứ hạng WTA cao nhất là số 29 ở nội dung đơn và số 63 ở nội dung đôi, giành một danh hiệu WTA đơn cùng hai danh hiệu đôi, đồng thời đại diện Slovenia tại Olympic Sydney 2000 và Athens 2004. Chấn thương từ một vụ tai nạn ô tô khiến sự nghiệp quần vợt của cô kết thúc vào năm 2005. Một người bạn giới thiệu cô đến với pickleball vào tháng 11 năm 2022, và cô chuyển sang thi đấu chuyên nghiệp vào năm 2023. Ngay trong năm đầu chuyên nghiệp, cô giành huy chương bạc đôi nam nữ tại Vulcan Tournament of Champions cùng Pat Smith và huy chương vàng tại APP Chicago. Thành tích pickleball của cô còn có danh hiệu đôi nữ tại PPA Selkirk Open cùng Lea Jansen và hai danh hiệu đôi nam nữ PPA.",
      "Cô chuyển đến Hoa Kỳ vào năm 2015 và đến miền trung Florida vào năm 2021. Cô thành lập Smash Tennis và hiện huấn luyện riêng tại Bradenton Tennis Center. Cô hiện thi đấu cho Palm Beach Royals tại MLP sau vụ chuyển nhượng vào tháng 2 năm 2026 từ Texas Ranchers, đội cô từng khoác áo từ năm 2023 đến năm 2025."
    ]
  },
  "titles": [
    {
      "year": 2023,
      "title": {
        "en": "APP Chicago mixed doubles gold",
        "vi": "Huy chương vàng đôi nam nữ tại APP Chicago"
      },
      "detail": {
        "en": "Her first pro year brought mixed doubles gold at APP Chicago. She also won mixed doubles silver at the Vulcan Tournament of Champions with Pat Smith.",
        "vi": "Trong năm đầu thi đấu chuyên nghiệp, cô giành huy chương vàng đôi nam nữ tại APP Chicago. Cô còn giành huy chương bạc đôi nam nữ tại Vulcan Tournament of Champions cùng Pat Smith."
      }
    },
    {
      "year": 2000,
      "title": {
        "en": "Bol Ladies Open singles title",
        "vi": "Danh hiệu đơn tại Bol Ladies Open"
      },
      "detail": {
        "en": "Pisnik won her WTA singles title at the Bol Ladies Open in May 2000.",
        "vi": "Pisnik giành danh hiệu đơn WTA tại Bol Ladies Open vào tháng 5 năm 2000."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Newport Beach Open medals",
        "vi": "Các huy chương tại Newport Beach Open"
      },
      "detail": {
        "en": "She won mixed doubles silver with Eric Oncins and women's doubles bronze with Lacy Schneemann at the Newport Beach Open.",
        "vi": "Cô giành huy chương bạc đôi nam nữ cùng Eric Oncins và huy chương đồng đôi nữ cùng Lacy Schneemann tại Newport Beach Open."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "All-MLP third-team selection",
        "vi": "Được chọn vào đội hình All-MLP hạng ba"
      },
      "detail": {
        "en": "She was named to the All-MLP third team and posted a 20-7 regular-season women's doubles record with Sofia Sewing for the Palm Beach Royals.",
        "vi": "Cô được chọn vào đội hình All-MLP hạng ba và cùng Sofia Sewing đạt thành tích 20-7 ở nội dung đôi nữ trong mùa giải thường lệ cho Palm Beach Royals."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Fourth at Opendoor Pickleball World Championships",
        "vi": "Hạng tư tại Opendoor Pickleball World Championships"
      },
      "detail": {
        "en": "She finished fourth in women's doubles with Kate Fahey at the 2026 Opendoor Pickleball World Championships in November.",
        "vi": "Cô cùng Kate Fahey đứng thứ tư ở nội dung đôi nữ tại 2026 Opendoor Pickleball World Championships vào tháng 11 năm 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What did Tina Pisnik do before pickleball?",
        "a": "She was a Slovenian tennis professional who reached WTA career highs of No. 29 in singles and No. 63 in doubles, won one WTA singles title and two doubles titles, and competed at the Sydney 2000 and Athens 2004 Olympics. Injuries from a car accident ended her tennis career in 2005."
      },
      {
        "q": "When did Tina Pisnik start playing pickleball?",
        "a": "A friend introduced her to pickleball in November 2022, and she turned pro in 2023 on a three-year PPA Tour contract. In her first pro year, she won mixed doubles silver at the Vulcan Tournament of Champions and gold at APP Chicago."
      },
      {
        "q": "What is Tina Pisnik's biggest pickleball achievement?",
        "a": "Her achievements include the PPA Selkirk Open women's doubles title with Lea Jansen and two PPA mixed doubles titles. She is No. 9 in the women's composite World Pickleball Ranking in the November 25, 2026 snapshot."
      },
      {
        "q": "Which MLP team does Tina Pisnik play for?",
        "a": "She plays for the Palm Beach Royals following a February 2026 trade from the Texas Ranchers. She represented the Ranchers from 2023 to 2025."
      },
      {
        "q": "How is Tina Pisnik ranked?",
        "a": "In the November 25, 2026 snapshot, she is No. 9 in the women's composite World Pickleball Ranking with 6,517.5 points. She competes only in doubles on the pro tour and has a DUPR doubles rating of 6.175."
      }
    ],
    "vi": [
      {
        "q": "Tina Pisnik đã làm gì trước khi chơi pickleball?",
        "a": "Cô là tay vợt quần vợt chuyên nghiệp người Slovenia, từng đạt thứ hạng WTA cao nhất là số 29 ở nội dung đơn và số 63 ở nội dung đôi, giành một danh hiệu WTA đơn cùng hai danh hiệu đôi và dự Olympic Sydney 2000, Athens 2004. Chấn thương từ một vụ tai nạn ô tô khiến sự nghiệp quần vợt của cô kết thúc vào năm 2005."
      },
      {
        "q": "Tina Pisnik bắt đầu chơi pickleball khi nào?",
        "a": "Một người bạn giới thiệu cô đến với pickleball vào tháng 11 năm 2022, và cô chuyển sang thi đấu chuyên nghiệp vào năm 2023 với hợp đồng ba năm trên PPA Tour. Trong năm đầu chuyên nghiệp, cô giành huy chương bạc đôi nam nữ tại Vulcan Tournament of Champions và huy chương vàng tại APP Chicago."
      },
      {
        "q": "Thành tích pickleball lớn nhất của Tina Pisnik là gì?",
        "a": "Các thành tích nổi bật của cô gồm danh hiệu đôi nữ tại PPA Selkirk Open cùng Lea Jansen và hai danh hiệu đôi nam nữ PPA. Theo dữ liệu ngày 25 tháng 11 năm 2026, cô xếp hạng 9 trên bảng World Pickleball Ranking tổng hợp nữ."
      },
      {
        "q": "Tina Pisnik thi đấu cho đội MLP nào?",
        "a": "Cô thi đấu cho Palm Beach Royals sau vụ chuyển nhượng từ Texas Ranchers vào tháng 2 năm 2026. Trước đó, cô khoác áo Texas Ranchers từ năm 2023 đến năm 2025."
      },
      {
        "q": "Tina Pisnik được xếp hạng như thế nào?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, cô xếp hạng 9 trên bảng World Pickleball Ranking tổng hợp nữ với 6,517.5 điểm. Cô chỉ thi đấu nội dung đôi ở cấp chuyên nghiệp và có chỉ số DUPR đôi là 6.175."
      }
    ]
  },
  "newsSlugToken": "tina-pisnik",
  "newsTitleToken": "Tina Pisnik"
};

export const TYRA_HURRICANE_BLACK: PlayerProfile = {
  "slug": "tyra-hurricane-black",
  "name": "Tyra Black",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 4,
  "wprPoints": "11,287.5",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "6.403",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "8",
        "vi": "8"
      }
    },
    {
      "label": {
        "en": "MLP championships",
        "vi": "Chức vô địch MLP"
      },
      "value": {
        "en": "2",
        "vi": "2"
      },
      "sub": {
        "en": "With the Dallas Flash, 2024-2025",
        "vi": "Cùng Dallas Flash, 2024-2025"
      }
    }
  ],
  "turnedPro": 2023,
  "heightCm": 172,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Delray Beach, Florida",
    "vi": "Delray Beach, Florida"
  },
  "heroImage": "/images/players/tyra-hurricane-black-hero.webp",
  "heroImage768": "/images/players/tyra-hurricane-black-hero-768.webp",
  "heroAlt": {
    "en": "Tyra Black wears a royal blue dress and white visor, holding a pink-edged Hurricane Pro paddle in a two-handed backhand grip against a dark LED backdrop.",
    "vi": "Tyra Black mặc váy xanh dương hoàng gia, đội mũ lưỡi trai hở chóp màu trắng và giữ vợt Hurricane Pro viền hồng với cách cầm trái tay bằng hai tay trước phông nền LED tối."
  },
  "meta": {
    "en": {
      "title": "Tyra Black - Profile, Rankings, Titles and News",
      "description": "Tyra Black is a United States pickleball professional ranked No. 4 in the women's WPR, with 8 career PPA Tour titles."
    },
    "vi": {
      "title": "Tyra Black - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Tyra Black là tay vợt pickleball chuyên nghiệp của Hoa Kỳ, xếp hạng 4 WPR nữ và có 8 danh hiệu PPA Tour trong sự nghiệp."
    }
  },
  "bio": {
    "en": [
      "Tyra Black is a professional pickleball player from the United States who competes as Hurricane Tyra Black on the PPA Tour. She is No. 4 in the women's composite World Pickleball Ranking with 11,287.5 points in the November 25, 2026 snapshot. Her DUPR doubles rating is 6.403.",
      "Black turned professional in pickleball in 2023 after a tennis career that included ITF Tour singles and doubles titles. That year, she defeated world No. 1 Anna Leigh Waters in singles at the PPA Takeya Showcase. She has 8 career PPA Tour titles and won back-to-back MLP championships with the Dallas Flash at the 2024 Playoffs and the 2025 Mid-Season tournament.",
      "Originally from Boca Raton, Florida, Black lives in Delray Beach, Florida. She comes from a tennis family: her father, Sylvester Black, played Davis Cup tennis for Jamaica, while her older sister, Tornado Alicia Black, is a professional tennis player. She is 172 cm tall, plays right-handed and uses her signature PIKKL Hurricane Pro paddle. Her MLP career now continues with the Columbus Sliders following her June 2026 trade from the Dallas Flash."
    ],
    "vi": [
      "Tyra Black là tay vợt pickleball chuyên nghiệp của Hoa Kỳ, thi đấu trên PPA Tour với tên Hurricane Tyra Black. Theo dữ liệu ngày 25 tháng 11 năm 2026, cô xếp hạng 4 trên bảng World Pickleball Ranking tổng hợp nữ với 11,287.5 điểm. Chỉ số DUPR đôi của cô là 6.403.",
      "Black chuyển sang thi đấu pickleball chuyên nghiệp năm 2023 sau sự nghiệp quần vợt với các danh hiệu đơn và đôi trên ITF Tour. Cũng trong năm đó, cô đánh bại tay vợt số 1 thế giới Anna Leigh Waters ở nội dung đơn tại PPA Takeya Showcase. Cô có 8 danh hiệu PPA Tour trong sự nghiệp và cùng Dallas Flash liên tiếp vô địch MLP tại 2024 Playoffs và giải 2025 Mid-Season.",
      "Black vốn đến từ Boca Raton, Florida và hiện sống tại Delray Beach, Florida. Cô xuất thân trong gia đình quần vợt: cha cô, Sylvester Black, từng thi đấu Davis Cup cho Jamaica, còn chị gái Tornado Alicia Black là tay vợt quần vợt chuyên nghiệp. Cô cao 172 cm, thuận tay phải và sử dụng mẫu vợt mang tên mình, PIKKL Hurricane Pro. Chặng đường MLP của cô tiếp tục cùng Columbus Sliders sau vụ chuyển nhượng từ Dallas Flash vào tháng 6 năm 2026."
    ]
  },
  "titles": [
    {
      "year": 2024,
      "title": {
        "en": "MLP Premier championship with Dallas Flash",
        "vi": "Vô địch MLP Premier cùng Dallas Flash"
      },
      "detail": {
        "en": "Won the MLP Premier championship with the Dallas Flash at the 2024 Playoffs.",
        "vi": "Cùng Dallas Flash giành chức vô địch MLP Premier tại 2024 Playoffs."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "MLP Mid-Season title with Dallas Flash",
        "vi": "Danh hiệu MLP Mid-Season cùng Dallas Flash"
      },
      "detail": {
        "en": "Won the MLP Mid-Season tournament with the Dallas Flash, securing back-to-back MLP championships after the 2024 Playoffs.",
        "vi": "Cùng Dallas Flash vô địch giải MLP Mid-Season, tiếp nối chức vô địch tại 2024 Playoffs để giành các danh hiệu MLP liên tiếp."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Singles win over Anna Leigh Waters",
        "vi": "Thắng Anna Leigh Waters ở nội dung đơn"
      },
      "detail": {
        "en": "Defeated world No. 1 Anna Leigh Waters in singles at the PPA Takeya Showcase.",
        "vi": "Đánh bại tay vợt số 1 thế giới Anna Leigh Waters ở nội dung đơn tại PPA Takeya Showcase."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Trade to the Columbus Sliders",
        "vi": "Chuyển sang Columbus Sliders"
      },
      "detail": {
        "en": "Moved from the Dallas Flash to the Columbus Sliders in the June 2026 trade window.",
        "vi": "Chuyển từ Dallas Flash sang Columbus Sliders trong kỳ chuyển nhượng tháng 6 năm 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Why is Tyra Black called \"Hurricane\"?",
        "a": "\"Hurricane\" is her long-standing nickname. Her older sister, professional tennis player Tornado Alicia Black, has a matching storm nickname."
      },
      {
        "q": "What is Tyra Black's biggest pickleball achievement?",
        "a": "She has 8 career PPA Tour titles and won back-to-back MLP championships with the Dallas Flash at the 2024 Playoffs and the 2025 Mid-Season tournament."
      },
      {
        "q": "Did Tyra Black play tennis?",
        "a": "Yes. She won ITF Tour titles in singles and doubles; her father, Sylvester Black, played Davis Cup tennis for Jamaica, and her older sister, Tornado Alicia Black, is a professional tennis player."
      },
      {
        "q": "Which MLP team does Tyra Black play for?",
        "a": "She plays for the Columbus Sliders after a June 2026 trade from the Dallas Flash. Dallas had retained her as a 2026 keeper, and she won back-to-back MLP championships with the team."
      },
      {
        "q": "How is Tyra Black ranked?",
        "a": "She is No. 4 in the women's composite World Pickleball Ranking in the November 25, 2026 snapshot, with 11,287.5 points. She is No. 3 in PPA women's doubles points and has a DUPR doubles rating of 6.403."
      }
    ],
    "vi": [
      {
        "q": "Vì sao Tyra Black được gọi là \"Hurricane\"?",
        "a": "\"Hurricane\" là biệt danh lâu năm của cô. Chị gái cô, tay vợt quần vợt chuyên nghiệp Tornado Alicia Black, có biệt danh cùng chủ đề bão."
      },
      {
        "q": "Thành tích pickleball nổi bật nhất của Tyra Black là gì?",
        "a": "Cô có 8 danh hiệu PPA Tour trong sự nghiệp và cùng Dallas Flash liên tiếp vô địch MLP tại 2024 Playoffs và giải 2025 Mid-Season."
      },
      {
        "q": "Tyra Black từng chơi quần vợt không?",
        "a": "Có. Cô từng giành danh hiệu ITF Tour ở nội dung đơn và đôi; cha cô, Sylvester Black, từng thi đấu Davis Cup cho Jamaica, còn chị gái Tornado Alicia Black là tay vợt quần vợt chuyên nghiệp."
      },
      {
        "q": "Tyra Black thi đấu cho đội MLP nào?",
        "a": "Cô thi đấu cho Columbus Sliders sau vụ chuyển nhượng từ Dallas Flash vào tháng 6 năm 2026. Dallas Flash từng giữ cô lại cho mùa giải 2026, và cô đã cùng đội giành các chức vô địch MLP liên tiếp."
      },
      {
        "q": "Tyra Black đang có thứ hạng như thế nào?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, cô xếp hạng 4 trên bảng World Pickleball Ranking tổng hợp nữ với 11,287.5 điểm. Cô đứng hạng 3 về điểm PPA ở nội dung đôi nữ và có chỉ số DUPR đôi là 6.403."
      }
    ]
  },
  "newsSlugToken": "tyra-hurricane-black",
  "newsTitleToken": "Tyra Black"
};

export const KATE_FAHEY: PlayerProfile = {
  "slug": "kate-fahey",
  "name": "Kate Fahey",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 7,
  "wprPoints": "8,835",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.257",
    "doubles": "6.224",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "PPA singles points rank",
        "vi": "Thứ hạng điểm đơn PPA"
      },
      "value": {
        "en": "No. 1",
        "vi": "Số 1"
      },
      "sub": {
        "en": "17,200 points",
        "vi": "17.200 điểm"
      }
    },
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "9",
        "vi": "9"
      },
      "sub": {
        "en": "8 in singles",
        "vi": "8 ở nội dung đơn"
      }
    }
  ],
  "turnedPro": 2023,
  "heightCm": 172,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Fair Haven, New Jersey",
    "vi": "Fair Haven, New Jersey"
  },
  "heroImage": "/images/players/kate-fahey-hero.webp",
  "heroImage768": "/images/players/kate-fahey-hero-768.webp",
  "heroAlt": {
    "en": "Kate Fahey hits a two-handed backhand in a white top, with the ball in frame against a dark backdrop.",
    "vi": "Kate Fahey đánh trái tay bằng hai tay trong chiếc áo trắng, với bóng xuất hiện trong khung hình trên nền tối."
  },
  "meta": {
    "en": {
      "title": "Kate Fahey - Profile, Rankings, Titles and News",
      "description": "Kate Fahey is a United States pickleball professional with 9 PPA Tour titles and the No. 1 spot in PPA singles points."
    },
    "vi": {
      "title": "Kate Fahey - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Kate Fahey là tay vợt pickleball chuyên nghiệp Hoa Kỳ với 9 danh hiệu PPA Tour và vị trí dẫn đầu bảng điểm đơn PPA."
    }
  },
  "bio": {
    "en": [
      "Kate Fahey is a United States professional pickleball player on the PPA Tour who turned pro in 2023. In the November 25, 2026 snapshot, she is No. 7 in the composite women's World Pickleball Ranking with 8,835 points. She leads PPA singles points with 17,200, while her DUPR ratings are 6.257 in singles, No. 2 on the singles table, and 6.224 in doubles.",
      "At the University of Michigan, Fahey was a three-time All-American, two-time Big Ten Player of the Year and the winningest tennis player in program history. She reached No. 492 in professional tennis doubles and No. 505 in singles before wrist injuries ended her tennis career. A coworker's invitation to a local tournament introduced her to pickleball in the summer of 2023 while she worked at American Express; she left the job in June 2024 to play full-time. Her first PPA title came against Kaitlyn Christian at the Picklr Utah Open in 2024. In October 2026, she won women's singles and mixed doubles gold at the PPA Virginia Beach Open, partnering Eric Oncins for her first PPA doubles title. She followed with women's singles silver behind Anna Leigh Waters at the 2026 Opendoor Pickleball World Championships in November 2026.",
      "Based in Fair Haven, New Jersey, Fahey plays right-handed and is listed at 172 cm. She also represents the St. Louis Shock in MLP, having been drafted 42nd overall in the 2024 MLP Premier draft. She continues on the PPA Tour with 9 career titles, 8 of them in singles, and a first mixed doubles title now part of her record."
    ],
    "vi": [
      "Kate Fahey là tay vợt pickleball chuyên nghiệp Hoa Kỳ thi đấu tại PPA Tour, chuyển sang chuyên nghiệp vào năm 2023. Theo số liệu ghi nhận ngày 25 tháng 11 năm 2026, cô đứng thứ 7 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nữ với 8.835 điểm. Cô dẫn đầu bảng điểm đơn PPA với 17.200 điểm; chỉ số DUPR của cô là 6.257 ở nội dung đơn, đứng thứ 2 trên bảng xếp hạng đơn, và 6.224 ở nội dung đôi.",
      "Tại University of Michigan, Fahey ba lần được vinh danh All-American, hai lần nhận danh hiệu Big Ten Player of the Year và là tay vợt giành nhiều chiến thắng nhất trong lịch sử chương trình quần vợt của trường. Cô từng đạt thứ hạng cao nhất là vị trí 492 ở nội dung đôi và 505 ở nội dung đơn trong quần vợt chuyên nghiệp trước khi chấn thương cổ tay khiến cô phải kết thúc sự nghiệp quần vợt. Lời mời tham dự một giải đấu địa phương từ đồng nghiệp đã đưa cô đến với pickleball vào mùa hè năm 2023, khi cô đang làm việc tại American Express; cô nghỉ việc vào tháng 6 năm 2024 để thi đấu toàn thời gian. Danh hiệu PPA đầu tiên của cô đến tại Picklr Utah Open năm 2024, sau chiến thắng trước Kaitlyn Christian. Vào tháng 10 năm 2026, cô giành huy chương vàng đơn nữ và đôi nam nữ tại PPA Virginia Beach Open, sát cánh cùng Eric Oncins để đoạt danh hiệu đôi PPA đầu tiên. Sau đó, cô giành huy chương bạc đơn nữ sau Anna Leigh Waters tại 2026 Opendoor Pickleball World Championships vào tháng 11 năm 2026.",
      "Fahey hiện sống tại Fair Haven, New Jersey, thuận tay phải và có chiều cao được công bố là 172 cm. Cô cũng thi đấu cho St. Louis Shock tại MLP, sau khi được đội chọn ở lượt chọn thứ 42 của kỳ tuyển chọn cầu thủ MLP Premier năm 2024. Cô tiếp tục thi đấu tại PPA Tour với 9 danh hiệu trong sự nghiệp, gồm 8 danh hiệu đơn và danh hiệu đôi nam nữ đầu tiên vừa được bổ sung vào thành tích."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Double gold at the PPA Virginia Beach Open",
        "vi": "Hai huy chương vàng tại PPA Virginia Beach Open"
      },
      "detail": {
        "en": "Won women's singles by beating Helena Jansen Fink 11-1, 11-9, and claimed her first PPA doubles title in mixed doubles with Eric Oncins after recovering from 8-2 down in the deciding game against Catherine Parenteau and Riley Newman.",
        "vi": "Giành huy chương vàng đơn nữ sau khi thắng Helena Jansen Fink 11-1, 11-9, đồng thời đoạt danh hiệu đôi PPA đầu tiên ở nội dung đôi nam nữ cùng Eric Oncins, lội ngược dòng từ thế bị dẫn 8-2 trong ván quyết định trước Catherine Parenteau và Riley Newman."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Women's singles silver at the 2026 Opendoor Pickleball World Championships",
        "vi": "Huy chương bạc đơn nữ tại 2026 Opendoor Pickleball World Championships"
      },
      "detail": {
        "en": "Finished runner-up to Anna Leigh Waters in women's singles in November 2026.",
        "vi": "Giành huy chương bạc đơn nữ sau khi thua Anna Leigh Waters ở chung kết vào tháng 11 năm 2026."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "First PPA Tour title at the Picklr Utah Open",
        "vi": "Danh hiệu PPA Tour đầu tiên tại Picklr Utah Open"
      },
      "detail": {
        "en": "Beat Kaitlyn Christian in the women's singles final to win her first PPA title.",
        "vi": "Đánh bại Kaitlyn Christian trong trận chung kết đơn nữ để giành danh hiệu PPA đầu tiên."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Selected by the St. Louis Shock",
        "vi": "Được St. Louis Shock lựa chọn"
      },
      "detail": {
        "en": "Was drafted 42nd overall by the St. Louis Shock in the MLP Premier draft.",
        "vi": "Được St. Louis Shock chọn ở lượt chọn thứ 42 của kỳ tuyển chọn cầu thủ MLP Premier."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Turned professional in pickleball",
        "vi": "Chuyển sang thi đấu pickleball chuyên nghiệp"
      },
      "detail": {
        "en": "Was introduced to pickleball in the summer of 2023 while working at American Express and turned pro that year.",
        "vi": "Biết đến pickleball vào mùa hè năm 2023 khi đang làm việc tại American Express và chuyển sang chuyên nghiệp trong cùng năm."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What did Kate Fahey do before pickleball?",
        "a": "She played college tennis at the University of Michigan and professional tennis, reaching No. 492 in doubles and No. 505 in singles. She then worked at American Express and turned professional in pickleball in 2023."
      },
      {
        "q": "What is Kate Fahey's best discipline?",
        "a": "Singles: she is No. 1 in PPA singles points with 17,200, and 8 of her 9 career PPA Tour titles are in singles."
      },
      {
        "q": "Has Kate Fahey won a doubles title?",
        "a": "Yes. She won her first PPA doubles title in mixed doubles with Eric Oncins at the 2026 PPA Virginia Beach Open, where she also won women's singles gold."
      },
      {
        "q": "Which MLP team does Kate Fahey play for?",
        "a": "She plays for the St. Louis Shock, who selected her 42nd overall in the 2024 MLP Premier draft."
      },
      {
        "q": "How is Kate Fahey ranked?",
        "a": "In the November 25, 2026 snapshot, she is No. 7 in the composite women's World Pickleball Ranking with 8,835 points. Her DUPR ratings are 6.257 in singles, No. 2 on the singles table, and 6.224 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Kate Fahey làm gì trước khi đến với pickleball?",
        "a": "Cô thi đấu quần vợt đại học tại University of Michigan rồi thi đấu quần vợt chuyên nghiệp, đạt thứ hạng cao nhất là vị trí 492 ở nội dung đôi và 505 ở nội dung đơn. Sau đó, cô làm việc tại American Express và chuyển sang thi đấu pickleball chuyên nghiệp vào năm 2023."
      },
      {
        "q": "Nội dung sở trường của Kate Fahey là gì?",
        "a": "Nội dung đơn: cô đứng thứ 1 trên bảng điểm đơn PPA với 17,200 điểm, và 8 trong tổng số 9 danh hiệu PPA Tour trong sự nghiệp của cô thuộc nội dung đơn."
      },
      {
        "q": "Kate Fahey đã giành danh hiệu đôi nào chưa?",
        "a": "Có. Cô giành danh hiệu đôi PPA đầu tiên ở nội dung đôi nam nữ cùng Eric Oncins tại PPA Virginia Beach Open năm 2026, nơi cô cũng đoạt huy chương vàng đơn nữ."
      },
      {
        "q": "Kate Fahey thi đấu cho đội nào tại MLP?",
        "a": "Cô thi đấu cho St. Louis Shock, đội đã chọn cô ở lượt chọn thứ 42 trong toàn bộ kỳ tuyển chọn MLP Premier năm 2024."
      },
      {
        "q": "Kate Fahey đang có thứ hạng như thế nào?",
        "a": "Theo số liệu ghi nhận ngày 25 tháng 11 năm 2026, cô đứng thứ 7 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nữ với 8,835 điểm. Chỉ số DUPR của cô là 6.257 ở nội dung đơn, đứng thứ 2 trên bảng xếp hạng đơn, và 6.224 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "kate-fahey",
  "newsTitleToken": "Kate Fahey"
};

export const ERIC_ONCINS: PlayerProfile = {
  "slug": "eric-oncins",
  "name": "Eric Oncins",
  "hasVi": true,
  "country": {
    "en": "Brazil",
    "vi": "Brazil"
  },
  "countryCode": "br",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 9,
  "wprPoints": "6,318.75",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.241",
    "doubles": "6.653",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "2",
        "vi": "2"
      }
    }
  ],
  "turnedPro": 2024,
  "heightCm": 187,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Boca Raton, Florida",
    "vi": "Boca Raton, Florida"
  },
  "heroImage": "/images/players/eric-oncins-hero.webp",
  "heroImage768": "/images/players/eric-oncins-hero-768.webp",
  "heroAlt": {
    "en": "Eric Oncins celebrates with a fist pump in a grey shirt, white shorts and white cap, holding a paddle in his right hand with a PPA backdrop behind him.",
    "vi": "Eric Oncins vung nắm tay ăn mừng, mặc áo xám, quần đùi trắng và đội mũ trắng, cầm vợt bằng tay phải trước phông nền PPA."
  },
  "meta": {
    "en": {
      "title": "Eric Oncins - Profile, Rankings, Titles and News",
      "description": "Eric Oncins is a Brazilian pro ranked No. 9 in the men's WPR snapshot of November 25, 2026, and a PPA Tour mixed doubles champion."
    },
    "vi": {
      "title": "Eric Oncins - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Eric Oncins là tay vợt pickleball chuyên nghiệp người Brazil, hạng 9 WPR nam theo dữ liệu ngày 25 tháng 11 năm 2026 và là nhà vô địch đôi nam nữ PPA Tour."
    }
  },
  "bio": {
    "en": [
      "Eric Oncins is a Brazilian professional pickleball player on the PPA Tour. The 187 cm right-hander is No. 9 in the men's composite World Pickleball Ranking, with 6,318.75 points in the November 25, 2026 snapshot. His DUPR ratings are 6.241 in singles and 6.653 in doubles.",
      "He turned professional in 2024 and won Major League Pickleball's Most Improved Player award that year. Back-to-back PPA Tour Asia men's doubles golds in Malaysia and Vietnam followed in 2025. Both of his career PPA Tour titles came in mixed doubles in 2026: the Sacramento Open with Tyra Black and the PPA Virginia Beach Open with Kate Fahey.",
      "Born in Brazil and raised in Sao Paulo, Oncins played college tennis at Florida Gulf Coast University on a scholarship. His father, Jaime Oncins, is a former professional tennis player, and Simone Jardim became his mentor after he returned to pickleball. Now based in Boca Raton, Florida, he uses the Engage X2. His career continues on the PPA Tour and with the Texas Ranchers in MLP, following his time with the Miami Pickleball Club."
    ],
    "vi": [
      "Eric Oncins là tay vợt pickleball chuyên nghiệp người Brazil thi đấu trên PPA Tour. Anh cao 187 cm, thuận tay phải và đứng hạng 9 trên bảng xếp hạng World Pickleball Ranking tổng hợp dành cho nam, với 6,318.75 điểm theo dữ liệu ngày 25 tháng 11 năm 2026. Chỉ số DUPR của anh là 6.241 ở nội dung đơn và 6.653 ở nội dung đôi.",
      "Anh chuyển sang thi đấu chuyên nghiệp năm 2024 và giành giải Tay vợt tiến bộ nhất của Major League Pickleball trong cùng năm. Năm 2025, anh liên tiếp giành huy chương vàng đôi nam tại các chặng PPA Tour Asia ở Malaysia và Việt Nam. Cả hai danh hiệu PPA Tour trong sự nghiệp của anh đều thuộc nội dung đôi nam nữ năm 2026: Sacramento Open cùng Tyra Black và PPA Virginia Beach Open cùng Kate Fahey.",
      "Sinh ra tại Brazil và lớn lên ở Sao Paulo, Oncins từng chơi quần vợt cho Florida Gulf Coast University với học bổng quần vợt. Cha anh, Jaime Oncins, là cựu tay vợt quần vợt chuyên nghiệp; Simone Jardim trở thành người dìu dắt anh sau khi anh quay lại với pickleball. Hiện sống tại Boca Raton, Florida, anh sử dụng vợt Engage X2. Anh tiếp tục thi đấu trên PPA Tour và khoác áo Texas Ranchers tại MLP, sau thời gian chơi cho Miami Pickleball Club."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "PPA Virginia Beach Open mixed doubles title",
        "vi": "Vô địch đôi nam nữ PPA Virginia Beach Open"
      },
      "detail": {
        "en": "Won the mixed doubles title with Kate Fahey, beating Catherine Parenteau and Riley Newman in the final.",
        "vi": "Giành danh hiệu đôi nam nữ cùng Kate Fahey, đánh bại Catherine Parenteau và Riley Newman trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Sacramento Open mixed doubles title",
        "vi": "Vô địch đôi nam nữ Sacramento Open"
      },
      "detail": {
        "en": "Won his first PPA Tour title in mixed doubles with Tyra Black.",
        "vi": "Giành danh hiệu PPA Tour đầu tiên ở nội dung đôi nam nữ cùng Tyra Black."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "PPA Tour Asia men's doubles golds",
        "vi": "Huy chương vàng đôi nam PPA Tour Asia"
      },
      "detail": {
        "en": "Won back-to-back men's doubles gold medals in Malaysia and Vietnam.",
        "vi": "Liên tiếp giành huy chương vàng đôi nam tại Malaysia và Việt Nam."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "MLP Most Improved Player award",
        "vi": "Giải Tay vợt tiến bộ nhất của MLP"
      },
      "detail": {
        "en": "Received Major League Pickleball's Most Improved Player award in the year he turned professional.",
        "vi": "Nhận giải Tay vợt tiến bộ nhất của Major League Pickleball trong năm chuyển sang thi đấu chuyên nghiệp."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Eric Oncins from?",
        "a": "He was born in Brazil and grew up in Sao Paulo; his father, Jaime Oncins, is a former professional tennis player. He is based in Boca Raton, Florida."
      },
      {
        "q": "What paddle does Eric Oncins use?",
        "a": "He uses the Engage X2 after signing with Engage Pickleball for 2026."
      },
      {
        "q": "What is Eric Oncins's biggest achievement?",
        "a": "He won PPA Tour mixed doubles titles at the Sacramento Open with Tyra Black and the PPA Virginia Beach Open with Kate Fahey in 2026. He also won back-to-back PPA Tour Asia men's doubles golds in Malaysia and Vietnam in 2025."
      },
      {
        "q": "Which MLP team does Eric Oncins play for?",
        "a": "He plays for the Texas Ranchers and previously represented the Miami Pickleball Club."
      },
      {
        "q": "How is Eric Oncins ranked?",
        "a": "He is No. 9 in the men's composite World Pickleball Ranking with 6,318.75 points in the November 25, 2026 snapshot. His DUPR ratings are 6.653 in doubles and 6.241 in singles."
      }
    ],
    "vi": [
      {
        "q": "Eric Oncins đến từ đâu?",
        "a": "Anh sinh ra tại Brazil và lớn lên ở Sao Paulo; cha anh, Jaime Oncins, là cựu tay vợt quần vợt chuyên nghiệp. Anh hiện sống tại Boca Raton, Florida."
      },
      {
        "q": "Eric Oncins sử dụng vợt gì?",
        "a": "Anh sử dụng vợt Engage X2 sau khi ký hợp đồng với Engage Pickleball cho năm 2026."
      },
      {
        "q": "Thành tích nổi bật nhất của Eric Oncins là gì?",
        "a": "Anh giành danh hiệu đôi nam nữ PPA Tour tại Sacramento Open cùng Tyra Black và PPA Virginia Beach Open cùng Kate Fahey năm 2026. Anh cũng liên tiếp giành huy chương vàng đôi nam PPA Tour Asia tại Malaysia và Việt Nam năm 2025."
      },
      {
        "q": "Eric Oncins đang thi đấu cho đội MLP nào?",
        "a": "Anh thi đấu cho Texas Ranchers và trước đó từng khoác áo Miami Pickleball Club."
      },
      {
        "q": "Eric Oncins có thứ hạng như thế nào?",
        "a": "Anh đứng hạng 9 trên bảng xếp hạng World Pickleball Ranking tổng hợp dành cho nam, với 6,318.75 điểm theo dữ liệu ngày 25 tháng 11 năm 2026. Chỉ số DUPR của anh là 6.653 ở nội dung đôi và 6.241 ở nội dung đơn."
      }
    ]
  },
  "newsSlugToken": "eric-oncins",
  "newsTitleToken": "Eric Oncins"
};

export const MARI_HUMBERG: PlayerProfile = {
  "slug": "mari-humberg",
  "name": "Mari Humberg",
  "hasVi": true,
  "country": {
    "en": "Brazil",
    "vi": "Brazil"
  },
  "countryCode": "br",
  "tourLabel": "PPA Tour / APP Tour / MLP",
  "wprRank": 19,
  "wprPoints": "3,197",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.378",
    "doubles": "6.048",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "MLP Mid-Season title",
        "vi": "Danh hiệu MLP Mid-Season"
      },
      "value": {
        "en": "2024",
        "vi": "2024"
      },
      "sub": {
        "en": "With the New Jersey 5s",
        "vi": "Cùng New Jersey 5s"
      }
    }
  ],
  "turnedPro": 2023,
  "heightCm": 172,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Boynton Beach, Florida",
    "vi": "Boynton Beach, Florida"
  },
  "heroImage": "/images/players/mari-humberg-hero.webp",
  "heroImage768": "/images/players/mari-humberg-hero-768.webp",
  "heroAlt": {
    "en": "Mari Humberg plays a two-handed backhand at the net in a grey sleeveless top, black skirt and black cap with an R logo, with the ball visible against a blue backdrop.",
    "vi": "Mari Humberg thực hiện cú trái tay hai tay sát lưới, mặc áo xám không tay, váy đen và đội mũ đen có logo chữ R, với quả bóng trong khung hình trên nền xanh dương."
  },
  "meta": {
    "en": {
      "title": "Mari Humberg - Profile, Rankings, Titles and News",
      "description": "Mari Humberg is a Brazilian pickleball player ranked #19 in the women's WPR, with 3,197 points in the November 25, 2026 snapshot."
    },
    "vi": {
      "title": "Mari Humberg - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Mari Humberg là tay vợt pickleball người Brazil, xếp hạng 19 WPR nữ với 3,197 điểm theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Mari Humberg, whose full name is Mariana Humberg, is a Brazilian professional pickleball player based in Boynton Beach, Florida. The right-handed player stands 172 cm tall and competes on the PPA Tour and APP Tour. In the women's composite World Pickleball Ranking (WPR) snapshot dated November 25, 2026, she is ranked #19 with 3,197 points. DUPR lists her as Mariana Humberg, with ratings of 5.378 in singles and 6.048 in doubles.",
      "She picked up pickleball in late August 2022 and played her first professional tournament in December 2022, just four months later, while still working full-time. She turned pro in 2023, balanced a full professional schedule with her job, and committed to pickleball full-time in 2024. She won the 2024 MLP Mid-Season tournament with the New Jersey 5s. Her agency's February 2026 media kit lists 1 silver and 4 bronze medals on the PPA Tour, and 1 gold, 5 silver and 4 bronze on the APP Tour.",
      "Born in Sao Paulo, Brazil, Humberg played college tennis on a full scholarship at Winthrop University and the University of Louisville, recording over 100 collegiate wins. She earned an economics degree in 2018 and a Master's in Business Analytics in 2020, and rose to VP of Ad Operations at ElToro.com before focusing fully on pickleball. She speaks Portuguese, Spanish and English. Alongside continued tour competition, she runs clinics and creates Portuguese-language content to help grow pickleball in Brazil."
    ],
    "vi": [
      "Mari Humberg, tên đầy đủ là Mariana Humberg, là tay vợt pickleball chuyên nghiệp người Brazil, hiện sinh sống tại Boynton Beach, Florida. Cô thuận tay phải, cao 172 cm và thi đấu trên PPA Tour cùng APP Tour. Theo dữ liệu World Pickleball Ranking (WPR) tổng hợp dành cho nữ được ghi nhận ngày 25 tháng 11 năm 2026, cô xếp hạng 19 với 3,197 điểm. DUPR ghi tên cô là Mariana Humberg, với điểm đánh đơn 5.378 và đánh đôi 6.048.",
      "Cô bắt đầu chơi pickleball vào cuối tháng 8 năm 2022 và dự giải chuyên nghiệp đầu tiên vào tháng 12 năm 2022, chỉ bốn tháng sau, khi vẫn làm việc toàn thời gian. Cô chuyển sang chuyên nghiệp năm 2023, vừa theo trọn lịch thi đấu chuyên nghiệp vừa duy trì công việc, rồi tập trung hoàn toàn vào pickleball năm 2024. Cô cùng New Jersey 5s vô địch giải MLP Mid-Season năm 2024. Hồ sơ truyền thông tháng 2 năm 2026 của đơn vị đại diện ghi nhận cô có 1 huy chương bạc và 4 huy chương đồng tại PPA Tour, cùng 1 huy chương vàng, 5 huy chương bạc và 4 huy chương đồng tại APP Tour.",
      "Sinh ra tại Sao Paulo, Brazil, Humberg từng chơi quần vợt đại học theo diện học bổng toàn phần tại Winthrop University và University of Louisville, giành hơn 100 trận thắng ở cấp đại học. Cô tốt nghiệp ngành kinh tế năm 2018, nhận bằng thạc sĩ ngành phân tích kinh doanh năm 2020 và từng vươn lên vị trí phó chủ tịch phụ trách vận hành quảng cáo tại ElToro.com trước khi tập trung hoàn toàn vào pickleball. Cô nói tiếng Bồ Đào Nha, tiếng Tây Ban Nha và tiếng Anh. Song song với việc tiếp tục thi đấu, cô tổ chức các buổi hướng dẫn và làm nội dung bằng tiếng Bồ Đào Nha để góp phần phát triển pickleball tại Brazil."
    ]
  },
  "titles": [
    {
      "year": 2024,
      "title": {
        "en": "MLP Mid-Season title with the New Jersey 5s",
        "vi": "Vô địch MLP Mid-Season cùng New Jersey 5s"
      },
      "detail": {
        "en": "Won the 2024 MLP Mid-Season tournament with the New Jersey 5s alongside Anna Leigh Waters, Will Howells and Zane Navratil.",
        "vi": "Vô địch giải MLP Mid-Season năm 2024 cùng New Jersey 5s, trong đội hình có Anna Leigh Waters, Will Howells và Zane Navratil."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Full-time focus on pickleball",
        "vi": "Toàn tâm với pickleball chuyên nghiệp"
      },
      "detail": {
        "en": "Made professional pickleball her full-time focus after rising to VP of Ad Operations at advertising-technology company ElToro.com.",
        "vi": "Tập trung hoàn toàn vào pickleball chuyên nghiệp sau khi vươn lên vị trí phó chủ tịch phụ trách vận hành quảng cáo tại công ty công nghệ quảng cáo ElToro.com."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Turned professional",
        "vi": "Chuyển sang thi đấu chuyên nghiệp"
      },
      "detail": {
        "en": "Turned pro in 2023 while balancing a full professional tournament schedule with a full-time job.",
        "vi": "Chuyển sang chuyên nghiệp năm 2023, vừa theo trọn lịch thi đấu chuyên nghiệp vừa làm việc toàn thời gian."
      }
    },
    {
      "year": 2022,
      "title": {
        "en": "First professional tournament",
        "vi": "Giải chuyên nghiệp đầu tiên"
      },
      "detail": {
        "en": "Started playing in late August 2022 and entered her first professional tournament in December 2022, four months later, while still working full-time.",
        "vi": "Bắt đầu chơi vào cuối tháng 8 năm 2022 và dự giải chuyên nghiệp đầu tiên vào tháng 12 năm 2022, bốn tháng sau, khi vẫn làm việc toàn thời gian."
      }
    },
    {
      "year": 2020,
      "title": {
        "en": "Master's in Business Analytics",
        "vi": "Bằng thạc sĩ ngành phân tích kinh doanh"
      },
      "detail": {
        "en": "Earned a Master's in Business Analytics at the University of Louisville after completing an economics degree there in 2018.",
        "vi": "Nhận bằng thạc sĩ ngành phân tích kinh doanh tại University of Louisville sau khi tốt nghiệp ngành kinh tế tại đây năm 2018."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Mari Humberg from?",
        "a": "She was born in Sao Paulo, Brazil, moved between Brazil and the United States while growing up, and is based in Boynton Beach, Florida. She speaks Portuguese, Spanish and English."
      },
      {
        "q": "How fast did Mari Humberg reach the pro level?",
        "a": "She started playing pickleball in late August 2022 and entered her first professional tournament in December 2022, just four months later. She was still working full-time in advertising technology."
      },
      {
        "q": "What did Mari Humberg do before pickleball?",
        "a": "She played college tennis at Winthrop University and the University of Louisville on a full scholarship, with over 100 collegiate wins. She also built a career at advertising-technology company ElToro.com, rising to VP of Ad Operations."
      },
      {
        "q": "Which MLP team does Mari Humberg play for?",
        "a": "She plays for the New Jersey 5s at Premier Level, the team with which she won the 2024 MLP Mid-Season tournament."
      },
      {
        "q": "How is Mari Humberg ranked?",
        "a": "She is ranked No. 19 in the women's composite World Pickleball Ranking, with 3,197 points in the November 25, 2026 snapshot. Her DUPR ratings are 6.048 in doubles and 5.378 in singles, listed under Mariana Humberg."
      }
    ],
    "vi": [
      {
        "q": "Mari Humberg đến từ đâu?",
        "a": "Cô sinh ra tại Sao Paulo, Brazil, từng chuyển nơi ở qua lại giữa Brazil và Hoa Kỳ trong quá trình lớn lên và hiện sinh sống tại Boynton Beach, Florida. Cô nói tiếng Bồ Đào Nha, tiếng Tây Ban Nha và tiếng Anh."
      },
      {
        "q": "Mari Humberg mất bao lâu để thi đấu ở cấp độ chuyên nghiệp?",
        "a": "Cô bắt đầu chơi pickleball vào cuối tháng 8 năm 2022 và dự giải chuyên nghiệp đầu tiên vào tháng 12 năm 2022, chỉ bốn tháng sau. Khi đó, cô vẫn làm việc toàn thời gian trong lĩnh vực công nghệ quảng cáo."
      },
      {
        "q": "Trước khi chơi pickleball, Mari Humberg làm gì?",
        "a": "Cô chơi quần vợt đại học tại Winthrop University và University of Louisville theo diện học bổng toàn phần, giành hơn 100 trận thắng ở cấp đại học. Cô còn phát triển sự nghiệp tại công ty công nghệ quảng cáo ElToro.com, vươn lên vị trí phó chủ tịch phụ trách vận hành quảng cáo."
      },
      {
        "q": "Mari Humberg thi đấu cho đội nào tại MLP?",
        "a": "Cô thi đấu cho New Jersey 5s ở Premier Level và cùng đội vô địch giải MLP Mid-Season năm 2024."
      },
      {
        "q": "Mari Humberg hiện xếp hạng thế nào?",
        "a": "Cô xếp hạng 19 trên bảng xếp hạng tổng hợp nữ World Pickleball Ranking, với 3,197 điểm theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026. DUPR ghi tên cô là Mariana Humberg, với điểm đánh đôi 6.048 và đánh đơn 5.378."
      }
    ]
  },
  "newsSlugToken": "mari-humberg",
  "newsTitleToken": "Mari Humberg"
};

export const SOFIA_SEWING: PlayerProfile = {
  "slug": "sofia-sewing",
  "name": "Sofia Sewing",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "MLP / APP Tour",
  "wprRank": 19,
  "wprPoints": "3,375.625",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.885",
    "doubles": "6.174",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "First PPA Tour title",
        "vi": "Danh hiệu PPA Tour đầu tiên"
      },
      "value": {
        "en": "2026",
        "vi": "2026"
      },
      "sub": {
        "en": "Women's doubles, Virginia Beach Open",
        "vi": "Đôi nữ, Virginia Beach Open"
      }
    }
  ],
  "turnedPro": 2024,
  "heightCm": 170,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Coconut Creek, Florida",
    "vi": "Coconut Creek, Florida"
  },
  "heroImage": "/images/players/sofia-sewing-hero.webp",
  "heroImage768": "/images/players/sofia-sewing-hero-768.webp",
  "heroAlt": {
    "en": "Sofia Sewing is airborne, hitting a two-handed backhand in women's singles at the National Championships, wearing a lilac outfit and white visor, with no other player in frame.",
    "vi": "Sofia Sewing đang bật người đánh cú trái tay bằng hai tay ở nội dung đơn nữ tại National Championships, mặc trang phục màu tím tử đinh hương và đội mũ nửa đầu màu trắng; cô là vận động viên duy nhất trong khung hình."
  },
  "meta": {
    "en": {
      "title": "Sofia Sewing - Profile, Rankings, Titles and News",
      "description": "Sofia Sewing is ranked #19 on the WPR with 3,375.625 points in the Nov 25, 2026 snapshot; her DUPR ratings are 5.885 in singles and 6.174 in doubles."
    },
    "vi": {
      "title": "Sofia Sewing - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Sofia Sewing đứng hạng #19 trên WPR với 3,375.625 điểm theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026; chỉ số DUPR của cô là 5.885 ở nội dung đơn và 6.174 ở nội dung đôi."
    }
  },
  "bio": {
    "en": [
      "Sofia Sewing is a professional pickleball player from the United States who turned pro in 2024. She is ranked #19 on the WPR with 3,375.625 points in the Nov 25, 2026 snapshot, and her DUPR ratings are 5.885 in singles and 6.174 in doubles.",
      "A former University of Miami tennis standout, Sewing won her first APP Tour gold in women's singles at Daytona Beach in February 2025. She claimed her first PPA Tour gold in women's doubles at the Virginia Beach Open in October 2026, then earned women's doubles silver with Catherine Parenteau at the 2026 World Championships, losing the final to Anna Bright and Anna Leigh Waters.",
      "Sewing is 170 cm tall, right-handed and based in Coconut Creek, Florida. Her tennis background, athleticism and powerful groundstrokes are part of her game; after signing a UPA contract and being drafted by the Palm Beach Royals for 2026, she is set to join the PPA Tour officially on January 1, 2027."
    ],
    "vi": [
      "Sofia Sewing là vận động viên pickleball chuyên nghiệp người Hoa Kỳ, chuyển sang thi đấu chuyên nghiệp vào năm 2024. Cô đứng hạng #19 trên WPR với 3,375.625 điểm theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026; chỉ số DUPR của cô là 5.885 ở nội dung đơn và 6.174 ở nội dung đôi.",
      "Từng là tay vợt nổi bật của University of Miami, Sewing giành huy chương vàng APP Tour đầu tiên ở nội dung đơn nữ tại Daytona Beach vào tháng 2 năm 2025. Cô đoạt huy chương vàng PPA Tour đầu tiên ở nội dung đôi nữ tại Virginia Beach Open vào tháng 10 năm 2026, rồi cùng Catherine Parenteau giành huy chương bạc đôi nữ tại World Championships 2026, sau khi thua Anna Bright và Anna Leigh Waters ở chung kết.",
      "Sewing cao 170 cm, thuận tay phải và sống tại Coconut Creek, Florida. Nền tảng quần vợt, thể lực và những cú đánh cuối sân mạnh mẽ là một phần trong lối chơi của cô; sau khi ký hợp đồng UPA và được Palm Beach Royals tuyển chọn cho năm 2026, cô sẽ chính thức gia nhập PPA Tour vào ngày 1 tháng 1 năm 2027."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "World Championships women's doubles silver",
        "vi": "Huy chương bạc đôi nữ World Championships"
      },
      "detail": {
        "en": "Won silver in women's doubles with Catherine Parenteau at the 2026 World Championships, losing the final to Anna Bright and Anna Leigh Waters.",
        "vi": "Giành huy chương bạc đôi nữ cùng Catherine Parenteau tại World Championships 2026, sau khi thua Anna Bright và Anna Leigh Waters ở chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "First PPA Tour gold",
        "vi": "Huy chương vàng PPA Tour đầu tiên"
      },
      "detail": {
        "en": "Won her first PPA Tour gold in women's doubles at the Virginia Beach Open in October 2026.",
        "vi": "Giành huy chương vàng PPA Tour đầu tiên ở nội dung đôi nữ tại Virginia Beach Open vào tháng 10 năm 2026."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "First APP Tour gold",
        "vi": "Huy chương vàng APP Tour đầu tiên"
      },
      "detail": {
        "en": "Won her first APP Tour gold in women's singles at the APP Vlasic Classic in Daytona Beach in February 2025.",
        "vi": "Giành huy chương vàng APP Tour đầu tiên ở nội dung đơn nữ tại APP Vlasic Classic ở Daytona Beach vào tháng 2 năm 2025."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Palm Beach Royals draft",
        "vi": "Được Palm Beach Royals tuyển chọn"
      },
      "detail": {
        "en": "Signed a UPA contract, joined the MLP player pool and was drafted by the Palm Beach Royals for 2026, making her MLP debut that season.",
        "vi": "Ký hợp đồng UPA, gia nhập nhóm vận động viên MLP và được Palm Beach Royals tuyển chọn cho năm 2026; cô ra mắt MLP trong mùa giải đó."
      }
    },
    {
      "year": 2027,
      "title": {
        "en": "Officially joins the PPA Tour",
        "vi": "Chính thức gia nhập PPA Tour"
      },
      "detail": {
        "en": "Scheduled to officially join the PPA Tour on January 1, 2027.",
        "vi": "Dự kiến chính thức gia nhập PPA Tour vào ngày 1 tháng 1 năm 2027."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What did Sofia Sewing do before pickleball?",
        "a": "She was a standout tennis player at the University of Miami and turned pickleball pro in 2024. She won her first APP Tour gold in women's singles at Daytona Beach in February 2025."
      },
      {
        "q": "Which MLP team does Sofia Sewing play for?",
        "a": "She plays for the Palm Beach Royals. She signed a UPA contract ahead of the 2026 season, was drafted by the Royals and made her MLP debut in 2026."
      },
      {
        "q": "Has Sofia Sewing won a PPA Tour title?",
        "a": "Yes. Her first PPA Tour gold came in women's doubles at the 2026 Virginia Beach Open."
      },
      {
        "q": "What is Sofia Sewing's biggest result so far?",
        "a": "She won women's doubles silver at the 2026 World Championships with Catherine Parenteau, losing the final to Anna Bright and Anna Leigh Waters."
      },
      {
        "q": "How is Sofia Sewing ranked?",
        "a": "She is ranked #19 on the WPR with 3,375.625 points in the Nov 25, 2026 snapshot. Her DUPR ratings are 5.885 in singles and 6.174 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Sofia Sewing làm gì trước khi chơi pickleball?",
        "a": "Cô là tay vợt nổi bật của University of Miami và chuyển sang thi đấu pickleball chuyên nghiệp vào năm 2024. Cô giành huy chương vàng APP Tour đầu tiên ở nội dung đơn nữ tại Daytona Beach vào tháng 2 năm 2025."
      },
      {
        "q": "Sofia Sewing thi đấu cho đội MLP nào?",
        "a": "Cô thi đấu cho Palm Beach Royals. Cô ký hợp đồng UPA trước mùa giải 2026, được Royals tuyển chọn và ra mắt MLP vào năm 2026."
      },
      {
        "q": "Sofia Sewing đã giành danh hiệu PPA Tour chưa?",
        "a": "Rồi. Huy chương vàng PPA Tour đầu tiên của cô là ở nội dung đôi nữ tại Virginia Beach Open 2026."
      },
      {
        "q": "Thành tích lớn nhất của Sofia Sewing đến nay là gì?",
        "a": "Cô giành huy chương bạc đôi nữ tại World Championships 2026 cùng Catherine Parenteau, sau khi thua Anna Bright và Anna Leigh Waters ở chung kết."
      },
      {
        "q": "Sofia Sewing được xếp hạng như thế nào?",
        "a": "Cô đứng hạng #19 trên WPR với 3,375.625 điểm theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026. Chỉ số DUPR của cô là 5.885 ở nội dung đơn và 6.174 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "sofia-sewing",
  "newsTitleToken": "Sofia Sewing"
};

export const ROSCOE_BELLAMY: PlayerProfile = {
  "slug": "roscoe-bellamy",
  "name": "Roscoe Bellamy",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 20,
  "wprPoints": "2,952.5",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.464",
    "doubles": "6.331",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "2",
        "vi": "2"
      },
      "sub": {
        "en": "Both in men's singles",
        "vi": "Đều ở nội dung đơn nam"
      }
    }
  ],
  "turnedPro": 2023,
  "heightCm": 195,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Bell Canyon, California",
    "vi": "Bell Canyon, California"
  },
  "heroImage": "/images/players/roscoe-bellamy-hero.webp",
  "heroImage768": "/images/players/roscoe-bellamy-hero-768.webp",
  "heroAlt": {
    "en": "A solo waist-up studio portrait of Roscoe Bellamy wearing a navy shirt against a dark blue backdrop.",
    "vi": "Roscoe Bellamy xuất hiện một mình trong ảnh chân dung từ thắt lưng trở lên chụp trong phòng chụp, mặc áo xanh hải quân trước phông nền xanh lam đậm."
  },
  "meta": {
    "en": {
      "title": "Roscoe Bellamy - Profile, Rankings, Titles and News",
      "description": "Roscoe Bellamy is a pro pickleball player from the United States with PPA Tour singles titles at the Veolia Lakeland Open and Veolia Chicago Cup."
    },
    "vi": {
      "title": "Roscoe Bellamy - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Roscoe Bellamy là tay vợt pickleball chuyên nghiệp của Hoa Kỳ, từng vô địch nội dung đơn tại Veolia Lakeland Open và Veolia Chicago Cup thuộc PPA Tour."
    }
  },
  "bio": {
    "en": [
      "Roscoe Bellamy is a professional pickleball player from the United States who turned pro in 2023. In the November 25, 2026 snapshot, he ranked No. 20 in the composite men's World Pickleball Ranking (WPR) with 2,952.5 points. His DUPR ratings are 6.464 in singles and 6.331 in doubles.",
      "A former No. 1-ranked junior tennis player in the United States, Bellamy played at UCLA and on the professional tennis tour. After hip surgeries, he switched to pickleball in early 2023 and won the Pickleball Slam on ESPN that March, beating Andre Agassi and Andy Roddick. His first PPA Tour title came in men's singles at the Veolia Lakeland Open in November 2025, where he defeated Hunter Johnson. He won his second at the Veolia Chicago Cup in October 2026, beating top seed Chris Haworth.",
      "Bellamy lives in Bell Canyon, California, is 195 cm tall and plays right-handed. He played for the Carolina Hogs in MLP in 2025 and reached the men's doubles final at the Veolia Atlanta Pickleball Championships with Connor Garnett in May 2026. He enters the next stage of his career with PPA Tour singles titles and a men's doubles final on his record."
    ],
    "vi": [
      "Roscoe Bellamy là tay vợt pickleball chuyên nghiệp của Hoa Kỳ, bắt đầu thi đấu chuyên nghiệp năm 2023. Trong dữ liệu chốt ngày 25 tháng 11 năm 2026, anh đứng thứ 20 trên bảng xếp hạng World Pickleball Ranking (WPR) tổng hợp dành cho nam với 2,952.5 điểm. Điểm DUPR của anh là 6.464 ở nội dung đơn và 6.331 ở nội dung đôi.",
      "Từng là tay vợt quần vợt trẻ số 1 Hoa Kỳ, Bellamy thi đấu cho UCLA và trên hệ thống quần vợt chuyên nghiệp. Sau các ca phẫu thuật hông, anh chuyển sang pickleball vào đầu năm 2023 và vô địch Pickleball Slam được phát sóng trên ESPN vào tháng 3 cùng năm, đánh bại Andre Agassi và Andy Roddick. Danh hiệu PPA Tour đầu tiên của anh đến ở nội dung đơn nam tại Veolia Lakeland Open vào tháng 11 năm 2025, khi anh vượt qua Hunter Johnson. Anh giành danh hiệu thứ hai tại Veolia Chicago Cup vào tháng 10 năm 2026 sau khi đánh bại hạt giống số 1 Chris Haworth.",
      "Bellamy sống tại Bell Canyon, California, cao 195 cm và thuận tay phải. Anh thi đấu cho Carolina Hogs tại MLP trong năm 2025 và cùng Connor Garnett vào chung kết đôi nam tại Veolia Atlanta Pickleball Championships vào tháng 5 năm 2026. Anh bước sang chặng đường tiếp theo với thành tích vô địch đơn nam và vào chung kết đôi nam tại PPA Tour."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Veolia Chicago Cup - Men's singles champion",
        "vi": "Veolia Chicago Cup - Vô địch đơn nam"
      },
      "detail": {
        "en": "On October 11, 2026, Bellamy beat top seed Chris Haworth 11-4, 11-5 in the men's singles final to win his second career PPA Tour title.",
        "vi": "Ngày 11 tháng 10 năm 2026, Bellamy đánh bại hạt giống số 1 Chris Haworth với tỷ số 11-4, 11-5 trong trận chung kết đơn nam để giành danh hiệu PPA Tour thứ hai trong sự nghiệp."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Veolia Lakeland Open - Men's singles champion",
        "vi": "Veolia Lakeland Open - Vô địch đơn nam"
      },
      "detail": {
        "en": "On November 23, 2025, Bellamy won his first PPA Tour title by defeating No. 2 seed Hunter Johnson 11-9, 5-11, 11-3 in the men's singles final.",
        "vi": "Ngày 23 tháng 11 năm 2025, Bellamy giành danh hiệu PPA Tour đầu tiên sau khi đánh bại hạt giống số 2 Hunter Johnson với tỷ số 11-9, 5-11, 11-3 trong trận chung kết đơn nam."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Pickleball Slam - Champion",
        "vi": "Pickleball Slam - Vô địch"
      },
      "detail": {
        "en": "In March 2023, Bellamy won the Pickleball Slam on ESPN, beating Andre Agassi and Andy Roddick.",
        "vi": "Tháng 3 năm 2023, Bellamy vô địch Pickleball Slam được phát sóng trên ESPN, đánh bại Andre Agassi và Andy Roddick."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Veolia Atlanta Pickleball Championships - Men's doubles finalist",
        "vi": "Veolia Atlanta Pickleball Championships - Vào chung kết đôi nam"
      },
      "detail": {
        "en": "On May 3, 2026, Bellamy and Connor Garnett lost the men's doubles final to Ben Johns and Gabriel Tardio.",
        "vi": "Ngày 3 tháng 5 năm 2026, Bellamy và Connor Garnett thua Ben Johns và Gabriel Tardio trong trận chung kết đôi nam."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Las Vegas Cup - Men's singles finalist",
        "vi": "Las Vegas Cup - Vào chung kết đơn nam"
      },
      "detail": {
        "en": "In October 2025, Bellamy reached the men's singles final, where he lost to Federico Staksrud.",
        "vi": "Tháng 10 năm 2025, Bellamy vào chung kết đơn nam và thua Federico Staksrud."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What did Roscoe Bellamy do before pickleball?",
        "a": "He was the No. 1-ranked junior tennis player in the United States and played at UCLA and on the professional tennis tour. After hip surgeries, he switched to pickleball in early 2023."
      },
      {
        "q": "When did Roscoe Bellamy win his first PPA Tour title?",
        "a": "He won his first PPA Tour title in November 2025 at the Veolia Lakeland Open, defeating Hunter Johnson 11-9, 5-11, 11-3 in the men's singles final."
      },
      {
        "q": "What is Roscoe Bellamy's most recent title?",
        "a": "His most recent title is the 2026 Veolia Chicago Cup men's singles title. He beat top seed Chris Haworth 11-4, 11-5 to win his second career PPA Tour title."
      },
      {
        "q": "How tall is Roscoe Bellamy?",
        "a": "He is 195 cm tall and plays right-handed."
      },
      {
        "q": "How is Roscoe Bellamy ranked?",
        "a": "In the November 25, 2026 snapshot, Bellamy ranked No. 20 in the composite men's World Pickleball Ranking with 2,952.5 points. His DUPR ratings are 6.464 in singles and 6.331 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Roscoe Bellamy làm gì trước khi chuyển sang pickleball?",
        "a": "Anh từng là tay vợt quần vợt trẻ số 1 Hoa Kỳ, thi đấu cho UCLA và trên hệ thống quần vợt chuyên nghiệp. Sau các ca phẫu thuật hông, anh chuyển sang pickleball vào đầu năm 2023."
      },
      {
        "q": "Roscoe Bellamy giành danh hiệu PPA Tour đầu tiên khi nào?",
        "a": "Anh giành danh hiệu PPA Tour đầu tiên vào tháng 11 năm 2025 tại Veolia Lakeland Open, đánh bại Hunter Johnson với tỷ số 11-9, 5-11, 11-3 trong trận chung kết đơn nam."
      },
      {
        "q": "Danh hiệu gần nhất của Roscoe Bellamy là gì?",
        "a": "Danh hiệu gần nhất của anh là chức vô địch đơn nam tại Veolia Chicago Cup năm 2026. Anh đánh bại hạt giống số 1 Chris Haworth với tỷ số 11-4, 11-5 để giành danh hiệu PPA Tour thứ hai trong sự nghiệp."
      },
      {
        "q": "Roscoe Bellamy cao bao nhiêu?",
        "a": "Anh cao 195 cm và thuận tay phải."
      },
      {
        "q": "Roscoe Bellamy có thứ hạng như thế nào?",
        "a": "Trong dữ liệu chốt ngày 25 tháng 11 năm 2026, Bellamy đứng thứ 20 trên bảng xếp hạng World Pickleball Ranking tổng hợp dành cho nam với 2,952.5 điểm. Điểm DUPR của anh là 6.464 ở nội dung đơn và 6.331 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "roscoe-bellamy",
  "newsTitleToken": "Roscoe Bellamy"
};

export const CHAO_YI_WANG: PlayerProfile = {
  "slug": "chao-yi-wang",
  "name": "Chao Yi Wang",
  "hasVi": true,
  "country": {
    "en": "Chinese Taipei",
    "vi": "Đài Bắc Trung Hoa"
  },
  "countryCode": "tw",
  "tourLabel": "PPA Tour / PPA Tour Asia / MLP",
  "wprRank": 14,
  "wprPoints": "4,303.75",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.559",
    "doubles": "5.823",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "PPA Tour Asia doubles titles",
        "vi": "Danh hiệu đôi PPA Tour Asia"
      },
      "value": {
        "en": "2",
        "vi": "2"
      },
      "sub": {
        "en": "Vietnam and Malaysia Cups 2025, with Alix Truong",
        "vi": "Vietnam Cup và Malaysia Cup năm 2025, cùng Alix Truong"
      }
    }
  ],
  "turnedPro": 2024,
  "heightCm": 170,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Gaithersburg, Maryland",
    "vi": "Gaithersburg, Maryland"
  },
  "heroImage": "/images/players/chao-yi-wang-hero.webp",
  "heroImage768": "/images/players/chao-yi-wang-hero-768.webp",
  "heroAlt": {
    "en": "Chao Yi Wang is alone at center court, holding the Shenzhen Open 2026 women's singles trophy and a plush mascot in front of the champions backdrop.",
    "vi": "Chao Yi Wang ở giữa sân một mình, cầm cúp vô địch đơn nữ Shenzhen Open 2026 và một linh vật nhồi bông trước phông nền dành cho các nhà vô địch."
  },
  "meta": {
    "en": {
      "title": "Chao Yi Wang - Profile, Rankings, Titles and News",
      "description": "Chao Yi Wang represents Chinese Taipei and is ranked No. 14 in the women's World Pickleball Ranking snapshot of November 25, 2026."
    },
    "vi": {
      "title": "Chao Yi Wang - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Chao Yi Wang đại diện Chinese Taipei và xếp hạng 14 trên bảng WPR nữ theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Chao Yi Wang competes as Zoey Wang and represents Chinese Taipei. The November 25, 2026 snapshot of the women's composite World Pickleball Ranking (WPR) places her at No. 14 with 4,303.75 points. Her DUPR ratings are 5.559 in singles and 5.823 in doubles.",
      "Wang turned professional in 2024, reaching her first PPA Tour final at the Milwaukee Open that year after beating Parris Todd in the women's singles semifinals. In 2025, she won the MLP Challenger title with the Las Vegas Night Owls, claimed back-to-back PPA Tour Asia women's doubles titles at the Vietnam Cup and Malaysia Cup with Alix Truong, and took women's singles silver at the Veolia Lakeland Open behind Anna Leigh Waters. She added the PPA Tour Asia Shenzhen Open women's singles title in 2026, beating Rika Fujiwara in the final.",
      "Based in Gaithersburg, Maryland, Wang is right-handed, stands 170 cm tall and is sponsored by JOOLA. Her PPA Tour singles finals and titles on PPA Tour Asia and in MLP provide the foundation for the next stage of her career."
    ],
    "vi": [
      "Chao Yi Wang thi đấu với tên Zoey Wang và đại diện Chinese Taipei. Theo dữ liệu ngày 25 tháng 11 năm 2026, cô đứng thứ 14 trên bảng World Pickleball Ranking (WPR) tổng hợp dành cho nữ với 4,303.75 điểm. Chỉ số DUPR của cô là 5.559 ở nội dung đơn và 5.823 ở nội dung đôi.",
      "Wang chuyển sang thi đấu chuyên nghiệp năm 2024 và lần đầu vào chung kết PPA Tour tại Milwaukee Open cùng năm, sau khi đánh bại Parris Todd ở bán kết đơn nữ. Năm 2025, cô vô địch MLP Challenger cùng Las Vegas Night Owls, giành liên tiếp các danh hiệu đôi nữ PPA Tour Asia tại Vietnam Cup và Malaysia Cup cùng Alix Truong, đồng thời đoạt huy chương bạc đơn nữ tại Veolia Lakeland Open sau khi thua Anna Leigh Waters ở chung kết. Năm 2026, cô giành danh hiệu đơn nữ PPA Tour Asia tại Shenzhen Open sau khi đánh bại Rika Fujiwara ở chung kết.",
      "Wang sinh sống tại Gaithersburg, Maryland, thuận tay phải, cao 170 cm và được JOOLA tài trợ. Những lần vào chung kết đơn nữ PPA Tour cùng các danh hiệu trên PPA Tour Asia và ở MLP tạo nền tảng cho chặng đường tiếp theo của cô."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Shenzhen Open women's singles champion",
        "vi": "Vô địch đơn nữ Shenzhen Open"
      },
      "detail": {
        "en": "Won the PPA Tour Asia women's singles title by defeating Rika Fujiwara in the final.",
        "vi": "Giành danh hiệu đơn nữ thuộc PPA Tour Asia sau khi đánh bại Rika Fujiwara ở chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "MLP Challenger champion",
        "vi": "Vô địch MLP Challenger"
      },
      "detail": {
        "en": "Won the title with the Las Vegas Night Owls at the DoorDash MLP Finals in New York City.",
        "vi": "Cùng Las Vegas Night Owls giành chức vô địch tại DoorDash MLP Finals ở New York City."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Back-to-back PPA Tour Asia women's doubles titles",
        "vi": "Liên tiếp vô địch đôi nữ PPA Tour Asia"
      },
      "detail": {
        "en": "Partnered Alix Truong to win at the Vietnam Cup and Malaysia Cup.",
        "vi": "Cùng Alix Truong giành chức vô địch tại Vietnam Cup và Malaysia Cup."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Veolia Lakeland Open women's singles silver",
        "vi": "Huy chương bạc đơn nữ tại Veolia Lakeland Open"
      },
      "detail": {
        "en": "Took silver behind Anna Leigh Waters after rallying from 0-7 down to beat Lea Jansen in the semifinals.",
        "vi": "Giành huy chương bạc sau khi thua Anna Leigh Waters ở chung kết; trước đó, cô đã lội ngược dòng từ thế bị dẫn 0-7 để thắng Lea Jansen ở bán kết."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "First PPA Tour final at the Milwaukee Open",
        "vi": "Lần đầu vào chung kết PPA Tour tại Milwaukee Open"
      },
      "detail": {
        "en": "Beat Parris Todd in the women's singles semifinals before taking silver.",
        "vi": "Đánh bại Parris Todd ở bán kết đơn nữ trước khi giành huy chương bạc."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Why is Chao Yi Wang also called Zoey Wang?",
        "a": "Zoey is the nickname listed on her pickleball.com profile, and she competes as Zoey Wang. PPA Tour coverage styles her Chao Yi 'Zoey' Wang."
      },
      {
        "q": "Where is Chao Yi Wang from and where does she live?",
        "a": "She represents Chinese Taipei and lives in Gaithersburg, Maryland."
      },
      {
        "q": "What was Chao Yi Wang's breakthrough result?",
        "a": "She reached her first PPA Tour final at the 2024 Milwaukee Open, beating Parris Todd in the women's singles semifinals."
      },
      {
        "q": "Has Chao Yi Wang won titles in Asia?",
        "a": "Yes. She won back-to-back women's doubles titles at the 2025 Vietnam Cup and Malaysia Cup with Alix Truong, then took the 2026 Shenzhen Open women's singles title on PPA Tour Asia."
      },
      {
        "q": "How is Chao Yi Wang ranked?",
        "a": "She is No. 14 in the women's composite World Pickleball Ranking in the November 25, 2026 snapshot, with 4,303.75 points. Her DUPR ratings are 5.559 in singles and 5.823 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Vì sao Chao Yi Wang còn được gọi là Zoey Wang?",
        "a": "Zoey là biệt danh được ghi trên hồ sơ pickleball.com của cô, và cô thi đấu với tên Zoey Wang. Các bài viết của PPA Tour gọi cô là Chao Yi 'Zoey' Wang."
      },
      {
        "q": "Chao Yi Wang đến từ đâu và sống ở đâu?",
        "a": "Cô đại diện Chinese Taipei và sinh sống tại Gaithersburg, Maryland."
      },
      {
        "q": "Kết quả đột phá của Chao Yi Wang là gì?",
        "a": "Cô lần đầu vào chung kết PPA Tour tại Milwaukee Open năm 2024 sau khi đánh bại Parris Todd ở bán kết đơn nữ."
      },
      {
        "q": "Chao Yi Wang đã giành danh hiệu tại châu Á chưa?",
        "a": "Có. Cô cùng Alix Truong vô địch đôi nữ liên tiếp tại Vietnam Cup và Malaysia Cup năm 2025, rồi giành danh hiệu đơn nữ tại Shenzhen Open năm 2026 thuộc PPA Tour Asia."
      },
      {
        "q": "Chao Yi Wang hiện có thứ hạng như thế nào?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, cô đứng thứ 14 trên bảng World Pickleball Ranking tổng hợp dành cho nữ với 4,303.75 điểm. Chỉ số DUPR của cô là 5.559 ở nội dung đơn và 5.823 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "chao-yi-wang",
  "newsTitleToken": "Chao Yi Wang"
};

export const SAHRA_DENNEHY: PlayerProfile = {
  "slug": "sahra-dennehy",
  "name": "Sahra Dennehy",
  "hasVi": true,
  "country": {
    "en": "Australia",
    "vi": "Úc"
  },
  "countryCode": "au",
  "tourLabel": "PPA Tour / PPA Tour Asia",
  "wprRank": 12,
  "wprPoints": "4,363.75",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.702",
    "doubles": "5.876",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "1",
        "vi": "1"
      },
      "sub": {
        "en": "Women's doubles, PPA 500 San Clemente (PPA Finals week), May 2026",
        "vi": "Đôi nữ, PPA 500 San Clemente (tuần PPA Finals), tháng 5 năm 2026"
      }
    }
  ],
  "turnedPro": 2024,
  "heightCm": 172,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Gold Coast, Queensland",
    "vi": "Gold Coast, Queensland"
  },
  "heroImage": "/images/players/sahra-dennehy-hero.webp",
  "heroImage768": "/images/players/sahra-dennehy-hero-768.webp",
  "heroAlt": {
    "en": "Sahra Dennehy stretches to hit a two-handed shot on a green court, wearing a white top, pleated skirt and visor, with no other player in frame.",
    "vi": "Là tay vợt duy nhất trong khung hình, Sahra Dennehy vươn người thực hiện cú đánh bằng hai tay trên sân xanh lá, mặc áo trắng, váy xếp ly và đội mũ lưỡi trai hở đỉnh."
  },
  "meta": {
    "en": {
      "title": "Sahra Dennehy - Profile, Rankings, Titles and News",
      "description": "Sahra Dennehy is an Australian pickleball player with a women's WPR ranking of 12 and 4,363.75 points as of November 25, 2026."
    },
    "vi": {
      "title": "Sahra Dennehy - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Sahra Dennehy là tay vợt pickleball người Australia, hạng 12 WPR nữ với 4,363.75 điểm theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Sahra Dennehy is an Australian professional pickleball player who competes on the PPA Tour, PPA Tour Asia and PPA Tour Australia. The November 25, 2026 snapshot places her at No. 12 in the women's composite World Pickleball Ranking (WPR), with 4,363.75 points. Her DUPR ratings are 5.702 in singles and 5.876 in doubles.",
      "Dennehy turned professional in 2024 and won her first PPA Tour title in women's doubles at the PPA 500 in San Clemente in May 2026, the open event played alongside the Toys \"R\" Us PPA Finals with fellow Australian Danni-Elle Townsend. The pair also won PPA Tour Australia women's doubles titles in Sydney and Moreton Bay, plus the Sansan Tokyo Open women's doubles title on PPA Tour Asia in July 2026. At the Beijing Open in June 2026, she reached all three finals, winning women's singles and women's doubles but losing the mixed doubles final. The PPA Tour database credits her with 1 career title, 2 finals and 5 semifinals.",
      "A right-handed player standing 172 cm, Dennehy is based on the Gold Coast in Queensland, Australia. She has also signed to play MLP in 2026."
    ],
    "vi": [
      "Sahra Dennehy là tay vợt pickleball chuyên nghiệp người Australia, thi đấu tại PPA Tour, PPA Tour Asia và PPA Tour Australia. Theo dữ liệu ngày 25 tháng 11 năm 2026, cô đứng hạng 12 trên bảng xếp hạng tổng hợp World Pickleball Ranking (WPR) dành cho nữ với 4,363.75 điểm. Chỉ số DUPR của cô là 5.702 ở nội dung đơn và 5.876 ở nội dung đôi.",
      "Dennehy chuyển sang thi đấu chuyên nghiệp năm 2024 và giành danh hiệu PPA Tour đầu tiên ở nội dung đôi nữ tại PPA 500 ở San Clemente vào tháng 5 năm 2026, giải mở rộng diễn ra cùng tuần với Toys \"R\" Us PPA Finals, cùng đồng hương Danni-Elle Townsend. Cặp đôi còn giành các danh hiệu đôi nữ thuộc PPA Tour Australia tại Sydney và Moreton Bay, cùng chức vô địch đôi nữ Sansan Tokyo Open thuộc PPA Tour Asia vào tháng 7 năm 2026. Tại Beijing Open vào tháng 6 năm 2026, cô vào cả ba trận chung kết, vô địch đơn nữ và đôi nữ nhưng thua ở chung kết đôi nam nữ. Cơ sở dữ liệu PPA Tour ghi nhận cô có 1 danh hiệu trong sự nghiệp, 2 lần vào chung kết và 5 lần vào bán kết.",
      "Thuận tay phải và cao 172 cm, Dennehy sinh sống tại Gold Coast, Queensland, Australia. Cô cũng đã ký hợp đồng thi đấu MLP trong năm 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "First PPA Tour title at the PPA 500 San Clemente",
        "vi": "Danh hiệu PPA Tour đầu tiên tại PPA 500 San Clemente"
      },
      "detail": {
        "en": "Won women's doubles with Danni-Elle Townsend on May 10, 2026, beating Genie Erokhina and Lingwei Kong in the final.",
        "vi": "Vô địch đôi nữ cùng Danni-Elle Townsend vào ngày 10 tháng 5 năm 2026, sau khi đánh bại Genie Erokhina và Lingwei Kong trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Beijing Open women's singles and doubles titles",
        "vi": "Danh hiệu đơn nữ và đôi nữ tại Beijing Open"
      },
      "detail": {
        "en": "Reached all three finals at the PPA Tour Asia Beijing Open in June 2026, winning women's singles and women's doubles before losing the mixed doubles final.",
        "vi": "Vào cả ba trận chung kết tại PPA Tour Asia Beijing Open trong tháng 6 năm 2026, giành danh hiệu đơn nữ và đôi nữ trước khi thua trận chung kết đôi nam nữ."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Sansan Tokyo Open women's doubles title",
        "vi": "Danh hiệu đôi nữ tại Sansan Tokyo Open"
      },
      "detail": {
        "en": "Won the PPA Tour Asia Sansan Tokyo Open women's doubles title with Danni-Elle Townsend on July 5, 2026.",
        "vi": "Vô địch đôi nữ tại PPA Tour Asia Sansan Tokyo Open cùng Danni-Elle Townsend vào ngày 5 tháng 7 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Sydney and Moreton Bay women's doubles titles",
        "vi": "Các danh hiệu đôi nữ tại Sydney và Moreton Bay"
      },
      "detail": {
        "en": "Won back-to-back PPA Tour Australia women's doubles titles with Danni-Elle Townsend at the Sydney season opener and Moreton Bay 125 in March-April 2026. They won the Moreton Bay final without dropping a game.",
        "vi": "Cùng Danni-Elle Townsend giành hai danh hiệu đôi nữ liên tiếp trên PPA Tour Australia tại chặng mở màn mùa giải ở Sydney và Moreton Bay 125 trong giai đoạn từ tháng 3 đến tháng 4 năm 2026. Cặp đôi thắng trận chung kết Moreton Bay mà không thua ván nào."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Sahra Dennehy from?",
        "a": "Sahra Dennehy is Australian and based on the Gold Coast, Queensland. She turned professional in 2024."
      },
      {
        "q": "Has Sahra Dennehy won a PPA Tour title?",
        "a": "Yes - she won her first PPA Tour title in women's doubles at the 2026 PPA 500 in San Clemente, the open event played alongside the Toys \"R\" Us PPA Finals with Danni-Elle Townsend."
      },
      {
        "q": "Who is Sahra Dennehy's regular doubles partner?",
        "a": "Her regular women's doubles partner is fellow Australian Danni-Elle Townsend. Together they won PPA Tour Australia titles in Sydney and Moreton Bay, the 2026 PPA 500 title in San Clemente and the 2026 Sansan Tokyo Open on PPA Tour Asia."
      },
      {
        "q": "What happened in Dennehy's Beijing Open triple-crown bid?",
        "a": "At the 2026 Beijing Open, she reached all three finals, winning women's singles and women's doubles and losing the mixed doubles final."
      },
      {
        "q": "How is Sahra Dennehy ranked?",
        "a": "The November 25, 2026 snapshot puts her at No. 12 in the women's composite World Pickleball Ranking with 4,363.75 points. Her DUPR ratings are 5.702 in singles and 5.876 in doubles, while the PPA Tour database credits her with 1 career title, 2 finals and 5 semifinals."
      }
    ],
    "vi": [
      {
        "q": "Sahra Dennehy đến từ đâu?",
        "a": "Sahra Dennehy là người Australia và sinh sống tại Gold Coast, Queensland. Cô chuyển sang thi đấu chuyên nghiệp năm 2024."
      },
      {
        "q": "Sahra Dennehy đã giành danh hiệu PPA Tour chưa?",
        "a": "Có - cô giành danh hiệu PPA Tour đầu tiên ở nội dung đôi nữ tại PPA 500 năm 2026 ở San Clemente, giải mở rộng diễn ra cùng tuần với Toys \"R\" Us PPA Finals, cùng Danni-Elle Townsend."
      },
      {
        "q": "Sahra Dennehy thường đánh đôi cùng ai?",
        "a": "Người thường xuyên đánh đôi nữ cùng cô là tay vợt đồng hương Úc Danni-Elle Townsend. Cặp đôi cùng giành các danh hiệu PPA Tour Australia tại Sydney và Moreton Bay, chức vô địch PPA 500 tại San Clemente năm 2026 và Sansan Tokyo Open năm 2026 trên PPA Tour Asia."
      },
      {
        "q": "Nỗ lực giành cú ăn ba của Dennehy tại Beijing Open diễn ra thế nào?",
        "a": "Tại Beijing Open năm 2026, cô vào cả ba trận chung kết, vô địch đơn nữ và đôi nữ, đồng thời thua ở chung kết đôi nam nữ."
      },
      {
        "q": "Sahra Dennehy được xếp hạng như thế nào?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, cô đứng hạng 12 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nữ với 4,363.75 điểm. Chỉ số DUPR của cô là 5.702 ở nội dung đơn và 5.876 ở nội dung đôi, còn cơ sở dữ liệu PPA Tour ghi nhận 1 danh hiệu trong sự nghiệp, 2 lần vào chung kết và 5 lần vào bán kết."
      }
    ]
  },
  "newsSlugToken": "sahra-dennehy",
  "newsTitleToken": "Sahra Dennehy"
};

export const CJ_KLINGER: PlayerProfile = {
  "slug": "cj-klinger",
  "name": "CJ Klinger",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 11,
  "wprPoints": "5,216.25",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "6.601",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "MLP Challenger titles",
        "vi": "Danh hiệu MLP Challenger"
      },
      "value": {
        "en": "3",
        "vi": "3"
      },
      "sub": {
        "en": "SoCal Hard Eights three-peat, 2023",
        "vi": "Ba chức vô địch liên tiếp cùng SoCal Hard Eights, 2023"
      }
    }
  ],
  "turnedPro": 2023,
  "heightCm": 190,
  "plays": {
    "en": "Left-handed",
    "vi": "Tay trái"
  },
  "residence": {
    "en": "Granville, Ohio",
    "vi": "Granville, Ohio"
  },
  "heroImage": "/images/players/cj-klinger-hero.webp",
  "heroImage768": "/images/players/cj-klinger-hero-768.webp",
  "heroAlt": {
    "en": "CJ Klinger holds a low dink stance at the kitchen line in a white Columbus Sliders kit, with the ball in front of his paddle and no other player in frame.",
    "vi": "CJ Klinger mặc bộ trang phục thi đấu Columbus Sliders màu trắng, giữ tư thế thấp người để thực hiện cú đánh nhẹ qua lưới (dink) tại vạch khu vực cấm vô-lê, với bóng ở phía trước mặt vợt và không có tay vợt nào khác trong khung hình."
  },
  "meta": {
    "en": {
      "title": "CJ Klinger - Profile, Rankings, Titles and News",
      "description": "CJ Klinger is a left-handed PPA Tour player from the United States, ranked No. 11 in WPR with a DUPR doubles rating of 6.601."
    },
    "vi": {
      "title": "CJ Klinger - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "CJ Klinger là tay vợt thuận tay trái của Hoa Kỳ trên PPA Tour, đứng thứ 11 WPR và có điểm DUPR đôi 6.601."
    }
  },
  "bio": {
    "en": [
      "CJ Klinger is a left-handed professional pickleball player from the United States who competes on the PPA Tour. In the November 25, 2026 snapshot, he ranks No. 11 in the composite men's World Pickleball Ranking (WPR) with 5,216.25 points. His DUPR doubles rating is 6.601.",
      "Klinger turned professional in 2023 and was part of the SoCal Hard Eights' MLP Challenger three-peat that year, earning MVP honors twice. In May 2025, he won the Veolia Atlanta Pickleball Championships men's doubles title with JW Johnson, beating Ben Johns and Gabriel Tardio in the final. Klinger and Johnson also reached the men's doubles finals at the 2025 Pickleball World Championships, the Zimmer Biomet Cape Coral Open in 2026 and the Fasenra Sacramento Open in 2026.",
      "Now based in Granville, Ohio, the 190 cm left-hander grew up playing several sports, especially tennis. He took up pickleball at age 12 after his family moved from Ohio to southwest Florida, often partnered with his father in early tournaments and collected numerous amateur medals before turning professional. He prides himself on being a selfless teammate. His recent finals with Johnson provide the backdrop to the next stage of his PPA Tour career."
    ],
    "vi": [
      "CJ Klinger là tay vợt pickleball chuyên nghiệp thuận tay trái của Hoa Kỳ, thi đấu trên PPA Tour. Theo dữ liệu ngày 25 tháng 11 năm 2026, anh đứng thứ 11 trên bảng xếp hạng tổng hợp nam World Pickleball Ranking (WPR) với 5,216.25 điểm. Điểm DUPR đôi của anh là 6.601.",
      "Klinger chuyển sang thi đấu chuyên nghiệp năm 2023 và góp mặt trong chuỗi ba chức vô địch liên tiếp tại MLP Challenger của SoCal Hard Eights trong năm đó, đồng thời hai lần được vinh danh MVP. Tháng 5 năm 2025, anh cùng JW Johnson vô địch đôi nam tại Veolia Atlanta Pickleball Championships sau khi đánh bại Ben Johns và Gabriel Tardio trong trận chung kết. Klinger và Johnson còn vào chung kết đôi nam tại 2025 Pickleball World Championships, Zimmer Biomet Cape Coral Open năm 2026 và Fasenra Sacramento Open năm 2026.",
      "Hiện sống tại Granville, Ohio, tay vợt thuận tay trái cao 190 cm từng chơi nhiều môn thể thao từ nhỏ, đặc biệt là quần vợt. Anh bắt đầu chơi pickleball ở tuổi 12 sau khi gia đình chuyển từ Ohio đến tây nam Florida, thường đánh cặp với cha trong những giải đầu tiên và giành nhiều huy chương nghiệp dư trước khi lên chuyên nghiệp. Anh tự hào về tinh thần vì đồng đội của mình. Những lần vào chung kết gần đây cùng Johnson là những dấu mốc trước chặng tiếp theo trong sự nghiệp của anh trên PPA Tour."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Veolia Atlanta Pickleball Championships men's doubles title",
        "vi": "Vô địch đôi nam tại Veolia Atlanta Pickleball Championships"
      },
      "detail": {
        "en": "Won with JW Johnson in May 2025, defeating Ben Johns and Gabriel Tardio 11-9, 11-9, 11-7 in the final.",
        "vi": "Cùng JW Johnson giành chức vô địch vào tháng 5 năm 2025, đánh bại Ben Johns và Gabriel Tardio với tỷ số 11-9, 11-9, 11-7 trong trận chung kết."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "MLP Challenger three-peat with SoCal Hard Eights",
        "vi": "Ba chức vô địch liên tiếp tại MLP Challenger cùng SoCal Hard Eights"
      },
      "detail": {
        "en": "Klinger was part of the SoCal Hard Eights' MLP Challenger three-peat in 2023, earning MVP honors twice.",
        "vi": "Klinger góp mặt trong chuỗi ba chức vô địch liên tiếp tại MLP Challenger của SoCal Hard Eights năm 2023 và hai lần nhận danh hiệu MVP."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "2025 Pickleball World Championships men's doubles finalist",
        "vi": "Á quân đôi nam tại 2025 Pickleball World Championships"
      },
      "detail": {
        "en": "Reached the final with JW Johnson in November 2025, finishing runner-up to Hayden Patriquin and Federico Staksrud.",
        "vi": "Klinger và JW Johnson giành ngôi á quân vào tháng 11 năm 2025 sau khi thua Hayden Patriquin và Federico Staksrud trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Fasenra Sacramento Open men's doubles finalist",
        "vi": "Á quân đôi nam tại Fasenra Sacramento Open"
      },
      "detail": {
        "en": "Finished runner-up with JW Johnson on April 19, 2026, losing the final to Ben Johns and Gabriel Tardio.",
        "vi": "Anh cùng JW Johnson giành ngôi á quân ngày 19 tháng 4 năm 2026 sau khi thua Ben Johns và Gabriel Tardio trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Zimmer Biomet Cape Coral Open men's doubles finalist",
        "vi": "Á quân đôi nam tại Zimmer Biomet Cape Coral Open"
      },
      "detail": {
        "en": "Finished runner-up with JW Johnson on February 15, 2026, losing the final to Ben Johns and Gabriel Tardio.",
        "vi": "Anh cùng JW Johnson giành ngôi á quân ngày 15 tháng 2 năm 2026 sau khi thua Ben Johns và Gabriel Tardio trong trận chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "When did CJ Klinger start playing pickleball?",
        "a": "He started at age 12 after his family moved from Ohio to southwest Florida and turned professional in 2023."
      },
      {
        "q": "Is CJ Klinger right-handed or left-handed?",
        "a": "He is left-handed and stands 190 cm tall."
      },
      {
        "q": "Who is CJ Klinger's regular men's doubles partner?",
        "a": "JW Johnson is his regular men's doubles partner. They won the men's doubles title at the Veolia Atlanta Pickleball Championships in 2025 and reached the finals at the 2025 Pickleball World Championships, the Zimmer Biomet Cape Coral Open in 2026 and the Fasenra Sacramento Open in 2026."
      },
      {
        "q": "What did CJ Klinger achieve in Major League Pickleball?",
        "a": "He was part of the SoCal Hard Eights' MLP Challenger three-peat in 2023 and earned MVP honors twice."
      },
      {
        "q": "How is CJ Klinger ranked?",
        "a": "He is No. 11 in the composite men's World Pickleball Ranking (WPR) with 5,216.25 points in the November 25, 2026 snapshot. His DUPR doubles rating is 6.601."
      }
    ],
    "vi": [
      {
        "q": "CJ Klinger bắt đầu chơi pickleball khi nào?",
        "a": "Anh bắt đầu chơi ở tuổi 12 sau khi gia đình chuyển từ Ohio đến tây nam Florida và lên chuyên nghiệp vào năm 2023."
      },
      {
        "q": "CJ Klinger thuận tay phải hay tay trái?",
        "a": "Anh thuận tay trái và cao 190 cm."
      },
      {
        "q": "Ai là đối tác thường xuyên của CJ Klinger ở nội dung đôi nam?",
        "a": "JW Johnson là đối tác thường xuyên của anh ở nội dung đôi nam. Họ vô địch đôi nam tại Veolia Atlanta Pickleball Championships năm 2025 và vào chung kết tại 2025 Pickleball World Championships, Zimmer Biomet Cape Coral Open năm 2026 và Fasenra Sacramento Open năm 2026."
      },
      {
        "q": "CJ Klinger đã đạt được thành tích gì tại Major League Pickleball?",
        "a": "Anh góp mặt trong chuỗi ba chức vô địch liên tiếp tại MLP Challenger của SoCal Hard Eights năm 2023 và hai lần được vinh danh MVP."
      },
      {
        "q": "CJ Klinger đang có thứ hạng như thế nào?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, anh đứng thứ 11 trên bảng xếp hạng tổng hợp nam World Pickleball Ranking (WPR) với 5,216.25 điểm. Điểm DUPR đôi của anh là 6.601."
      }
    ]
  },
  "newsSlugToken": "cj-klinger",
  "newsTitleToken": "CJ Klinger"
};

export const NOE_KHLIF: PlayerProfile = {
  "slug": "noe-khlif",
  "name": "Noe Khlif",
  "hasVi": true,
  "country": {
    "en": "France",
    "vi": "Pháp"
  },
  "countryCode": "fr",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 10,
  "wprPoints": "5,313.75",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.436",
    "doubles": "6.463",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "MLP championship",
        "vi": "Chức vô địch MLP"
      },
      "value": {
        "en": "2026",
        "vi": "2026"
      },
      "sub": {
        "en": "With the New Jersey 5s",
        "vi": "Cùng New Jersey 5s"
      }
    }
  ],
  "turnedPro": 2024,
  "heightCm": 177,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Dallas, Texas",
    "vi": "Dallas, Texas"
  },
  "born": {
    "en": "April 28, 1998, in Marseille, France",
    "vi": "Ngày 28 tháng 4 năm 1998 tại Marseille, Pháp"
  },
  "birthDateISO": "1998-04-28",
  "heroImage": "/images/players/noe-khlif-hero.webp",
  "heroImage768": "/images/players/noe-khlif-hero-768.webp",
  "heroAlt": {
    "en": "Noe Khlif lunges full-stretch for a backhand on a green court, wearing a black patterned polo and light green shorts, with the ball visible and no other player in frame.",
    "vi": "Noe Khlif rướn hết người đánh trái tay trên sân màu xanh lá, mặc áo polo đen có họa tiết và quần đùi xanh lá nhạt, với bóng trong khung hình và không có tay vợt nào khác."
  },
  "meta": {
    "en": {
      "title": "Noe Khlif - Profile, Rankings, Titles and News",
      "description": "Noe Khlif is a French pickleball professional, a 2026 MLP champion with the New Jersey 5s and a PPA men's doubles title winner."
    },
    "vi": {
      "title": "Noe Khlif - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Noe Khlif là tay vợt pickleball chuyên nghiệp người Pháp, vô địch MLP năm 2026 cùng New Jersey 5s và giành danh hiệu đôi nam PPA."
    }
  },
  "bio": {
    "en": [
      "Noe Khlif is a French professional pickleball player competing on the PPA Tour and with the New Jersey 5s in MLP. He is ranked #10 in the men's composite World Pickleball Ranking with 5,313.75 points in the November 25, 2026 snapshot. His DUPR ratings are 6.436 in singles and 6.463 in doubles.",
      "Khlif was France's No. 1 junior tennis player in 2012 and trained at the French Federation Center before playing college tennis at the University of Illinois, where he won a Big Ten championship and reached the NCAA Elite 8. After a corporate job in Chicago, he took up pickleball and turned professional in 2024. He won the 2026 Major League Pickleball championship with the New Jersey 5s, then earned his first PPA gold in men's doubles at the Leapmotor Kuala Lumpur Cup in September 2026 with Gabriel Tardio. He also took men's singles silver at the same event behind Tama Shimabukuro.",
      "Born on April 28, 1998 in Marseille, France, Khlif is right-handed and stands 177 cm tall. He now lives in Dallas, Texas. Following his Kuala Lumpur results, he reached the men's doubles final at the Virginia Beach Open in October 2026 alongside Riley Newman."
    ],
    "vi": [
      "Noe Khlif là tay vợt pickleball chuyên nghiệp người Pháp, thi đấu tại PPA Tour và khoác áo New Jersey 5s tại MLP. Theo dữ liệu ngày 25 tháng 11 năm 2026, anh xếp hạng 10 trên bảng World Pickleball Ranking tổng hợp dành cho nam với 5,313.75 điểm. Chỉ số DUPR của anh là 6.436 ở nội dung đơn và 6.463 ở nội dung đôi.",
      "Khlif từng là tay vợt quần vợt trẻ số 1 nước Pháp năm 2012 và tập luyện tại French Federation Center trước khi thi đấu quần vợt đại học cho University of Illinois, nơi anh giành chức vô địch Big Ten và vào NCAA Elite 8. Sau thời gian làm việc tại một doanh nghiệp ở Chicago, anh bắt đầu chơi pickleball và chuyển sang thi đấu chuyên nghiệp năm 2024. Anh vô địch Major League Pickleball năm 2026 cùng New Jersey 5s, sau đó giành huy chương vàng PPA đầu tiên ở nội dung đôi nam tại Leapmotor Kuala Lumpur Cup vào tháng 9 năm 2026 cùng Gabriel Tardio. Cũng tại giải này, anh giành huy chương bạc đơn nam sau Tama Shimabukuro.",
      "Sinh ngày 28 tháng 4 năm 1998 tại Marseille, Pháp, Khlif thuận tay phải và cao 177 cm. Anh hiện sống tại Dallas, Texas. Sau các kết quả ở Kuala Lumpur, anh vào chung kết đôi nam tại Virginia Beach Open vào tháng 10 năm 2026 cùng Riley Newman."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Major League Pickleball championship",
        "vi": "Vô địch Major League Pickleball"
      },
      "detail": {
        "en": "Won the championship with the New Jersey 5s at the MLP Finals in New York City in August 2026.",
        "vi": "Giành chức vô địch cùng New Jersey 5s tại MLP Finals ở New York City vào tháng 8 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Men's doubles gold - Leapmotor Kuala Lumpur Cup",
        "vi": "Huy chương vàng đôi nam - Leapmotor Kuala Lumpur Cup"
      },
      "detail": {
        "en": "Won his first PPA gold with Gabriel Tardio in September 2026, defeating Augustus Ge and Len Yang 11-9, 11-4 in the final.",
        "vi": "Giành huy chương vàng PPA đầu tiên cùng Gabriel Tardio vào tháng 9 năm 2026, đánh bại Augustus Ge và Len Yang với tỷ số 11-9, 11-4 trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Men's singles silver - Leapmotor Kuala Lumpur Cup",
        "vi": "Huy chương bạc đơn nam - Leapmotor Kuala Lumpur Cup"
      },
      "detail": {
        "en": "Finished runner-up to Tama Shimabukuro in September 2026, adding singles silver to his men's doubles gold at the same event.",
        "vi": "Giành ngôi á quân sau Tama Shimabukuro vào tháng 9 năm 2026, bổ sung huy chương bạc đơn nam bên cạnh huy chương vàng đôi nam tại cùng giải đấu."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Men's doubles finalist - Virginia Beach Open",
        "vi": "Vào chung kết đôi nam - Virginia Beach Open"
      },
      "detail": {
        "en": "Reached the final with Riley Newman in October 2026, finishing runner-up to Elliott Schupp and Jaume Martinez Vich.",
        "vi": "Vào chung kết cùng Riley Newman vào tháng 10 năm 2026, giành ngôi á quân sau Elliott Schupp và Jaume Martinez Vich."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Men's doubles silver - Daytona Beach Open",
        "vi": "Huy chương bạc đôi nam - Daytona Beach Open"
      },
      "detail": {
        "en": "Won men's doubles silver alongside Riley Newman at the Daytona Beach Open in December 2025.",
        "vi": "Giành huy chương bạc đôi nam cùng Riley Newman tại Daytona Beach Open vào tháng 12 năm 2025."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Noe Khlif from and what is his sports background?",
        "a": "He is from Marseille, France. He was France's No. 1 junior tennis player in 2012, trained at the French Federation Center and played college tennis at the University of Illinois, where he won a Big Ten championship."
      },
      {
        "q": "When did Noe Khlif turn professional in pickleball?",
        "a": "He turned professional in 2024 after leaving a corporate job in Chicago and taking up pickleball."
      },
      {
        "q": "What is Noe Khlif's biggest team title?",
        "a": "His biggest team title is the 2026 Major League Pickleball championship, won with the New Jersey 5s at the MLP Finals in New York City in August 2026."
      },
      {
        "q": "Has Noe Khlif won a PPA Tour title?",
        "a": "Yes - he won his first PPA gold in men's doubles at the Leapmotor Kuala Lumpur Cup in September 2026 with Gabriel Tardio. He also took men's singles silver at the same event behind Tama Shimabukuro."
      },
      {
        "q": "How is Noe Khlif ranked?",
        "a": "He is ranked #10 in the men's composite World Pickleball Ranking with 5,313.75 points in the November 25, 2026 snapshot. His DUPR ratings are 6.436 in singles and 6.463 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Noe Khlif đến từ đâu và có nền tảng thể thao như thế nào?",
        "a": "Anh đến từ Marseille, Pháp. Anh từng là tay vợt quần vợt trẻ số 1 nước Pháp năm 2012, tập luyện tại French Federation Center và thi đấu quần vợt đại học cho University of Illinois, nơi anh giành chức vô địch Big Ten."
      },
      {
        "q": "Noe Khlif chuyển sang thi đấu pickleball chuyên nghiệp khi nào?",
        "a": "Anh chuyển sang thi đấu chuyên nghiệp năm 2024 sau khi rời công việc tại một doanh nghiệp ở Chicago và bắt đầu chơi pickleball."
      },
      {
        "q": "Danh hiệu đồng đội lớn nhất của Noe Khlif là gì?",
        "a": "Danh hiệu đồng đội lớn nhất của anh là chức vô địch Major League Pickleball năm 2026, giành được cùng New Jersey 5s tại MLP Finals ở New York City vào tháng 8 năm 2026."
      },
      {
        "q": "Noe Khlif đã giành danh hiệu PPA Tour nào chưa?",
        "a": "Có - anh giành huy chương vàng PPA đầu tiên ở nội dung đôi nam tại Leapmotor Kuala Lumpur Cup vào tháng 9 năm 2026 cùng Gabriel Tardio. Anh cũng giành huy chương bạc đơn nam tại cùng giải đấu, xếp sau Tama Shimabukuro."
      },
      {
        "q": "Noe Khlif có thứ hạng như thế nào?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, anh xếp hạng 10 trên bảng World Pickleball Ranking tổng hợp dành cho nam với 5,313.75 điểm. Chỉ số DUPR của anh là 6.436 ở nội dung đơn và 6.463 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "noe-khlif",
  "newsTitleToken": "Noe Khlif"
};

export const DYLAN_FRAZIER: PlayerProfile = {
  "slug": "dylan-frazier",
  "name": "Dylan Frazier",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 12,
  "wprPoints": "4,449.375",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.985",
    "doubles": "6.458",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2021,
  "heightCm": 180,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Boca Raton, Florida",
    "vi": "Boca Raton, Florida"
  },
  "heroImage": "/images/players/dylan-frazier-hero.webp",
  "heroImage768": "/images/players/dylan-frazier-hero-768.webp",
  "heroAlt": {
    "en": "Dylan Frazier is alone, about to serve on a blue court at the Tucson Open, wearing a grey shirt and olive shorts.",
    "vi": "Dylan Frazier đứng một mình, chuẩn bị giao bóng trên sân xanh tại Tucson Open, mặc áo xám và quần short màu ô liu."
  },
  "meta": {
    "en": {
      "title": "Dylan Frazier - Profile, Rankings, Titles and News",
      "description": "Dylan Frazier is WPR men's No. 12 with 4,449.375 points as of Nov 25, 2026, and has DUPR ratings of 5.985 in singles and 6.458 in doubles."
    },
    "vi": {
      "title": "Dylan Frazier - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Dylan Frazier đứng thứ 12 WPR nam với 4,449.375 điểm tính đến ngày 25 tháng 11 năm 2026, cùng DUPR đơn 5.985 và đôi 6.458."
    }
  },
  "bio": {
    "en": [
      "Dylan Frazier is a United States PPA Tour professional based in Boca Raton, Florida. He is No. 12 in the men's WPR with 4,449.375 points in the Nov 25, 2026 snapshot, and his DUPR ratings are 5.985 in singles and 6.458 in doubles. He turned pro in 2021, plays right-handed and is 180 cm tall.",
      "Frazier won his first PPA singles title at the Jan 2024 Hyundai Masters, defeating JW Johnson, Tyson McGuffin, Quang Duong and Federico Staksrud in consecutive matches. With Johnson, he also won men's doubles titles at the 2023 Newport Beach Shootout and 2023 Hertz National Championships, the 2024 Texas Open and Orange County Cup, and the Sep 2025 Sacramento Vintage Open.",
      "He began playing pickleball at 14 with his mom and is one of the few top professionals without a tennis background. He studied Business Administration at the University of Missouri. Traded to the Orlando Squeeze in MLP in Feb 2025, he partners Eric Oncins in 2026."
    ],
    "vi": [
      "Dylan Frazier là vận động viên chuyên nghiệp của PPA Tour đại diện Hoa Kỳ, sống tại Boca Raton, Florida. Anh đứng thứ 12 trên WPR nam với 4,449.375 điểm theo bảng xếp hạng cập nhật ngày 25 tháng 11 năm 2026; DUPR của anh là 5.985 ở nội dung đơn và 6.458 ở nội dung đôi. Anh chuyển sang thi đấu chuyên nghiệp năm 2021, thuận tay phải và cao 180 cm.",
      "Frazier giành danh hiệu đơn PPA đầu tiên tại Hyundai Masters tháng 1 năm 2024, lần lượt đánh bại JW Johnson, Tyson McGuffin, Quang Duong và Federico Staksrud. Cùng Johnson, anh còn giành các danh hiệu đôi nam tại Newport Beach Shootout năm 2023, Hertz National Championships năm 2023, Texas Open và Orange County Cup năm 2024, cùng Sacramento Vintage Open tháng 9 năm 2025.",
      "Anh bắt đầu chơi pickleball năm 14 tuổi cùng mẹ và là một trong số ít vận động viên chuyên nghiệp hàng đầu không có nền tảng quần vợt. Anh theo học ngành Quản trị kinh doanh tại University of Missouri. Sau khi được chuyển đến Orlando Squeeze thuộc MLP trong một thương vụ trao đổi vào tháng 2 năm 2025, anh đánh đôi cùng Eric Oncins trong năm 2026."
    ]
  },
  "titles": [
    {
      "year": 2024,
      "title": {
        "en": "Hyundai Masters",
        "vi": "Hyundai Masters"
      },
      "detail": {
        "en": "Won his first PPA singles title, defeating JW Johnson, Tyson McGuffin, Quang Duong and Federico Staksrud in consecutive matches.",
        "vi": "Giành danh hiệu đơn PPA đầu tiên, lần lượt đánh bại JW Johnson, Tyson McGuffin, Quang Duong và Federico Staksrud."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Sacramento Vintage Open",
        "vi": "Sacramento Vintage Open"
      },
      "detail": {
        "en": "Won men's doubles with JW Johnson.",
        "vi": "Giành danh hiệu đôi nam cùng JW Johnson."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Hertz National Championships",
        "vi": "Hertz National Championships"
      },
      "detail": {
        "en": "Won men's doubles with JW Johnson.",
        "vi": "Giành danh hiệu đôi nam cùng JW Johnson."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Texas Open",
        "vi": "Texas Open"
      },
      "detail": {
        "en": "Won men's doubles with JW Johnson.",
        "vi": "Giành danh hiệu đôi nam cùng JW Johnson."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Orange County Cup",
        "vi": "Orange County Cup"
      },
      "detail": {
        "en": "Won men's doubles with JW Johnson.",
        "vi": "Giành danh hiệu đôi nam cùng JW Johnson."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Newport Beach Shootout",
        "vi": "Newport Beach Shootout"
      },
      "detail": {
        "en": "Won men's doubles with JW Johnson.",
        "vi": "Giành danh hiệu đôi nam cùng JW Johnson."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Does Dylan Frazier come from a tennis background?",
        "a": "No. He started playing pickleball at 14 with his mom and is one of the few top professionals without a tennis background."
      },
      {
        "q": "Who is Dylan Frazier's doubles partner?",
        "a": "He built one of the top men's doubles teams with JW Johnson. In 2026, he partners Eric Oncins."
      },
      {
        "q": "Has Dylan Frazier won a PPA singles title?",
        "a": "Yes. He won the 2024 Hyundai Masters, defeating JW Johnson, Tyson McGuffin, Quang Duong and Federico Staksrud in consecutive matches."
      },
      {
        "q": "Which MLP team does Dylan Frazier play for?",
        "a": "He plays for the Orlando Squeeze, which acquired him from the Phoenix Flames in a Feb 2025 trade."
      },
      {
        "q": "How is Dylan Frazier ranked?",
        "a": "He is No. 12 in the men's composite WPR, with 4,449.375 points in the Nov 25, 2026 snapshot. His DUPR ratings are 5.985 in singles and 6.458 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Dylan Frazier có nền tảng quần vợt không?",
        "a": "Không. Anh bắt đầu chơi pickleball năm 14 tuổi cùng mẹ và là một trong số ít vận động viên chuyên nghiệp hàng đầu không có nền tảng quần vợt."
      },
      {
        "q": "Ai là đồng đội đánh đôi của Dylan Frazier?",
        "a": "Anh từng cùng JW Johnson tạo nên một trong những cặp đôi nam hàng đầu. Trong năm 2026, anh đánh đôi với Eric Oncins."
      },
      {
        "q": "Dylan Frazier đã giành danh hiệu đơn PPA chưa?",
        "a": "Rồi. Anh vô địch Hyundai Masters năm 2024, lần lượt đánh bại JW Johnson, Tyson McGuffin, Quang Duong và Federico Staksrud trong các trận đấu liên tiếp."
      },
      {
        "q": "Dylan Frazier thi đấu cho đội MLP nào?",
        "a": "Anh thi đấu cho Orlando Squeeze, đội đã chiêu mộ anh từ Phoenix Flames thông qua một thương vụ trao đổi vào tháng 2 năm 2025."
      },
      {
        "q": "Dylan Frazier được xếp hạng như thế nào?",
        "a": "Anh đứng thứ 12 trên WPR tổng hợp nam, với 4,449.375 điểm theo bảng xếp hạng ngày 25 tháng 11 năm 2026. DUPR của anh là 5.985 ở nội dung đơn và 6.458 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "dylan-frazier",
  "newsTitleToken": "Dylan Frazier"
};

export const LACY_SCHNEEMANN: PlayerProfile = {
  "slug": "lacy-schneemann",
  "name": "Lacy Schneemann",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 11,
  "wprPoints": "4,658.125",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "6.021",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "3",
        "vi": "3"
      },
      "sub": {
        "en": "All won in 2025",
        "vi": "Đều giành được năm 2025"
      }
    }
  ],
  "turnedPro": 2022,
  "heightCm": 162,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Austin, Texas",
    "vi": "Austin, Texas"
  },
  "heroImage": "/images/players/lacy-schneemann-hero.webp",
  "heroImage768": "/images/players/lacy-schneemann-hero-768.webp",
  "heroAlt": {
    "en": "Lacy Schneemann is about to serve indoors at the Las Vegas Cup, wearing a blue outfit and white cap; she is the only player in frame.",
    "vi": "Lacy Schneemann chuẩn bị giao bóng trong nhà tại Las Vegas Cup, mặc trang phục màu xanh dương và đội mũ trắng; cô là vận động viên duy nhất trong khung hình."
  },
  "meta": {
    "en": {
      "title": "Lacy Schneemann - Profile, Rankings, Titles and News",
      "description": "Lacy Schneemann is a PPA Tour player ranked No. 11 in the women's composite WPR, with 4,658.125 points in the Nov 25, 2026 snapshot."
    },
    "vi": {
      "title": "Lacy Schneemann - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Lacy Schneemann thi đấu trên PPA Tour, xếp hạng 11 trong bảng xếp hạng WPR tổng hợp nữ với 4,658.125 điểm theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Lacy Schneemann is an American PPA Tour player, ranked No. 11 in the women's composite World Pickleball Ranking with 4,658.125 points in the Nov 25, 2026 snapshot. Her DUPR doubles rating is 6.021.",
      "She started playing pickleball with her father in San Angelo, Texas, in 2015 and turned pro in 2022 after leaving her aerospace engineering job at Boeing in Los Angeles. In 2023, she won the MLP Season 2 Premier Level championship with the Chicago Slice and was named Premier Level MVP of the finals. In 2025, she earned three PPA titles: women's and mixed doubles gold at the Australia Open, and women's doubles at the Sacramento Vintage Open.",
      "Before going full-time in pickleball, she captained the club tennis team at USC for two years. Schneemann is based in Austin, Texas, and joined the Orlando Squeeze after a February 2025 trade; she continues competing on the PPA Tour."
    ],
    "vi": [
      "Lacy Schneemann là vận động viên người Hoa Kỳ thi đấu trên PPA Tour, xếp hạng 11 trong bảng xếp hạng tổng hợp nữ World Pickleball Ranking với 4,658.125 điểm theo dữ liệu ngày 25 tháng 11 năm 2026. Điểm DUPR ở nội dung đôi của cô là 6.021.",
      "Cô bắt đầu chơi pickleball cùng cha ở San Angelo, Texas, năm 2015 và chuyển sang thi đấu chuyên nghiệp năm 2022 sau khi rời công việc kỹ sư hàng không vũ trụ tại Boeing ở Los Angeles. Năm 2023, cô cùng Chicago Slice vô địch MLP Season 2 Premier Level và được trao danh hiệu MVP Premier Level của vòng chung kết. Năm 2025, cô giành ba danh hiệu PPA: huy chương vàng đôi nữ và đôi nam nữ tại Australia Open, cùng chức vô địch đôi nữ tại Sacramento Vintage Open.",
      "Trước khi chuyển sang thi đấu pickleball toàn thời gian, cô từng làm đội trưởng đội quần vợt cấp câu lạc bộ tại USC trong hai năm. Schneemann hiện sống ở Austin, Texas, và gia nhập Orlando Squeeze sau thương vụ chuyển nhượng vào tháng 2 năm 2025; cô tiếp tục thi đấu trên PPA Tour."
    ]
  },
  "titles": [
    {
      "year": 2023,
      "title": {
        "en": "MLP Season 2 Premier Level Championship",
        "vi": "Chức vô địch MLP Season 2 Premier Level"
      },
      "detail": {
        "en": "Won with the Chicago Slice and named Premier Level MVP of the finals.",
        "vi": "Cùng Chicago Slice giành chức vô địch và được trao danh hiệu MVP Premier Level của vòng chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Australia Open women's doubles",
        "vi": "Đôi nữ Australia Open"
      },
      "detail": {
        "en": "Won gold with Vivian Glozman.",
        "vi": "Giành huy chương vàng cùng Vivian Glozman."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Australia Open mixed doubles",
        "vi": "Đôi nam nữ Australia Open"
      },
      "detail": {
        "en": "Won gold with Tyson McGuffin.",
        "vi": "Giành huy chương vàng cùng Tyson McGuffin."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Sacramento Vintage Open women's doubles",
        "vi": "Đôi nữ Sacramento Vintage Open"
      },
      "detail": {
        "en": "Won the title with Etta Tuionetoa.",
        "vi": "Giành chức vô địch cùng Etta Tuionetoa."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What did Lacy Schneemann do before professional pickleball?",
        "a": "She was an aerospace engineer at Boeing in Los Angeles and a club tennis captain at USC. She left engineering to play full-time and turned pro in 2022."
      },
      {
        "q": "Has Lacy Schneemann won an MLP championship?",
        "a": "Yes. She won the 2023 MLP Season 2 Premier Level title with the Chicago Slice and was named Premier Level MVP of the finals."
      },
      {
        "q": "Which MLP team does Lacy Schneemann play for now?",
        "a": "She plays for the Orlando Squeeze, after a February 2025 trade from the Phoenix Flames."
      },
      {
        "q": "What are Lacy Schneemann's biggest titles?",
        "a": "She won three PPA titles in 2025: women's and mixed doubles gold at the Australia Open, and the Sacramento Vintage Open women's doubles title."
      },
      {
        "q": "How is Lacy Schneemann ranked?",
        "a": "She is No. 11 in the women's composite World Pickleball Ranking, with 4,658.125 points in the Nov 25, 2026 snapshot, and has a DUPR doubles rating of 6.021."
      }
    ],
    "vi": [
      {
        "q": "Lacy Schneemann làm công việc gì trước khi thi đấu pickleball chuyên nghiệp?",
        "a": "Cô từng là kỹ sư hàng không vũ trụ tại Boeing ở Los Angeles và là đội trưởng đội quần vợt cấp câu lạc bộ tại USC. Cô rời ngành kỹ thuật để thi đấu pickleball toàn thời gian và chuyển sang thi đấu chuyên nghiệp năm 2022."
      },
      {
        "q": "Lacy Schneemann đã từng vô địch MLP chưa?",
        "a": "Rồi. Cô cùng Chicago Slice giành chức vô địch MLP Season 2 Premier Level năm 2023 và được trao danh hiệu MVP Premier Level của vòng chung kết."
      },
      {
        "q": "Hiện Lacy Schneemann thi đấu cho đội MLP nào?",
        "a": "Cô thi đấu cho Orlando Squeeze sau khi được chuyển nhượng từ Phoenix Flames vào tháng 2 năm 2025."
      },
      {
        "q": "Những danh hiệu lớn nhất của Lacy Schneemann là gì?",
        "a": "Cô giành ba danh hiệu PPA năm 2025: huy chương vàng đôi nữ và đôi nam nữ tại Australia Open, cùng chức vô địch đôi nữ Sacramento Vintage Open."
      },
      {
        "q": "Thứ hạng của Lacy Schneemann hiện ra sao?",
        "a": "Cô xếp hạng 11 trong bảng xếp hạng tổng hợp nữ World Pickleball Ranking với 4,658.125 điểm theo dữ liệu ngày 25 tháng 11 năm 2026 và có điểm DUPR ở nội dung đôi là 6.021."
      }
    ]
  },
  "newsSlugToken": "lacy-schneemann",
  "newsTitleToken": "Lacy Schneemann"
};

export const JESSIE_IRVINE: PlayerProfile = {
  "slug": "jessie-irvine",
  "name": "Jessie Irvine",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 13,
  "wprPoints": "4,331.25",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.352",
    "doubles": "5.801",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "9",
        "vi": "9"
      },
      "sub": {
        "en": "5 in doubles, 4 in mixed doubles",
        "vi": "5 ở nội dung đôi, 4 ở nội dung đôi nam nữ"
      }
    }
  ],
  "turnedPro": 2019,
  "heightCm": 172,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Santa Ana, California",
    "vi": "Santa Ana, California"
  },
  "heroImage": "/images/players/jessie-irvine-hero.webp",
  "heroImage768": "/images/players/jessie-irvine-hero-768.webp",
  "heroAlt": {
    "en": "Jessie Irvine poses alone in a studio portrait, wearing a blue tank top and a gold name necklace against a plain background.",
    "vi": "Jessie Irvine tạo dáng một mình trong ảnh chân dung chụp tại phòng ảnh với phông nền trơn, mặc áo ba lỗ màu xanh dương và đeo dây chuyền màu vàng có mặt tạo hình tên."
  },
  "meta": {
    "en": {
      "title": "Jessie Irvine - Profile, Rankings, Titles and News",
      "description": "Jessie Irvine is a United States pickleball professional with 9 PPA Tour titles and a 2023 MLP Premier Level title with the Chicago Slice."
    },
    "vi": {
      "title": "Jessie Irvine - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Jessie Irvine là tay vợt pickleball chuyên nghiệp của Hoa Kỳ có 9 danh hiệu PPA Tour và chức vô địch MLP Premier Level năm 2023 cùng Chicago Slice."
    }
  },
  "bio": {
    "en": [
      "Jessie Irvine is a professional pickleball player from the United States who competes on the PPA Tour. In the November 25, 2026 snapshot, she is No. 13 in the women's composite World Pickleball Ranking (WPR) with 4,331.25 points. Her DUPR ratings are 5.352 in singles and 5.801 in doubles.",
      "A former WTA professional, top 10 junior tennis player and top women's POP tennis player, Irvine picked up pickleball in November 2018. She turned pro at the start of 2019 and quickly reached the top 5 in all three women's professional divisions. She has 9 PPA Tour titles, comprising 5 in women's doubles and 4 in mixed doubles. Her Utah Open mixed doubles victory with Gabriel Tardio in August 2024 was her ninth PPA title and first since 2022; she also won the 2023 MLP Season 2 Premier Level championship with the Chicago Slice.",
      "Originally from Cary, North Carolina, Irvine is right-handed, stands 172 cm tall and lives in Santa Ana, California. She moved to Southern California to coach junior tennis players, studied at UCLA and did television work with Tennis Channel. Her MLP career now continues with the Atlanta Bouncers, whom she joined from the Phoenix Flames in March 2026."
    ],
    "vi": [
      "Jessie Irvine là tay vợt pickleball chuyên nghiệp của Hoa Kỳ thi đấu trên PPA Tour. Theo dữ liệu ngày 25 tháng 11 năm 2026, cô đứng thứ 13 trên bảng xếp hạng tổng hợp nữ World Pickleball Ranking (WPR) với 4,331.25 điểm. Điểm DUPR của cô là 5.352 ở nội dung đơn và 5.801 ở nội dung đôi.",
      "Từng là tay vợt tennis chuyên nghiệp WTA, nằm trong nhóm 10 tay vợt trẻ hàng đầu và nhóm tay vợt POP tennis nữ hàng đầu, Irvine bắt đầu chơi pickleball vào tháng 11 năm 2018. Cô chuyển sang thi đấu pickleball chuyên nghiệp vào đầu năm 2019 và nhanh chóng lọt vào nhóm 5 tay vợt hàng đầu ở cả ba nội dung chuyên nghiệp dành cho nữ. Cô có 9 danh hiệu PPA Tour, gồm 5 danh hiệu đôi nữ và 4 danh hiệu đôi nam nữ. Chiến thắng đôi nam nữ tại Utah Open cùng Gabriel Tardio vào tháng 8 năm 2024 là danh hiệu PPA Tour thứ 9 của cô và là danh hiệu đầu tiên kể từ năm 2022; cô cũng vô địch MLP Season 2 Premier Level năm 2023 cùng Chicago Slice.",
      "Xuất thân từ Cary, North Carolina, Irvine thuận tay phải, cao 172 cm và sống tại Santa Ana, California. Cô chuyển đến Southern California để huấn luyện các tay vợt tennis trẻ, từng học tại UCLA và làm truyền hình với Tennis Channel. Hành trình của cô tại MLP tiếp tục với Atlanta Bouncers sau khi cô chuyển đến từ Phoenix Flames vào tháng 3 năm 2026."
    ]
  },
  "titles": [
    {
      "year": 2023,
      "title": {
        "en": "MLP Season 2 Premier Level championship",
        "vi": "Vô địch MLP Season 2 Premier Level"
      },
      "detail": {
        "en": "Won with the Chicago Slice, partnering Lacy Schneemann in women's doubles in the final against the Orlando Squeeze.",
        "vi": "Giành chức vô địch cùng Chicago Slice, đánh cặp với Lacy Schneemann ở nội dung đôi nữ trong trận chung kết gặp Orlando Squeeze."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Utah Open mixed doubles title",
        "vi": "Vô địch đôi nam nữ Utah Open"
      },
      "detail": {
        "en": "Won with Gabriel Tardio in August 2024, beating Anna Bright and James Ignatowich 12-10, 11-9, 11-8 for her ninth PPA Tour title and first since 2022.",
        "vi": "Vô địch cùng Gabriel Tardio vào tháng 8 năm 2024, thắng Anna Bright và James Ignatowich 12-10, 11-9, 11-8; đây là danh hiệu PPA Tour thứ 9 của cô và là danh hiệu đầu tiên kể từ năm 2022."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Orange County Cup women's doubles final",
        "vi": "Chung kết đôi nữ Orange County Cup"
      },
      "detail": {
        "en": "Reached the final with Tina Pisnik in June 2024, beating the No. 2 seeds Anna Bright and Rachel Rohrabacher and the No. 5 seeds Tyra Black and Parris Todd before losing to Anna Leigh Waters and Catherine Parenteau.",
        "vi": "Vào chung kết cùng Tina Pisnik vào tháng 6 năm 2024, vượt qua cặp hạt giống số 2 Anna Bright và Rachel Rohrabacher cùng cặp hạt giống số 5 Tyra Black và Parris Todd trước khi thua Anna Leigh Waters và Catherine Parenteau."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Sacramento Vintage Open women's doubles final",
        "vi": "Chung kết đôi nữ Sacramento Vintage Open"
      },
      "detail": {
        "en": "Reached the final with Callie Smith in September 2025, losing to Etta Tuionetoa and Lacy Schneemann.",
        "vi": "Vào chung kết cùng Callie Smith vào tháng 9 năm 2025, thua Etta Tuionetoa và Lacy Schneemann."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What is Jessie Irvine's sports background?",
        "a": "She is a former WTA professional tennis player from Cary, North Carolina, who was also a top 10 junior and a top women's POP tennis player. She picked up pickleball in November 2018."
      },
      {
        "q": "How many PPA Tour titles has Jessie Irvine won?",
        "a": "She has 9 PPA Tour titles: 5 in women's doubles and 4 in mixed doubles, according to the PPA Tour's all-time title standings."
      },
      {
        "q": "Who are Jessie Irvine's regular partners?",
        "a": "Catherine Parenteau in women's doubles and Jay Devilliers in mixed doubles were her regular partners. More recent partners include Tina Pisnik and Callie Smith."
      },
      {
        "q": "Which MLP teams has Jessie Irvine played for?",
        "a": "She won the 2023 Premier Level championship with the Chicago Slice, later played for the Phoenix Flames and joined the Atlanta Bouncers in March 2026."
      },
      {
        "q": "How is Jessie Irvine ranked?",
        "a": "In the November 25, 2026 snapshot, she is No. 13 in the women's composite World Pickleball Ranking with 4,331.25 points. Her DUPR ratings are 5.352 in singles and 5.801 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Jessie Irvine có nền tảng thể thao như thế nào?",
        "a": "Cô từng là tay vợt tennis chuyên nghiệp WTA đến từ Cary, North Carolina, đồng thời nằm trong nhóm 10 tay vợt trẻ hàng đầu và nhóm tay vợt POP tennis nữ hàng đầu. Cô bắt đầu chơi pickleball vào tháng 11 năm 2018."
      },
      {
        "q": "Jessie Irvine đã giành bao nhiêu danh hiệu PPA Tour?",
        "a": "Theo bảng thống kê danh hiệu mọi thời đại của PPA Tour, cô có 9 danh hiệu: 5 ở nội dung đôi nữ và 4 ở nội dung đôi nam nữ."
      },
      {
        "q": "Các đồng đội đánh cặp thường xuyên của Jessie Irvine là ai?",
        "a": "Catherine Parenteau ở nội dung đôi nữ và Jay Devilliers ở nội dung đôi nam nữ từng là những đồng đội đánh cặp thường xuyên của cô. Những người đánh cặp gần đây hơn gồm Tina Pisnik và Callie Smith."
      },
      {
        "q": "Jessie Irvine đã thi đấu cho những đội MLP nào?",
        "a": "Cô giành chức vô địch Premier Level năm 2023 cùng Chicago Slice, sau đó thi đấu cho Phoenix Flames và gia nhập Atlanta Bouncers vào tháng 3 năm 2026."
      },
      {
        "q": "Jessie Irvine có thứ hạng như thế nào?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, cô xếp hạng 13 trên bảng xếp hạng tổng hợp nữ World Pickleball Ranking với 4,331.25 điểm. Điểm DUPR của cô là 5.352 ở nội dung đơn và 5.801 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "jessie-irvine",
  "newsTitleToken": "Jessie Irvine"
};

export const JAUME_MARTINEZ_VICH: PlayerProfile = {
  "slug": "jaume-martinez-vich",
  "name": "Jaume Martinez Vich",
  "hasVi": true,
  "country": {
    "en": "Spain",
    "vi": "Tây Ban Nha"
  },
  "countryCode": "es",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 17,
  "wprPoints": "3,333.75",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.468",
    "doubles": "6.454",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "MLP draft position",
        "vi": "Vị trí được chọn ở kỳ tuyển quân MLP"
      },
      "value": {
        "en": "4th overall",
        "vi": "Thứ 4 toàn kỳ"
      },
      "sub": {
        "en": "2024 Challenger Level Draft, Atlanta Bouncers",
        "vi": "Kỳ tuyển quân Challenger 2024, Atlanta Bouncers"
      }
    }
  ],
  "turnedPro": 2023,
  "heightCm": 172,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Honolulu, Hawaii",
    "vi": "Honolulu, Hawaii"
  },
  "heroImage": "/images/players/jaume-martinez-vich-hero.webp",
  "heroImage768": "/images/players/jaume-martinez-vich-hero-768.webp",
  "heroAlt": {
    "en": "Jaume Martinez Vich walks courtside smiling at the Vegas Cup, wearing a black patterned shirt and black cap while holding his paddle and a ball.",
    "vi": "Jaume Martinez Vich mỉm cười khi đi bộ bên sân tại Vegas Cup, mặc áo đen có họa tiết và đội mũ đen, cầm vợt và một quả bóng."
  },
  "meta": {
    "en": {
      "title": "Jaume Martinez Vich - Profile, Rankings, Titles and News",
      "description": "Jaume Martinez Vich is a Spanish pickleball professional ranked #17 in men's WPR with 3,333.75 points in the Nov 25 2026 snapshot."
    },
    "vi": {
      "title": "Jaume Martinez Vich - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Jaume Martinez Vich là tay vợt pickleball chuyên nghiệp người Tây Ban Nha, xếp hạng 17 trên bảng WPR nam với 3,333.75 điểm theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Jaume Martinez Vich is a Spanish professional pickleball player from Palma de Mallorca, based in Honolulu, Hawaii. The right-hander is 172 cm tall and competes on the PPA Tour. In the Nov 25 2026 snapshot, he is ranked #17 in the men's composite World Pickleball Ranking (WPR) with 3,333.75 points. His DUPR ratings are 6.468 in singles and 6.454 in doubles.",
      "He turned professional in pickleball in 2023 and won silver at the Biofreeze USA Pickleball National Championships that season. The Atlanta Bouncers selected him 4th overall in the 2024 MLP Challenger Level Draft, and he was named the 2024 Challenger Level MVP. After losing his first 10 PPA Tour finals, he won his first PPA Tour title at the Virginia Beach Open in October 2026, taking men's doubles gold with Elliott Schupp. He also reached the men's singles final at the same event.",
      "Before pickleball, Martinez Vich played professional tennis on the ITF Futures circuit in Spain. He began his collegiate career at Hawaii Pacific University in 2013, became a three-time All-American and was named its Male Athlete of the Year, later founding Aloha Tennis Management in Hawaii. His team career continues with the Atlanta Bouncers, who kept him for 2025 and 2026 as the club competed at the Premier Level."
    ],
    "vi": [
      "Jaume Martinez Vich là tay vợt pickleball chuyên nghiệp người Tây Ban Nha, đến từ Palma de Mallorca và sống tại Honolulu, Hawaii. Anh thuận tay phải, cao 172 cm và thi đấu trên PPA Tour. Theo dữ liệu ngày 25 tháng 11 năm 2026, anh xếp hạng 17 trên bảng World Pickleball Ranking (WPR) tổng hợp nam với 3,333.75 điểm. Chỉ số DUPR của anh là 6.468 ở nội dung đơn và 6.454 ở nội dung đôi.",
      "Anh chuyển sang thi đấu pickleball chuyên nghiệp năm 2023 và giành huy chương bạc tại Biofreeze USA Pickleball National Championships ngay trong mùa giải đó. Atlanta Bouncers chọn anh ở lượt thứ 4 tại 2024 MLP Challenger Level Draft, và anh được vinh danh là cầu thủ xuất sắc nhất cấp Challenger (MVP) năm 2024. Sau khi thua 10 trận chung kết PPA Tour đầu tiên, anh giành danh hiệu PPA Tour đầu tiên tại Virginia Beach Open vào tháng 10 năm 2026 ở nội dung đôi nam cùng Elliott Schupp. Anh cũng vào chung kết đơn nam tại cùng giải đấu.",
      "Trước khi đến với pickleball, Martinez Vich từng thi đấu quần vợt chuyên nghiệp trên hệ thống ITF Futures tại Tây Ban Nha. Anh bắt đầu thi đấu ở bậc đại học tại Hawaii Pacific University năm 2013, ba lần được vinh danh All-American và được trường trao danh hiệu Nam vận động viên của năm, rồi sau đó thành lập Aloha Tennis Management tại Hawaii. Ở đấu trường đồng đội, anh tiếp tục gắn bó với Atlanta Bouncers, đội giữ chân anh trong hai mùa giải 2025 và 2026 khi thi đấu tại Premier Level."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Virginia Beach Open - Men's doubles champion",
        "vi": "Virginia Beach Open - Vô địch đôi nam"
      },
      "detail": {
        "en": "Won his first PPA Tour title with Elliott Schupp in October 2026, defeating Noe Khlif and Riley Newman 11-4, 4-11, 11-4. The title followed 10 runner-up finishes, and he also reached the men's singles final at the same event.",
        "vi": "Giành danh hiệu PPA Tour đầu tiên cùng Elliott Schupp vào tháng 10 năm 2026, đánh bại Noe Khlif và Riley Newman 11-4, 4-11, 11-4. Danh hiệu đến sau 10 lần về nhì, và anh cũng vào chung kết đơn nam tại cùng giải đấu."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Challenger Level MVP",
        "vi": "Cầu thủ xuất sắc nhất cấp Challenger (MVP)"
      },
      "detail": {
        "en": "Selected 4th overall by the Atlanta Bouncers in the 2024 MLP Challenger Level Draft and named the 2024 Challenger Level MVP.",
        "vi": "Được Atlanta Bouncers chọn ở lượt thứ 4 tại 2024 MLP Challenger Level Draft và được vinh danh là cầu thủ xuất sắc nhất cấp Challenger (MVP) năm 2024."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Biofreeze USA Pickleball National Championships - Silver",
        "vi": "Biofreeze USA Pickleball National Championships - Huy chương bạc"
      },
      "detail": {
        "en": "Won silver in his first season as a professional pickleball player.",
        "vi": "Giành huy chương bạc trong mùa giải đầu tiên thi đấu pickleball chuyên nghiệp."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Atlanta Bouncers - Premier Level retention",
        "vi": "Atlanta Bouncers - Được giữ lại tại Premier Level"
      },
      "detail": {
        "en": "Retained by the Atlanta Bouncers for both the 2025 and 2026 MLP seasons as the club played at the Premier Level.",
        "vi": "Được Atlanta Bouncers giữ lại cho các mùa MLP 2025 và 2026 khi đội thi đấu tại Premier Level."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Jaume Martinez Vich from?",
        "a": "He is from Palma de Mallorca, Spain, and lives in Honolulu, Hawaii."
      },
      {
        "q": "What is Jaume Martinez Vich's tennis background?",
        "a": "He played professional tennis on the ITF Futures circuit in Spain before beginning his collegiate career at Hawaii Pacific University, where he was a three-time All-American."
      },
      {
        "q": "Has Jaume Martinez Vich won a PPA Tour title?",
        "a": "Yes - after losing his first 10 PPA Tour finals, he won the men's doubles title at the 2026 Virginia Beach Open with Elliott Schupp. He also reached the men's singles final at the same event."
      },
      {
        "q": "Which MLP team does Jaume Martinez Vich play for?",
        "a": "He plays for the Atlanta Bouncers, who drafted him 4th overall in the 2024 MLP Challenger Level Draft and retained him for the 2025 and 2026 seasons."
      },
      {
        "q": "How is Jaume Martinez Vich ranked?",
        "a": "He is #17 in the men's composite World Pickleball Ranking with 3,333.75 points in the Nov 25 2026 snapshot. His DUPR ratings are 6.468 in singles and 6.454 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Jaume Martinez Vich đến từ đâu?",
        "a": "Anh đến từ Palma de Mallorca, Tây Ban Nha và hiện sống tại Honolulu, Hawaii."
      },
      {
        "q": "Jaume Martinez Vich có nền tảng quần vợt như thế nào?",
        "a": "Anh từng thi đấu quần vợt chuyên nghiệp trên hệ thống ITF Futures tại Tây Ban Nha trước khi thi đấu ở bậc đại học cho Hawaii Pacific University, nơi anh ba lần được vinh danh All-American."
      },
      {
        "q": "Jaume Martinez Vich đã giành danh hiệu PPA Tour chưa?",
        "a": "Có - sau khi thua 10 trận chung kết PPA Tour đầu tiên, anh giành chức vô địch đôi nam tại Virginia Beach Open năm 2026 cùng Elliott Schupp. Anh cũng vào chung kết đơn nam tại cùng giải đấu."
      },
      {
        "q": "Jaume Martinez Vich thi đấu cho đội nào tại MLP?",
        "a": "Anh thi đấu cho Atlanta Bouncers, đội chọn anh ở lượt thứ 4 tại 2024 MLP Challenger Level Draft và giữ anh cho các mùa 2025 và 2026."
      },
      {
        "q": "Jaume Martinez Vich đang có thứ hạng ra sao?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, anh xếp hạng 17 trên bảng World Pickleball Ranking tổng hợp nam với 3,333.75 điểm. Chỉ số DUPR của anh là 6.468 ở nội dung đơn và 6.454 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "jaume-martinez-vich",
  "newsTitleToken": "Jaume Martinez Vich"
};

export const MEGHAN_DIZON: PlayerProfile = {
  "slug": "meghan-dizon",
  "name": "Meghan Dizon",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 18,
  "wprPoints": "3,665",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "6.030",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "2",
        "vi": "2"
      },
      "sub": {
        "en": "Both in women's doubles",
        "vi": "Đều ở nội dung đôi nữ"
      }
    }
  ],
  "turnedPro": 2021,
  "heightCm": 172,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Midvale, Utah",
    "vi": "Midvale, Utah"
  },
  "heroImage": "/images/players/meghan-dizon-hero.webp",
  "heroImage768": "/images/players/meghan-dizon-hero-768.webp",
  "heroAlt": {
    "en": "Meghan Dizon stands alone on a blue indoor court in a light blue dress, holding her paddle up in a two-handed ready stance.",
    "vi": "Meghan Dizon đứng một mình trên sân trong nhà màu xanh dương, mặc váy xanh dương nhạt và giơ vợt bằng hai tay trong tư thế sẵn sàng."
  },
  "meta": {
    "en": {
      "title": "Meghan Dizon - Profile, Rankings, Titles and News",
      "description": "Meghan Dizon has 2 PPA Tour women's doubles titles and is No. 18 in the women's WPR snapshot of November 25, 2026."
    },
    "vi": {
      "title": "Meghan Dizon - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Meghan Dizon có 2 danh hiệu đôi nữ PPA Tour và xếp hạng 18 WPR nữ theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Meghan Dizon is a professional pickleball player from the United States who competes on the PPA Tour and in MLP. The November 25, 2026 snapshot places her at No. 18 in the women's composite World Pickleball Ranking (WPR) with 3,665 points. Her DUPR doubles rating is 6.030.",
      "Dizon took up pickleball in 2019 and turned professional in 2021. She has won 2 PPA Tour titles, both in women's doubles: her first in 2023 and the 2025 MB Vietnam Open on PPA Tour Asia with Alix Truong in Ho Chi Minh City. Dizon and Truong beat Lauren Mercado and Xiao Yi Wang-Beckvall 11-3, 11-0 in the final.",
      "A native of Murrieta, California, Dizon played Division I tennis at BYU and now lives in Midvale, Utah. She is 172 cm tall and plays right-handed. In 2026, she continues to compete across all three PPA Tour disciplines and represents the New Jersey 5s in MLP."
    ],
    "vi": [
      "Meghan Dizon là tay vợt pickleball chuyên nghiệp của Hoa Kỳ, thi đấu tại PPA Tour và MLP. Theo dữ liệu ngày 25 tháng 11 năm 2026, cô xếp hạng 18 trên bảng xếp hạng tổng hợp World Pickleball Ranking (WPR) dành cho nữ với 3,665 điểm. Chỉ số DUPR đôi của cô là 6.030.",
      "Dizon bắt đầu chơi pickleball năm 2019 và chuyển sang thi đấu chuyên nghiệp năm 2021. Cô đã giành 2 danh hiệu PPA Tour, đều ở nội dung đôi nữ: danh hiệu đầu tiên năm 2023 và chức vô địch MB Vietnam Open 2025 thuộc PPA Tour Asia tại Thành phố Hồ Chí Minh cùng Alix Truong. Trong trận chung kết, Dizon và Truong đánh bại Lauren Mercado và Xiao Yi Wang-Beckvall với tỷ số 11-3, 11-0.",
      "Quê ở Murrieta, California, Dizon từng thi đấu quần vợt Division I tại BYU và hiện sống ở Midvale, Utah. Cô cao 172 cm và thuận tay phải. Trong năm 2026, cô tiếp tục thi đấu ở cả ba nội dung của PPA Tour và khoác áo New Jersey 5s tại MLP."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "MB Vietnam Open women's doubles title",
        "vi": "Vô địch đôi nữ MB Vietnam Open"
      },
      "detail": {
        "en": "Won women's doubles alongside Alix Truong at the PPA Tour Asia event in Ho Chi Minh City, defeating Lauren Mercado and Xiao Yi Wang-Beckvall 11-3, 11-0 in the final.",
        "vi": "Cùng Alix Truong vô địch đôi nữ tại giải đấu thuộc PPA Tour Asia ở Thành phố Hồ Chí Minh, đánh bại Lauren Mercado và Xiao Yi Wang-Beckvall 11-3, 11-0 trong trận chung kết."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "First PPA Tour women's doubles gold",
        "vi": "Huy chương vàng đôi nữ PPA Tour đầu tiên"
      },
      "detail": {
        "en": "Won her first PPA Tour gold medal in women's doubles and was included in the PPA Tour's roundup of first-time women's gold medalists that year.",
        "vi": "Giành huy chương vàng PPA Tour đầu tiên ở nội dung đôi nữ và được PPA Tour đưa vào danh sách các tay vợt nữ lần đầu giành huy chương vàng trong năm."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "MLP moves to the New Jersey 5s",
        "vi": "Chuyển đến New Jersey 5s tại MLP"
      },
      "detail": {
        "en": "Moved from the Utah Black Diamonds to the Orlando Squeeze, then to the Phoenix Flames alongside Tyson McGuffin, before joining the New Jersey 5s and playing with Anna Leigh Waters at MLP Dallas.",
        "vi": "Chuyển từ Utah Black Diamonds sang Orlando Squeeze, rồi cùng Tyson McGuffin đến Phoenix Flames, trước khi gia nhập New Jersey 5s và thi đấu cùng Anna Leigh Waters tại MLP Dallas."
      }
    },
    {
      "year": 2019,
      "title": {
        "en": "From tennis to pickleball",
        "vi": "Từ quần vợt đến pickleball"
      },
      "detail": {
        "en": "Took up pickleball after a high school and college tennis career that included Division I tennis at BYU.",
        "vi": "Bắt đầu chơi pickleball sau thời gian thi đấu quần vợt ở bậc trung học và đại học, trong đó có quần vợt Division I tại BYU."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Meghan Dizon from?",
        "a": "Meghan Dizon is a native of Murrieta, California, and lives in Midvale, Utah. She played Division I tennis at BYU."
      },
      {
        "q": "When did Meghan Dizon turn professional?",
        "a": "Meghan Dizon turned professional in 2021 after taking up pickleball in 2019."
      },
      {
        "q": "Has Meghan Dizon won a PPA Tour title?",
        "a": "Yes - she has 2 PPA Tour titles, both in women's doubles. Her first came in 2023, followed by the 2025 MB Vietnam Open title on PPA Tour Asia with Alix Truong."
      },
      {
        "q": "Which MLP team does Meghan Dizon play for?",
        "a": "Meghan Dizon plays for the New Jersey 5s after earlier stints with the Utah Black Diamonds, Orlando Squeeze and Phoenix Flames."
      },
      {
        "q": "How is Meghan Dizon ranked?",
        "a": "Meghan Dizon is No. 18 in the women's composite World Pickleball Ranking (WPR) with 3,665 points in the November 25, 2026 snapshot. Her DUPR doubles rating is 6.030."
      }
    ],
    "vi": [
      {
        "q": "Meghan Dizon đến từ đâu?",
        "a": "Meghan Dizon quê ở Murrieta, California, và hiện sống tại Midvale, Utah. Cô từng thi đấu quần vợt Division I tại BYU."
      },
      {
        "q": "Meghan Dizon chuyển sang thi đấu chuyên nghiệp khi nào?",
        "a": "Meghan Dizon chuyển sang thi đấu chuyên nghiệp năm 2021 sau khi bắt đầu chơi pickleball năm 2019."
      },
      {
        "q": "Meghan Dizon đã giành danh hiệu PPA Tour nào chưa?",
        "a": "Có - cô có 2 danh hiệu PPA Tour, đều ở nội dung đôi nữ. Cô giành danh hiệu đầu tiên năm 2023, sau đó vô địch đôi nữ MB Vietnam Open 2025 thuộc PPA Tour Asia cùng Alix Truong."
      },
      {
        "q": "Meghan Dizon thi đấu cho đội MLP nào?",
        "a": "Meghan Dizon thi đấu cho New Jersey 5s sau khi từng khoác áo Utah Black Diamonds, Orlando Squeeze và Phoenix Flames."
      },
      {
        "q": "Meghan Dizon đang có thứ hạng như thế nào?",
        "a": "Meghan Dizon xếp hạng 18 trên bảng xếp hạng tổng hợp World Pickleball Ranking (WPR) dành cho nữ với 3,665 điểm theo dữ liệu ngày 25 tháng 11 năm 2026. Chỉ số DUPR đôi của cô là 6.030."
      }
    ]
  },
  "newsSlugToken": "meghan-dizon",
  "newsTitleToken": "Meghan Dizon"
};

export const LEN_YANG: PlayerProfile = {
  "slug": "len-yang",
  "name": "Len Yang",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / PPA Tour Asia / MLP",
  "wprRank": 15,
  "wprPoints": "3,388.75",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "PPA Tour Asia titles",
        "vi": "Danh hiệu PPA Tour Asia"
      },
      "value": {
        "en": "2",
        "vi": "2"
      },
      "sub": {
        "en": "Men's doubles with Collin Johns, 2026",
        "vi": "Đôi nam cùng Collin Johns, 2026"
      }
    }
  ],
  "turnedPro": 2025,
  "heightCm": 185,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "New York, New York",
    "vi": "New York, New York"
  },
  "heroImage": "/images/players/len-yang-hero.webp",
  "heroImage768": "/images/players/len-yang-hero-768.webp",
  "heroAlt": {
    "en": "Len Yang poses alone for a studio portrait in a white JOOLA shirt, arms crossed and holding his paddle, against a plain background.",
    "vi": "Len Yang tạo dáng chụp ảnh chân dung một mình trong phòng chụp, mặc áo JOOLA màu trắng, khoanh tay và cầm vợt trước phông nền trơn."
  },
  "meta": {
    "en": {
      "title": "Len Yang - Profile, Rankings, Titles and News",
      "description": "Len Yang is a United States pickleball pro ranked WPR #15 among men with 3,388.75 points as of November 25, 2026."
    },
    "vi": {
      "title": "Len Yang - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Len Yang là tay vợt pickleball chuyên nghiệp Hoa Kỳ, xếp thứ 15 WPR nam với 3,388.75 điểm theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Len Yang is a professional pickleball player representing the United States on the PPA Tour and PPA Tour Asia. In the composite World Pickleball Ranking (WPR) snapshot dated November 25, 2026, he is ranked #15 among men with 3,388.75 points.",
      "Yang turned pro in 2025 and won two PPA Tour Asia men's doubles golds in 2026, partnering Collin Johns at the MB Hanoi Cup and the Panas Kuala Lumpur Open. He also earned mixed doubles silver at the Panas Kuala Lumpur Open with Chao Yi Wang and men's doubles silver at the PPA Tour Asia 1000 Leapmotor Kuala Lumpur Cup with Augustus Ge.",
      "Based in New York, New York, Yang stands 185 cm tall and plays right-handed. His professional path also includes an MLP team affiliation: the Bay Area Breakers selected him 18th in the 2026 draft."
    ],
    "vi": [
      "Len Yang là tay vợt pickleball chuyên nghiệp đại diện Hoa Kỳ, thi đấu trên PPA Tour và PPA Tour Asia. Theo dữ liệu World Pickleball Ranking (WPR) tổng hợp ngày 25 tháng 11 năm 2026, anh xếp thứ 15 ở bảng nam với 3,388.75 điểm.",
      "Yang bắt đầu thi đấu chuyên nghiệp năm 2025 và giành hai huy chương vàng đôi nam trên PPA Tour Asia năm 2026, cùng Collin Johns đăng quang tại MB Hanoi Cup và Panas Kuala Lumpur Open. Anh cũng giành huy chương bạc đôi nam nữ tại Panas Kuala Lumpur Open cùng Chao Yi Wang và huy chương bạc đôi nam tại PPA Tour Asia 1000 Leapmotor Kuala Lumpur Cup cùng Augustus Ge.",
      "Yang sinh sống tại New York, New York, cao 185 cm và thuận tay phải. Sự nghiệp thi đấu chuyên nghiệp của anh còn gắn với một đội MLP: Bay Area Breakers chọn anh ở lượt thứ 18 trong kỳ tuyển chọn năm 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Panas Kuala Lumpur Open men's doubles gold",
        "vi": "Huy chương vàng đôi nam tại Panas Kuala Lumpur Open"
      },
      "detail": {
        "en": "Won the PPA Tour Asia men's doubles title with Collin Johns, defeating Armaan Bhatia and Tama Shimabukuro 11-3, 11-6 in the final.",
        "vi": "Cùng Collin Johns giành danh hiệu đôi nam trên PPA Tour Asia, đánh bại Armaan Bhatia và Tama Shimabukuro với tỷ số 11-3, 11-6 trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MB Hanoi Cup men's doubles gold",
        "vi": "Huy chương vàng đôi nam tại MB Hanoi Cup"
      },
      "detail": {
        "en": "Partnered Collin Johns to win men's doubles gold on PPA Tour Asia.",
        "vi": "Cùng Collin Johns giành huy chương vàng đôi nam trên PPA Tour Asia."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Leapmotor Kuala Lumpur Cup men's doubles silver",
        "vi": "Huy chương bạc đôi nam tại Leapmotor Kuala Lumpur Cup"
      },
      "detail": {
        "en": "Reached the men's doubles final of the PPA Tour Asia 1000 Leapmotor Kuala Lumpur Cup with Augustus Ge, finishing runner-up to Gabriel Tardio and Noe Khlif.",
        "vi": "Cùng Augustus Ge vào chung kết đôi nam tại PPA Tour Asia 1000 Leapmotor Kuala Lumpur Cup và giành ngôi á quân sau khi thua Gabriel Tardio và Noe Khlif."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Bay Area Breakers draft selection",
        "vi": "Được Bay Area Breakers tuyển chọn"
      },
      "detail": {
        "en": "Selected 18th by the Bay Area Breakers in the 2026 MLP draft.",
        "vi": "Được Bay Area Breakers chọn ở lượt thứ 18 trong kỳ tuyển chọn MLP năm 2026."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "US Open Pickleball Championships mixed doubles win",
        "vi": "Chiến thắng đôi nam nữ tại US Open Pickleball Championships"
      },
      "detail": {
        "en": "According to a secondary report, Yang and Trang Huynh-McClain defeated Andre Agassi and Anna Leigh Waters in a mixed pro doubles match.",
        "vi": "Theo một nguồn tin thứ cấp, Yang và Trang Huynh-McClain đánh bại Andre Agassi và Anna Leigh Waters trong một trận đôi nam nữ chuyên nghiệp."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Len Yang?",
        "a": "Len Yang is a professional pickleball player from the United States who turned pro in 2025. He won PPA Tour Asia men's doubles titles in 2026."
      },
      {
        "q": "What has Len Yang won?",
        "a": "He won 2 PPA Tour Asia men's doubles golds in 2026, at the MB Hanoi Cup and the Panas Kuala Lumpur Open, both with Collin Johns. He also earned men's doubles silver at the PPA Tour Asia 1000 Leapmotor Kuala Lumpur Cup with Augustus Ge."
      },
      {
        "q": "Which MLP team does Len Yang play for?",
        "a": "The Bay Area Breakers selected Yang 18th in the 2026 MLP draft."
      },
      {
        "q": "Did Len Yang really beat Andre Agassi?",
        "a": "Yes, according to a secondary report: Yang and Trang Huynh-McClain defeated Andre Agassi and Anna Leigh Waters in mixed pro doubles at the 2025 US Open Pickleball Championships."
      },
      {
        "q": "How is Len Yang ranked?",
        "a": "He is ranked #15 in the men's composite World Pickleball Ranking (WPR), with 3,388.75 points in the November 25, 2026 snapshot."
      }
    ],
    "vi": [
      {
        "q": "Len Yang là ai?",
        "a": "Len Yang là tay vợt pickleball chuyên nghiệp của Hoa Kỳ, bắt đầu thi đấu chuyên nghiệp năm 2025. Anh giành các danh hiệu đôi nam trên PPA Tour Asia năm 2026."
      },
      {
        "q": "Len Yang đã giành được những danh hiệu nào?",
        "a": "Anh giành 2 huy chương vàng đôi nam trên PPA Tour Asia năm 2026, tại MB Hanoi Cup và Panas Kuala Lumpur Open, đều cùng Collin Johns. Anh cũng giành huy chương bạc đôi nam tại PPA Tour Asia 1000 Leapmotor Kuala Lumpur Cup cùng Augustus Ge."
      },
      {
        "q": "Len Yang thi đấu cho đội MLP nào?",
        "a": "Bay Area Breakers chọn Yang ở lượt thứ 18 trong kỳ tuyển chọn MLP năm 2026."
      },
      {
        "q": "Len Yang có thực sự đánh bại Andre Agassi không?",
        "a": "Có, theo một nguồn tin thứ cấp: Yang và Trang Huynh-McClain đánh bại Andre Agassi và Anna Leigh Waters ở nội dung đôi nam nữ chuyên nghiệp tại US Open Pickleball Championships năm 2025."
      },
      {
        "q": "Len Yang đang có thứ hạng nào?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, anh xếp thứ 15 ở bảng nam của World Pickleball Ranking (WPR) tổng hợp, với 3,388.75 điểm."
      }
    ]
  },
  "newsSlugToken": "len-yang",
  "newsTitleToken": "Len Yang"
};

export const BROOKE_BUCKNER: PlayerProfile = {
  "slug": "brooke-buckner",
  "name": "Brooke Buckner",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "wprRank": 17,
  "wprPoints": "3,737.5",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.827",
    "doubles": "5.890",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2022,
  "heightCm": 162,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Concord, North Carolina",
    "vi": "Concord, North Carolina"
  },
  "heroImage": "/images/players/brooke-buckner-hero.webp",
  "heroImage768": "/images/players/brooke-buckner-hero-768.webp",
  "heroAlt": {
    "en": "Brooke Buckner reaches for a low forehand in a full lunge on a blue court in Kansas City, wearing a pink top and white skirt, with the ball just off her paddle and no other player in frame.",
    "vi": "Brooke Buckner mặc áo hồng và váy trắng, chùng chân và rướn người hết cỡ để đánh thuận tay thấp trên sân xanh dương ở Kansas City, với bóng ở sát mặt vợt và không có tay vợt nào khác trong khung hình."
  },
  "meta": {
    "en": {
      "title": "Brooke Buckner - Profile, Rankings, Titles and News",
      "description": "Brooke Buckner is a United States pickleball professional ranked 17 in the women's WPR snapshot of November 25, 2026."
    },
    "vi": {
      "title": "Brooke Buckner - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Brooke Buckner là tay vợt pickleball chuyên nghiệp Hoa Kỳ, xếp thứ 17 trên bảng WPR nữ theo bản cập nhật ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Brooke Buckner is a United States professional pickleball player on the PPA Tour. The November 25, 2026 snapshot places her at No. 17 in the women's composite World Pickleball Ranking (WPR) with 3,737.5 points. She is No. 4 in the PPA singles standings with 10550 points, while her DUPR ratings are 5.827 in singles and 5.890 in doubles.",
      "Buckner began playing pickleball in October 2020 and turned pro in 2022. Her breakthrough came in 2024 with a run of PPA women's singles titles, including her first gold after a final win over Dominique Stratman and back-to-back titles in Kansas City and Bristol. She won the MLP Challenger title with the Las Vegas Night Owls in 2025, then took women's singles silver at the 2026 PPA Finals and the 2026 Leapmotor Kuala Lumpur Cup on PPA Tour Asia.",
      "Originally from Cleveland, Ohio, Buckner grew up mostly in Delray Beach, Florida, and lives in Concord, North Carolina. The 162 cm right-hander was one of the University of Michigan's most decorated tennis players before coaching at Western Michigan, Yale and UNC Charlotte. She continues on the PPA Tour while representing Dallas Flash in MLP."
    ],
    "vi": [
      "Brooke Buckner là tay vợt pickleball chuyên nghiệp Hoa Kỳ thi đấu trên PPA Tour. Theo bản cập nhật ngày 25 tháng 11 năm 2026, cô đứng thứ 17 trên bảng xếp hạng tổng hợp World Pickleball Ranking (WPR) dành cho nữ với 3,737.5 điểm. Cô đứng thứ 4 trên bảng xếp hạng đơn PPA với 10550 điểm, còn chỉ số DUPR là 5.827 ở nội dung đơn và 5.890 ở nội dung đôi.",
      "Buckner bắt đầu chơi pickleball vào tháng 10 năm 2020 và chuyển sang thi đấu chuyên nghiệp năm 2022. Cô bứt phá trong năm 2024 với một loạt danh hiệu đơn nữ PPA, trong đó có tấm huy chương vàng đầu tiên sau chiến thắng trước Dominique Stratman ở chung kết và các danh hiệu liên tiếp tại Kansas City và Bristol. Cô giành chức vô địch MLP Challenger cùng Las Vegas Night Owls năm 2025, rồi đoạt huy chương bạc đơn nữ tại PPA Finals năm 2026 và Leapmotor Kuala Lumpur Cup năm 2026 trên PPA Tour Asia.",
      "Xuất thân từ Cleveland, Ohio, Buckner lớn lên chủ yếu ở Delray Beach, Florida và hiện sống tại Concord, North Carolina. Cao 162 cm và thuận tay phải, cô từng là một trong những gương mặt giàu thành tích nhất của đội quần vợt University of Michigan trước khi làm huấn luyện viên tại Western Michigan, Yale và UNC Charlotte. Cô tiếp tục thi đấu trên PPA Tour, đồng thời khoác áo Dallas Flash tại MLP."
    ]
  },
  "titles": [
    {
      "year": 2024,
      "title": {
        "en": "PPA Tour women's singles breakthrough",
        "vi": "Bước đột phá ở nội dung đơn nữ PPA Tour"
      },
      "detail": {
        "en": "Her breakthrough included her first PPA Tour gold with a final win over Dominique Stratman and back-to-back women's singles titles in Kansas City and Bristol.",
        "vi": "Dấu ấn đột phá gồm tấm huy chương vàng PPA Tour đầu tiên sau chiến thắng trước Dominique Stratman ở chung kết và các danh hiệu đơn nữ liên tiếp tại Kansas City và Bristol."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Women's singles silver at the PPA Finals",
        "vi": "Huy chương bạc đơn nữ tại PPA Finals"
      },
      "detail": {
        "en": "Reached the final in San Clemente, where Kate Fahey won 11-0, 11-9.",
        "vi": "Vào chung kết tại San Clemente, nơi Kate Fahey giành chiến thắng 11-0, 11-9."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Women's singles silver at the Leapmotor Kuala Lumpur Cup",
        "vi": "Huy chương bạc đơn nữ tại Leapmotor Kuala Lumpur Cup"
      },
      "detail": {
        "en": "Took silver on PPA Tour Asia after Kaitlyn Christian won the final 9-11, 11-4, 11-5.",
        "vi": "Giành huy chương bạc trên PPA Tour Asia sau khi Kaitlyn Christian thắng trận chung kết 9-11, 11-4, 11-5."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "MLP Challenger champion with the Las Vegas Night Owls",
        "vi": "Vô địch MLP Challenger cùng Las Vegas Night Owls"
      },
      "detail": {
        "en": "Won the title with the Las Vegas Night Owls at the finals in New York, beating the Nashville Chefs in a DreamBreaker.",
        "vi": "Giành chức vô địch cùng Las Vegas Night Owls tại vòng chung kết ở New York, sau khi đánh bại Nashville Chefs ở loạt DreamBreaker."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Women's singles silver at Mesa",
        "vi": "Huy chương bạc đơn nữ tại Mesa"
      },
      "detail": {
        "en": "Won the opening game 11-4 and led 9-4 in the second before Anna Leigh Waters came back to win the final.",
        "vi": "Thắng ván đầu 11-4 và dẫn 9-4 ở ván tiếp theo trước khi Anna Leigh Waters lội ngược dòng để thắng trận chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Brooke Buckner from?",
        "a": "She is originally from Cleveland, Ohio, grew up mostly in Delray Beach, Florida, and now lives in Concord, North Carolina."
      },
      {
        "q": "What is Brooke Buckner's tennis background?",
        "a": "She was a top junior tennis player and became one of the most decorated players in University of Michigan history. She then coached college tennis, including at UNC Charlotte, before starting pickleball in 2020."
      },
      {
        "q": "Is Brooke Buckner a singles or doubles specialist?",
        "a": "Her main strength is singles: she is No. 4 in the PPA singles standings with 10550 points, and her PPA Tour titles have come in women's singles."
      },
      {
        "q": "Has Brooke Buckner beaten Anna Leigh Waters?",
        "a": "Not in a final: at Mesa in 2025, she won the first game 11-4 and led 9-4 in the second before Waters rallied to win. Waters finished that season unbeaten in singles."
      },
      {
        "q": "How is Brooke Buckner ranked?",
        "a": "In the November 25, 2026 snapshot, she is No. 17 in the women's composite WPR with 3,737.5 points, and she is No. 4 in the PPA singles standings. Her DUPR ratings are 5.827 in singles and 5.890 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Brooke Buckner đến từ đâu?",
        "a": "Cô xuất thân từ Cleveland, Ohio, lớn lên chủ yếu ở Delray Beach, Florida và hiện sống tại Concord, North Carolina."
      },
      {
        "q": "Brooke Buckner có nền tảng quần vợt như thế nào?",
        "a": "Cô từng là tay vợt trẻ hàng đầu và trở thành một trong những tay vợt giàu thành tích nhất trong lịch sử University of Michigan. Sau đó, cô làm huấn luyện viên quần vợt đại học, trong đó có UNC Charlotte, trước khi bắt đầu chơi pickleball vào năm 2020."
      },
      {
        "q": "Brooke Buckner chuyên đánh đơn hay đánh đôi?",
        "a": "Sở trường của cô là đánh đơn: cô đứng thứ 4 trên bảng xếp hạng đơn PPA với 10550 điểm, và các danh hiệu PPA Tour của cô đều ở nội dung đơn nữ."
      },
      {
        "q": "Brooke Buckner đã từng đánh bại Anna Leigh Waters chưa?",
        "a": "Cô chưa thắng Waters trong một trận chung kết; tại Mesa năm 2025, cô thắng ván đầu 11-4 và dẫn 9-4 ở ván tiếp theo trước khi Waters lội ngược dòng giành chiến thắng. Waters kết thúc mùa giải đó bất bại ở nội dung đơn."
      },
      {
        "q": "Brooke Buckner hiện có thứ hạng như thế nào?",
        "a": "Theo bản cập nhật ngày 25 tháng 11 năm 2026, cô đứng thứ 17 trên bảng xếp hạng tổng hợp WPR nữ với 3,737.5 điểm và đứng thứ 4 trên bảng xếp hạng đơn PPA. Chỉ số DUPR của cô là 5.827 ở nội dung đơn và 5.890 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "brooke-buckner",
  "newsTitleToken": "Brooke Buckner"
};

export const AUGUSTUS_GE: PlayerProfile = {
  "slug": "augustus-ge",
  "name": "Augustus Ge",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 19,
  "wprPoints": "3,145",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.075",
    "doubles": "6.277",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "2",
        "vi": "2"
      },
      "sub": {
        "en": "Men's doubles with JW Johnson, Daytona Beach",
        "vi": "Đôi nam cùng JW Johnson, Daytona Beach"
      }
    }
  ],
  "turnedPro": 2023,
  "heightCm": 185,
  "plays": {
    "en": "Left-handed",
    "vi": "Tay trái"
  },
  "residence": {
    "en": "Phoenix, Arizona",
    "vi": "Phoenix, Arizona"
  },
  "heroImage": "/images/players/augustus-ge-hero.webp",
  "heroImage768": "/images/players/augustus-ge-hero-768.webp",
  "heroAlt": {
    "en": "Augustus Ge stands alone in a wide defensive stance during a singles match, wearing a gray long-sleeve shirt and a Dallas Flash cap, with the ball in mid-air beside him.",
    "vi": "Augustus Ge đứng một mình trong tư thế phòng thủ chân dang rộng ở một trận đấu đơn, mặc áo dài tay màu xám và đội mũ Dallas Flash, với quả bóng đang bay bên cạnh."
  },
  "meta": {
    "en": {
      "title": "Augustus Ge - Profile, Rankings, Titles and News",
      "description": "Augustus Ge is a left-handed pickleball pro from Phoenix, Arizona, with 2 PPA Tour men's doubles titles alongside JW Johnson."
    },
    "vi": {
      "title": "Augustus Ge - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Augustus Ge là tay vợt pickleball thuận tay trái đến từ Phoenix, Arizona, có 2 danh hiệu đôi nam PPA Tour cùng JW Johnson."
    }
  },
  "bio": {
    "en": [
      "Augustus Ge, known as \"Augie,\" is a professional pickleball player from the United States who lives in Phoenix, Arizona. The 185 cm left-hander is No. 19 in the men's composite World Pickleball Ranking (WPR) with 3,145 points in the November 25, 2026 snapshot. His DUPR ratings are 6.075 in singles and 6.277 in doubles.",
      "Ge turned pro in 2023 and moved into pickleball full-time in 2024. His 2 PPA Tour titles both came in men's doubles with JW Johnson at Daytona Beach: the Florida Dairy Farmers Daytona Beach Open in December 2025 and the Proton Daytona Beach Open in November 2026. He also earned men's doubles silver with Len Yang on his Asian tour debut at the PPA Tour Asia 1000 Leapmotor Kuala Lumpur Cup in September 2026.",
      "Born and raised in Phoenix, Ge played collegiate tennis at the University of New Mexico and the University of Arizona while earning a bachelor's degree in mathematics. He later completed a master's in biostatistics at Brown University, where he also played collegiate table tennis. Before pickleball, he worked in data science and biostatistics. He continues to compete on the PPA Tour and represents Dallas Flash in MLP."
    ],
    "vi": [
      "Augustus Ge, được biết đến với biệt danh \"Augie\", là tay vợt pickleball chuyên nghiệp của Hoa Kỳ, hiện sống tại Phoenix, Arizona. Anh cao 185 cm và thuận tay trái. Theo dữ liệu ngày 25 tháng 11 năm 2026, anh đứng thứ 19 trên bảng xếp hạng tổng hợp nam World Pickleball Ranking (WPR) với 3,145 điểm. Chỉ số DUPR của anh là 6.075 ở nội dung đơn và 6.277 ở nội dung đôi.",
      "Ge trở thành vận động viên chuyên nghiệp năm 2023 và chuyển sang thi đấu pickleball toàn thời gian năm 2024. Anh giành 2 danh hiệu đôi nam PPA Tour cùng JW Johnson tại Daytona Beach: Florida Dairy Farmers Daytona Beach Open vào tháng 12 năm 2025 và Proton Daytona Beach Open vào tháng 11 năm 2026. Anh còn giành huy chương bạc đôi nam cùng Len Yang tại PPA Tour Asia 1000 Leapmotor Kuala Lumpur Cup vào tháng 9 năm 2026, trong lần đầu tham dự hệ thống giải châu Á.",
      "Sinh ra và lớn lên tại Phoenix, Ge từng thi đấu quần vợt ở cấp đại học tại University of New Mexico và University of Arizona trong thời gian theo học cử nhân toán học. Sau đó, anh hoàn thành bằng thạc sĩ thống kê sinh học tại Brown University, nơi anh cũng thi đấu bóng bàn ở cấp đại học. Trước khi chơi pickleball, anh làm việc trong lĩnh vực khoa học dữ liệu và thống kê sinh học. Anh tiếp tục thi đấu trên PPA Tour và khoác áo Dallas Flash tại MLP."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Proton Daytona Beach Open men's doubles title",
        "vi": "Vô địch đôi nam tại Proton Daytona Beach Open"
      },
      "detail": {
        "en": "Won his second PPA Tour title with JW Johnson in November 2026, defeating Andrei Daescu and Christian Alshon in the final.",
        "vi": "Cùng JW Johnson giành danh hiệu PPA Tour thứ 2 vào tháng 11 năm 2026, đánh bại Andrei Daescu và Christian Alshon trong trận chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Florida Dairy Farmers Daytona Beach Open men's doubles title",
        "vi": "Vô địch đôi nam tại Florida Dairy Farmers Daytona Beach Open"
      },
      "detail": {
        "en": "Claimed his first PPA Tour title with JW Johnson in December 2025, beating Riley Newman and Noe Khlif in the final.",
        "vi": "Giành danh hiệu PPA Tour đầu tiên cùng JW Johnson vào tháng 12 năm 2025, đánh bại Riley Newman và Noe Khlif trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA Tour Asia 1000 Leapmotor Kuala Lumpur Cup men's doubles silver",
        "vi": "Huy chương bạc đôi nam tại PPA Tour Asia 1000 Leapmotor Kuala Lumpur Cup"
      },
      "detail": {
        "en": "Took silver with Len Yang on his Asian tour debut in September 2026, losing 11-9, 11-4 to Gabriel Tardio and Noe Khlif in the final.",
        "vi": "Giành huy chương bạc cùng Len Yang trong lần đầu tham dự hệ thống giải châu Á vào tháng 9 năm 2026, thua Gabriel Tardio và Noe Khlif 11-9, 11-4 ở chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Sacramento Vintage Open men's doubles final",
        "vi": "Chung kết đôi nam tại Sacramento Vintage Open"
      },
      "detail": {
        "en": "Reached the final with James Ignatowich in September 2025, finishing runner-up to Dylan Frazier and JW Johnson.",
        "vi": "Cùng James Ignatowich vào chung kết tháng 9 năm 2025, sau đó thua Dylan Frazier và JW Johnson."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "North Carolina Cup men's doubles final",
        "vi": "Chung kết đôi nam tại North Carolina Cup"
      },
      "detail": {
        "en": "Reached the final with Jaume Martinez Vich, losing to Ben and Collin Johns.",
        "vi": "Cùng Jaume Martinez Vich vào chung kết, sau đó thua Ben và Collin Johns."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Augustus Ge from?",
        "a": "He was born and raised in Phoenix, Arizona, and still lives there."
      },
      {
        "q": "What did Augustus Ge do before pickleball?",
        "a": "He played collegiate tennis at the University of New Mexico and the University of Arizona while earning a bachelor's degree in mathematics, then completed a master's in biostatistics at Brown University, where he also played collegiate table tennis. He worked in data science and biostatistics before pickleball."
      },
      {
        "q": "Is Augustus Ge left-handed?",
        "a": "Yes, Ge plays left-handed."
      },
      {
        "q": "Has Augustus Ge won a PPA Tour title?",
        "a": "Yes, he has won 2 PPA Tour men's doubles titles, both with JW Johnson at Daytona Beach, in December 2025 and November 2026."
      },
      {
        "q": "How is Augustus Ge ranked?",
        "a": "In the November 25, 2026 snapshot, he is No. 19 in the men's composite World Pickleball Ranking with 3,145 points. His DUPR ratings are 6.075 in singles and 6.277 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Augustus Ge đến từ đâu?",
        "a": "Anh sinh ra và lớn lên tại Phoenix, Arizona và hiện vẫn sống ở đây."
      },
      {
        "q": "Trước khi chơi pickleball, Augustus Ge đã làm gì?",
        "a": "Anh từng thi đấu quần vợt ở cấp đại học tại University of New Mexico và University of Arizona trong thời gian theo học cử nhân toán học, sau đó hoàn thành bằng thạc sĩ thống kê sinh học tại Brown University, nơi anh cũng thi đấu bóng bàn ở cấp đại học. Trước khi chơi pickleball, anh làm việc trong lĩnh vực khoa học dữ liệu và thống kê sinh học."
      },
      {
        "q": "Augustus Ge có thuận tay trái không?",
        "a": "Có, Ge là tay vợt thuận tay trái."
      },
      {
        "q": "Augustus Ge đã từng giành danh hiệu PPA Tour chưa?",
        "a": "Có, anh đã giành 2 danh hiệu đôi nam PPA Tour, đều cùng JW Johnson tại Daytona Beach, vào tháng 12 năm 2025 và tháng 11 năm 2026."
      },
      {
        "q": "Augustus Ge được xếp hạng như thế nào?",
        "a": "Theo dữ liệu ngày 25 tháng 11 năm 2026, anh đứng thứ 19 trên bảng xếp hạng tổng hợp nam World Pickleball Ranking với 3,145 điểm. Chỉ số DUPR của anh là 6.075 ở nội dung đơn và 6.277 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "augustus-ge",
  "newsTitleToken": "Augustus Ge"
};

export const RILEY_NEWMAN: PlayerProfile = {
  "slug": "riley-newman",
  "name": "Riley Newman",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 23,
  "wprPoints": "2,806.25",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "doubles": "6.651",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour gold medals",
        "vi": "Huy chương vàng PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "20+",
        "vi": "20+"
      },
      "sub": {
        "en": "One of the winningest men's doubles players on tour",
        "vi": "Một trong những tay vợt đôi nam giành nhiều chiến thắng nhất trong hệ thống giải đấu"
      }
    }
  ],
  "turnedPro": 2018,
  "heightCm": 187,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "New York, New York",
    "vi": "New York, New York"
  },
  "heroImage": "/images/players/riley-newman-hero.webp",
  "heroImage768": "/images/players/riley-newman-hero-768.webp",
  "heroAlt": {
    "en": "Riley Newman celebrates at the net with his arms spread, wearing a white shirt, as the only player in frame.",
    "vi": "Riley Newman mặc áo trắng, dang rộng hai tay ăn mừng bên lưới và là tay vợt duy nhất trong khung hình."
  },
  "meta": {
    "en": {
      "title": "Riley Newman - Profile, Rankings, Titles and News",
      "description": "Riley Newman is a United States doubles specialist with 20+ career PPA gold medals."
    },
    "vi": {
      "title": "Riley Newman - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Riley Newman là tay vợt pickleball Hoa Kỳ chuyên đánh đôi với 20+ huy chương vàng PPA trong sự nghiệp."
    }
  },
  "bio": {
    "en": [
      "Riley Newman is a professional pickleball player from the United States who specializes in men's and mixed doubles. In the November 25, 2026 snapshot, he ranked No. 23 in the men's composite World Pickleball Ranking with 2,806.25 points. His DUPR doubles rating is 6.651.",
      "Newman turned pro in 2018 and has earned 20+ career PPA gold medals, placing him among the most decorated men's doubles players in PPA history. With Matt Wright, he medaled in 27 of 27 events and won 8 titles from January 2022 to June 2023. In November 2024, he won the Lapiplasty Pickleball World Championships men's doubles title with Hayden Patriquin.",
      "Originally from Whidbey Island, Washington, Newman grew up in a family of seven children and played Division I tennis on scholarship in Seattle. He took up pickleball with Lindsey Newman, and they won mixed doubles gold at their first 5.0 tournament. The 187 cm right-hander now lives in New York, New York. The Brooklyn Pickleball Team kept him for the 2026 MLP season, continuing his involvement in team competition."
    ],
    "vi": [
      "Riley Newman là tay vợt pickleball chuyên nghiệp của Hoa Kỳ, chuyên thi đấu đôi nam và đôi nam nữ. Theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026, anh đứng thứ 23 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nam với 2,806.25 điểm. Chỉ số DUPR đôi của anh là 6.651.",
      "Newman chuyển sang thi đấu chuyên nghiệp năm 2018 và đã giành 20+ huy chương vàng PPA trong sự nghiệp, thuộc nhóm tay vợt đôi nam giàu thành tích nhất lịch sử PPA. Từ tháng 1 năm 2022 đến tháng 6 năm 2023, anh cùng Matt Wright giành huy chương ở 27 trên 27 giải và đoạt 8 danh hiệu. Tháng 11 năm 2024, anh vô địch đôi nam tại Lapiplasty Pickleball World Championships cùng Hayden Patriquin.",
      "Xuất thân từ Whidbey Island, Washington, Newman lớn lên trong gia đình có bảy anh chị em và từng chơi quần vợt Division I theo diện học bổng tại Seattle. Anh bắt đầu chơi pickleball cùng Lindsey Newman, và cả hai giành huy chương vàng đôi nam nữ tại giải 5.0 đầu tiên họ tham dự. Tay vợt thuận tay phải cao 187 cm hiện sống tại New York, New York. Brooklyn Pickleball Team giữ anh trong đội hình cho mùa giải MLP 2026, tiếp nối hành trình thi đấu đồng đội của anh."
    ]
  },
  "titles": [
    {
      "year": 2024,
      "title": {
        "en": "Lapiplasty Pickleball World Championships men's doubles title",
        "vi": "Vô địch đôi nam tại Lapiplasty Pickleball World Championships"
      },
      "detail": {
        "en": "Won men's doubles with Hayden Patriquin in November 2024, defeating Pablo Tellez and Dekel Bar in the final.",
        "vi": "Vô địch đôi nam cùng Hayden Patriquin vào tháng 11 năm 2024, đánh bại Pablo Tellez và Dekel Bar trong trận chung kết."
      }
    },
    {
      "year": 2022,
      "title": {
        "en": "8 titles with Matt Wright",
        "vi": "8 danh hiệu cùng Matt Wright"
      },
      "detail": {
        "en": "From January 2022 to June 2023, Newman and Matt Wright medaled in 27 of 27 events and won 8 titles together.",
        "vi": "Từ tháng 1 năm 2022 đến tháng 6 năm 2023, Newman và Matt Wright giành huy chương ở 27 trên 27 giải và cùng đoạt 8 danh hiệu."
      }
    },
    {
      "year": 2021,
      "title": {
        "en": "USA Pickleball National Championships titles",
        "vi": "Các danh hiệu tại USA Pickleball National Championships"
      },
      "detail": {
        "en": "Won men's doubles at the USA Pickleball National Championships and partnered Lindsey Newman to win mixed doubles at the same event.",
        "vi": "Vô địch đôi nam tại USA Pickleball National Championships, đồng thời giành danh hiệu đôi nam nữ cùng Lindsey Newman tại giải đấu này."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Virginia Beach Open men's doubles runner-up",
        "vi": "Á quân đôi nam tại Virginia Beach Open"
      },
      "detail": {
        "en": "Reached the men's doubles final with Noe Khlif in October 2026, finishing runner-up to Elliott Schupp and Jaume Martinez Vich.",
        "vi": "Vào chung kết đôi nam cùng Noe Khlif vào tháng 10 năm 2026, giành ngôi á quân sau khi thua Elliott Schupp và Jaume Martinez Vich."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Florida Dairy Farmers Daytona Beach Open men's doubles silver",
        "vi": "Huy chương bạc đôi nam tại Florida Dairy Farmers Daytona Beach Open"
      },
      "detail": {
        "en": "Won men's doubles silver with Noe Khlif in December 2025, losing the final to Augustus Ge and JW Johnson.",
        "vi": "Giành huy chương bạc đôi nam cùng Noe Khlif vào tháng 12 năm 2025, thua Augustus Ge và JW Johnson trong trận chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Riley Newman from?",
        "a": "He is originally from Whidbey Island, Washington, and now lives in New York, New York."
      },
      {
        "q": "How many PPA titles has Riley Newman won?",
        "a": "He has won 20+ career PPA gold medals."
      },
      {
        "q": "Who is Riley Newman's most famous partner?",
        "a": "Matt Wright was his partner from January 2022 to June 2023, when they medaled in 27 of 27 events and won 8 titles together."
      },
      {
        "q": "Which MLP team does Riley Newman play for?",
        "a": "He plays for the Brooklyn Pickleball Team, which kept him for the 2026 MLP season."
      },
      {
        "q": "How is Riley Newman ranked?",
        "a": "He ranked No. 23 in the men's composite World Pickleball Ranking with 2,806.25 points in the November 25, 2026 snapshot. His DUPR doubles rating is 6.651."
      }
    ],
    "vi": [
      {
        "q": "Riley Newman đến từ đâu?",
        "a": "Anh xuất thân từ Whidbey Island, Washington, và hiện sống tại New York, New York."
      },
      {
        "q": "Riley Newman đã giành bao nhiêu danh hiệu PPA?",
        "a": "Anh đã giành 20+ huy chương vàng PPA trong sự nghiệp."
      },
      {
        "q": "Ai là người đánh cặp nổi tiếng nhất của Riley Newman?",
        "a": "Matt Wright là người đánh cặp với anh từ tháng 1 năm 2022 đến tháng 6 năm 2023; họ giành huy chương ở 27 trên 27 giải và cùng đoạt 8 danh hiệu."
      },
      {
        "q": "Riley Newman thi đấu cho đội MLP nào?",
        "a": "Anh thi đấu cho Brooklyn Pickleball Team, đội đã giữ anh trong đội hình cho mùa giải MLP 2026."
      },
      {
        "q": "Riley Newman được xếp hạng như thế nào?",
        "a": "Theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026, anh đứng thứ 23 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nam với 2,806.25 điểm. Chỉ số DUPR đôi của anh là 6.651."
      }
    ]
  },
  "newsSlugToken": "riley-newman",
  "newsTitleToken": "Riley Newman"
};

export const TING_CHIEH_WEI: PlayerProfile = {
  "slug": "ting-chieh-wei",
  "name": "Ting Chieh Wei",
  "hasVi": true,
  "country": {
    "en": "Chinese Taipei",
    "vi": "Đài Bắc Trung Hoa"
  },
  "countryCode": "tw",
  "tourLabel": "PPA Tour / PPA Tour Asia / MLP Asia",
  "wprRank": 22,
  "wprPoints": "3,155",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.042",
    "doubles": "5.753",
    "note": {
      "en": "DUPR ratings shown on the player's official pickleball.com profile, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo hồ sơ chính thức của VĐV trên pickleball.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2026,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Taipei",
    "vi": "Đài Bắc"
  },
  "heroImage": "/images/players/ting-chieh-wei-hero.webp",
  "heroImage768": "/images/players/ting-chieh-wei-hero-768.webp",
  "heroAlt": {
    "en": "Ting Chieh Wei is the only player in frame, setting up a two-handed backhand in a black Chicago Slice tank and white visor, with her braid and arm tattoos visible.",
    "vi": "Ting Chieh Wei là vận động viên duy nhất trong khung hình, đang chuẩn bị đánh trái tay bằng hai tay trong áo ba lỗ Chicago Slice màu đen và mũ lưỡi trai hở chóp màu trắng, với bím tóc và hình xăm trên cánh tay hiện rõ."
  },
  "meta": {
    "en": {
      "title": "Ting Chieh Wei - Profile, Rankings, Titles and News",
      "description": "Ting Chieh Wei represents Chinese Taipei and ranks No. 22 in the women's WPR with 3,155 points in the November 25, 2026 snapshot."
    },
    "vi": {
      "title": "Ting Chieh Wei - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Ting Chieh Wei đại diện Chinese Taipei, đứng thứ 22 trên bảng WPR nữ với 3,155 điểm trong dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Ting Chieh Wei is a right-handed professional pickleball player based in Taipei who represents Chinese Taipei. She ranks No. 22 in the women's composite World Pickleball Ranking, with 3,155 points in the November 25, 2026 snapshot; her official pickleball.com profile lists DUPR ratings of 5.042 in singles and 5.753 in doubles.",
      "Wei's breakthrough came on PPA Tour Asia in 2025, when she won three straight women's doubles titles with three different partners: Xiao Yi Wang-Beckvall at the Panas Malaysia Open, Roos van Reek at the Hong Kong Open and Yufei Long at the Sansan Fukuoka Open. She ended the inaugural season as the women's doubles No. 1 with 4,700 points.",
      "Selected for the inaugural UPA Asia Trailblazers class in 2025, Wei turned professional in 2026. Her career now extends to the PPA Tour in the United States, where she partners Lacy Schneemann in women's doubles, and MLP with the Chicago Slice; she also holds a roster place with the Dragon Warriors in MLP Asia."
    ],
    "vi": [
      "Ting Chieh Wei là vận động viên pickleball chuyên nghiệp thuận tay phải, sinh sống tại Taipei và đại diện Chinese Taipei. Cô xếp hạng 22 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nữ, với 3,155 điểm trong dữ liệu ngày 25 tháng 11 năm 2026; hồ sơ chính thức trên pickleball.com ghi chỉ số DUPR của cô là 5.042 ở nội dung đơn và 5.753 ở nội dung đôi.",
      "Wei có bước đột phá trên PPA Tour Asia vào năm 2025 khi giành ba chức vô địch đôi nữ liên tiếp cùng ba người đánh cặp khác nhau: Xiao Yi Wang-Beckvall tại Panas Malaysia Open, Roos van Reek tại Hong Kong Open và Yufei Long tại Sansan Fukuoka Open. Cô kết thúc mùa giải đầu tiên ở vị trí số 1 đôi nữ với 4,700 điểm.",
      "Wei được chọn vào nhóm UPA Asia Trailblazers đầu tiên năm 2025 và chuyển sang thi đấu chuyên nghiệp vào năm 2026. Hiện cô thi đấu trên PPA Tour tại Hoa Kỳ, đánh đôi nữ cùng Lacy Schneemann, góp mặt ở MLP trong màu áo Chicago Slice và có tên trong danh sách đội Dragon Warriors tại MLP Asia."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "PPA Tour Asia year-end women's doubles No. 1",
        "vi": "Số 1 đôi nữ cuối mùa PPA Tour Asia"
      },
      "detail": {
        "en": "Wei finished the inaugural PPA Tour Asia season as the women's doubles No. 1 with 4,700 points, after three golds, two silvers and a bronze.",
        "vi": "Wei kết thúc mùa giải PPA Tour Asia đầu tiên ở vị trí số 1 đôi nữ với 4,700 điểm, sau ba huy chương vàng, hai huy chương bạc và một huy chương đồng."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Sansan Fukuoka Open women's doubles title",
        "vi": "Vô địch đôi nữ tại Sansan Fukuoka Open"
      },
      "detail": {
        "en": "With Yufei Long, Wei beat Danni-Elle Townsend and Nicola Schoeman 6-11, 11-6, 11-4 for her third straight women's doubles title, each with a different partner. She also took women's singles bronze and mixed doubles silver with Len Yang.",
        "vi": "Đánh cặp cùng Yufei Long, Wei thắng Danni-Elle Townsend và Nicola Schoeman 6-11, 11-6, 11-4 để giành chức vô địch đôi nữ thứ ba liên tiếp, mỗi lần cùng một người đánh cặp khác nhau. Cô còn giành huy chương đồng đơn nữ và huy chương bạc đôi nam nữ cùng Len Yang."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Hong Kong Open women's doubles title",
        "vi": "Vô địch đôi nữ tại Hong Kong Open"
      },
      "detail": {
        "en": "Partnering Roos van Reek, Wei beat Xiao Yi Wang-Beckvall and Yufei Long 11-4, 11-3 to win her second straight PPA Tour Asia women's doubles gold.",
        "vi": "Đánh cặp cùng Roos van Reek, Wei thắng Xiao Yi Wang-Beckvall và Yufei Long 11-4, 11-3 để giành huy chương vàng đôi nữ PPA Tour Asia thứ hai liên tiếp."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Panas Malaysia Open women's doubles title",
        "vi": "Vô địch đôi nữ tại Panas Malaysia Open"
      },
      "detail": {
        "en": "Wei and Xiao Yi Wang-Beckvall beat Mihae Kwon and Yufei Long 11-5, 10-12, 11-4 in the women's doubles final at the inaugural PPA Tour Asia stop.",
        "vi": "Wei và Xiao Yi Wang-Beckvall thắng Mihae Kwon và Yufei Long 11-5, 10-12, 11-4 trong trận chung kết đôi nữ ở chặng đấu đầu tiên của PPA Tour Asia."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Ting Chieh Wei from?",
        "a": "She represents Chinese Taipei and is based in Taipei."
      },
      {
        "q": "What is Ting Chieh Wei known for on PPA Tour Asia?",
        "a": "She won three straight women's doubles golds with three different partners in the inaugural PPA Tour Asia season. She finished 2025 as the tour's women's doubles No. 1."
      },
      {
        "q": "When did Ting Chieh Wei turn professional?",
        "a": "Her official pickleball.com profile lists 2026 as the year she turned professional."
      },
      {
        "q": "Which MLP teams does Ting Chieh Wei play for?",
        "a": "She plays for the Chicago Slice in Major League Pickleball in the United States and is listed on the Dragon Warriors roster in MLP Asia as Jamie Wei."
      },
      {
        "q": "How is Ting Chieh Wei ranked?",
        "a": "She was No. 22 in the women's composite World Pickleball Ranking snapshot on November 25, 2026, with 3,155 points. Her official pickleball.com profile lists DUPR ratings of 5.042 in singles and 5.753 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Ting Chieh Wei đến từ đâu?",
        "a": "Cô đại diện Chinese Taipei và sinh sống tại Taipei."
      },
      {
        "q": "Ting Chieh Wei được biết đến với thành tích nào trên PPA Tour Asia?",
        "a": "Cô giành ba huy chương vàng đôi nữ liên tiếp cùng ba người đánh cặp khác nhau trong mùa giải đầu tiên của PPA Tour Asia. Cô kết thúc năm 2025 ở vị trí số 1 đôi nữ của PPA Tour Asia."
      },
      {
        "q": "Ting Chieh Wei chuyển sang thi đấu chuyên nghiệp khi nào?",
        "a": "Theo hồ sơ chính thức trên pickleball.com, cô chuyển sang thi đấu chuyên nghiệp vào năm 2026."
      },
      {
        "q": "Ting Chieh Wei thi đấu cho những đội MLP nào?",
        "a": "Cô thi đấu cho Chicago Slice ở Major League Pickleball tại Hoa Kỳ và có tên trong danh sách đội Dragon Warriors tại MLP Asia dưới tên Jamie Wei."
      },
      {
        "q": "Ting Chieh Wei có thứ hạng như thế nào?",
        "a": "Trong dữ liệu ngày 25 tháng 11 năm 2026, cô xếp hạng 22 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nữ với 3,155 điểm. Hồ sơ chính thức của cô trên pickleball.com ghi chỉ số DUPR là 5.042 ở nội dung đơn và 5.753 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "ting-chieh-wei",
  "newsTitleToken": "Ting Chieh Wei"
};

export const JUDIT_CASTILLO: PlayerProfile = {
  "slug": "judit-castillo",
  "name": "Judit Castillo",
  "hasVi": true,
  "country": {
    "en": "Spain",
    "vi": "Tây Ban Nha"
  },
  "countryCode": "es",
  "tourLabel": "PPA Tour",
  "wprRank": 21,
  "wprPoints": "3,328.75",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.793",
    "doubles": "5.818",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "2",
        "vi": "2"
      },
      "sub": {
        "en": "Austin 2024 and Daytona Beach 2026",
        "vi": "Austin 2024 và Daytona Beach 2026"
      }
    }
  ],
  "turnedPro": 2025,
  "heightCm": 165,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Dallas, Texas",
    "vi": "Dallas, Texas"
  },
  "heroImage": "/images/players/judit-castillo-hero.webp",
  "heroImage768": "/images/players/judit-castillo-hero-768.webp",
  "heroAlt": {
    "en": "Judit Castillo, the only player in frame, walks on a green court in Virginia Beach after a point, wearing a dark purple kit with her paddle down and fist clenched.",
    "vi": "Judit Castillo, tay vợt duy nhất trong khung hình, đi bộ trên sân màu xanh lá tại Virginia Beach sau một pha bóng, trong bộ trang phục tím đậm, với vợt buông thấp và bàn tay nắm chặt."
  },
  "meta": {
    "en": {
      "title": "Judit Castillo - Profile, Rankings, Titles and News",
      "description": "Judit Castillo represents Spain, holds 2 PPA Tour titles and ranks 21 in the women's WPR snapshot dated November 25, 2026."
    },
    "vi": {
      "title": "Judit Castillo - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Judit Castillo đại diện Tây Ban Nha, có 2 danh hiệu PPA Tour và xếp thứ 21 trên bảng WPR nữ ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Judit Castillo Gargallo, who competes as Judit Castillo, represents Spain on the PPA Tour and is based in Dallas, Texas. In the women's composite World Pickleball Ranking (WPR) snapshot dated November 25, 2026, she is No. 21 with 3,328.75 points. Listed under her full name on the DUPR tables, she has ratings of 5.793 in singles and 5.818 in doubles.",
      "Castillo made her professional pickleball debut at the 2022 Texas Open and left her jobs as a tennis pro and personal trainer to play full-time in February 2023; the PPA Tour and pickleball.com list 2025 as her turned-pro year. Her 2 career PPA Tour titles came in women's singles at the Veolia Austin Open in 2024 and the Proton Daytona Beach Open in November 2026. At Daytona Beach, she beat top seed Brooke Buckner in the semifinals and Kiora Kunimoto 12-10, 11-2 in the final. She also completed a triple crown at the PPA Tour Europe Barcelona 250 in September 2026.",
      "Before pickleball, Castillo played NCAA Division I tennis at Northwestern State University of Louisiana on a full scholarship. Nicknamed \"Sparky,\" she is right-handed and stands 165 cm. After earlier appearances on the APP Tour, she now competes on the PPA Tour; the available profile information does not specify her next tournament."
    ],
    "vi": [
      "Judit Castillo Gargallo thi đấu với tên Judit Castillo, đại diện Tây Ban Nha trên PPA Tour và sống tại Dallas, Texas. Trong bản cập nhật bảng xếp hạng tổng hợp World Pickleball Ranking (WPR) nữ ngày 25 tháng 11 năm 2026, cô đứng thứ 21 với 3,328.75 điểm. DUPR liệt kê cô dưới tên đầy đủ, với mức điểm 5.793 ở nội dung đơn và 5.818 ở nội dung đôi.",
      "Castillo dự giải pickleball chuyên nghiệp đầu tiên tại Texas Open năm 2022 rồi thôi làm huấn luyện viên quần vợt và huấn luyện viên cá nhân để thi đấu toàn thời gian từ tháng 2 năm 2023; PPA Tour và pickleball.com ghi năm 2025 là năm cô chuyển sang chuyên nghiệp. Cả 2 danh hiệu PPA Tour trong sự nghiệp của cô đều ở nội dung đơn nữ, tại Veolia Austin Open năm 2024 và Proton Daytona Beach Open vào tháng 11 năm 2026. Tại Daytona Beach, cô thắng hạt giống hàng đầu Brooke Buckner ở bán kết và Kiora Kunimoto với tỷ số 12-10, 11-2 ở chung kết. Cô cũng giành cú ăn ba tại PPA Tour Europe Barcelona 250 vào tháng 9 năm 2026.",
      "Trước khi chuyển sang pickleball, Castillo chơi quần vợt NCAA Division I tại Northwestern State University of Louisiana với học bổng toàn phần. Có biệt danh \"Sparky\", cô thuận tay phải và cao 165 cm. Sau giai đoạn từng thi đấu trên APP Tour, cô hiện tranh tài trên PPA Tour; thông tin hồ sơ hiện có chưa nêu giải đấu tiếp theo của cô."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Proton Daytona Beach Open - women's singles gold",
        "vi": "Proton Daytona Beach Open - huy chương vàng đơn nữ"
      },
      "detail": {
        "en": "Won her second career PPA Tour title in November 2026, beating top seed Brooke Buckner in the semifinals and Kiora Kunimoto 12-10, 11-2 in the final.",
        "vi": "Giành danh hiệu PPA Tour thứ 2 trong sự nghiệp vào tháng 11 năm 2026, thắng hạt giống hàng đầu Brooke Buckner ở bán kết và Kiora Kunimoto với tỷ số 12-10, 11-2 ở chung kết."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Veolia Austin Open - women's singles gold",
        "vi": "Veolia Austin Open - huy chương vàng đơn nữ"
      },
      "detail": {
        "en": "Won her first career PPA Tour title with women's singles gold at the Veolia Austin Open.",
        "vi": "Giành danh hiệu PPA Tour đầu tiên trong sự nghiệp với huy chương vàng đơn nữ tại Veolia Austin Open."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA Tour Europe Barcelona 250 - triple crown",
        "vi": "PPA Tour Europe Barcelona 250 - cú ăn ba"
      },
      "detail": {
        "en": "Won women's singles, women's doubles and mixed doubles in September 2026.",
        "vi": "Giành chức vô địch đơn nữ, đôi nữ và đôi nam nữ vào tháng 9 năm 2026."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "APP Sunmed Sacramento Open - women's pro singles gold",
        "vi": "APP Sunmed Sacramento Open - huy chương vàng đơn nữ chuyên nghiệp"
      },
      "detail": {
        "en": "Won gold in women's professional singles at the APP Sunmed Sacramento Open.",
        "vi": "Giành huy chương vàng nội dung đơn nữ chuyên nghiệp tại APP Sunmed Sacramento Open."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Biofreeze USA Pickleball National Championships - bronze",
        "vi": "Biofreeze USA Pickleball National Championships - huy chương đồng"
      },
      "detail": {
        "en": "Earned bronze at the Biofreeze USA Pickleball National Championships.",
        "vi": "Giành huy chương đồng tại Biofreeze USA Pickleball National Championships."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Judit Castillo from?",
        "a": "She is from Spain and is based in Dallas, Texas. Her full name is Judit Castillo Gargallo, and she played college tennis at Northwestern State University of Louisiana before switching to pickleball."
      },
      {
        "q": "What is Judit Castillo's nickname?",
        "a": "Her nickname is \"Sparky,\" as listed on her pickleball.com profile."
      },
      {
        "q": "Has Judit Castillo won a PPA Tour title?",
        "a": "Yes, she has 2 PPA Tour women's singles titles: the 2024 Veolia Austin Open and the Proton Daytona Beach Open in November 2026. At Daytona Beach, she beat top seed Brooke Buckner in the semifinals and Kiora Kunimoto in the final."
      },
      {
        "q": "When did Judit Castillo turn professional?",
        "a": "The PPA Tour and pickleball.com list 2025 as her turned-pro year. She had already played her first professional event at the 2022 Texas Open and begun playing full-time in February 2023."
      },
      {
        "q": "How is Judit Castillo ranked?",
        "a": "She is No. 21 in the women's composite World Pickleball Ranking snapshot dated November 25, 2026, with 3,328.75 points. Her DUPR ratings are 5.793 in singles and 5.818 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Judit Castillo đến từ đâu?",
        "a": "Cô đến từ Tây Ban Nha và sống tại Dallas, Texas. Tên đầy đủ của cô là Judit Castillo Gargallo, và cô từng chơi quần vợt đại học tại Northwestern State University of Louisiana trước khi chuyển sang pickleball."
      },
      {
        "q": "Biệt danh của Judit Castillo là gì?",
        "a": "Biệt danh của cô là \"Sparky\", được ghi trên hồ sơ pickleball.com."
      },
      {
        "q": "Judit Castillo đã từng giành danh hiệu PPA Tour chưa?",
        "a": "Có, cô đã giành 2 danh hiệu đơn nữ PPA Tour: Veolia Austin Open năm 2024 và Proton Daytona Beach Open vào tháng 11 năm 2026. Tại Daytona Beach, cô thắng hạt giống hàng đầu Brooke Buckner ở bán kết và Kiora Kunimoto ở chung kết."
      },
      {
        "q": "Judit Castillo chuyển sang thi đấu chuyên nghiệp khi nào?",
        "a": "PPA Tour và pickleball.com ghi năm 2025 là năm cô chuyển sang thi đấu chuyên nghiệp. Trước đó, cô đã dự giải chuyên nghiệp đầu tiên tại Texas Open năm 2022 và bắt đầu thi đấu toàn thời gian từ tháng 2 năm 2023."
      },
      {
        "q": "Judit Castillo có thứ hạng như thế nào?",
        "a": "Cô đứng thứ 21 trên bảng xếp hạng tổng hợp World Pickleball Ranking nữ trong bản cập nhật ngày 25 tháng 11 năm 2026, với 3,328.75 điểm. Điểm DUPR của cô là 5.793 ở nội dung đơn và 5.818 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "judit-castillo",
  "newsTitleToken": "Judit Castillo"
};

export const ARMAAN_BHATIA: PlayerProfile = {
  "slug": "armaan-bhatia",
  "name": "Armaan Bhatia",
  "hasVi": true,
  "country": {
    "en": "India",
    "vi": "Ấn Độ"
  },
  "countryCode": "in",
  "tourLabel": "PPA Tour / PPA Tour Asia",
  "wprRank": 21,
  "wprPoints": "2,943.75",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.498",
    "doubles": "6.212",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings and the player's official pickleball.com profile, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com và hồ sơ chính thức của VĐV trên pickleball.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2025,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Mumbai, Maharashtra",
    "vi": "Mumbai, Maharashtra"
  },
  "heroImage": "/images/players/armaan-bhatia-hero.webp",
  "heroImage768": "/images/players/armaan-bhatia-hero-768.webp",
  "heroAlt": {
    "en": "Armaan Bhatia celebrates with a raised fist and a paddle in his other hand at the APP New York City Open, the only player in frame.",
    "vi": "Armaan Bhatia là tay vợt duy nhất trong khung hình tại APP New York City Open, giơ nắm tay ăn mừng và cầm vợt ở tay còn lại."
  },
  "meta": {
    "en": {
      "title": "Armaan Bhatia - Profile, Rankings, Titles and News",
      "description": "Armaan Bhatia represents India on the PPA Tour and PPA Tour Asia and is No. 21 in the men's World Pickleball Ranking."
    },
    "vi": {
      "title": "Armaan Bhatia - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Armaan Bhatia đại diện Ấn Độ trên PPA Tour và PPA Tour Asia, đứng thứ 21 trên bảng World Pickleball Ranking nam."
    }
  },
  "bio": {
    "en": [
      "Armaan Bhatia is a right-handed professional pickleball player based in Mumbai, Maharashtra, representing India. He is India's leading men's pro on the PPA Tour and PPA Tour Asia. In the November 25, 2026 snapshot of the men's composite World Pickleball Ranking, he was No. 21 with 2,943.75 points. His DUPR doubles rating is 6.212 in the public rankings table, while his official profile lists a singles rating of 5.498.",
      "Bhatia's first professional pickleball tournament was the Bainbridge Cup in Mumbai in 2022. He went full-time in November 2023, and his official profile lists 2025 as the year he turned pro. In October 2024, he swept the PWR DUPR India Masters triple crown, winning singles, men's doubles with Harsh Mehta and mixed doubles with Roos van Reek. Back-to-back APP Tour men's singles golds followed in 2025 at the New York City Open and the Zimmer Biomet APP Newport Beach Open.",
      "Bhatia's background is in tennis: he played at Mumbai's Khar Gymkhana, won the Indian Open Nationals and continued in the sport until 2019. His grandfather Abdul Ismail was a noted Indian cricketer, and his uncle Asif Ismail played Davis Cup tennis. His latest career chapter spans team leagues: in 2026, he played MLP in the United States with the SoCal Hard Eights and joined the Hong Kong Cannons as the No. 3 pick in the inaugural MLP Asia draft."
    ],
    "vi": [
      "Armaan Bhatia là tay vợt pickleball chuyên nghiệp thuận tay phải, sống tại Mumbai, Maharashtra và đại diện cho Ấn Độ. Anh là tay vợt nam chuyên nghiệp hàng đầu của Ấn Độ trên PPA Tour và PPA Tour Asia. Theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026, anh đứng thứ 21 trên bảng World Pickleball Ranking tổng hợp nam với 2,943.75 điểm. Chỉ số DUPR đôi của anh là 6.212 trên bảng xếp hạng công khai, còn hồ sơ chính thức ghi chỉ số đơn là 5.498.",
      "Bhatia dự giải pickleball chuyên nghiệp đầu tiên tại Bainbridge Cup ở Mumbai năm 2022. Anh chuyển sang tập trung toàn thời gian cho pickleball vào tháng 11 năm 2023; hồ sơ chính thức ghi nhận anh chuyển sang chuyên nghiệp năm 2025. Tháng 10 năm 2024, anh giành cú ăn ba tại PWR DUPR India Masters với danh hiệu đơn nam, đôi nam cùng Harsh Mehta và đôi nam nữ cùng Roos van Reek. Năm 2025, anh liên tiếp giành HCV đơn nam trên APP Tour tại New York City Open và Zimmer Biomet APP Newport Beach Open.",
      "Bhatia có nền tảng quần vợt: anh từng chơi tại Khar Gymkhana ở Mumbai, vô địch Indian Open Nationals và theo môn này đến năm 2019. Ông của anh, Abdul Ismail, là vận động viên cricket có tiếng của Ấn Độ, còn người chú Asif Ismail từng thi đấu quần vợt tại Davis Cup. Chặng đường mới của anh gắn với các giải đồng đội: năm 2026, anh thi đấu MLP tại Hoa Kỳ cho SoCal Hard Eights và gia nhập Hong Kong Cannons sau khi được chọn ở vị trí số 3 trong đợt tuyển quân đầu tiên của MLP Asia."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Back-to-back APP Tour men's singles golds",
        "vi": "Liên tiếp giành HCV đơn nam tại APP Tour"
      },
      "detail": {
        "en": "Won the New York City Open and the Zimmer Biomet APP Newport Beach Open, beating Patrick Kawka in the Newport Beach final after defeating top seed Chris Haworth in the semifinals.",
        "vi": "Vô địch đơn nam tại New York City Open và Zimmer Biomet APP Newport Beach Open; ở Newport Beach, anh hạ hạt giống hàng đầu Chris Haworth tại bán kết rồi thắng Patrick Kawka trong trận chung kết."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Triple crown at the PWR DUPR India Masters",
        "vi": "Cú ăn ba tại PWR DUPR India Masters"
      },
      "detail": {
        "en": "Won singles over Dusty Boyer, men's doubles with Harsh Mehta and mixed doubles with Roos van Reek in October 2024.",
        "vi": "Tháng 10 năm 2024, anh thắng Dusty Boyer để vô địch đơn nam, đồng thời giành danh hiệu đôi nam cùng Harsh Mehta và đôi nam nữ cùng Roos van Reek."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "PPA Tour Australia Brisbane Championships singles gold",
        "vi": "HCV đơn nam tại PPA Tour Australia Brisbane Championships"
      },
      "detail": {
        "en": "Won men's singles gold at the PPA Tour Australia Brisbane Championships.",
        "vi": "Giành HCV đơn nam tại PPA Tour Australia Brisbane Championships."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "MLP Australia Season 1 champion",
        "vi": "Vô địch MLP Australia Season 1"
      },
      "detail": {
        "en": "Won the MLP Australia Season 1 championship with the Northern Crocs.",
        "vi": "Giành chức vô địch MLP Australia Season 1 cùng Northern Crocs."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Global Sports India Open singles gold",
        "vi": "HCV đơn nam tại Global Sports India Open"
      },
      "detail": {
        "en": "Won men's singles gold and men's doubles silver with Harsh Mehta in February 2024.",
        "vi": "Giành HCV đơn nam và HCB đôi nam cùng Harsh Mehta vào tháng 2 năm 2024."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Armaan Bhatia from?",
        "a": "He is from Mumbai, Maharashtra, and represents India. He is the country's leading men's pro on the PPA Tour and PPA Tour Asia."
      },
      {
        "q": "What is Armaan Bhatia's sports background?",
        "a": "He played tennis at Mumbai's Khar Gymkhana, won the Indian Open Nationals and continued in tennis until 2019. His grandfather Abdul Ismail was an Indian cricketer, and his uncle Asif Ismail played Davis Cup tennis."
      },
      {
        "q": "What is Armaan Bhatia's biggest result in India?",
        "a": "He won a triple crown at the PWR DUPR India Masters in October 2024, taking singles, men's doubles with Harsh Mehta and mixed doubles with Roos van Reek."
      },
      {
        "q": "Has Armaan Bhatia won on the APP Tour?",
        "a": "Yes. He won back-to-back men's singles golds in 2025 at the New York City Open and the Zimmer Biomet APP Newport Beach Open."
      },
      {
        "q": "How is Armaan Bhatia ranked?",
        "a": "He was No. 21 in the men's composite World Pickleball Ranking with 2,943.75 points in the November 25, 2026 snapshot. His DUPR ratings are 5.498 in singles on his official profile and 6.212 in doubles in the public rankings table."
      }
    ],
    "vi": [
      {
        "q": "Armaan Bhatia đến từ đâu?",
        "a": "Anh đến từ Mumbai, Maharashtra và đại diện cho Ấn Độ. Anh là tay vợt nam chuyên nghiệp hàng đầu của Ấn Độ trên PPA Tour và PPA Tour Asia."
      },
      {
        "q": "Armaan Bhatia có nền tảng thể thao như thế nào?",
        "a": "Anh từng chơi quần vợt tại Khar Gymkhana ở Mumbai, vô địch Indian Open Nationals và theo môn này đến năm 2019. Ông của anh, Abdul Ismail, là vận động viên cricket người Ấn Độ, còn người chú Asif Ismail từng thi đấu quần vợt tại Davis Cup."
      },
      {
        "q": "Thành tích lớn nhất của Armaan Bhatia tại Ấn Độ là gì?",
        "a": "Anh giành cú ăn ba tại PWR DUPR India Masters vào tháng 10 năm 2024, với chức vô địch đơn nam, đôi nam cùng Harsh Mehta và đôi nam nữ cùng Roos van Reek."
      },
      {
        "q": "Armaan Bhatia đã từng vô địch tại APP Tour chưa?",
        "a": "Có. Anh giành HCV đơn nam liên tiếp trong năm 2025 tại New York City Open và Zimmer Biomet APP Newport Beach Open."
      },
      {
        "q": "Armaan Bhatia đang có thứ hạng như thế nào?",
        "a": "Theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026, anh đứng thứ 21 trên bảng World Pickleball Ranking tổng hợp nam với 2,943.75 điểm. Chỉ số DUPR của anh là 5.498 ở nội dung đơn theo hồ sơ chính thức và 6.212 ở nội dung đôi theo bảng xếp hạng công khai."
      }
    ]
  },
  "newsSlugToken": "armaan-bhatia",
  "newsTitleToken": "Armaan Bhatia"
};

export const EUNGGWON_KIM: PlayerProfile = {
  "slug": "eunggwon-kim",
  "name": "Eunggwon Kim",
  "hasVi": true,
  "country": {
    "en": "South Korea",
    "vi": "Hàn Quốc"
  },
  "countryCode": "kr",
  "tourLabel": "PPA Tour Asia",
  "wprRank": 22,
  "wprPoints": "2,922.5",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.510",
    "doubles": "5.805",
    "note": {
      "en": "DUPR ratings shown on the player's official pickleball.com profile, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo hồ sơ chính thức của VĐV trên pickleball.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Seoul, South Korea",
    "vi": "Seoul, Hàn Quốc"
  },
  "heroImage": "/images/players/eunggwon-kim-hero.webp",
  "heroImage768": "/images/players/eunggwon-kim-hero-768.webp",
  "heroAlt": {
    "en": "Eunggwon Kim is the only player in frame, wearing a white shirt and gray shorts as he plays a forehand at an indoor PPA Tour Asia event.",
    "vi": "Eunggwon Kim là tay vợt duy nhất trong khung hình, mặc áo trắng và quần soóc xám khi thực hiện cú thuận tay tại một sự kiện PPA Tour Asia trong nhà."
  },
  "meta": {
    "en": {
      "title": "Eunggwon Kim - Profile, Rankings, Titles and News",
      "description": "Eunggwon Kim is a South Korean pickleball pro ranked No. 22 in the men's WPR snapshot of November 25, 2026, with 2,922.5 points."
    },
    "vi": {
      "title": "Eunggwon Kim - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Eunggwon Kim là tay vợt pickleball chuyên nghiệp người Hàn Quốc, đứng thứ 22 WPR nam với 2,922.5 điểm trong bản cập nhật ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Eunggwon Kim is a right-handed professional pickleball player from Seoul who represents South Korea on PPA Tour Asia. In the November 25, 2026 snapshot of the men's composite World Pickleball Ranking (WPR), he was No. 22 with 2,922.5 points. His official pickleball.com profile lists DUPR ratings of 5.510 in singles and 5.805 in doubles.",
      "Named to the inaugural UPA Asia Trailblazers class in 2025, Kim finished that PPA Tour Asia season sharing the men's doubles No. 1 ranking with Hong Kit Wong, profiled on ThePickleHub as Jack Wong. Their season included silver at the Hong Kong Open and two bronze medals. The Malayan Stripes also selected Kim with the No. 2 overall pick in the inaugural MLP Asia draft in November 2025.",
      "Before switching sports, Kim played professional table tennis in South Korea for 15 years, according to Pickle Times. The outlet reports that he discovered pickleball in a university physical education class and won the first tournament he entered. His partnership with Wong continued into 2026 on PPA Tour Asia, and the pair also played the Opendoor Pickleball World Championships in Dallas."
    ],
    "vi": [
      "Eunggwon Kim là tay vợt pickleball chuyên nghiệp thuận tay phải đến từ Seoul, đại diện Hàn Quốc trên PPA Tour Asia. Trong bản cập nhật bảng xếp hạng tổng hợp World Pickleball Ranking (WPR) dành cho nam ngày 25 tháng 11 năm 2026, anh đứng thứ 22 với 2,922.5 điểm. Hồ sơ chính thức của anh trên pickleball.com ghi nhận chỉ số DUPR 5.510 ở nội dung đơn và 5.805 ở nội dung đôi.",
      "Được chọn vào nhóm UPA Asia Trailblazers đầu tiên năm 2025, Kim kết thúc mùa giải PPA Tour Asia năm đó ở vị trí đồng hạng nhất nội dung đôi nam cùng Hong Kit Wong, người có hồ sơ trên ThePickleHub dưới tên Jack Wong. Thành tích trong mùa của họ gồm huy chương bạc tại Hong Kong Open và hai huy chương đồng. Malayan Stripes cũng chọn Kim ở lượt chọn số 2 trong kỳ tuyển quân MLP Asia đầu tiên vào tháng 11 năm 2025.",
      "Trước khi chuyển môn, Kim đã chơi bóng bàn chuyên nghiệp tại Hàn Quốc trong 15 năm, theo Pickle Times. Trang này cho biết anh biết đến pickleball qua một lớp giáo dục thể chất ở đại học và vô địch ngay giải đầu tiên tham dự. Anh tiếp tục đánh cặp với Wong trên PPA Tour Asia trong năm 2026, đồng thời cùng người đồng đội này thi đấu tại Opendoor Pickleball World Championships ở Dallas."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "PPA Tour Asia men's doubles No. 1",
        "vi": "Số 1 đôi nam PPA Tour Asia"
      },
      "detail": {
        "en": "Shared the season-ending men's doubles No. 1 ranking with Hong Kit Wong after a Hong Kong Open silver and two bronze medals across the season.",
        "vi": "Cùng Hong Kit Wong chia sẻ vị trí số 1 đôi nam cuối mùa, với huy chương bạc tại Hong Kong Open và hai huy chương đồng trong mùa giải."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Hong Kong Open men's doubles silver",
        "vi": "Huy chương bạc đôi nam Hong Kong Open"
      },
      "detail": {
        "en": "Reached the men's doubles final at the PPA Tour Asia Hong Kong Open with Hong Kit Wong, losing to Thomas Yu and Len Yang 11-6, 9-11, 12-10.",
        "vi": "Cùng Hong Kit Wong vào chung kết đôi nam tại PPA Tour Asia Hong Kong Open, thua Thomas Yu và Len Yang với tỷ số 11-6, 9-11, 12-10."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "No. 2 pick in the inaugural MLP Asia draft",
        "vi": "Lượt chọn số 2 ở kỳ tuyển quân MLP Asia đầu tiên"
      },
      "detail": {
        "en": "Selected by the Malayan Stripes with the No. 2 overall pick in the league's inaugural draft in November 2025.",
        "vi": "Được Malayan Stripes chọn ở lượt chọn số 2 trong kỳ tuyển quân đầu tiên của giải vào tháng 11 năm 2025."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Opendoor Pickleball World Championships appearance",
        "vi": "Tham dự Opendoor Pickleball World Championships"
      },
      "detail": {
        "en": "Played in Dallas with Hong Kit Wong; pickleball.com's preview highlighted their round-of-32 meeting with Tyson McGuffin and Casey Diamond.",
        "vi": "Thi đấu tại Dallas cùng Hong Kit Wong; bài giới thiệu giải của pickleball.com nhấn mạnh cuộc đối đầu của họ với Tyson McGuffin và Casey Diamond ở vòng 32 đội."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "UPA Asia Trailblazers selection",
        "vi": "Được chọn vào UPA Asia Trailblazers"
      },
      "detail": {
        "en": "Named to the inaugural UPA Asia Trailblazers class.",
        "vi": "Được chọn vào nhóm UPA Asia Trailblazers đầu tiên."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Eunggwon Kim from?",
        "a": "He is from Seoul, South Korea. His name also appears as Kim Eung-gwon in Korean name order."
      },
      {
        "q": "What did Eunggwon Kim play before pickleball?",
        "a": "He played professional table tennis in South Korea for 15 years, according to Pickle Times. His game draws on the quick hands and wrist work from that sport."
      },
      {
        "q": "Who is Eunggwon Kim's regular doubles partner?",
        "a": "His regular partner is Hong Kit Wong of Hong Kong, who competes in the United States as Jack Wong. Together they shared the PPA Tour Asia men's doubles No. 1 ranking for the 2025 season."
      },
      {
        "q": "Which MLP Asia team does Eunggwon Kim play for?",
        "a": "He plays for the Malayan Stripes, who selected him with the No. 2 overall pick in the inaugural MLP Asia draft."
      },
      {
        "q": "How is Eunggwon Kim ranked?",
        "a": "He was No. 22 in the men's composite World Pickleball Ranking snapshot of November 25, 2026, with 2,922.5 points. His official pickleball.com profile lists DUPR ratings of 5.510 in singles and 5.805 in doubles."
      }
    ],
    "vi": [
      {
        "q": "Eunggwon Kim đến từ đâu?",
        "a": "Anh đến từ Seoul, Hàn Quốc. Tên anh cũng được viết là Kim Eung-gwon theo thứ tự họ trước, tên sau của người Hàn Quốc."
      },
      {
        "q": "Eunggwon Kim chơi môn gì trước pickleball?",
        "a": "Anh từng chơi bóng bàn chuyên nghiệp tại Hàn Quốc trong 15 năm, theo Pickle Times. Lối chơi của anh tận dụng sự nhanh nhạy của đôi tay và khả năng xử lý bằng cổ tay từ môn thể thao này."
      },
      {
        "q": "Đối tác đánh đôi thường xuyên của Eunggwon Kim là ai?",
        "a": "Đối tác thường xuyên của anh là Hong Kit Wong đến từ Hong Kong, người thi đấu tại Hoa Kỳ dưới tên Jack Wong. Họ cùng giữ vị trí số 1 đôi nam PPA Tour Asia trong mùa giải 2025."
      },
      {
        "q": "Eunggwon Kim thi đấu cho đội nào tại MLP Asia?",
        "a": "Anh thi đấu cho Malayan Stripes, đội đã chọn anh ở lượt chọn số 2 trong kỳ tuyển quân đầu tiên của MLP Asia."
      },
      {
        "q": "Eunggwon Kim có thứ hạng như thế nào?",
        "a": "Trong bản cập nhật ngày 25 tháng 11 năm 2026, anh đứng thứ 22 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nam, với 2,922.5 điểm. Hồ sơ chính thức của anh trên pickleball.com ghi nhận chỉ số DUPR 5.510 ở nội dung đơn và 5.805 ở nội dung đôi."
      }
    ]
  },
  "newsSlugToken": "eunggwon-kim",
  "newsTitleToken": "Eunggwon Kim"
};

export const DANNI_ELLE_TOWNSEND: PlayerProfile = {
  "slug": "danni-elle-townsend",
  "name": "Danni-Elle Townsend",
  "hasVi": true,
  "country": {
    "en": "Australia",
    "vi": "Úc"
  },
  "countryCode": "au",
  "tourLabel": "PPA Tour / PPA Tour Asia",
  "wprRank": 23,
  "wprPoints": "3,146.25",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.287",
    "doubles": "6.000",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings and the player's official pickleball.com profile, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com và hồ sơ chính thức của VĐV trên pickleball.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "1",
        "vi": "1"
      },
      "sub": {
        "en": "Women's doubles, PPA 500 San Clemente 2026, with Sahra Dennehy",
        "vi": "Đôi nữ, PPA 500 San Clemente 2026, cùng Sahra Dennehy"
      }
    }
  ],
  "turnedPro": 2026,
  "heightCm": 177,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Gold Coast, Queensland",
    "vi": "Gold Coast, Queensland"
  },
  "heroImage": "/images/players/danni-elle-townsend-hero.webp",
  "heroImage768": "/images/players/danni-elle-townsend-hero-768.webp",
  "heroAlt": {
    "en": "Danni-Elle Townsend is the only player in frame, following through on a two-handed backhand at the Atlanta Slam while wearing a black cap and shirt, with her long blonde hair in a ponytail.",
    "vi": "Danni-Elle Townsend là tay vợt duy nhất trong khung hình, ở tư thế kết thúc cú trái tay bằng hai tay tại Atlanta Slam, đội mũ đen, mặc áo đen và có mái tóc vàng dài buộc đuôi ngựa."
  },
  "meta": {
    "en": {
      "title": "Danni-Elle Townsend - Profile, Rankings, Titles and News",
      "description": "Danni-Elle Townsend is an Australian pickleball professional ranked No. 23 in the women's WPR snapshot of November 25, 2026."
    },
    "vi": {
      "title": "Danni-Elle Townsend - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Danni-Elle Townsend là tay vợt pickleball chuyên nghiệp người Australia, xếp thứ 23 WPR nữ theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Danni-Elle Townsend is an Australian professional pickleball player from the Gold Coast, Queensland, who turned pro in 2026. In the women's composite World Pickleball Ranking snapshot of November 25, 2026, she was No. 23 with 3,146.25 points. Her DUPR ratings are 6.000 in doubles and 5.287 in singles.",
      "Townsend competed in table tennis until 2025 before switching to pickleball. In September 2025, she reached the Panas Malaysia Cup women's doubles final with Nicola Schoeman after upsetting Anna Bright and Roos van Reek in the quarterfinals. Her first PPA Tour title came with Sahra Dennehy at the PPA 500 in San Clemente in May 2026, an event played during PPA Finals week rather than the invite-only Finals itself. Townsend and Dennehy also won the women's doubles title at the Sansan Tokyo Open on PPA Tour Asia in July 2026.",
      "Townsend grew up in a table tennis family on the Gold Coast: her mother is a coach and her older brothers played. She is right-handed and 177 cm tall. She moves into the next stage of her career with Sahra Dennehy as her regular women's doubles partner, following a 2026 MLP season in which she moved from the Columbus Sliders to the Dallas Flash and posted a 19-6 mixed doubles record alongside Augustus Ge, the best mark by any MLP rookie."
    ],
    "vi": [
      "Danni-Elle Townsend là tay vợt pickleball chuyên nghiệp người Australia đến từ Gold Coast, Queensland, chuyển sang thi đấu chuyên nghiệp năm 2026. Trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nữ theo dữ liệu ngày 25 tháng 11 năm 2026, cô đứng thứ 23 với 3,146.25 điểm. Điểm DUPR của cô là 6.000 ở nội dung đôi và 5.287 ở nội dung đơn.",
      "Townsend thi đấu bóng bàn đến năm 2025 trước khi chuyển sang pickleball. Tháng 9 năm 2025, cô cùng Nicola Schoeman vào chung kết đôi nữ tại Panas Malaysia Cup sau khi bất ngờ đánh bại Anna Bright và Roos van Reek ở tứ kết. Cô giành danh hiệu PPA Tour đầu tiên khi đánh cặp cùng Sahra Dennehy tại PPA 500 ở San Clemente vào tháng 5 năm 2026, một giải đấu diễn ra trong tuần lễ PPA Finals chứ không phải chính giải Finals chỉ dành cho các tay vợt được mời. Townsend và Dennehy cũng vô địch đôi nữ tại Sansan Tokyo Open thuộc PPA Tour Asia vào tháng 7 năm 2026.",
      "Townsend lớn lên trong một gia đình gắn bó với bóng bàn tại Gold Coast: mẹ cô là huấn luyện viên, còn các anh trai từng chơi môn này. Cô thuận tay phải và cao 177 cm. Cô bước sang chặng tiếp theo của sự nghiệp với Sahra Dennehy là người thường xuyên đánh cặp cùng cô ở nội dung đôi nữ, sau mùa giải MLP 2026, trong đó cô chuyển từ Columbus Sliders sang Dallas Flash và đạt thành tích đôi nam nữ 19-6 cùng Augustus Ge, tốt nhất trong số các tân binh MLP."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "First PPA Tour title at PPA 500 San Clemente",
        "vi": "Danh hiệu PPA Tour đầu tiên tại PPA 500 ở San Clemente"
      },
      "detail": {
        "en": "Won women's doubles with Sahra Dennehy in May 2026, defeating Genie Erokhina and Lingwei Kong in the final. The PPA 500 was played during PPA Finals week, not as part of the invite-only Finals event itself.",
        "vi": "Vô địch đôi nữ cùng Sahra Dennehy vào tháng 5 năm 2026, đánh bại Genie Erokhina và Lingwei Kong trong trận chung kết. PPA 500 diễn ra trong tuần lễ PPA Finals, không phải một nội dung của chính giải Finals chỉ dành cho các tay vợt được mời."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Sansan Tokyo Open women's doubles champion",
        "vi": "Vô địch đôi nữ tại Sansan Tokyo Open"
      },
      "detail": {
        "en": "Won the PPA Tour Asia title with Sahra Dennehy in July 2026, defeating Rika Fujiwara and Kei Sawaki 11-4, 11-5 in the final. Also earned mixed doubles bronze with Joseph Wild.",
        "vi": "Giành danh hiệu thuộc PPA Tour Asia cùng Sahra Dennehy vào tháng 7 năm 2026, đánh bại Rika Fujiwara và Kei Sawaki 11-4, 11-5 trong trận chung kết. Cô cũng giành huy chương đồng đôi nam nữ cùng Joseph Wild."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Double gold at PPA 125 Sydney",
        "vi": "Hai huy chương vàng tại PPA 125 Sydney"
      },
      "detail": {
        "en": "Won women's doubles with Sahra Dennehy and mixed doubles with Joseph Wild at the PPA 125 Sydney event in March 2026.",
        "vi": "Giành huy chương vàng đôi nữ cùng Sahra Dennehy và đôi nam nữ cùng Joseph Wild tại PPA 125 Sydney vào tháng 3 năm 2026."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Panas Malaysia Cup women's doubles finalist",
        "vi": "Vào chung kết đôi nữ tại Panas Malaysia Cup"
      },
      "detail": {
        "en": "Reached the final with Nicola Schoeman in September 2025 after upsetting Anna Bright and Roos van Reek in the quarterfinals. They lost the final to Chao Yi Wang and Kaitlyn Christian.",
        "vi": "Vào chung kết cùng Nicola Schoeman vào tháng 9 năm 2025 sau khi bất ngờ đánh bại Anna Bright và Roos van Reek ở tứ kết. Họ thua Chao Yi Wang và Kaitlyn Christian trong trận chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Danni-Elle Townsend from?",
        "a": "She is from the Gold Coast, Queensland, Australia, and grew up in a table tennis family. She competed in table tennis until 2025 before switching to pickleball."
      },
      {
        "q": "Who is Danni-Elle Townsend's regular doubles partner?",
        "a": "Her regular women's doubles partner is fellow Australian Sahra Dennehy. Together they won the PPA 500 title in San Clemente in May 2026 and the 2026 Sansan Tokyo Open women's doubles title on PPA Tour Asia."
      },
      {
        "q": "Has Danni-Elle Townsend won a PPA Tour title?",
        "a": "Yes - her one PPA Tour title came in women's doubles at the PPA 500 in San Clemente in May 2026 with Sahra Dennehy. That tournament was played during PPA Finals week and was not the invite-only Finals event itself."
      },
      {
        "q": "Why did Danni-Elle Townsend make headlines at the 2026 MLP Draft?",
        "a": "The Columbus Sliders selected her No. 3 overall for $180,000, making her the highest-picked international player that year. She was traded to the Dallas Flash during the season."
      },
      {
        "q": "How is Danni-Elle Townsend ranked?",
        "a": "She was No. 23 in the women's composite World Pickleball Ranking snapshot dated November 25, 2026, with 3,146.25 points. Her DUPR ratings are 6.000 in doubles and 5.287 in singles."
      }
    ],
    "vi": [
      {
        "q": "Danni-Elle Townsend đến từ đâu?",
        "a": "Cô đến từ Gold Coast, Queensland, Australia và lớn lên trong một gia đình gắn bó với bóng bàn. Cô thi đấu bóng bàn đến năm 2025 trước khi chuyển sang pickleball."
      },
      {
        "q": "Bạn đánh đôi thường xuyên của Danni-Elle Townsend là ai?",
        "a": "Bạn đánh đôi nữ thường xuyên của cô là tay vợt đồng hương Australia Sahra Dennehy. Họ cùng giành danh hiệu PPA 500 tại San Clemente vào tháng 5 năm 2026 và chức vô địch đôi nữ tại Sansan Tokyo Open năm 2026 thuộc PPA Tour Asia."
      },
      {
        "q": "Danni-Elle Townsend đã giành danh hiệu PPA Tour chưa?",
        "a": "Có - danh hiệu PPA Tour duy nhất của cô là chức vô địch đôi nữ tại PPA 500 ở San Clemente vào tháng 5 năm 2026 cùng Sahra Dennehy. Giải đấu này diễn ra trong tuần lễ PPA Finals, không phải chính giải Finals chỉ dành cho các tay vợt được mời."
      },
      {
        "q": "Vì sao Danni-Elle Townsend được chú ý tại kỳ MLP Draft năm 2026?",
        "a": "Columbus Sliders chọn cô ở vị trí thứ 3 xét trên toàn bộ kỳ tuyển chọn với mức giá $180,000, khiến cô trở thành tay vợt quốc tế được chọn sớm nhất năm đó. Cô được chuyển sang Dallas Flash thông qua một thương vụ trao đổi trong mùa giải."
      },
      {
        "q": "Danni-Elle Townsend được xếp hạng như thế nào?",
        "a": "Cô đứng thứ 23 trên bảng xếp hạng tổng hợp World Pickleball Ranking dành cho nữ theo dữ liệu ngày 25 tháng 11 năm 2026, với 3,146.25 điểm. Điểm DUPR của cô là 6.000 ở nội dung đôi và 5.287 ở nội dung đơn."
      }
    ]
  },
  "newsSlugToken": "danni-elle-townsend",
  "newsTitleToken": "Danni-Elle Townsend"
};

export const LAYNE_SLEETH: PlayerProfile = {
  "slug": "layne-sleeth",
  "name": "Layne Sleeth",
  "hasVi": true,
  "country": {
    "en": "Canada",
    "vi": "Canada"
  },
  "countryCode": "ca",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "doubles": "5.852",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2024,
  "heightCm": 175,
  "residence": {
    "en": "Boca Raton, Florida",
    "vi": "Boca Raton, Florida"
  },
  "heroImage": "/images/players/layne-sleeth-hero.webp",
  "heroImage768": "/images/players/layne-sleeth-hero-768.webp",
  "heroAlt": {
    "en": "Layne Sleeth stands alone at the net in a two-handed ready stance, wearing a leopard-print dress at the Las Vegas Open.",
    "vi": "Layne Sleeth đứng một mình sát lưới, hai tay cầm vợt trong tư thế sẵn sàng, mặc váy họa tiết da báo tại Las Vegas Open."
  },
  "meta": {
    "en": {
      "title": "Layne Sleeth - Profile, Rankings, Titles and News",
      "description": "Layne Sleeth represents Canada in professional pickleball, has a DUPR doubles rating of 5.852 and turned pro in 2024."
    },
    "vi": {
      "title": "Layne Sleeth - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Layne Sleeth đại diện cho Canada trong môn pickleball chuyên nghiệp, có điểm DUPR đôi 5.852 và chuyển sang chuyên nghiệp năm 2024."
    }
  },
  "bio": {
    "en": [
      "Layne Sleeth is a professional pickleball player who represents Canada and competes on the PPA Tour and in MLP. She is 175 cm tall and has a DUPR doubles rating of 5.852.",
      "Sleeth turned pro in 2024 after playing college tennis at the University of Oklahoma, where she earned Big 12 First Team honors, and spending 8 months in professional tennis. Her biggest pickleball results include women's doubles silver with Alix Truong at the Mojo Energy Pouches Virginia Beach Open 2026, plus mixed doubles silver with Tyler Loong and women's doubles bronze with Isabella Dunlap at the PPA 500 at the 2026 PPA Finals. She has 0 PPA Tour titles.",
      "She grew up in Toronto playing hockey, soccer, golf, track and field and tennis, and later earned a sociology degree at the University of Oklahoma. She is based in Boca Raton, Florida. Her latest career chapter includes a 2026 move to the Texas Ranchers and a place on Team Canada for the MLP Nations Cup 2026."
    ],
    "vi": [
      "Layne Sleeth là tay vợt pickleball chuyên nghiệp đại diện Canada, thi đấu trên PPA Tour và tại MLP. Cô cao 175 cm và có điểm DUPR đôi 5.852.",
      "Sleeth chuyển sang pickleball chuyên nghiệp năm 2024 sau khi chơi quần vợt đại học tại University of Oklahoma, được chọn vào đội hình tiêu biểu thứ nhất của Big 12 và trải qua 8 tháng thi đấu quần vợt chuyên nghiệp. Những kết quả nổi bật nhất của cô ở môn pickleball gồm huy chương bạc đôi nữ cùng Alix Truong tại Mojo Energy Pouches Virginia Beach Open 2026, cùng huy chương bạc đôi nam nữ với Tyler Loong và huy chương đồng đôi nữ với Isabella Dunlap tại PPA 500 thuộc 2026 PPA Finals. Cô có 0 danh hiệu PPA Tour.",
      "Cô lớn lên ở Toronto, chơi khúc côn cầu, bóng đá, golf, điền kinh và quần vợt, sau đó lấy bằng xã hội học tại University of Oklahoma. Hiện cô sinh sống tại Boca Raton, Florida. Chặng đường gần đây của cô gồm việc chuyển sang Texas Ranchers năm 2026 và góp mặt trong đội hình Team Canada tại MLP Nations Cup 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Women's doubles silver - Mojo Energy Pouches Virginia Beach Open 2026",
        "vi": "Huy chương bạc đôi nữ - Mojo Energy Pouches Virginia Beach Open 2026"
      },
      "detail": {
        "en": "Sleeth and Alix Truong finished runners-up to Catherine Parenteau and Sofia Sewing in the women's doubles final.",
        "vi": "Sleeth cùng Alix Truong giành huy chương bạc sau khi thua Catherine Parenteau và Sofia Sewing trong trận chung kết đôi nữ."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Mixed doubles silver and women's doubles bronze - PPA 500",
        "vi": "Huy chương bạc đôi nam nữ và đồng đôi nữ - PPA 500"
      },
      "detail": {
        "en": "At the PPA 500 at the 2026 PPA Finals, she won mixed doubles silver with Tyler Loong and women's doubles bronze with Isabella Dunlap.",
        "vi": "Tại PPA 500 thuộc 2026 PPA Finals, cô giành huy chương bạc đôi nam nữ cùng Tyler Loong và huy chương đồng đôi nữ cùng Isabella Dunlap."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Team Canada selection - MLP Nations Cup 2026",
        "vi": "Được chọn vào Team Canada - MLP Nations Cup 2026"
      },
      "detail": {
        "en": "She was named to Team Canada, captained by Steve Deakin, for the MLP Nations Cup 2026 in Dallas.",
        "vi": "Cô được chọn vào đội hình Team Canada do Steve Deakin làm đội trưởng, tham dự MLP Nations Cup 2026 tại Dallas."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "NCAA singles runner-up - tennis",
        "vi": "Á quân đơn NCAA - quần vợt"
      },
      "detail": {
        "en": "Representing the University of Oklahoma, she became the first Sooner to reach the NCAA singles title match.",
        "vi": "Trong màu áo University of Oklahoma, cô trở thành tay vợt đầu tiên của trường vào chung kết đơn NCAA."
      }
    },
    {
      "year": 2019,
      "title": {
        "en": "First professional tennis title - ITF $15k Cancun Tennis Cup",
        "vi": "Danh hiệu quần vợt chuyên nghiệp đầu tiên - ITF $15k Cancun Tennis Cup"
      },
      "detail": {
        "en": "She won her first professional tennis title at the ITF $15k Cancun Tennis Cup, before her transition to pickleball.",
        "vi": "Cô giành danh hiệu quần vợt chuyên nghiệp đầu tiên tại ITF $15k Cancun Tennis Cup, trước khi chuyển sang pickleball."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Layne Sleeth from and which country does she represent?",
        "a": "She is originally from Toronto, Canada, and represents Canada. She was named to Team Canada for the MLP Nations Cup 2026."
      },
      {
        "q": "Has Layne Sleeth won a PPA Tour title?",
        "a": "No - she has 0 PPA Tour titles, with 1 women's doubles final and 1 mixed doubles final."
      },
      {
        "q": "What is Layne Sleeth's DUPR rating?",
        "a": "Her DUPR doubles rating is 5.852."
      },
      {
        "q": "What did Layne Sleeth do before pickleball?",
        "a": "She was a Canadian U12 and U18 singles national champion in tennis and played college tennis at Florida and the University of Oklahoma, where she earned Big 12 First Team honors and reached the 2023 NCAA singles final. After 8 months of professional tennis, she switched to pickleball and signed in 2024."
      },
      {
        "q": "Which MLP teams has Layne Sleeth played for?",
        "a": "The Brooklyn Aces drafted her in 2024 with Challenger Level pick 37. She was traded to the California Black Bears in 2025 and to the Texas Ranchers in 2026."
      }
    ],
    "vi": [
      {
        "q": "Layne Sleeth đến từ đâu và đại diện cho quốc gia nào?",
        "a": "Cô đến từ Toronto, Canada và đại diện cho Canada. Cô được chọn vào đội hình Team Canada tại MLP Nations Cup 2026."
      },
      {
        "q": "Layne Sleeth đã giành danh hiệu PPA Tour nào chưa?",
        "a": "Chưa - cô có 0 danh hiệu PPA Tour, với 1 lần vào chung kết đôi nữ và 1 lần vào chung kết đôi nam nữ."
      },
      {
        "q": "Điểm DUPR của Layne Sleeth là bao nhiêu?",
        "a": "Điểm DUPR đôi của cô là 5.852."
      },
      {
        "q": "Layne Sleeth làm gì trước khi chơi pickleball?",
        "a": "Cô từng vô địch đơn quần vợt quốc gia Canada ở các nhóm U12 và U18, rồi chơi quần vợt đại học tại Florida và University of Oklahoma, nơi cô được chọn vào đội hình tiêu biểu thứ nhất của Big 12 và vào chung kết đơn NCAA năm 2023. Sau 8 tháng thi đấu quần vợt chuyên nghiệp, cô chuyển sang pickleball và ký hợp đồng năm 2024."
      },
      {
        "q": "Layne Sleeth đã chơi cho những đội MLP nào?",
        "a": "Brooklyn Aces chọn cô ở lượt thứ 37 của hạng Challenger trong kỳ tuyển chọn năm 2024. Cô được chuyển nhượng sang California Black Bears năm 2025, rồi sang Texas Ranchers năm 2026."
      }
    ]
  },
  "newsSlugToken": "layne-sleeth",
  "newsTitleToken": "Layne Sleeth"
};

export const MILAN_RANE: PlayerProfile = {
  "slug": "milan-rane",
  "name": "Milan Rane",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / APP Tour",
  "wprRank": 24,
  "wprPoints": "3,121.875",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.467",
    "doubles": "5.823",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2022,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Boca Raton, Florida",
    "vi": "Boca Raton, Florida"
  },
  "heroImage": "/images/players/milan-rane-hero.webp",
  "heroImage768": "/images/players/milan-rane-hero-768.webp",
  "heroAlt": {
    "en": "Milan Rane is shown alone in a studio portrait, wearing a white JOOLA long-sleeve top against a plain background.",
    "vi": "Milan Rane xuất hiện một mình trong ảnh chân dung tại phòng chụp ảnh, mặc áo dài tay JOOLA màu trắng trước phông nền trơn."
  },
  "meta": {
    "en": {
      "title": "Milan Rane - Profile, Rankings, Titles and News",
      "description": "Milan Rane represents the United States and is ranked No. 24 in the women's WPR, with APP women's doubles titles alongside Jorja Johnson."
    },
    "vi": {
      "title": "Milan Rane - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Milan Rane đại diện Hoa Kỳ, đứng thứ 24 trên WPR nữ và đã giành các danh hiệu đôi nữ tại APP Tour cùng Jorja Johnson."
    }
  },
  "bio": {
    "en": [
      "Milan Rane is a right-handed pickleball professional representing the United States and based in Boca Raton, Florida. She competes on the PPA Tour and in MLP, and is ranked No. 24 in the women's World Pickleball Rankings (WPR), with 3,121.875 points in the November 25, 2026 snapshot. Her DUPR ratings are 5.467 in women's singles and 5.823 in women's doubles.",
      "Introduced to pickleball in 2020, Rane began competing in 2021 and turned pro in 2022. Her two APP Tour titles came in women's doubles with Jorja Johnson at the APP World Pickleball Open in 2022 and the 2024 Chase APP Miami Pickleball Open. She has no PPA Tour titles; her first PPA semifinal came at the PPA Vulcan Kansas City Open 2023 in mixed doubles with Gabe Tardio, with the pair seeded No. 30.",
      "Rane played tennis through high school, attended boarding school in Rome, Georgia, and studied at Florida Atlantic University. Her brother introduced her to pickleball, and she calls the APP World Pickleball Open win with Johnson her favorite memory. Following a women's doubles semifinal with Mari Humberg at the Proton Daytona Beach Open 2026, she continues to compete in women's singles, women's doubles and mixed doubles on the PPA Tour."
    ],
    "vi": [
      "Milan Rane là tay vợt pickleball chuyên nghiệp thuận tay phải, đại diện cho Hoa Kỳ và sinh sống tại Boca Raton, Florida. Cô thi đấu ở PPA Tour và MLP, đứng thứ 24 trên bảng xếp hạng World Pickleball Rankings (WPR) dành cho nữ với 3,121.875 điểm theo dữ liệu ngày 25 tháng 11 năm 2026. Chỉ số DUPR của cô là 5.467 ở nội dung đơn nữ và 5.823 ở nội dung đôi nữ.",
      "Được giới thiệu về pickleball năm 2020, Rane bắt đầu thi đấu năm 2021 và chuyển sang chuyên nghiệp năm 2022. Hai danh hiệu APP Tour của cô đều đến ở nội dung đôi nữ cùng Jorja Johnson, tại APP World Pickleball Open năm 2022 và 2024 Chase APP Miami Pickleball Open. Cô chưa có danh hiệu PPA Tour; lần đầu vào bán kết PPA là tại PPA Vulcan Kansas City Open 2023 ở nội dung đôi nam nữ cùng Gabe Tardio, khi họ là cặp hạt giống số 30.",
      "Rane chơi quần vợt đến hết trung học phổ thông, từng học nội trú tại Rome, Georgia và theo học Florida Atlantic University. Anh/em trai của cô là người giới thiệu môn pickleball cho cô, và cô xem chiến thắng tại APP World Pickleball Open cùng Johnson là kỷ niệm yêu thích nhất của mình. Sau khi vào bán kết đôi nữ cùng Mari Humberg tại Proton Daytona Beach Open 2026, cô tiếp tục thi đấu các nội dung đơn nữ, đôi nữ và đôi nam nữ trên PPA Tour."
    ]
  },
  "titles": [
    {
      "year": 2024,
      "title": {
        "en": "2024 Chase APP Miami Pickleball Open - Women's doubles gold",
        "vi": "2024 Chase APP Miami Pickleball Open - Huy chương vàng đôi nữ"
      },
      "detail": {
        "en": "Won women's doubles gold with Jorja Johnson, beating Susannah Barr and Megan Fudge 11-8, 11-1 in the final.",
        "vi": "Giành huy chương vàng đôi nữ cùng Jorja Johnson sau khi thắng Susannah Barr và Megan Fudge 11-8, 11-1 ở trận chung kết."
      }
    },
    {
      "year": 2022,
      "title": {
        "en": "APP World Pickleball Open - Women's doubles gold",
        "vi": "APP World Pickleball Open - Huy chương vàng đôi nữ"
      },
      "detail": {
        "en": "Won women's doubles with Jorja Johnson, a victory Rane calls her favorite memory.",
        "vi": "Giành chức vô địch đôi nữ cùng Jorja Johnson, chiến thắng mà Rane xem là kỷ niệm yêu thích nhất của mình."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "PPA Vulcan Kansas City Open 2023 - First PPA semifinal",
        "vi": "PPA Vulcan Kansas City Open 2023 - Lần đầu vào bán kết PPA"
      },
      "detail": {
        "en": "Reached her first PPA semifinal in August 2023 with Gabe Tardio as the No. 30 seeds, finishing 4th in mixed doubles.",
        "vi": "Lần đầu vào bán kết PPA vào tháng 8 năm 2023 cùng Gabe Tardio với tư cách cặp hạt giống số 30, rồi kết thúc ở vị trí thứ 4 nội dung đôi nam nữ."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Proton Daytona Beach Open 2026 - Women's doubles semifinal",
        "vi": "Proton Daytona Beach Open 2026 - Bán kết đôi nữ"
      },
      "detail": {
        "en": "Reached the semifinal with Mari Humberg as the No. 6 seeds, defeating No. 4 seeds Sofia Sewing and Catherine Parenteau 5-11, 11-8, 11-9 in the quarterfinals.",
        "vi": "Vào bán kết cùng Mari Humberg với tư cách cặp hạt giống số 6, sau khi thắng cặp hạt giống số 4 Sofia Sewing và Catherine Parenteau 5-11, 11-8, 11-9 ở tứ kết."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Select Medical Orange County Cup - Women's singles win over Parris Todd",
        "vi": "Select Medical Orange County Cup - Thắng Parris Todd ở nội dung đơn nữ"
      },
      "detail": {
        "en": "Defeated No. 7 seed Parris Todd 11-7, 11-5 in the women's singles round of 32 on June 26, 2024.",
        "vi": "Đánh bại hạt giống số 7 Parris Todd 11-7, 11-5 ở vòng 32 nội dung đơn nữ ngày 26 tháng 6 năm 2024."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What is Milan Rane's world ranking?",
        "a": "She is No. 24 in the women's World Pickleball Rankings with 3,121.875 points in the November 25, 2026 snapshot."
      },
      {
        "q": "What are Milan Rane's DUPR ratings?",
        "a": "Her DUPR ratings are 5.823 in women's doubles and 5.467 in women's singles on the public DUPR North America rankings tables."
      },
      {
        "q": "Which tours does Milan Rane play?",
        "a": "She competes on the PPA Tour in women's singles, women's doubles and mixed doubles, and also plays in MLP. Her MLP experience includes Miami Pickleball Club and a loan spell at Orlando Squeeze in 2024."
      },
      {
        "q": "What is Milan Rane's biggest title?",
        "a": "She won women's doubles gold at the 2024 Chase APP Miami Pickleball Open with Jorja Johnson and also won women's doubles at the APP World Pickleball Open in 2022 with Johnson. Both are APP Tour titles, not PPA Tour titles."
      },
      {
        "q": "Where does Milan Rane live and when did she turn pro?",
        "a": "She lives in Boca Raton, Florida, and turned pro in 2022 after being introduced to pickleball in 2020."
      }
    ],
    "vi": [
      {
        "q": "Milan Rane đang đứng thứ mấy trên bảng xếp hạng thế giới?",
        "a": "Cô đứng thứ 24 trên bảng xếp hạng World Pickleball Rankings dành cho nữ với 3,121.875 điểm theo dữ liệu ngày 25 tháng 11 năm 2026."
      },
      {
        "q": "Chỉ số DUPR của Milan Rane là bao nhiêu?",
        "a": "Theo các bảng xếp hạng DUPR North America công khai, chỉ số của cô là 5.823 ở nội dung đôi nữ và 5.467 ở nội dung đơn nữ."
      },
      {
        "q": "Milan Rane thi đấu ở những hệ thống giải nào?",
        "a": "Cô thi đấu đơn nữ, đôi nữ và đôi nam nữ trên PPA Tour, đồng thời góp mặt ở MLP. Tại MLP, cô từng chơi cho Miami Pickleball Club và khoác áo Orlando Squeeze theo dạng cho mượn năm 2024."
      },
      {
        "q": "Danh hiệu lớn nhất của Milan Rane là gì?",
        "a": "Cô giành huy chương vàng đôi nữ tại 2024 Chase APP Miami Pickleball Open cùng Jorja Johnson, sau chức vô địch đôi nữ tại APP World Pickleball Open năm 2022 cũng với Johnson. Cả hai đều là danh hiệu APP Tour, không phải PPA Tour."
      },
      {
        "q": "Milan Rane sống ở đâu và chuyển sang thi đấu chuyên nghiệp khi nào?",
        "a": "Cô sống tại Boca Raton, Florida và chuyển sang thi đấu chuyên nghiệp năm 2022, sau khi được giới thiệu về pickleball năm 2020."
      }
    ]
  },
  "newsSlugToken": "milan-rane",
  "newsTitleToken": "Milan Rane"
};

export const TRUONG_VINH_HIEN: PlayerProfile = {
  "slug": "truong-vinh-hien",
  "name": "Truong Vinh Hien",
  "hasVi": true,
  "country": {
    "en": "Vietnam",
    "vi": "Việt Nam"
  },
  "countryCode": "vn",
  "tourLabel": "PPA Tour Asia / MLP Asia",
  "wprRank": 30,
  "wprPoints": "2,291.25",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "6.050",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "PPA Tour Asia men's doubles titles",
        "vi": "Danh hiệu đôi nam PPA Tour Asia"
      },
      "value": {
        "en": "3",
        "vi": "3"
      },
      "sub": {
        "en": "All with Quan Do (Do Minh Quan), 2025-2026",
        "vi": "Đều cùng Quan Do (Do Minh Quan), 2025-2026"
      }
    }
  ],
  "heroImage": "/images/players/truong-vinh-hien-hero.webp",
  "heroImage768": "/images/players/truong-vinh-hien-hero-768.webp",
  "heroAlt": {
    "en": "Truong Vinh Hien, the only player in frame, wears a white team shirt while hitting a forehand volley at the net at the Panas Kuala Lumpur Open 2026.",
    "vi": "Truong Vinh Hien là tay vợt duy nhất trong khung hình, mặc áo đấu trắng của đội và thực hiện cú vô lê thuận tay sát lưới tại Panas Kuala Lumpur Open 2026."
  },
  "meta": {
    "en": {
      "title": "Truong Vinh Hien - Profile, Rankings, Titles and News",
      "description": "Truong Vinh Hien represents Vietnam and has three PPA Tour Asia men's doubles golds with Quan Do."
    },
    "vi": {
      "title": "Truong Vinh Hien - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Truong Vinh Hien đại diện Việt Nam và đã giành ba huy chương vàng đôi nam PPA Tour Asia cùng Quan Do."
    }
  },
  "bio": {
    "en": [
      "Truong Vinh Hien represents Vietnam in professional pickleball and competes internationally as Hien Truong. In the November 25, 2026 snapshot, he ranks No. 30 in the men's World Pickleball Ranking (WPR) with 2,291.25 points. His DUPR singles rating is 6.050.",
      "His partnership with Quan Do, also known as Do Minh Quan, has produced three PPA Tour Asia men's doubles golds, in Hangzhou 2025, Beijing 2026 and Ho Chi Minh City 2026. He won his first PPA Tour Asia men's singles title at the Panas Kuala Lumpur Open 2026 without dropping a game. At the Skechers Shenzhen Open 2026, he took silver in singles and in mixed doubles with Sophia Nhi Huynh. He also earned men's doubles silver with Kenta Miyoshi and singles bronze at the Leapmotor Singapore Open 2026.",
      "Alongside PPA Tour Asia, he plays for the Viet Panthers in MLP Asia, where his fellow Vietnamese players include Quan Do, Sophia Nhi Huynh and Ho Tam. During the Panthers' Ho Chi Minh City home night in November 2026, he partnered Tama Shimabukuro in men's doubles and Sophia Nhi Huynh in mixed doubles in a 4-0 sweep of THE DOTS TOKYO. His competitive commitments span both the individual tour and team competition."
    ],
    "vi": [
      "Truong Vinh Hien đại diện Việt Nam thi đấu pickleball chuyên nghiệp và tranh tài quốc tế với tên Hien Truong. Theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026, anh đứng thứ 30 trên bảng xếp hạng World Pickleball Ranking (WPR) nam với 2,291.25 điểm. Điểm DUPR đơn của anh là 6.050.",
      "Anh đã cùng Quan Do, còn được biết đến với tên Do Minh Quan, giành ba huy chương vàng đôi nam PPA Tour Asia tại Hàng Châu năm 2025, Bắc Kinh năm 2026 và Thành phố Hồ Chí Minh năm 2026. Anh giành danh hiệu đơn nam PPA Tour Asia đầu tiên tại Panas Kuala Lumpur Open 2026 mà không thua ván nào trong suốt giải đấu. Tại Skechers Shenzhen Open 2026, anh đoạt huy chương bạc đơn nam và huy chương bạc đôi nam nữ cùng Sophia Nhi Huynh. Anh cũng giành huy chương bạc đôi nam cùng Kenta Miyoshi và huy chương đồng đơn nam tại Leapmotor Singapore Open 2026.",
      "Bên cạnh PPA Tour Asia, anh thi đấu cho Viet Panthers tại MLP Asia, cùng các tay vợt Việt Nam Quan Do, Sophia Nhi Huynh và Ho Tam. Trong đêm thi đấu sân nhà của Panthers tại Thành phố Hồ Chí Minh vào tháng 11 năm 2026, anh đánh đôi nam cùng Tama Shimabukuro và đôi nam nữ cùng Sophia Nhi Huynh khi đội thắng THE DOTS TOKYO 4-0. Hoạt động thi đấu của anh hiện trải rộng từ hệ thống giải cá nhân đến sân chơi đồng đội."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Panas Kuala Lumpur Open 2026 - Men's singles gold",
        "vi": "Panas Kuala Lumpur Open 2026 - Huy chương vàng đơn nam"
      },
      "detail": {
        "en": "Won his first PPA Tour Asia men's singles title, beating Nasa Hatakeyama 11-2, 11-3 in the final without dropping a game all tournament.",
        "vi": "Giành danh hiệu đơn nam PPA Tour Asia đầu tiên sau khi thắng Nasa Hatakeyama 11-2, 11-3 trong trận chung kết, không thua ván nào trong suốt giải đấu."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MB Ho Chi Minh City Open 2026 - Men's doubles gold",
        "vi": "MB Ho Chi Minh City Open 2026 - Huy chương vàng đôi nam"
      },
      "detail": {
        "en": "Won men's doubles gold with Quan Do, defeating Hoang Nam Ly and Collin Johns in the final for their third PPA Tour Asia men's doubles title together. Also earned men's singles bronze.",
        "vi": "Giành huy chương vàng đôi nam cùng Quan Do sau khi thắng Hoang Nam Ly và Collin Johns trong trận chung kết, đánh dấu danh hiệu đôi nam PPA Tour Asia thứ ba của cặp đấu. Anh cũng giành huy chương đồng đơn nam."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Vibrant Linping Hangzhou Open 2025 - Men's doubles gold",
        "vi": "Vibrant Linping Hangzhou Open 2025 - Huy chương vàng đôi nam"
      },
      "detail": {
        "en": "Won men's doubles gold with Quan Do, beating Federico Staksrud and Armaan Bhatia 10-12, 11-6, 11-5 in the final.",
        "vi": "Giành huy chương vàng đôi nam cùng Quan Do sau khi thắng Federico Staksrud và Armaan Bhatia 10-12, 11-6, 11-5 trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Capital Securities Beijing Open 2026 - Men's doubles gold",
        "vi": "Capital Securities Beijing Open 2026 - Huy chương vàng đôi nam"
      },
      "detail": {
        "en": "Won men's doubles gold with Quan Do, beating Kenta Miyoshi and Robert Stirling 11-9, 11-7 in the final. Also earned men's singles bronze.",
        "vi": "Giành huy chương vàng đôi nam cùng Quan Do sau khi thắng Kenta Miyoshi và Robert Stirling 11-9, 11-7 trong trận chung kết. Anh cũng giành huy chương đồng đơn nam."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Skechers Shenzhen Open 2026 - Singles and mixed doubles silver",
        "vi": "Skechers Shenzhen Open 2026 - Huy chương bạc đơn nam và đôi nam nữ"
      },
      "detail": {
        "en": "Reached the men's singles final and the mixed doubles final with Sophia Nhi Huynh, taking silver in both events.",
        "vi": "Vào chung kết đơn nam và chung kết đôi nam nữ cùng Sophia Nhi Huynh, giành huy chương bạc ở cả hai nội dung."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Leapmotor Singapore Open 2026 - Doubles silver and singles bronze",
        "vi": "Leapmotor Singapore Open 2026 - Huy chương bạc đôi nam và đồng đơn nam"
      },
      "detail": {
        "en": "Won men's doubles silver with Kenta Miyoshi and men's singles bronze, beating Marco Leung 11-2, 11-2 in the singles bronze match.",
        "vi": "Giành huy chương bạc đôi nam cùng Kenta Miyoshi và huy chương đồng đơn nam sau khi thắng Marco Leung 11-2, 11-2 trong trận tranh huy chương đồng đơn nam."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Truong Vinh Hien?",
        "a": "Truong Vinh Hien is a Vietnamese professional pickleball player who competes on PPA Tour Asia and plays for the Viet Panthers in MLP Asia."
      },
      {
        "q": "How many PPA Tour Asia men's doubles titles has Truong Vinh Hien won with Quan Do?",
        "a": "Three - at the Vibrant Linping Hangzhou Open 2025, Capital Securities Beijing Open 2026 and MB Ho Chi Minh City Open 2026."
      },
      {
        "q": "Has Truong Vinh Hien won a PPA Tour Asia singles title?",
        "a": "Yes - he won men's singles gold at the Panas Kuala Lumpur Open 2026, beating Nasa Hatakeyama 11-2, 11-3 in the final."
      },
      {
        "q": "Which MLP Asia team does Truong Vinh Hien play for?",
        "a": "He plays for the Viet Panthers, Vietnam's MLP Asia franchise."
      },
      {
        "q": "How is Truong Vinh Hien ranked?",
        "a": "He is No. 30 in the men's WPR with 2,291.25 points in the November 25, 2026 snapshot. His DUPR singles rating is 6.050."
      }
    ],
    "vi": [
      {
        "q": "Truong Vinh Hien là ai?",
        "a": "Truong Vinh Hien là tay vợt pickleball chuyên nghiệp Việt Nam, thi đấu trên hệ thống PPA Tour Asia và khoác áo Viet Panthers tại MLP Asia."
      },
      {
        "q": "Truong Vinh Hien đã giành bao nhiêu danh hiệu đôi nam PPA Tour Asia cùng Quan Do?",
        "a": "Ba danh hiệu - tại Vibrant Linping Hangzhou Open 2025, Capital Securities Beijing Open 2026 và MB Ho Chi Minh City Open 2026."
      },
      {
        "q": "Truong Vinh Hien đã giành danh hiệu đơn PPA Tour Asia chưa?",
        "a": "Có - anh giành huy chương vàng đơn nam tại Panas Kuala Lumpur Open 2026 sau khi thắng Nasa Hatakeyama 11-2, 11-3 trong trận chung kết."
      },
      {
        "q": "Truong Vinh Hien thi đấu cho đội nào tại MLP Asia?",
        "a": "Anh thi đấu cho Viet Panthers, đội nhượng quyền của Việt Nam tại MLP Asia."
      },
      {
        "q": "Thứ hạng của Truong Vinh Hien như thế nào?",
        "a": "Theo dữ liệu ghi nhận ngày 25 tháng 11 năm 2026, anh đứng thứ 30 trên bảng xếp hạng WPR nam với 2,291.25 điểm. Điểm DUPR đơn của anh là 6.050."
      }
    ]
  },
  "newsSlugToken": "truong-vinh-hien",
  "newsTitleToken": "Truong Vinh Hien"
};

export const YUFEI_LONG: PlayerProfile = {
  "slug": "yufei-long",
  "name": "Yufei Long",
  "hasVi": true,
  "country": {
    "en": "China",
    "vi": "Trung Quốc"
  },
  "countryCode": "cn",
  "tourLabel": "PPA Tour Asia",
  "dupr": {
    "note": {
      "en": "No DUPR rating was available from the public dupr.com rankings as of Dec 2, 2026.",
      "vi": "Chưa có điểm DUPR trên bảng xếp hạng công khai của dupr.com tính đến ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "PPA Tour Asia medals, 2025 season",
        "vi": "Huy chương PPA Tour Asia, mùa 2025"
      },
      "value": {
        "en": "10",
        "vi": "10"
      },
      "sub": {
        "en": "4 gold, 2 silver, 4 bronze - the most of any player that season",
        "vi": "4 vàng, 2 bạc, 4 đồng - nhiều nhất trong số các VĐV mùa đó"
      }
    }
  ],
  "heroImage": "/images/players/yufei-long-hero.webp",
  "heroImage768": "/images/players/yufei-long-hero-768.webp",
  "heroAlt": {
    "en": "Yufei Long is pictured alone in a headshot portrait against a plain white background.",
    "vi": "Yufei Long xuất hiện một mình trong ảnh chân dung cận mặt trên nền trắng trơn."
  },
  "meta": {
    "en": {
      "title": "Yufei Long - Profile, Rankings, Titles and News",
      "description": "Yufei Long represents China and was the most decorated player of the 2025 PPA Tour Asia season, with 10 medals."
    },
    "vi": {
      "title": "Yufei Long - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Yufei Long đại diện Trung Quốc và là tay vợt giành nhiều huy chương nhất mùa giải PPA Tour Asia 2025 với 10 huy chương."
    }
  },
  "bio": {
    "en": [
      "Yufei Long represents China on PPA Tour Asia. She finished the 2025 season as the PPA Tour Asia women's singles No. 1 and was the season's most decorated player, with 10 medals: 4 gold, 2 silver and 4 bronze.",
      "At the Panas Malaysia Open, Long won the first women's singles title in PPA Tour Asia history, saving two championship points before beating Nicola Schoeman in the final. She added singles titles at the Sansan Fukuoka Open and the MB Vietnam Open in Ho Chi Minh City, and also won women's doubles at the Sansan Fukuoka Open with Ting Chieh Wei.",
      "A former Division I tennis player at Boston College and Vanderbilt University, Long holds a bachelor's degree in Biology from Boston College and a master's degree in public health from Vanderbilt University. She deferred PhD studies in biomedical informatics to join the inaugural UPA Asia Trailblazers Program in 2025. Her 2026 results include the women's singles title and a women's doubles title with Kara Wheatley at the Leapmotor Singapore Open, plus the MB Ho Chi Minh City Open women's doubles title with Andie Dikosavljevic."
    ],
    "vi": [
      "Yufei Long đại diện Trung Quốc thi đấu tại PPA Tour Asia. Cô kết thúc mùa giải PPA Tour Asia 2025 ở vị trí số 1 đơn nữ và là tay vợt giành nhiều huy chương nhất mùa giải, với 10 huy chương gồm 4 huy chương vàng, 2 huy chương bạc và 4 huy chương đồng.",
      "Tại Panas Malaysia Open, Long giành danh hiệu đơn nữ đầu tiên trong lịch sử PPA Tour Asia, cứu hai điểm thua trận trước khi đánh bại Nicola Schoeman ở chung kết. Cô giành thêm các danh hiệu đơn nữ tại Sansan Fukuoka Open và MB Vietnam Open ở Thành phố Hồ Chí Minh, đồng thời vô địch đôi nữ tại Sansan Fukuoka Open cùng Ting Chieh Wei.",
      "Long từng chơi quần vợt Division I tại Boston College và Vanderbilt University; cô có bằng cử nhân sinh học của Boston College và bằng thạc sĩ y tế công cộng của Vanderbilt University. Cô hoãn việc học tiến sĩ ngành tin học y sinh để tham gia UPA Asia Trailblazers Program khi chương trình ra mắt năm 2025. Trong năm 2026, cô giành danh hiệu đơn nữ và vô địch đôi nữ cùng Kara Wheatley tại Leapmotor Singapore Open, đồng thời vô địch đôi nữ tại MB Ho Chi Minh City Open cùng Andie Dikosavljevic."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "PPA Tour Asia - Most decorated player",
        "vi": "PPA Tour Asia - Tay vợt giành nhiều huy chương nhất mùa giải"
      },
      "detail": {
        "en": "Long finished the 2025 season as the PPA Tour Asia women's singles No. 1 and was the season's most decorated player, with 10 medals: 4 gold, 2 silver and 4 bronze.",
        "vi": "Long kết thúc mùa giải PPA Tour Asia 2025 ở vị trí số 1 đơn nữ và là tay vợt giành nhiều huy chương nhất mùa giải, với 10 huy chương gồm 4 huy chương vàng, 2 huy chương bạc và 4 huy chương đồng."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Leapmotor Singapore Open - Women's singles and doubles titles",
        "vi": "Leapmotor Singapore Open - Vô địch đơn nữ và đôi nữ"
      },
      "detail": {
        "en": "Long beat Anni Xie 11-4, 11-0 in the women's singles final. She also won women's doubles with Kara Wheatley, beating Jamie Haas and Lingwei Kong 11-7, 12-10.",
        "vi": "Long đánh bại Anni Xie 11-4, 11-0 trong trận chung kết đơn nữ. Cô cũng vô địch đôi nữ cùng Kara Wheatley sau khi thắng Jamie Haas và Lingwei Kong 11-7, 12-10."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Panas Malaysia Open - Women's singles champion",
        "vi": "Panas Malaysia Open - Vô địch đơn nữ"
      },
      "detail": {
        "en": "Long won the first women's singles title in PPA Tour Asia history, beating Nicola Schoeman 3-11, 12-10, 11-5 after saving two championship points.",
        "vi": "Long giành danh hiệu đơn nữ đầu tiên trong lịch sử PPA Tour Asia, đánh bại Nicola Schoeman 3-11, 12-10, 11-5 sau khi cứu hai điểm thua trận."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Sansan Fukuoka Open - Women's singles and doubles titles",
        "vi": "Sansan Fukuoka Open - Vô địch đơn nữ và đôi nữ"
      },
      "detail": {
        "en": "Long beat Yu-Chieh Hsieh 11-1, 11-7 in the women's singles final. She also won women's doubles with Ting Chieh Wei, defeating Danni-Elle Townsend and Nicola Schoeman 6-11, 11-6, 11-4.",
        "vi": "Long đánh bại Yu-Chieh Hsieh 11-1, 11-7 trong trận chung kết đơn nữ. Cô cũng vô địch đôi nữ cùng Ting Chieh Wei sau khi thắng Danni-Elle Townsend và Nicola Schoeman 6-11, 11-6, 11-4."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "MB Vietnam Open - Women's singles champion",
        "vi": "MB Vietnam Open - Vô địch đơn nữ"
      },
      "detail": {
        "en": "Long secured her third women's singles title of the 2025 season in Ho Chi Minh City, beating Sahra Dennehy 10-12, 11-6, 11-9.",
        "vi": "Long giành danh hiệu đơn nữ thứ ba trong mùa giải 2025 tại Thành phố Hồ Chí Minh, đánh bại Sahra Dennehy 10-12, 11-6, 11-9."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MB Ho Chi Minh City Open - Women's doubles champion",
        "vi": "MB Ho Chi Minh City Open - Vô địch đôi nữ"
      },
      "detail": {
        "en": "Long and Andie Dikosavljevic won the women's doubles title by beating Xiao Yi Wang-Beckvall and Nok Yiu Tang 12-10, 11-5.",
        "vi": "Long và Andie Dikosavljevic giành danh hiệu đôi nữ sau khi đánh bại Xiao Yi Wang-Beckvall và Nok Yiu Tang 12-10, 11-5."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Yufei Long from?",
        "a": "She represents China on PPA Tour Asia, where results list her as Yufei Long (CHN)."
      },
      {
        "q": "What is Yufei Long's biggest achievement so far?",
        "a": "She finished the 2025 season as the PPA Tour Asia women's singles No. 1 and was the season's most decorated player, with 4 gold medals and 10 medals in total."
      },
      {
        "q": "Which singles titles did Yufei Long win in 2025?",
        "a": "She won women's singles titles at the Panas Malaysia Open, the Sansan Fukuoka Open and the MB Vietnam Open in Ho Chi Minh City."
      },
      {
        "q": "What did Yufei Long do before professional pickleball?",
        "a": "She played Division I tennis at Boston College and Vanderbilt University and earned a master's degree in public health at Vanderbilt University. She deferred PhD studies in biomedical informatics to join the UPA Asia Trailblazers Program."
      },
      {
        "q": "Who has Yufei Long won doubles titles with on PPA Tour Asia?",
        "a": "She won with Ting Chieh Wei at the Sansan Fukuoka Open in 2025, Kara Wheatley at the Leapmotor Singapore Open in 2026 and Andie Dikosavljevic at the MB Ho Chi Minh City Open in 2026."
      }
    ],
    "vi": [
      {
        "q": "Yufei Long đến từ đâu?",
        "a": "Cô đại diện Trung Quốc thi đấu tại PPA Tour Asia, nơi bảng kết quả ghi tên cô là Yufei Long (CHN)."
      },
      {
        "q": "Thành tích lớn nhất của Yufei Long tính đến nay là gì?",
        "a": "Cô kết thúc mùa giải PPA Tour Asia 2025 ở vị trí số 1 đơn nữ và là tay vợt giành nhiều huy chương nhất mùa giải, với 4 huy chương vàng và tổng cộng 10 huy chương."
      },
      {
        "q": "Yufei Long đã giành những danh hiệu đơn nữ nào trong năm 2025?",
        "a": "Cô giành danh hiệu đơn nữ tại Panas Malaysia Open, Sansan Fukuoka Open và MB Vietnam Open ở Thành phố Hồ Chí Minh."
      },
      {
        "q": "Yufei Long làm gì trước khi thi đấu pickleball chuyên nghiệp?",
        "a": "Cô từng chơi quần vợt Division I tại Boston College và Vanderbilt University, đồng thời lấy bằng thạc sĩ y tế công cộng tại Vanderbilt University. Cô hoãn việc học tiến sĩ ngành tin học y sinh để tham gia UPA Asia Trailblazers Program."
      },
      {
        "q": "Yufei Long đã giành danh hiệu đôi cùng những ai tại PPA Tour Asia?",
        "a": "Cô giành danh hiệu cùng Ting Chieh Wei tại Sansan Fukuoka Open năm 2025, Kara Wheatley tại Leapmotor Singapore Open năm 2026 và Andie Dikosavljevic tại MB Ho Chi Minh City Open năm 2026."
      }
    ]
  },
  "newsSlugToken": "yufei-long",
  "newsTitleToken": "Yufei Long"
};

export const ANDIE_DIKOSAVLJEVIC: PlayerProfile = {
  "slug": "andie-dikosavljevic",
  "name": "Andie Dikosavljevic",
  "hasVi": true,
  "country": {
    "en": "Australia",
    "vi": "Úc"
  },
  "countryCode": "au",
  "tourLabel": "PPA Tour / PPA Tour Asia",
  "dupr": {
    "singles": "5.949",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2025,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Brisbane, Queensland",
    "vi": "Brisbane, Queensland"
  },
  "heroImage": "/images/players/andie-dikosavljevic-hero.webp",
  "heroImage768": "/images/players/andie-dikosavljevic-hero-768.webp",
  "heroAlt": {
    "en": "Andie Dikosavljevic, the only player in frame, hits a forehand at the Hang Seng Bank Hong Kong Slam 2026, wearing a white kit with her hair in a braided ponytail.",
    "vi": "Andie Dikosavljevic, tay vợt duy nhất trong khung hình, đánh cú thuận tay tại Hang Seng Bank Hong Kong Slam 2026 trong trang phục trắng với mái tóc tết bím buộc đuôi ngựa."
  },
  "meta": {
    "en": {
      "title": "Andie Dikosavljevic - Profile, Rankings, Titles and News",
      "description": "Andie Dikosavljevic represents Australia, has a DUPR singles rating of 5.949 and won women's singles at both PPA 1500 events in 2026."
    },
    "vi": {
      "title": "Andie Dikosavljevic - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Andie Dikosavljevic đại diện cho Úc, có điểm DUPR đơn 5.949 và vô địch đơn nữ tại cả hai sự kiện PPA 1500 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Andie Dikosavljevic represents Australia on the PPA Tour and is based in Brisbane, Queensland. She plays right-handed, turned professional in pickleball in 2025 and has a DUPR singles rating of 5.949.",
      "She discovered pickleball in early 2024 and earned women's singles bronze at the PPA Tour Australia Pickleball Open in January 2025. In 2026, she won women's singles at both PPA 1500 events - the 2026 Walker Australia Pickleball Cup in Brisbane and the Hang Seng Bank Hong Kong Slam season finale - beating Judit Castillo in both finals. At the MB Ho Chi Minh City Open 2026, she beat Trang Huynh for the women's singles title and won women's doubles with Yufei Long.",
      "Before pickleball, Dikosavljevic played college tennis at Auburn University, where she was ranked No. 13 in singles and earned All-American honors. She later played professional tennis before the COVID-19 pandemic halted that career. Her singles and doubles titles in 2026 provide a benchmark for the next stage of her pickleball career."
    ],
    "vi": [
      "Andie Dikosavljevic đại diện cho Úc trên PPA Tour và sinh sống tại Brisbane, Queensland. Cô thuận tay phải, bắt đầu thi đấu pickleball chuyên nghiệp năm 2025 và có điểm DUPR đơn là 5.949.",
      "Cô biết đến pickleball vào đầu năm 2024 và giành huy chương đồng đơn nữ tại PPA Tour Australia Pickleball Open vào tháng 1 năm 2025. Trong năm 2026, cô vô địch đơn nữ tại cả hai sự kiện PPA 1500 là 2026 Walker Australia Pickleball Cup ở Brisbane và Hang Seng Bank Hong Kong Slam, chặng khép lại mùa giải. Cô đánh bại Judit Castillo trong cả hai trận chung kết. Tại MB Ho Chi Minh City Open 2026, cô thắng Trang Huynh để giành chức vô địch đơn nữ và đăng quang đôi nữ cùng Yufei Long.",
      "Trước khi chơi pickleball, Dikosavljevic từng thi đấu quần vợt ở bậc đại học tại Auburn University, nơi cô từng được xếp hạng 13 ở nội dung đơn và được vinh danh All-American. Sau đó, cô thi đấu quần vợt chuyên nghiệp trước khi sự nghiệp này bị gián đoạn bởi đại dịch COVID-19. Các danh hiệu đơn và đôi trong năm 2026 là thước đo cho chặng tiếp theo trong sự nghiệp pickleball của cô."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Hang Seng Bank Hong Kong Slam - Women's singles",
        "vi": "Hang Seng Bank Hong Kong Slam - Đơn nữ"
      },
      "detail": {
        "en": "Won women's singles at the PPA Tour Asia season finale, a PPA 1500 event at Kai Tak Arena. She beat Judit Castillo 11-1, 11-5 in the final and won all 12 games during the event.",
        "vi": "Vô địch đơn nữ tại chặng khép lại mùa giải PPA Tour Asia, một sự kiện PPA 1500 ở Kai Tak Arena. Cô thắng Judit Castillo 11-1, 11-5 trong trận chung kết và toàn thắng 12 ván tại giải."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "2026 Walker Australia Pickleball Cup - Women's singles",
        "vi": "2026 Walker Australia Pickleball Cup - Đơn nữ"
      },
      "detail": {
        "en": "Beat Judit Castillo 11-6, 11-6 in the women's singles final at the PPA 1500 event held at Queensland Tennis Centre in Brisbane.",
        "vi": "Đánh bại Judit Castillo 11-6, 11-6 trong trận chung kết đơn nữ tại sự kiện PPA 1500 diễn ra ở Queensland Tennis Centre, Brisbane."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MB Ho Chi Minh City Open 2026 - Women's singles",
        "vi": "MB Ho Chi Minh City Open 2026 - Đơn nữ"
      },
      "detail": {
        "en": "Defeated Trang Huynh 11-2, 9-11, 11-7 in the women's singles final at the PPA Tour Asia 500 event in Vietnam.",
        "vi": "Đánh bại Trang Huynh 11-2, 9-11, 11-7 trong trận chung kết đơn nữ tại sự kiện PPA Tour Asia 500 ở Việt Nam."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MB Ho Chi Minh City Open 2026 - Women's doubles",
        "vi": "MB Ho Chi Minh City Open 2026 - Đôi nữ"
      },
      "detail": {
        "en": "Partnered with Yufei Long to beat Xiao Yi Wang-Beckvall and Nok Yiu Tang 12-10, 11-5 in the women's doubles final.",
        "vi": "Vô địch đôi nữ cùng Yufei Long sau chiến thắng 12-10, 11-5 trước Xiao Yi Wang-Beckvall và Nok Yiu Tang trong trận chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Andie Dikosavljevic from?",
        "a": "She represents Australia and lives in Brisbane, Queensland."
      },
      {
        "q": "What is Andie Dikosavljevic's background before pickleball?",
        "a": "She played college tennis at Auburn University, where she was ranked No. 13 in singles and earned All-American honors. She then played professional tennis before discovering pickleball in early 2024."
      },
      {
        "q": "What were Andie Dikosavljevic's biggest titles in 2026?",
        "a": "She won women's singles at the 2026 Walker Australia Pickleball Cup in Brisbane and the Hang Seng Bank Hong Kong Slam, both PPA 1500 events. She beat Judit Castillo in both finals."
      },
      {
        "q": "Has Andie Dikosavljevic won a PPA Tour Asia title outside Australia?",
        "a": "Yes. At the MB Ho Chi Minh City Open 2026, she won women's singles and partnered with Yufei Long to win women's doubles."
      },
      {
        "q": "How is Andie Dikosavljevic rated in DUPR?",
        "a": "Her DUPR singles rating is 5.949 on the public DUPR rankings tables, and her DUPR ID is V7N4R7."
      }
    ],
    "vi": [
      {
        "q": "Andie Dikosavljevic đến từ đâu?",
        "a": "Cô đại diện cho Úc và sinh sống tại Brisbane, Queensland."
      },
      {
        "q": "Andie Dikosavljevic có nền tảng thể thao như thế nào trước khi chơi pickleball?",
        "a": "Cô từng chơi quần vợt đại học tại Auburn University, được xếp hạng 13 ở nội dung đơn và được vinh danh All-American. Sau đó, cô thi đấu quần vợt chuyên nghiệp trước khi biết đến pickleball vào đầu năm 2024."
      },
      {
        "q": "Những danh hiệu lớn nhất của Andie Dikosavljevic trong năm 2026 là gì?",
        "a": "Cô vô địch đơn nữ tại 2026 Walker Australia Pickleball Cup ở Brisbane và Hang Seng Bank Hong Kong Slam, cả hai đều là sự kiện PPA 1500. Cô đánh bại Judit Castillo trong cả hai trận chung kết."
      },
      {
        "q": "Andie Dikosavljevic đã giành danh hiệu PPA Tour Asia ngoài Úc chưa?",
        "a": "Có. Tại MB Ho Chi Minh City Open 2026, cô vô địch đơn nữ và đăng quang đôi nữ cùng Yufei Long."
      },
      {
        "q": "Điểm DUPR của Andie Dikosavljevic là bao nhiêu?",
        "a": "Điểm DUPR đơn của cô là 5.949 theo bảng xếp hạng công khai của DUPR, và mã DUPR của cô là V7N4R7."
      }
    ]
  },
  "newsSlugToken": "andie-dikosavljevic",
  "newsTitleToken": "Andie Dikosavljevic"
};

export const YUTA_FUNEMIZU: PlayerProfile = {
  "slug": "yuta-funemizu",
  "name": "Yuta Funemizu",
  "hasVi": true,
  "country": {
    "en": "Japan",
    "vi": "Nhật Bản"
  },
  "countryCode": "jp",
  "tourLabel": "PPA Tour / PPA Tour Asia / MLP Asia",
  "dupr": {
    "doubles": "6.096",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Before pickleball",
        "vi": "Trước khi chơi pickleball"
      },
      "value": {
        "en": "Soft tennis world champion",
        "vi": "Nhà vô địch thế giới môn quần vợt mềm"
      },
      "sub": {
        "en": "10 straight Japan Soft Tennis League titles with NTT West",
        "vi": "10 chức vô địch Japan Soft Tennis League liên tiếp cùng NTT West"
      }
    }
  ],
  "turnedPro": 2024,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Koto City, Tokyo",
    "vi": "Koto City, Tokyo"
  },
  "heroImage": "/images/players/yuta-funemizu-hero.webp",
  "heroImage768": "/images/players/yuta-funemizu-hero-768.webp",
  "heroAlt": {
    "en": "A studio portrait shows Yuta Funemizu alone with his arms crossed, wearing a light mauve shirt against a plain background.",
    "vi": "Trong bức ảnh chân dung chụp tại phòng chụp ảnh, Yuta Funemizu xuất hiện một mình, khoanh tay và mặc áo màu tím hoa cà nhạt trên phông nền trơn."
  },
  "meta": {
    "en": {
      "title": "Yuta Funemizu - Profile, Rankings, Titles and News",
      "description": "Yuta Funemizu represents Japan, has a 6.096 doubles DUPR rating and captains THE DOTS TOKYO in MLP Asia."
    },
    "vi": {
      "title": "Yuta Funemizu - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Yuta Funemizu đại diện Nhật Bản, có điểm DUPR đôi 6.096 và là đội trưởng THE DOTS TOKYO tại MLP Asia."
    }
  },
  "bio": {
    "en": [
      "Yuta Funemizu is a right-handed professional pickleball player who represents Japan and is based in Koto City, Tokyo. His doubles DUPR rating is 6.096, and he is No. 4 on the DUPR Asia continental table.",
      "He turned pro in 2024 and became the first Japanese player to sign an exclusive contract with the United Pickleball Association (UPA). With Tama Shimabukuro, he won the men's doubles at PPA 500 San Clemente in May 2026, becoming the first Japanese player to win a PPA Tour title. They followed that with the men's doubles title at the Sansan Tokyo Open 2026, where Funemizu became the first Japanese man to win a PPA Tour Asia title.",
      "Before switching sports, Funemizu was a soft tennis world champion and won 10 consecutive Japan Soft Tennis League titles with NTT West. He ended his soft tennis career and moved to the United States in January 2024 to pursue pickleball full-time. He now captains THE DOTS TOKYO in MLP Asia and plays for the Utah Black Diamonds in US Major League Pickleball, having moved from the Miami Pickleball Club in July 2026."
    ],
    "vi": [
      "Yuta Funemizu là tay vợt pickleball chuyên nghiệp thuận tay phải, đại diện Nhật Bản và sinh sống tại Koto City, Tokyo. Anh có điểm DUPR đôi 6.096 và đứng thứ 4 trên bảng xếp hạng châu Á của DUPR.",
      "Anh chuyển sang thi đấu chuyên nghiệp năm 2024 và trở thành tay vợt Nhật Bản đầu tiên ký hợp đồng độc quyền với United Pickleball Association (UPA). Cùng Tama Shimabukuro, anh vô địch đôi nam tại PPA 500 San Clemente vào tháng 5 năm 2026, trở thành tay vợt Nhật Bản đầu tiên giành danh hiệu PPA Tour. Sau đó, cả hai vô địch đôi nam tại Sansan Tokyo Open 2026, qua đó đưa Funemizu trở thành tay vợt nam Nhật Bản đầu tiên giành danh hiệu PPA Tour Asia.",
      "Trước khi chuyển môn, Funemizu là nhà vô địch thế giới môn quần vợt mềm và giành 10 chức vô địch Japan Soft Tennis League liên tiếp cùng NTT West. Anh kết thúc sự nghiệp quần vợt mềm và chuyển đến Hoa Kỳ vào tháng 1 năm 2024 để theo đuổi pickleball toàn thời gian. Hiện anh là đội trưởng THE DOTS TOKYO tại MLP Asia và thi đấu cho Utah Black Diamonds tại Major League Pickleball ở Hoa Kỳ, sau khi chuyển từ Miami Pickleball Club vào tháng 7 năm 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "PPA 500 San Clemente men's doubles champion",
        "vi": "Vô địch đôi nam PPA 500 San Clemente"
      },
      "detail": {
        "en": "On May 10, 2026, he and Tama Shimabukuro beat Nicolas Acevedo and Clayton Powell 11-9, 11-4 in the final, earning the first PPA Tour title won by a Japanese player.",
        "vi": "Ngày 10 tháng 5 năm 2026, anh cùng Tama Shimabukuro đánh bại Nicolas Acevedo và Clayton Powell 11-9, 11-4 ở chung kết, giành danh hiệu PPA Tour đầu tiên của một tay vợt Nhật Bản."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Sansan Tokyo Open 2026 men's doubles champion",
        "vi": "Vô địch đôi nam Sansan Tokyo Open 2026"
      },
      "detail": {
        "en": "On July 4, 2026, he and Tama Shimabukuro beat Collin Johns and Len Yang 8-11, 11-2, 11-7 in the final, making Funemizu the first Japanese man to win a PPA Tour Asia title.",
        "vi": "Ngày 4 tháng 7 năm 2026, anh cùng Tama Shimabukuro đánh bại Collin Johns và Len Yang 8-11, 11-2, 11-7 ở chung kết, đưa Funemizu trở thành tay vợt nam Nhật Bản đầu tiên giành danh hiệu PPA Tour Asia."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Asia Pickleball Games men's singles silver",
        "vi": "Huy chương bạc đơn nam tại Asia Pickleball Games"
      },
      "detail": {
        "en": "He won men's singles silver with the Japanese national team at the Asia Pickleball Games in 2024.",
        "vi": "Anh giành huy chương bạc đơn nam trong màu áo đội tuyển Nhật Bản tại Asia Pickleball Games năm 2024."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "First Japanese player with an exclusive UPA contract",
        "vi": "Tay vợt Nhật Bản đầu tiên ký hợp đồng độc quyền với UPA"
      },
      "detail": {
        "en": "In 2024, he signed an exclusive United Pickleball Association (UPA) contract to play the PPA Tour and be eligible for Major League Pickleball.",
        "vi": "Năm 2024, anh ký hợp đồng độc quyền với United Pickleball Association (UPA) để thi đấu tại PPA Tour và đủ điều kiện tham gia Major League Pickleball."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "First Japanese player drafted into US Major League Pickleball",
        "vi": "Tay vợt Nhật Bản đầu tiên được tuyển chọn vào Major League Pickleball tại Hoa Kỳ"
      },
      "detail": {
        "en": "The Miami Pickleball Club drafted him in March 2025.",
        "vi": "Miami Pickleball Club chọn anh tại kỳ tuyển quân tháng 3 năm 2025."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Which country does Yuta Funemizu represent?",
        "a": "Yuta Funemizu represents Japan."
      },
      {
        "q": "What did Yuta Funemizu win at the Sansan Tokyo Open 2026?",
        "a": "He won the men's doubles title with Tama Shimabukuro, beating Collin Johns and Len Yang 8-11, 11-2, 11-7 in the final."
      },
      {
        "q": "Was Yuta Funemizu the first Japanese player to win a PPA Tour title?",
        "a": "Yes. He won the PPA 500 San Clemente men's doubles title with Tama Shimabukuro in May 2026."
      },
      {
        "q": "What sport did Yuta Funemizu play before pickleball?",
        "a": "He played soft tennis, becoming a world champion and winning 10 consecutive Japan Soft Tennis League titles with NTT West."
      },
      {
        "q": "Which teams does Yuta Funemizu play for in league pickleball?",
        "a": "He captains THE DOTS TOKYO in MLP Asia. In US Major League Pickleball, he was drafted by the Miami Pickleball Club and moved to the Utah Black Diamonds in July 2026."
      }
    ],
    "vi": [
      {
        "q": "Yuta Funemizu đại diện cho quốc gia nào?",
        "a": "Yuta Funemizu đại diện cho Nhật Bản."
      },
      {
        "q": "Yuta Funemizu giành danh hiệu gì tại Sansan Tokyo Open 2026?",
        "a": "Anh giành chức vô địch đôi nam cùng Tama Shimabukuro, đánh bại Collin Johns và Len Yang 8-11, 11-2, 11-7 ở trận chung kết."
      },
      {
        "q": "Yuta Funemizu có phải là tay vợt Nhật Bản đầu tiên giành danh hiệu PPA Tour không?",
        "a": "Có. Anh giành chức vô địch đôi nam tại PPA 500 San Clemente cùng Tama Shimabukuro vào tháng 5 năm 2026."
      },
      {
        "q": "Trước khi chơi pickleball, Yuta Funemizu thi đấu môn thể thao nào?",
        "a": "Anh từng thi đấu quần vợt mềm, trở thành nhà vô địch thế giới và giành 10 chức vô địch Japan Soft Tennis League liên tiếp cùng NTT West."
      },
      {
        "q": "Yuta Funemizu thi đấu cho những đội nào ở các giải pickleball đồng đội?",
        "a": "Anh là đội trưởng THE DOTS TOKYO tại MLP Asia. Tại Major League Pickleball ở Hoa Kỳ, anh được Miami Pickleball Club tuyển chọn và chuyển sang Utah Black Diamonds vào tháng 7 năm 2026."
      }
    ]
  },
  "newsSlugToken": "yuta-funemizu",
  "newsTitleToken": "Yuta Funemizu"
};

export const ROOS_VAN_REEK: PlayerProfile = {
  "slug": "roos-van-reek",
  "name": "Roos van Reek",
  "hasVi": true,
  "country": {
    "en": "Netherlands",
    "vi": "Hà Lan"
  },
  "countryCode": "nl",
  "tourLabel": "PPA Tour Asia / APP Tour",
  "dupr": {
    "singles": "5.639",
    "doubles": "6.111",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "heroImage": "/images/players/roos-van-reek-hero.webp",
  "heroImage768": "/images/players/roos-van-reek-hero-768.webp",
  "heroAlt": {
    "en": "Roos van Reek kneels beside her three APP Asia Penang Open trophies, wearing three gold medals and holding her paddle, with no one else in frame.",
    "vi": "Roos van Reek quỳ cạnh ba chiếc cúp APP Asia Penang Open, đeo ba huy chương vàng và cầm vợt, là người duy nhất trong khung hình."
  },
  "meta": {
    "en": {
      "title": "Roos van Reek - Profile, Rankings, Titles and News",
      "description": "Roos van Reek represents the Netherlands and won Triple Crowns at the D-Joy Tour event in Vietnam and the Leapmotor APP Asia Penang Open in 2026."
    },
    "vi": {
      "title": "Roos van Reek - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Roos van Reek đại diện Hà Lan và lập cú ăn ba tại cả sự kiện D-Joy Tour ở Việt Nam lẫn Leapmotor APP Asia Penang Open năm 2026."
    }
  },
  "bio": {
    "en": [
      "Roos van Reek is a right-handed professional pickleball player representing the Netherlands. Her DUPR ratings are 5.639 in singles and 6.111 in doubles, placing her No. 5 in singles and No. 3 in doubles on the DUPR Europe continental table.",
      "She won women's doubles at the PWR DUPR India Masters with Kaitlynn Hart in 2024. At the Hong Kong Open 2025 on PPA Tour Asia, she took women's singles gold and women's doubles gold with Ting Chieh Wei. In 2026, she completed Triple Crowns at the D-Joy Tour event in Vietnam and the Leapmotor APP Asia Penang Open. At the Proflex English Open 2026, she won women's doubles gold with Shelby Bates, mixed doubles gold with Jack Munro and women's singles silver.",
      "Before switching to pickleball, van Reek was a tennis standout at the University of Nevada-Reno. Her signing with the APP Tour in 2026 marked a new chapter; her results on that circuit include women's doubles gold with Vivian Glozman at the APP Chicago event and mixed doubles gold with Jack Munro at the Humana APP Louisville Open 2026."
    ],
    "vi": [
      "Roos van Reek là tay vợt pickleball chuyên nghiệp đại diện Hà Lan và thi đấu bằng tay phải. Cô có điểm DUPR đơn 5.639 và đôi 6.111, lần lượt đứng thứ 5 ở nội dung đơn và thứ 3 ở nội dung đôi trên bảng xếp hạng DUPR châu Âu.",
      "Cô vô địch đôi nữ tại PWR DUPR India Masters cùng Kaitlynn Hart năm 2024. Tại Hong Kong Open 2025 thuộc PPA Tour Asia, cô giành huy chương vàng đơn nữ và huy chương vàng đôi nữ cùng Ting Chieh Wei. Năm 2026, cô lập cú ăn ba tại cả sự kiện D-Joy Tour ở Việt Nam lẫn Leapmotor APP Asia Penang Open. Tại Proflex English Open 2026, cô giành huy chương vàng đôi nữ cùng Shelby Bates, huy chương vàng đôi nam nữ cùng Jack Munro và huy chương bạc đơn nữ.",
      "Trước khi chuyển sang pickleball, van Reek từng là vận động viên quần vợt nổi bật tại University of Nevada-Reno. Việc ký hợp đồng với APP Tour năm 2026 mở ra một chặng đường mới; các kết quả của cô tại hệ thống này gồm huy chương vàng đôi nữ cùng Vivian Glozman ở sự kiện APP Chicago và huy chương vàng đôi nam nữ cùng Jack Munro tại Humana APP Louisville Open 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Triple Crown at the Leapmotor APP Asia Penang Open",
        "vi": "Cú ăn ba tại Leapmotor APP Asia Penang Open"
      },
      "detail": {
        "en": "Won gold in singles, women's doubles and mixed doubles in July 2026.",
        "vi": "Giành huy chương vàng đơn nữ, đôi nữ và đôi nam nữ vào tháng 7 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Triple Crown at the D-Joy Tour event in Vietnam",
        "vi": "Cú ăn ba tại sự kiện D-Joy Tour ở Việt Nam"
      },
      "detail": {
        "en": "Won singles, women's doubles and mixed doubles gold in June 2026.",
        "vi": "Giành huy chương vàng đơn nữ, đôi nữ và đôi nam nữ vào tháng 6 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Two golds and a silver at the Proflex English Open 2026",
        "vi": "Hai huy chương vàng và một huy chương bạc tại Proflex English Open 2026"
      },
      "detail": {
        "en": "Won women's doubles gold with Shelby Bates, mixed doubles gold with Jack Munro and women's singles silver.",
        "vi": "Giành huy chương vàng đôi nữ cùng Shelby Bates, huy chương vàng đôi nam nữ cùng Jack Munro và huy chương bạc đơn nữ."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Double gold at the Hong Kong Open 2025",
        "vi": "Hai huy chương vàng tại Hong Kong Open 2025"
      },
      "detail": {
        "en": "Won women's singles and partnered Ting Chieh Wei for the women's doubles title at the PPA Tour Asia event.",
        "vi": "Vô địch đơn nữ và cùng Ting Chieh Wei giành danh hiệu đôi nữ tại giải đấu thuộc PPA Tour Asia."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Women's doubles title at the APP Chicago event",
        "vi": "Vô địch đôi nữ tại sự kiện APP Chicago"
      },
      "detail": {
        "en": "Partnered Vivian Glozman to beat Amanda Hendry and Emilia Schmidt, winning the deciding game 11-9.",
        "vi": "Cùng Vivian Glozman đánh bại Amanda Hendry và Emilia Schmidt, thắng ván quyết định với tỷ số 11-9."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Mixed doubles gold at the Humana APP Louisville Open 2026",
        "vi": "Huy chương vàng đôi nam nữ tại Humana APP Louisville Open 2026"
      },
      "detail": {
        "en": "Won with Jack Munro in October 2026, her second APP Tour gold of the US season after Chicago.",
        "vi": "Cùng Jack Munro giành huy chương vàng vào tháng 10 năm 2026, là tấm huy chương vàng APP Tour thứ hai của cô trong mùa giải tại Hoa Kỳ sau Chicago."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Which country does Roos van Reek represent?",
        "a": "She represents the Netherlands and is described by the APP as the country's No. 1 ranked pickleball player."
      },
      {
        "q": "What did Roos van Reek win at the Hong Kong Open 2025?",
        "a": "She won women's singles gold and women's doubles gold with Ting Chieh Wei at the PPA Tour Asia event."
      },
      {
        "q": "How many Triple Crowns has Roos van Reek won in 2026?",
        "a": "She completed two Triple Crowns in 2026, at the D-Joy Tour event in Vietnam and the Leapmotor APP Asia Penang Open."
      },
      {
        "q": "What did Roos van Reek win at the English Open 2026?",
        "a": "At the Proflex English Open 2026, she won women's doubles gold with Shelby Bates, mixed doubles gold with Jack Munro and women's singles silver."
      },
      {
        "q": "What is Roos van Reek's sporting background?",
        "a": "She was a tennis standout at the University of Nevada-Reno before switching to pickleball."
      }
    ],
    "vi": [
      {
        "q": "Roos van Reek đại diện quốc gia nào?",
        "a": "Cô đại diện Hà Lan và được APP giới thiệu là tay vợt pickleball số 1 của nước này."
      },
      {
        "q": "Roos van Reek giành những danh hiệu nào tại Hong Kong Open 2025?",
        "a": "Cô giành huy chương vàng đơn nữ và huy chương vàng đôi nữ cùng Ting Chieh Wei tại giải đấu thuộc PPA Tour Asia."
      },
      {
        "q": "Roos van Reek đã lập bao nhiêu cú ăn ba trong năm 2026?",
        "a": "Cô lập hai cú ăn ba trong năm 2026, tại sự kiện D-Joy Tour ở Việt Nam và Leapmotor APP Asia Penang Open."
      },
      {
        "q": "Roos van Reek giành những danh hiệu nào tại English Open 2026?",
        "a": "Tại Proflex English Open 2026, cô giành huy chương vàng đôi nữ cùng Shelby Bates, huy chương vàng đôi nam nữ cùng Jack Munro và huy chương bạc đơn nữ."
      },
      {
        "q": "Roos van Reek có nền tảng thể thao như thế nào?",
        "a": "Cô từng là vận động viên quần vợt nổi bật tại University of Nevada-Reno trước khi chuyển sang pickleball."
      }
    ]
  },
  "newsSlugToken": "roos-van-reek",
  "newsTitleToken": "Roos van Reek"
};

export const GRAYSON_GOLDIN: PlayerProfile = {
  "slug": "grayson-goldin",
  "name": "Grayson Goldin",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / PPA Tour Asia / MLP Asia",
  "dupr": {
    "singles": "6.092",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2025,
  "heightCm": 185,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Delray Beach, Florida",
    "vi": "Delray Beach, Florida"
  },
  "heroImage": "/images/players/grayson-goldin-hero.webp",
  "heroImage768": "/images/players/grayson-goldin-hero-768.webp",
  "heroAlt": {
    "en": "Grayson Goldin lunges for a two-handed backhand in a white tank and olive shorts, the only player in frame.",
    "vi": "Grayson Goldin vươn người đánh trái tay hai tay trong áo ba lỗ trắng và quần short màu ô liu, là người duy nhất trong khung hình."
  },
  "meta": {
    "en": {
      "title": "Grayson Goldin - Profile, Rankings, Titles and News",
      "description": "Grayson Goldin represents the United States, has a singles DUPR of 6.092 and won his first PPA Tour title at the Skechers Shenzhen Open 2026."
    },
    "vi": {
      "title": "Grayson Goldin - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Grayson Goldin đại diện Hoa Kỳ, có DUPR đơn 6.092 và giành danh hiệu PPA Tour đầu tiên tại Skechers Shenzhen Open 2026."
    }
  },
  "bio": {
    "en": [
      "Grayson Goldin represents the United States and has a singles DUPR of 6.092. The 185 cm, right-handed player is based in Delray Beach, Florida.",
      "After switching to pickleball in late 2023, Goldin turned pro in 2025, according to his official profile. A former No. 1 junior tennis player in the United States, he won the men's singles at the APP Cincinnati Open in 2024 and 2025. In February 2026, he suffered two strokes, temporarily lost his ability to speak and was diagnosed with reversible cerebral vasoconstriction syndrome. Six months later, he won his first PPA Tour title at the Skechers Shenzhen Open 2026, beating Hien Truong after saving a match point.",
      "Goldin played Division I tennis at the University of Alabama and Florida State University and graduated from the University of South Florida. The Dragon Warriors selected him No. 6 in the MLP Asia International Draft for the league's inaugural season."
    ],
    "vi": [
      "Grayson Goldin đại diện Hoa Kỳ và có DUPR đơn 6.092. Vận động viên thuận tay phải cao 185 cm này sống tại Delray Beach, Florida.",
      "Sáu tháng sau, anh giành danh hiệu PPA Tour đầu tiên tại Skechers Shenzhen Open 2026, đánh bại Hien Truong sau khi cứu được một điểm thắng trận.",
      "Goldin từng thi đấu quần vợt đại học hạng I tại University of Alabama và Florida State University, rồi tốt nghiệp University of South Florida."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Skechers Shenzhen Open 2026 men's singles",
        "vi": "Đơn nam Skechers Shenzhen Open 2026"
      },
      "detail": {
        "en": "Won his first PPA Tour title, beating Hien Truong in the final after saving a match point.",
        "vi": "Giành danh hiệu PPA Tour đầu tiên, đánh bại Hien Truong ở chung kết sau khi cứu được một điểm thắng trận."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "APP Cincinnati Open men's singles",
        "vi": "Đơn nam APP Cincinnati Open"
      },
      "detail": {
        "en": "Won the men's singles title at the APP Cincinnati Open.",
        "vi": "Vô địch nội dung đơn nam tại APP Cincinnati Open."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "APP Cincinnati Open men's singles",
        "vi": "Đơn nam APP Cincinnati Open"
      },
      "detail": {
        "en": "Won the men's singles title at the APP Cincinnati Open.",
        "vi": "Vô địch nội dung đơn nam tại APP Cincinnati Open."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MLP Asia International Draft",
        "vi": "MLP Asia International Draft"
      },
      "detail": {
        "en": "The Dragon Warriors selected him No. 6 for the league's inaugural season.",
        "vi": "Dragon Warriors chọn anh ở lượt số 6 cho mùa giải đầu tiên của giải."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Which country does Grayson Goldin represent?",
        "a": "He represents the United States."
      },
      {
        "q": "What happened to Grayson Goldin in February 2026?",
        "a": "He suffered two strokes, temporarily lost his ability to speak and was diagnosed with reversible cerebral vasoconstriction syndrome."
      },
      {
        "q": "What did Grayson Goldin win at the Shenzhen Open 2026?",
        "a": "He won his first PPA Tour title in men's singles, beating Hien Truong after saving a match point at 10-5 down in the deciding game."
      },
      {
        "q": "Which MLP Asia team drafted Grayson Goldin?",
        "a": "The Dragon Warriors selected him with international draft pick No. 6."
      },
      {
        "q": "What is Grayson Goldin's tennis background?",
        "a": "He was the No. 1 junior in the United States, played Division I tennis at the University of Alabama and Florida State University, and graduated from the University of South Florida."
      }
    ],
    "vi": [
      {
        "q": "Grayson Goldin đại diện cho quốc gia nào?",
        "a": "Anh đại diện Hoa Kỳ."
      },
      {
        "q": "Điều gì đã xảy ra với Grayson Goldin vào tháng 2 năm 2026?",
        "a": "hội chứng co mạch não có hồi phục"
      },
      {
        "q": "Grayson Goldin giành danh hiệu gì tại Shenzhen Open 2026?",
        "a": "Anh giành danh hiệu PPA Tour đầu tiên ở nội dung đơn nam, đánh bại Hien Truong sau khi cứu được một điểm thắng trận lúc đang bị dẫn 10-5 trong ván quyết định."
      },
      {
        "q": "Đội nào tại MLP Asia đã chọn Grayson Goldin?",
        "a": "Dragon Warriors chọn anh ở lượt chọn quốc tế số 6."
      },
      {
        "q": "Grayson Goldin có nền tảng quần vợt như thế nào?",
        "a": "Anh từng là tay vợt trẻ số 1 Hoa Kỳ, thi đấu quần vợt đại học hạng I tại University of Alabama và Florida State University, rồi tốt nghiệp University of South Florida."
      }
    ]
  },
  "newsSlugToken": "grayson-goldin",
  "newsTitleToken": "Grayson Goldin"
};

export const HO_TAM: PlayerProfile = {
  "slug": "ho-tam",
  "name": "Ho Tam",
  "hasVi": true,
  "country": {
    "en": "Vietnam",
    "vi": "Việt Nam"
  },
  "countryCode": "vn",
  "tourLabel": "PPA Tour Asia / MLP Asia",
  "wprRank": 65,
  "wprPoints": "1,049.375",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "4.959",
    "doubles": "5.336",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "plays": {
    "en": "Left-handed",
    "vi": "Tay trái"
  },
  "residence": {
    "en": "Ho Chi Minh City",
    "vi": "TP. Hồ Chí Minh"
  },
  "heroImage": "/images/players/ho-tam-hero.webp",
  "heroImage768": "/images/players/ho-tam-hero-768.webp",
  "heroAlt": {
    "en": "Ho Tam is alone on court in a black shirt and a backwards white cap, holding her paddle in her left hand and pointing at the logo on her chest.",
    "vi": "Ho Tam xuất hiện một mình trên sân, mặc áo đen, đội ngược mũ lưỡi trai trắng, cầm vợt bằng tay trái và chỉ vào logo trên ngực áo."
  },
  "meta": {
    "en": {
      "title": "Ho Tam - Profile, Rankings, Titles and News",
      "description": "Ho Tam is a left-handed Vietnamese pickleball player who won women's doubles gold with Sophia Nhi Huynh at the Skechers Shenzhen Open 2026."
    },
    "vi": {
      "title": "Ho Tam - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Ho Tam là tay vợt pickleball thuận tay trái của Việt Nam, giành huy chương vàng đôi nữ tại Skechers Shenzhen Open 2026 cùng Sophia Nhi Huynh."
    }
  },
  "bio": {
    "en": [
      "Ho Tam, whose full name is Ho Thi Truc Tam, is a left-handed Vietnamese pickleball player competing on PPA Tour Asia. Based in Ho Chi Minh City, she plays for the Quan Khu 7 (Military Zone 7) club. In the November 25, 2026 snapshot, she ranked No. 65 in the women's World Pickleball Rankings (WPR) with 1,049.375 points. Her DUPR ratings are 4.959 in singles and 5.336 in doubles.",
      "With Sophia Nhi Huynh, she won the amateur-tier Open 3.5+ women's doubles at the PPA Tour Australia - Vietnam Open in October 2024. She earned women's singles and women's doubles silver at the Macao Open 2026, partnering Mihae Kwon in doubles. At the Skechers Shenzhen Open 2026, she and Sophia Nhi Huynh won the first women's doubles gold for an all-Vietnamese pair on PPA Tour Asia. It was their first professional tournament together on the tour.",
      "She came to pickleball from tennis in 2023 and taught herself through online videos. In 2025, she was selected for the UPA Asia Trailblazers development programme and moved to Arizona to train. The Viet Panthers selected her with pick No. 16 in the MLP Asia International Draft in November 2026; she is set to represent the Army delegation at the Vietnam National Games in December 2026."
    ],
    "vi": [
      "Ho Tam, tên đầy đủ là Ho Thi Truc Tam, là tay vợt pickleball nữ thuận tay trái của Việt Nam, thi đấu trên PPA Tour Asia. Cô sinh sống tại Thành phố Hồ Chí Minh và thi đấu cho câu lạc bộ Quan Khu 7. Theo dữ liệu ngày 25 tháng 11 năm 2026, cô đứng thứ 65 trên bảng World Pickleball Rankings (WPR) nữ với 1,049.375 điểm. Chỉ số DUPR của cô là 4.959 ở nội dung đơn và 5.336 ở nội dung đôi.",
      "Cùng Sophia Nhi Huynh, cô vô địch đôi nữ Open 3.5+ ở nhánh đấu nghiệp dư tại PPA Tour Australia - Vietnam Open vào tháng 10 năm 2024. Tại Macao Open 2026, cô giành huy chương bạc đơn nữ và đôi nữ, đánh cặp với Mihae Kwon ở nội dung đôi. Tại Skechers Shenzhen Open 2026, cô cùng Sophia Nhi Huynh trở thành cặp đôi thuần Việt đầu tiên giành huy chương vàng đôi nữ trên PPA Tour Asia. Đây là giải chuyên nghiệp đầu tiên họ cùng tham dự trên hệ thống này.",
      "Xuất thân từ quần vợt, cô bắt đầu chơi pickleball vào năm 2023 và tự học qua các video trực tuyến. Năm 2025, cô được chọn vào chương trình phát triển UPA Asia Trailblazers và chuyển đến Arizona để tập luyện. Viet Panthers chọn cô ở lượt số 16 tại MLP Asia International Draft vào tháng 11 năm 2026; cô sẽ đại diện cho đoàn Quân đội tại Vietnam National Games vào tháng 12 năm 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Skechers Shenzhen Open 2026 - Women's doubles gold",
        "vi": "Skechers Shenzhen Open 2026 - Huy chương vàng đôi nữ"
      },
      "detail": {
        "en": "She and Sophia Nhi Huynh beat Lingwei Kong and Selina Turulja 11-9, 3-11, 11-6 in the final, securing the first women's doubles gold for an all-Vietnamese pair on PPA Tour Asia.",
        "vi": "Cô cùng Sophia Nhi Huynh thắng Lingwei Kong và Selina Turulja 11-9, 3-11, 11-6 ở chung kết, mang về tấm huy chương vàng đôi nữ đầu tiên cho một cặp đôi thuần Việt trên PPA Tour Asia."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Macao Open 2026 - Women's singles silver",
        "vi": "Macao Open 2026 - Huy chương bạc đơn nữ"
      },
      "detail": {
        "en": "She reached the women's singles final and finished runner-up to Rika Fujiwara, who won 11-4, 11-4.",
        "vi": "Cô giành huy chương bạc đơn nữ; Rika Fujiwara thắng trận chung kết 11-4, 11-4."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Macao Open 2026 - Women's doubles silver",
        "vi": "Macao Open 2026 - Huy chương bạc đôi nữ"
      },
      "detail": {
        "en": "She and Mihae Kwon earned silver, losing the final to Jamie Haas and Pei-Chuan Kao, who won 11-6, 11-2.",
        "vi": "Cô cùng Mihae Kwon giành huy chương bạc đôi nữ; Jamie Haas và Pei-Chuan Kao thắng trận chung kết 11-6, 11-2."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Baton Rouge PPA Challenger - Women's doubles bronze",
        "vi": "Baton Rouge PPA Challenger - Huy chương đồng đôi nữ"
      },
      "detail": {
        "en": "She won women's doubles bronze with Yufei Long.",
        "vi": "Cô giành huy chương đồng đôi nữ cùng Yufei Long."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "PPA Tour Australia - Vietnam Open - Open 3.5+ women's doubles title",
        "vi": "PPA Tour Australia - Vietnam Open - Vô địch đôi nữ Open 3.5+"
      },
      "detail": {
        "en": "She won the amateur-tier bracket with Sophia Nhi Huynh in October 2024, their only title together before the Skechers Shenzhen Open 2026.",
        "vi": "Cô cùng Sophia Nhi Huynh vô địch nhánh đấu nghiệp dư vào tháng 10 năm 2024. Đây là danh hiệu duy nhất họ giành cùng nhau trước Skechers Shenzhen Open 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Is Ken Tam the same person as Ho Tam?",
        "a": "Yes. Her full name is Ho Thi Truc Tam; she competes on PPA Tour Asia as Ho Tam and is widely known in Vietnam as Ken Tam, the name on her DUPR listings."
      },
      {
        "q": "Which country does Ho Tam represent?",
        "a": "She represents Vietnam."
      },
      {
        "q": "What did Ho Tam win at the Shenzhen Open 2026?",
        "a": "She won women's doubles gold with Sophia Nhi Huynh. It was the first women's doubles gold won by an all-Vietnamese pair on PPA Tour Asia."
      },
      {
        "q": "Which MLP Asia team drafted Ho Tam?",
        "a": "The Viet Panthers selected her with pick No. 16 in the MLP Asia International Draft."
      },
      {
        "q": "Is Ho Tam left-handed or right-handed?",
        "a": "She is left-handed."
      }
    ],
    "vi": [
      {
        "q": "Ken Tam và Ho Tam có phải là cùng một người không?",
        "a": "Đúng vậy. Tên đầy đủ của cô là Ho Thi Truc Tam; cô thi đấu trên PPA Tour Asia dưới tên Ho Tam và được biết đến rộng rãi tại Việt Nam với tên Ken Tam, cũng là tên hiển thị của cô trên DUPR."
      },
      {
        "q": "Ho Tam đại diện cho quốc gia nào?",
        "a": "Cô đại diện cho Việt Nam."
      },
      {
        "q": "Ho Tam đã giành được gì tại Shenzhen Open 2026?",
        "a": "Cô giành huy chương vàng đôi nữ cùng Sophia Nhi Huynh. Đây là tấm huy chương vàng đôi nữ đầu tiên của một cặp đôi thuần Việt trên PPA Tour Asia."
      },
      {
        "q": "Đội nào đã chọn Ho Tam tại kỳ tuyển chọn của MLP Asia?",
        "a": "Viet Panthers chọn cô ở lượt số 16 tại MLP Asia International Draft."
      },
      {
        "q": "Ho Tam thuận tay trái hay tay phải?",
        "a": "Cô thuận tay trái."
      }
    ]
  },
  "newsSlugToken": "ho-tam",
  "newsTitleToken": "Ho Tam"
};

export const LINGWEI_KONG: PlayerProfile = {
  "slug": "lingwei-kong",
  "name": "Lingwei Kong",
  "hasVi": true,
  "country": {
    "en": "China",
    "vi": "Trung Quốc"
  },
  "countryCode": "cn",
  "tourLabel": "PPA Tour / PPA Tour Asia / MLP Asia",
  "dupr": {
    "singles": "5.345",
    "doubles": "5.484",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "heightCm": 172,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Irvine, California",
    "vi": "Irvine, California"
  },
  "heroImage": "/images/players/lingwei-kong-hero.webp",
  "heroImage768": "/images/players/lingwei-kong-hero-768.webp",
  "heroAlt": {
    "en": "Lingwei Kong poses alone in a studio portrait, wearing a white sleeveless top with her hair in a ponytail against a plain background.",
    "vi": "Trong bức ảnh chân dung chụp tại phòng chụp ảnh, Lingwei Kong tạo dáng một mình trước phông nền trơn, mặc áo trắng không tay và buộc tóc đuôi ngựa."
  },
  "meta": {
    "en": {
      "title": "Lingwei Kong - Profile, Rankings, Titles and News",
      "description": "Lingwei Kong represents China, captains the Dragon Warriors in MLP Asia and won mixed doubles at the MB Ho Chi Minh City Open 2026."
    },
    "vi": {
      "title": "Lingwei Kong - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Lingwei Kong đại diện Trung Quốc, là đội trưởng Dragon Warriors tại MLP Asia và vô địch đôi nam nữ tại MB Ho Chi Minh City Open 2026."
    }
  },
  "bio": {
    "en": [
      "Lingwei Kong represents China in professional pickleball and lives in Irvine, California, United States. Her DUPR ratings are 5.345 in singles and 5.484 in doubles; she ranks No. 9 in singles and No. 13 in doubles on the DUPR Asia continental table.",
      "After playing the ITF Tour in Asia from 2016 to 2018, Kong moved to Wichita, Kansas, in 2019 and played No. 1 singles and doubles for Wichita State University. Her PPA Tour Asia results include the mixed doubles title at the MB Ho Chi Minh City Open 2026 with Hong Kit Wong, profiled on ThePickleHub as Jack Wong. She also won women's doubles silver at the Leapmotor Singapore Open 2026 with Jamie Haas and the Skechers Shenzhen Open 2026 with Selina Turulja, along with women's singles bronze in Singapore.",
      "The right-hander stands 172 cm tall and studied Sport Management at Wichita State. She discovered pickleball in Wichita in late 2022 and now captains the Dragon Warriors, China's team in the inaugural MLP Asia season."
    ],
    "vi": [
      "Lingwei Kong là tay vợt pickleball chuyên nghiệp đại diện cho Trung Quốc, hiện sống tại Irvine, California, Hoa Kỳ. Cô có điểm DUPR nội dung đơn là 5.345 và nội dung đôi là 5.484, lần lượt đứng thứ 9 và thứ 13 trên bảng xếp hạng DUPR châu Á.",
      "Sau giai đoạn thi đấu ITF Tour tại châu Á từ năm 2016 đến năm 2018, Kong chuyển đến Wichita, Kansas vào năm 2019 và thi đấu ở vị trí số 1 cả đơn lẫn đôi cho Wichita State University. Thành tích của cô trên PPA Tour Asia gồm chức vô địch đôi nam nữ tại MB Ho Chi Minh City Open 2026 cùng Hong Kit Wong, người có hồ sơ trên ThePickleHub dưới tên Jack Wong. Cô còn giành huy chương bạc đôi nữ tại Leapmotor Singapore Open 2026 cùng Jamie Haas và Skechers Shenzhen Open 2026 cùng Selina Turulja, cùng huy chương đồng đơn nữ tại Singapore.",
      "Kong thuận tay phải, cao 172 cm và từng học ngành quản lý thể thao tại Wichita State. Cô biết đến pickleball ở Wichita vào cuối năm 2022 và hiện là đội trưởng Dragon Warriors, đội của Trung Quốc trong mùa giải MLP Asia đầu tiên."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "MB Ho Chi Minh City Open 2026 mixed doubles title",
        "vi": "Vô địch đôi nam nữ tại MB Ho Chi Minh City Open 2026"
      },
      "detail": {
        "en": "Won mixed doubles with Hong Kit Wong, beating Nok Yiu Tang and Eunggwon Kim 11-4, 8-11, 11-9 in the final.",
        "vi": "Vô địch đôi nam nữ cùng Hong Kit Wong sau khi thắng Nok Yiu Tang và Eunggwon Kim 11-4, 8-11, 11-9 ở chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Leapmotor Singapore Open 2026 women's doubles silver",
        "vi": "Huy chương bạc đôi nữ tại Leapmotor Singapore Open 2026"
      },
      "detail": {
        "en": "Won women's doubles silver with Jamie Haas; Kara Wheatley and Yufei Long won the final 11-7, 12-10.",
        "vi": "Giành huy chương bạc đôi nữ cùng Jamie Haas; Kara Wheatley và Yufei Long thắng trận chung kết với tỷ số 11-7, 12-10."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Skechers Shenzhen Open 2026 women's doubles silver",
        "vi": "Huy chương bạc đôi nữ tại Skechers Shenzhen Open 2026"
      },
      "detail": {
        "en": "Won women's doubles silver with Selina Turulja; Sophia Nhi Huynh and Ho Tam won the final 11-9, 3-11, 11-6.",
        "vi": "Giành huy chương bạc đôi nữ cùng Selina Turulja; Sophia Nhi Huynh và Ho Tam thắng trận chung kết với tỷ số 11-9, 3-11, 11-6."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Leapmotor Singapore Open 2026 women's singles bronze",
        "vi": "Huy chương đồng đơn nữ tại Leapmotor Singapore Open 2026"
      },
      "detail": {
        "en": "Won women's singles bronze at the PPA Tour Asia 500 event in Singapore, where she also took women's doubles silver.",
        "vi": "Giành huy chương đồng đơn nữ tại giải PPA Tour Asia 500 ở Singapore, nơi cô cũng giành huy chương bạc đôi nữ."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "DUPR 20 division title",
        "vi": "Vô địch hạng đấu DUPR 20"
      },
      "detail": {
        "en": "Won the DUPR 20 division at a Dink Minor League Pickleball (MiLP) event.",
        "vi": "Giành chức vô địch hạng đấu DUPR 20 tại một sự kiện Dink Minor League Pickleball (MiLP)."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Which country does Lingwei Kong represent?",
        "a": "Lingwei Kong represents China and captains the Dragon Warriors, China's team in MLP Asia."
      },
      {
        "q": "How many PPA Tour Asia women's doubles finals did Lingwei Kong reach in 2026?",
        "a": "She reached two: the Leapmotor Singapore Open 2026 with Jamie Haas and the Skechers Shenzhen Open 2026 with Selina Turulja, taking silver at both events."
      },
      {
        "q": "What title did Lingwei Kong win on PPA Tour Asia in 2026?",
        "a": "She won the mixed doubles title at the MB Ho Chi Minh City Open 2026 with Hong Kit Wong, who is profiled on ThePickleHub as Jack Wong."
      },
      {
        "q": "What is Lingwei Kong's tennis background?",
        "a": "She played the ITF Tour in Asia from 2016 to 2018 and was Wichita State University's No. 1 in singles and doubles."
      },
      {
        "q": "Which US Major League Pickleball team is Lingwei Kong associated with?",
        "a": "She is associated with the New York Hustlers."
      }
    ],
    "vi": [
      {
        "q": "Lingwei Kong đại diện cho quốc gia nào?",
        "a": "Lingwei Kong đại diện cho Trung Quốc và là đội trưởng Dragon Warriors, đội của Trung Quốc tại MLP Asia."
      },
      {
        "q": "Lingwei Kong vào bao nhiêu trận chung kết đôi nữ PPA Tour Asia trong năm 2026?",
        "a": "Cô vào hai trận chung kết: tại Leapmotor Singapore Open 2026 cùng Jamie Haas và tại Skechers Shenzhen Open 2026 cùng Selina Turulja, giành huy chương bạc ở cả hai giải."
      },
      {
        "q": "Lingwei Kong giành danh hiệu nào trên PPA Tour Asia trong năm 2026?",
        "a": "Cô vô địch đôi nam nữ tại MB Ho Chi Minh City Open 2026 cùng Hong Kit Wong, người có hồ sơ trên ThePickleHub dưới tên Jack Wong."
      },
      {
        "q": "Lingwei Kong có nền tảng quần vợt như thế nào?",
        "a": "Cô thi đấu ITF Tour tại châu Á từ năm 2016 đến năm 2018 và là tay vợt số 1 ở cả nội dung đơn lẫn đôi của Wichita State University."
      },
      {
        "q": "Lingwei Kong có liên hệ với đội Major League Pickleball nào tại Hoa Kỳ?",
        "a": "Cô có liên hệ với New York Hustlers."
      }
    ]
  },
  "newsSlugToken": "lingwei-kong",
  "newsTitleToken": "Lingwei Kong"
};

export const RIKA_FUJIWARA: PlayerProfile = {
  "slug": "rika-fujiwara",
  "name": "Rika Fujiwara",
  "hasVi": true,
  "country": {
    "en": "Japan",
    "vi": "Nhật Bản"
  },
  "countryCode": "jp",
  "tourLabel": "PPA Tour Asia",
  "dupr": {
    "singles": "5.455",
    "doubles": "5.398",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Tennis background",
        "vi": "Nền tảng quần vợt"
      },
      "value": {
        "en": "WTA doubles career-high No. 13",
        "vi": "Hạng 13 đôi nữ WTA - cao nhất sự nghiệp"
      },
      "sub": {
        "en": "Turned to pickleball full-time in 2026",
        "vi": "Chuyển hẳn sang pickleball năm 2026"
      }
    }
  ],
  "turnedPro": 2026,
  "heightCm": 154,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "heroImage": "/images/players/rika-fujiwara-hero.webp",
  "heroImage768": "/images/players/rika-fujiwara-hero-768.webp",
  "heroAlt": {
    "en": "Rika Fujiwara, the only player in frame, hits a two-handed backhand mid-rally at the Hong Kong Slam in a white Yonex cap and top.",
    "vi": "Rika Fujiwara, tay vợt duy nhất trong khung hình, đội mũ Yonex trắng và mặc áo trắng khi thực hiện cú trái tay bằng hai tay trong một pha bóng tại Hong Kong Slam."
  },
  "meta": {
    "en": {
      "title": "Rika Fujiwara - Profile, Rankings, Titles and News",
      "description": "Rika Fujiwara represents Japan and won the women's singles titles at the Macao Open 2026 and Sansan Tokyo Open 2026."
    },
    "vi": {
      "title": "Rika Fujiwara - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Rika Fujiwara đại diện Nhật Bản và đã giành chức vô địch đơn nữ tại Macao Open 2026 và Sansan Tokyo Open 2026."
    }
  },
  "bio": {
    "en": [
      "Rika Fujiwara represents Japan on the PPA Tour and moved into full-time pickleball in 2026. Her DUPR ratings are 5.455 in singles and 5.398 in doubles, placing her No. 8 and No. 17 respectively on the DUPR Asia continental table.",
      "After taking women's singles bronze at the MB Vietnam Open 2025, Fujiwara won the Macao Open 2026 to become the first Japanese women's singles gold medallist on PPA Tour Asia. She followed with the Sansan Tokyo Open 2026 title, coming back from 5-10 down in the deciding game against Pei-Chuan Kao. With Kei Sawaki, she also earned women's doubles bronze in Macao and finished runner-up in Tokyo.",
      "Fujiwara stands 154 cm tall and plays right-handed. Before pickleball, she reached a career-high WTA doubles ranking of No. 13 and won one WTA doubles title. Her team commitments now include a domestic-player role with THE DOTS TOKYO in MLP Asia under captain Yuta Funemizu."
    ],
    "vi": [
      "Rika Fujiwara đại diện Nhật Bản trên PPA Tour và chuyển sang thi đấu pickleball toàn thời gian vào năm 2026. Cô có điểm DUPR đơn là 5.455 và đôi là 5.398, lần lượt xếp thứ 8 và 17 trên bảng xếp hạng DUPR châu Á.",
      "Sau khi giành huy chương đồng đơn nữ tại MB Vietnam Open 2025, Fujiwara vô địch Macao Open 2026 và trở thành tay vợt Nhật Bản đầu tiên giành huy chương vàng đơn nữ trên PPA Tour Asia. Cô tiếp tục giành chức vô địch đơn nữ tại Sansan Tokyo Open 2026, lội ngược dòng sau khi bị Pei-Chuan Kao dẫn 5-10 ở ván quyết định. Ở nội dung đôi nữ, cô cùng Kei Sawaki giành huy chương đồng tại Macao và ngôi á quân tại Tokyo.",
      "Fujiwara cao 154 cm và thuận tay phải. Trước khi chuyển sang pickleball, cô từng đạt thứ hạng đôi cao nhất sự nghiệp là hạng 13 thế giới trên WTA Tour và giành một danh hiệu đôi WTA. Ở đấu trường đồng đội, cô là vận động viên nội địa của THE DOTS TOKYO tại MLP Asia, trong đội hình do Yuta Funemizu làm đội trưởng."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Macao Open 2026 - Women's singles champion",
        "vi": "Macao Open 2026 - Vô địch đơn nữ"
      },
      "detail": {
        "en": "Beat Ho Tam 11-4, 11-4 in the final to win the first women's singles gold by a Japanese player on PPA Tour Asia.",
        "vi": "Đánh bại Ho Tam 11-4, 11-4 trong trận chung kết, trở thành tay vợt Nhật Bản đầu tiên giành huy chương vàng đơn nữ trên PPA Tour Asia."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Sansan Tokyo Open 2026 - Women's singles champion",
        "vi": "Sansan Tokyo Open 2026 - Vô địch đơn nữ"
      },
      "detail": {
        "en": "Beat Pei-Chuan Kao 7-11, 11-7, 12-10 in the final after trailing 5-10 in the deciding game.",
        "vi": "Đánh bại Pei-Chuan Kao 7-11, 11-7, 12-10 trong trận chung kết sau khi bị dẫn 5-10 ở ván quyết định."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Skechers Shenzhen Open 2026 - Women's singles runner-up",
        "vi": "Skechers Shenzhen Open 2026 - Á quân đơn nữ"
      },
      "detail": {
        "en": "Finished runner-up to Chao Yi Wang, who won the final 11-4, 11-8.",
        "vi": "Giành ngôi á quân sau Chao Yi Wang, người thắng trận chung kết với tỷ số 11-4, 11-8."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Sansan Tokyo Open 2026 - Women's doubles runner-up",
        "vi": "Sansan Tokyo Open 2026 - Á quân đôi nữ"
      },
      "detail": {
        "en": "Partnered Kei Sawaki and lost the final 4-11, 5-11 to Sahra Dennehy and Danni-Elle Townsend.",
        "vi": "Đánh cặp cùng Kei Sawaki, thua Sahra Dennehy và Danni-Elle Townsend 4-11, 5-11 trong trận chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "MB Vietnam Open 2025 - Women's singles bronze",
        "vi": "MB Vietnam Open 2025 - Huy chương đồng đơn nữ"
      },
      "detail": {
        "en": "Won bronze in Ho Chi Minh City, behind gold medallist Yufei Long and silver medallist Sahra Dennehy.",
        "vi": "Giành huy chương đồng tại Thành phố Hồ Chí Minh, trong khi Yufei Long giành huy chương vàng và Sahra Dennehy giành huy chương bạc."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Macao Open 2026 - Women's doubles bronze",
        "vi": "Macao Open 2026 - Huy chương đồng đôi nữ"
      },
      "detail": {
        "en": "Won women's doubles bronze with Kei Sawaki.",
        "vi": "Cùng Kei Sawaki giành huy chương đồng đôi nữ."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Rika Fujiwara?",
        "a": "Rika Fujiwara is a Japanese professional pickleball player on the PPA Tour and a former WTA tennis professional. She moved into full-time pickleball in 2026 and plays right-handed."
      },
      {
        "q": "Did Rika Fujiwara win the Sansan Tokyo Open 2026 singles title?",
        "a": "Yes. She beat Pei-Chuan Kao 7-11, 11-7, 12-10 in the final on July 4, 2026, after trailing 5-10 in the deciding game."
      },
      {
        "q": "Who was Rika Fujiwara's doubles partner at the Sansan Tokyo Open 2026, and what was their result?",
        "a": "She and Kei Sawaki were the women's doubles runners-up, losing the final 4-11, 5-11 to Sahra Dennehy and Danni-Elle Townsend."
      },
      {
        "q": "What did Rika Fujiwara win at the MB Vietnam Open 2025?",
        "a": "She won women's singles bronze in Ho Chi Minh City, behind gold medallist Yufei Long and silver medallist Sahra Dennehy."
      },
      {
        "q": "Which MLP Asia team does Rika Fujiwara play for, and what is her DUPR ID?",
        "a": "She plays for THE DOTS TOKYO in MLP Asia. Her DUPR ID is X2JN4R."
      }
    ],
    "vi": [
      {
        "q": "Rika Fujiwara là ai?",
        "a": "Rika Fujiwara là tay vợt pickleball chuyên nghiệp đại diện Nhật Bản trên PPA Tour, từng thi đấu quần vợt chuyên nghiệp trên WTA Tour. Cô chuyển sang thi đấu pickleball toàn thời gian vào năm 2026 và thuận tay phải."
      },
      {
        "q": "Rika Fujiwara có giành chức vô địch đơn tại Sansan Tokyo Open 2026 không?",
        "a": "Có. Cô đánh bại Pei-Chuan Kao với tỷ số 7-11, 11-7, 12-10 ở trận chung kết ngày 4 tháng 7 năm 2026, sau khi bị dẫn 5-10 trong ván quyết định."
      },
      {
        "q": "Ai là đồng đội đánh đôi của Rika Fujiwara tại Sansan Tokyo Open 2026 và họ đạt kết quả gì?",
        "a": "Cô cùng Kei Sawaki giành ngôi á quân đôi nữ, thua Sahra Dennehy và Danni-Elle Townsend 4-11, 5-11 trong trận chung kết."
      },
      {
        "q": "Rika Fujiwara giành huy chương gì tại MB Vietnam Open 2025?",
        "a": "Cô giành huy chương đồng đơn nữ tại Thành phố Hồ Chí Minh, trong khi Yufei Long giành huy chương vàng và Sahra Dennehy giành huy chương bạc."
      },
      {
        "q": "Rika Fujiwara thi đấu cho đội MLP Asia nào và có mã DUPR là gì?",
        "a": "Cô thi đấu cho THE DOTS TOKYO tại MLP Asia. Mã DUPR của cô là X2JN4R."
      }
    ]
  },
  "newsSlugToken": "rika-fujiwara",
  "newsTitleToken": "Rika Fujiwara"
};

export const THOMAS_YU: PlayerProfile = {
  "slug": "thomas-yu",
  "name": "Thomas Yu",
  "hasVi": true,
  "country": {
    "en": "China",
    "vi": "Trung Quốc"
  },
  "countryCode": "cn",
  "tourLabel": "PPA Tour Asia",
  "dupr": {
    "doubles": "6.017",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "heroImage": "/images/players/thomas-yu-hero.webp",
  "heroImage768": "/images/players/thomas-yu-hero-768.webp",
  "heroAlt": {
    "en": "Thomas Yu is airborne at the net, hitting an overhead on a blue indoor court, with no other player in frame.",
    "vi": "Thomas Yu đang bật nhảy sát lưới để thực hiện cú đánh trên đầu trên sân trong nhà màu xanh dương, là vận động viên duy nhất trong khung hình."
  },
  "meta": {
    "en": {
      "title": "Thomas Yu - Profile, Rankings, Titles and News",
      "description": "Thomas Yu represents China on PPA Tour Asia, holds a DUPR doubles rating of 6.017 and won men's doubles gold at the Hong Kong Open 2025."
    },
    "vi": {
      "title": "Thomas Yu - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Thomas Yu đại diện Trung Quốc tại PPA Tour Asia, có điểm DUPR đôi 6.017 và giành huy chương vàng đôi nam tại Hong Kong Open 2025."
    }
  },
  "bio": {
    "en": [
      "Thomas Yu is a professional pickleball player who represents China on PPA Tour Asia. His DUPR doubles rating is 6.017.",
      "Yu won men's doubles gold at the Hong Kong Open 2025 with Len Yang, defeating Eunggwon Kim and Hong Kit Wong in a three-game final. At the MB Vietnam Cup 2025, he upset top seed Eric Oncins on his way to the men's singles semifinals. He later won men's doubles bronze with Yang at the Vibrant Linping Hangzhou Open 2025.",
      "Len Yang is Yu's regular men's doubles partner, while Yu also teamed with Santhosh Narayanan for a quarter-final run at the MB Vietnam Cup 2025. His pickleball.com profile lists no upcoming tournaments."
    ],
    "vi": [
      "Thomas Yu là vận động viên pickleball chuyên nghiệp, đại diện Trung Quốc tại PPA Tour Asia. Anh có điểm DUPR nội dung đôi là 6.017.",
      "Yu giành huy chương vàng đôi nam tại Hong Kong Open 2025 cùng Len Yang, sau khi đánh bại Eunggwon Kim và Hong Kit Wong trong trận chung kết kéo dài ba ván. Tại MB Vietnam Cup 2025, anh vượt qua hạt giống cao nhất Eric Oncins trên hành trình vào bán kết đơn nam. Sau đó, anh cùng Yang giành huy chương đồng đôi nam tại Vibrant Linping Hangzhou Open 2025.",
      "Len Yang là bạn đánh đôi nam thường xuyên của Yu, trong khi anh cũng từng kết hợp với Santhosh Narayanan để vào tứ kết MB Vietnam Cup 2025. Hồ sơ của anh trên pickleball.com hiện không liệt kê giải đấu sắp tới."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Hong Kong Open 2025 - Men's doubles gold",
        "vi": "Hong Kong Open 2025 - Huy chương vàng đôi nam"
      },
      "detail": {
        "en": "Won gold with Len Yang, beating Eunggwon Kim and Hong Kit Wong 11-6, 9-11, 12-10 in the final.",
        "vi": "Giành huy chương vàng cùng Len Yang, đánh bại Eunggwon Kim và Hong Kit Wong với tỷ số 11-6, 9-11, 12-10 trong trận chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Vibrant Linping Hangzhou Open 2025 - Men's doubles bronze",
        "vi": "Vibrant Linping Hangzhou Open 2025 - Huy chương đồng đôi nam"
      },
      "detail": {
        "en": "Won bronze with Len Yang after losing to Federico Staksrud and Armaan Bhatia in the semifinal.",
        "vi": "Giành huy chương đồng cùng Len Yang sau khi thua Federico Staksrud và Armaan Bhatia ở bán kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "MB Vietnam Cup 2025 - Men's singles semifinal",
        "vi": "MB Vietnam Cup 2025 - Bán kết đơn nam"
      },
      "detail": {
        "en": "Upset top seed Eric Oncins and reached the semifinal after beating Kenta Miyoshi 4-11, 11-6, 11-0 in the quarter-final.",
        "vi": "Vượt qua hạt giống cao nhất Eric Oncins và vào bán kết sau khi đánh bại Kenta Miyoshi với tỷ số 4-11, 11-6, 11-0 ở tứ kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "MB Vietnam Cup 2025 - Men's doubles quarter-final",
        "vi": "MB Vietnam Cup 2025 - Tứ kết đôi nam"
      },
      "detail": {
        "en": "With Santhosh Narayanan, beat Jason Taylor and Mitchell Hargreaves 10-12, 12-10, 12-10 in the opening round before losing to Ben Johns and Dekel Bar in the quarter-final.",
        "vi": "Cùng Santhosh Narayanan đánh bại Jason Taylor và Mitchell Hargreaves với tỷ số 10-12, 12-10, 12-10 ở vòng đầu, trước khi thua Ben Johns và Dekel Bar tại tứ kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who did Thomas Yu win the Hong Kong Open 2025 men's doubles title with?",
        "a": "He won the title with Len Yang, beating Eunggwon Kim and Hong Kit Wong 11-6, 9-11, 12-10 in the final."
      },
      {
        "q": "What country does Thomas Yu compete for on PPA Tour Asia?",
        "a": "He represents China and is listed as Thomas Yu (CHN) in PPA Tour Asia results."
      },
      {
        "q": "What is Thomas Yu's DUPR doubles rating?",
        "a": "His DUPR doubles rating is 6.017."
      },
      {
        "q": "What was Thomas Yu's biggest singles result on PPA Tour Asia in 2025?",
        "a": "He reached the men's singles semifinals at the MB Vietnam Cup 2025, upsetting top seed Eric Oncins and beating Kenta Miyoshi in the quarter-final. His run ended with an 11-7, 11-5 semifinal defeat to Phuc Huynh."
      },
      {
        "q": "Did Thomas Yu win any other PPA Tour Asia medal in 2025 besides the Hong Kong gold?",
        "a": "Yes. He won men's doubles bronze with Len Yang at the Vibrant Linping Hangzhou Open in December 2025."
      }
    ],
    "vi": [
      {
        "q": "Thomas Yu giành chức vô địch đôi nam Hong Kong Open 2025 cùng ai?",
        "a": "Anh giành chức vô địch cùng Len Yang, đánh bại Eunggwon Kim và Hong Kit Wong với tỷ số 11-6, 9-11, 12-10 trong trận chung kết."
      },
      {
        "q": "Thomas Yu đại diện quốc gia nào tại PPA Tour Asia?",
        "a": "Anh đại diện Trung Quốc và được ghi tên là Thomas Yu (CHN) trong kết quả PPA Tour Asia."
      },
      {
        "q": "Điểm DUPR đôi của Thomas Yu là bao nhiêu?",
        "a": "Điểm DUPR đôi của anh là 6.017."
      },
      {
        "q": "Thành tích đơn nam tốt nhất của Thomas Yu tại PPA Tour Asia trong năm 2025 là gì?",
        "a": "Anh vào bán kết đơn nam MB Vietnam Cup 2025, vượt qua hạt giống cao nhất Eric Oncins và đánh bại Kenta Miyoshi ở tứ kết. Hành trình của anh kết thúc khi thua Phuc Huynh với tỷ số 11-7, 11-5 tại bán kết."
      },
      {
        "q": "Ngoài huy chương vàng tại Hong Kong, Thomas Yu còn giành huy chương nào khác ở PPA Tour Asia trong năm 2025 không?",
        "a": "Có. Anh giành huy chương đồng đôi nam cùng Len Yang tại Vibrant Linping Hangzhou Open vào tháng 12 năm 2025."
      }
    ]
  },
  "newsSlugToken": "thomas-yu",
  "newsTitleToken": "Thomas Yu"
};

export const KENTA_MIYOSHI: PlayerProfile = {
  "slug": "kenta-miyoshi",
  "name": "Kenta Miyoshi",
  "hasVi": true,
  "country": {
    "en": "Japan",
    "vi": "Nhật Bản"
  },
  "countryCode": "jp",
  "tourLabel": "PPA Tour Asia",
  "dupr": {
    "singles": "5.627",
    "doubles": "5.767",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "heightCm": 180,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Saitama, Japan",
    "vi": "Saitama, Nhật Bản"
  },
  "born": {
    "en": "May 24, 1995, Japan",
    "vi": "Ngày 24 tháng 5 năm 1995, Nhật Bản"
  },
  "birthDateISO": "1995-05-24",
  "heroImage": "/images/players/kenta-miyoshi-hero.webp",
  "heroImage768": "/images/players/kenta-miyoshi-hero-768.webp",
  "heroAlt": {
    "en": "A head-and-shoulders studio portrait shows Kenta Miyoshi alone in a white JOOLA shirt against a plain background.",
    "vi": "Kenta Miyoshi xuất hiện một mình trong ảnh chân dung chụp từ vai trở lên tại phòng chụp ảnh, mặc áo JOOLA trắng trước phông nền trơn."
  },
  "meta": {
    "en": {
      "title": "Kenta Miyoshi - Profile, Rankings, Titles and News",
      "description": "Kenta Miyoshi represents Japan and has won four men's doubles silver medals on PPA Tour Asia."
    },
    "vi": {
      "title": "Kenta Miyoshi - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Kenta Miyoshi đại diện Nhật Bản và đã giành bốn huy chương bạc đôi nam trên PPA Tour Asia."
    }
  },
  "bio": {
    "en": [
      "Kenta Miyoshi is a professional pickleball player representing Japan and based in Saitama. On the DUPR Asia continental tables, he has a men's doubles rating of 5.767, ranked No. 23 in Asia, and a men's singles rating of 5.627, ranked No. 14.",
      "Before competing on PPA Tour Asia, Miyoshi won the men's doubles title at the JPA Tsukuba Open. His first PPA Tour Asia medal was men's doubles bronze at the Panas Malaysia Open 2025 with Lucas Pascoe. Four men's doubles finals followed, all ending in silver: the Sansan Fukuoka Open 2025 with Robert Stirling, the Macao Open 2026 with Mitchell Hargreaves, the Capital Securities Beijing Open 2026 with Robert Stirling, and the Leapmotor Singapore Open 2026 with Truong Vinh Hien.",
      "Born on May 24, 1995, Miyoshi attended Shumei Eiko High School and graduated from Waseda University. The 180 cm, right-handed player captained the Asia Aces in MLP Australia in 2025. After four silver medals, a first PPA Tour Asia men's doubles title remains a milestone he has yet to reach."
    ],
    "vi": [
      "Kenta Miyoshi là tay vợt pickleball chuyên nghiệp đại diện Nhật Bản và hiện sống tại Saitama. Trên các bảng xếp hạng châu Á của DUPR, anh có điểm đôi nam 5.767, xếp thứ 23, và điểm đơn nam 5.627, xếp thứ 14.",
      "Trước khi thi đấu trên PPA Tour Asia, Miyoshi từng vô địch đôi nam tại JPA Tsukuba Open. Anh giành huy chương đầu tiên trên PPA Tour Asia khi đoạt huy chương đồng đôi nam cùng Lucas Pascoe tại Panas Malaysia Open 2025. Sau đó, anh vào bốn trận chung kết đôi nam và đều giành huy chương bạc: tại Sansan Fukuoka Open 2025 cùng Robert Stirling, Macao Open 2026 cùng Mitchell Hargreaves, Capital Securities Beijing Open 2026 cùng Robert Stirling và Leapmotor Singapore Open 2026 cùng Truong Vinh Hien.",
      "Miyoshi sinh ngày 24 tháng 5 năm 1995, từng theo học Shumei Eiko High School và tốt nghiệp Waseda University. Tay vợt cao 180 cm, thuận tay phải này từng làm đội trưởng Asia Aces tại MLP Australia năm 2025. Sau bốn huy chương bạc, danh hiệu đôi nam PPA Tour Asia đầu tiên vẫn là cột mốc anh chưa đạt được."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Leapmotor Singapore Open 2026 - Men's doubles silver",
        "vi": "Leapmotor Singapore Open 2026 - Huy chương bạc đôi nam"
      },
      "detail": {
        "en": "Miyoshi and Truong Vinh Hien beat Eunggwon Kim and Hong Kit Wong 11-9, 11-8 in the semifinal before losing the final to Len Yang and Collin Johns.",
        "vi": "Miyoshi cùng Truong Vinh Hien thắng Eunggwon Kim và Hong Kit Wong 11-9, 11-8 ở bán kết trước khi thua Len Yang và Collin Johns trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Capital Securities Beijing Open 2026 - Men's doubles silver",
        "vi": "Capital Securities Beijing Open 2026 - Huy chương bạc đôi nam"
      },
      "detail": {
        "en": "With Robert Stirling, he beat top seeds Eunggwon Kim and Hong Kit Wong in the semifinal before losing the final to Truong Vinh Hien and Quan Do.",
        "vi": "Cùng Robert Stirling, anh đánh bại cặp được xếp hạt giống cao nhất là Eunggwon Kim và Hong Kit Wong ở bán kết, rồi thua Truong Vinh Hien và Quan Do trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Macao Open 2026 - Men's doubles silver",
        "vi": "Macao Open 2026 - Huy chương bạc đôi nam"
      },
      "detail": {
        "en": "He won silver with Mitchell Hargreaves; Armaan Bhatia and Tama Shimabukuro won the final 12-10, 11-5.",
        "vi": "Anh giành huy chương bạc cùng Mitchell Hargreaves; Armaan Bhatia và Tama Shimabukuro thắng trận chung kết với tỷ số 12-10, 11-5."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Sansan Fukuoka Open 2025 - Men's doubles silver",
        "vi": "Sansan Fukuoka Open 2025 - Huy chương bạc đôi nam"
      },
      "detail": {
        "en": "He won silver with Robert Stirling; Connor Garnett and Tyler Loong won the final 11-3, 12-10.",
        "vi": "Anh giành huy chương bạc cùng Robert Stirling; Connor Garnett và Tyler Loong thắng trận chung kết với tỷ số 11-3, 12-10."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Panas Malaysia Open 2025 - Men's doubles bronze",
        "vi": "Panas Malaysia Open 2025 - Huy chương đồng đôi nam"
      },
      "detail": {
        "en": "He earned his first PPA Tour Asia medal with Lucas Pascoe, beating Mitchell Hargreaves and Robert Stirling 11-6, 11-1 in the bronze match.",
        "vi": "Anh giành huy chương đầu tiên trên PPA Tour Asia cùng Lucas Pascoe khi đánh bại Mitchell Hargreaves và Robert Stirling 11-6, 11-1 trong trận tranh huy chương đồng."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Kenta Miyoshi?",
        "a": "Kenta Miyoshi is a professional pickleball player representing Japan on the PPA Tour and PPA Tour Asia. He has won multiple men's doubles medals on PPA Tour Asia."
      },
      {
        "q": "What did Kenta Miyoshi win at the Leapmotor Singapore Open 2026?",
        "a": "He won men's doubles silver with Vietnam's Truong Vinh Hien. They lost the final to Len Yang and Collin Johns in three games."
      },
      {
        "q": "What was Kenta Miyoshi's first PPA Tour Asia medal?",
        "a": "His first PPA Tour Asia medal was men's doubles bronze at the Panas Malaysia Open 2025 with Lucas Pascoe. They beat Mitchell Hargreaves and Robert Stirling 11-6, 11-1 in the bronze match."
      },
      {
        "q": "What are Kenta Miyoshi's DUPR ratings?",
        "a": "His DUPR rating is 5.767 in men's doubles and 5.627 in men's singles. On the Asia continental tables, he represents Japan and ranks No. 23 in men's doubles and No. 14 in men's singles."
      },
      {
        "q": "How tall is Kenta Miyoshi and which hand does he play with?",
        "a": "He is 180 cm tall and plays right-handed, according to the Pickleball Japan Federation's professional listing."
      }
    ],
    "vi": [
      {
        "q": "Kenta Miyoshi là ai?",
        "a": "Kenta Miyoshi là tay vợt pickleball chuyên nghiệp đại diện Nhật Bản, thi đấu trên PPA Tour và PPA Tour Asia. Anh đã giành nhiều huy chương đôi nam trên PPA Tour Asia."
      },
      {
        "q": "Kenta Miyoshi giành được gì tại Leapmotor Singapore Open 2026?",
        "a": "Anh giành huy chương bạc đôi nam cùng Truong Vinh Hien của Việt Nam. Họ thua Len Yang và Collin Johns trong trận chung kết kéo dài ba ván."
      },
      {
        "q": "Huy chương đầu tiên của Kenta Miyoshi trên PPA Tour Asia là gì?",
        "a": "Đó là huy chương đồng đôi nam tại Panas Malaysia Open 2025 cùng Lucas Pascoe. Họ thắng Mitchell Hargreaves và Robert Stirling 11-6, 11-1 trong trận tranh huy chương đồng."
      },
      {
        "q": "Điểm DUPR của Kenta Miyoshi là bao nhiêu?",
        "a": "Điểm DUPR của anh là 5.767 ở đôi nam và 5.627 ở đơn nam. Trên các bảng xếp hạng châu Á, anh đại diện Nhật Bản và đứng thứ 23 ở đôi nam, thứ 14 ở đơn nam."
      },
      {
        "q": "Kenta Miyoshi cao bao nhiêu và thi đấu bằng tay nào?",
        "a": "Theo danh sách vận động viên chuyên nghiệp của Pickleball Japan Federation, anh cao 180 cm và thuận tay phải."
      }
    ]
  },
  "newsSlugToken": "kenta-miyoshi",
  "newsTitleToken": "Kenta Miyoshi"
};

export const DANIEL_MOORE: PlayerProfile = {
  "slug": "daniel-moore",
  "name": "Daniel Moore",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "MLP Asia / PPA Tour Asia",
  "dupr": {
    "note": {
      "en": "No current DUPR rating was available from the public dupr.com rankings as of Dec 2, 2026.",
      "vi": "Chưa có điểm DUPR hiện tại trên bảng xếp hạng công khai của dupr.com tính đến ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Major titles, early pro era",
        "vi": "Danh hiệu lớn, giai đoạn đầu của pickleball chuyên nghiệp"
      },
      "value": {
        "en": "9",
        "vi": "9"
      },
      "sub": {
        "en": "Including the 2017 USAPA Nationals men's doubles title",
        "vi": "Gồm danh hiệu đôi nam USAPA Nationals 2017"
      }
    }
  ],
  "turnedPro": 2014,
  "residence": {
    "en": "Japan",
    "vi": "Nhật Bản"
  },
  "heroImage": "/images/players/daniel-moore-hero.webp",
  "heroImage768": "/images/players/daniel-moore-hero-768.webp",
  "heroAlt": {
    "en": "Daniel Moore stands alone in a wide ready stance at the net on an indoor wood court, wearing a black Diadem cap and a long-sleeve top.",
    "vi": "Daniel Moore đứng một mình trong tư thế sẵn sàng với hai chân mở rộng sát lưới trên sân gỗ trong nhà, đội mũ Diadem đen và mặc áo dài tay."
  },
  "meta": {
    "en": {
      "title": "Daniel Moore - Profile, Rankings, Titles and News",
      "description": "Daniel Moore represents the United States, has 9 major titles and is player-coach of THE DOTS TOKYO in MLP Asia."
    },
    "vi": {
      "title": "Daniel Moore - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Daniel Moore đại diện Hoa Kỳ, có 9 danh hiệu lớn và là tay vợt kiêm huấn luyện viên của THE DOTS TOKYO tại MLP Asia."
    }
  },
  "bio": {
    "en": [
      "Daniel Moore represents the United States in professional pickleball and is based in Japan. He serves as player-coach of THE DOTS TOKYO in MLP Asia and was selected at pick No. 13 in the MLP Asia 2026 International Draft.",
      "Moore turned professional in 2014 and became a leading figure of pickleball's early pro era. His official bios credit him with 9 major titles, including Men's Open Singles gold at the 2014 USAPA Nationals and Open Men's Doubles gold with Matt Wright at the 2017 USAPA Nationals. He also won Open Men's Doubles gold with Matthew Blom at the 2015 USAPA Nationals.",
      "Raised in Japan from infancy, Moore played collegiate tennis at Azusa Pacific University and earned a degree in international business. He is credited with introducing pickleball to Japan and previously headed the Japan Pickleball Association. His work now combines MLP Asia competition with serving as head coach at Pickleball X Academy and running his travel business, Active Travel Japan."
    ],
    "vi": [
      "Daniel Moore là tay vợt pickleball chuyên nghiệp đại diện Hoa Kỳ và hiện sống tại Nhật Bản. Anh là tay vợt kiêm huấn luyện viên của THE DOTS TOKYO tại MLP Asia, được chọn ở lượt số 13 trong MLP Asia 2026 International Draft.",
      "Moore chuyển sang thi đấu chuyên nghiệp năm 2014 và trở thành một gương mặt tiêu biểu trong giai đoạn đầu của pickleball chuyên nghiệp. Các tiểu sử chính thức ghi nhận anh có 9 danh hiệu lớn, bao gồm huy chương vàng đơn nam Open tại USAPA Nationals năm 2014 và huy chương vàng đôi nam Open cùng Matt Wright tại USAPA Nationals năm 2017. Anh cũng giành huy chương vàng đôi nam Open cùng Matthew Blom tại USAPA Nationals năm 2015.",
      "Lớn lên tại Nhật Bản từ thuở nằm nôi, Moore từng chơi quần vợt ở bậc đại học tại Azusa Pacific University và tốt nghiệp ngành kinh doanh quốc tế. Anh được ghi nhận là người đưa pickleball đến Nhật Bản và từng đứng đầu Japan Pickleball Association. Hiện anh vừa thi đấu tại MLP Asia, vừa làm huấn luyện viên trưởng tại Pickleball X Academy và điều hành doanh nghiệp du lịch Active Travel Japan của mình."
    ]
  },
  "titles": [
    {
      "year": 2017,
      "title": {
        "en": "USAPA Nationals - Open Men's Doubles gold",
        "vi": "USAPA Nationals - Huy chương vàng đôi nam Open"
      },
      "detail": {
        "en": "Won with Matt Wright, defeating Kyle Yates and Wesley Gabrielsen in the final after coming through the consolation bracket.",
        "vi": "Giành huy chương vàng cùng Matt Wright sau khi vượt qua nhánh thua rồi đánh bại Kyle Yates và Wesley Gabrielsen trong trận chung kết."
      }
    },
    {
      "year": 2014,
      "title": {
        "en": "USAPA Nationals - Men's Open Singles gold",
        "vi": "USAPA Nationals - Huy chương vàng đơn nam Open"
      },
      "detail": {
        "en": "Won the Men's Open Singles title on the same day his father, Scott Moore, captured the Senior Open title.",
        "vi": "Giành danh hiệu đơn nam Open trong cùng ngày cha anh, Scott Moore, vô địch hạng Senior Open."
      }
    },
    {
      "year": 2015,
      "title": {
        "en": "USAPA Nationals - Open Men's Doubles gold",
        "vi": "USAPA Nationals - Huy chương vàng đôi nam Open"
      },
      "detail": {
        "en": "Won the Open Men's Doubles title with Matthew Blom.",
        "vi": "Giành huy chương vàng đôi nam Open cùng Matthew Blom."
      }
    },
    {
      "year": 2015,
      "title": {
        "en": "Tournament of Champions - Masters singles and doubles titles",
        "vi": "Tournament of Champions - Vô địch đơn và đôi hạng Masters"
      },
      "detail": {
        "en": "Won masters singles and teamed with Matt Staub to win masters doubles.",
        "vi": "Vô địch đơn hạng Masters và giành danh hiệu đôi hạng Masters cùng Matt Staub."
      }
    },
    {
      "year": 2017,
      "title": {
        "en": "Spanish Open - Men's doubles title",
        "vi": "Spanish Open - Vô địch đôi nam"
      },
      "detail": {
        "en": "Won the men's doubles title in the same year as his USAPA Nationals Open Men's Doubles gold.",
        "vi": "Giành chức vô địch đôi nam trong cùng năm đoạt huy chương vàng đôi nam Open tại USAPA Nationals."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "How many major or national titles has Daniel Moore won?",
        "a": "His official bios credit him with 9 major titles, with his national title wins spanning 2014 through 2017."
      },
      {
        "q": "Who did Daniel Moore win the 2017 USAPA Nationals men's doubles title with?",
        "a": "He won the Open Men's Doubles title with Matt Wright after defeating Kyle Yates and Wesley Gabrielsen in the final."
      },
      {
        "q": "Did Daniel Moore introduce pickleball to Japan?",
        "a": "Yes. His bio credits him with introducing pickleball to Japan, and a 2016 report described the Japan Pickleball Association as headed by Moore."
      },
      {
        "q": "Which MLP Asia team does Daniel Moore play for, and what was his draft pick?",
        "a": "He is the player-coach of THE DOTS TOKYO and was selected at pick No. 13 in the MLP Asia 2026 International Draft."
      },
      {
        "q": "Is Daniel Moore Japanese or American?",
        "a": "He is American and represents the United States, though he grew up in Japan from infancy and is based there."
      }
    ],
    "vi": [
      {
        "q": "Daniel Moore đã giành bao nhiêu danh hiệu lớn hoặc chức vô địch quốc gia?",
        "a": "Các tiểu sử chính thức ghi nhận anh có 9 danh hiệu lớn, với các chức vô địch quốc gia giành được từ năm 2014 đến năm 2017."
      },
      {
        "q": "Daniel Moore giành chức vô địch đôi nam tại USAPA Nationals năm 2017 cùng ai?",
        "a": "Anh giành danh hiệu đôi nam Open cùng Matt Wright sau khi đánh bại Kyle Yates và Wesley Gabrielsen trong trận chung kết."
      },
      {
        "q": "Daniel Moore có phải là người đưa pickleball đến Nhật Bản không?",
        "a": "Có. Tiểu sử của anh ghi nhận anh đã đưa pickleball đến Nhật Bản, còn một bài viết năm 2016 cho biết Japan Pickleball Association do anh đứng đầu."
      },
      {
        "q": "Daniel Moore thi đấu cho đội MLP Asia nào và được chọn ở lượt nào?",
        "a": "Anh là tay vợt kiêm huấn luyện viên của THE DOTS TOKYO và được chọn ở lượt số 13 tại MLP Asia 2026 International Draft."
      },
      {
        "q": "Daniel Moore là người Nhật Bản hay người Hoa Kỳ?",
        "a": "Anh là người Hoa Kỳ và đại diện Hoa Kỳ thi đấu, dù lớn lên tại Nhật Bản từ thuở nằm nôi và hiện sống ở đó."
      }
    ]
  },
  "newsSlugToken": "daniel-moore",
  "newsTitleToken": "Daniel Moore"
};

export const MATT_WRIGHT: PlayerProfile = {
  "slug": "matt-wright",
  "name": "Matt Wright",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "note": {
      "en": "No current DUPR rating was available from the public dupr.com rankings as of Dec 2, 2026.",
      "vi": "Chưa có điểm DUPR hiện tại trên bảng xếp hạng công khai của dupr.com tính đến ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "20",
        "vi": "20"
      },
      "sub": {
        "en": "18 doubles and 2 mixed doubles, per the PPA title race",
        "vi": "18 danh hiệu đôi và 2 danh hiệu đôi nam nữ, theo bảng PPA Title Race"
      }
    }
  ],
  "turnedPro": 2016,
  "heightCm": 187,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Wichita, Kansas",
    "vi": "Wichita, Kansas"
  },
  "heroImage": "/images/players/matt-wright-hero.webp",
  "heroImage768": "/images/players/matt-wright-hero-768.webp",
  "heroAlt": {
    "en": "Matt Wright is alone on court at the Bristol Open, laughing with his paddle in hand while wearing a navy polo and white cap.",
    "vi": "Matt Wright đang cười và cầm vợt một mình trên sân tại Bristol Open, mặc áo polo xanh than và đội mũ trắng."
  },
  "meta": {
    "en": {
      "title": "Matt Wright - Profile, Rankings, Titles and News",
      "description": "Matt Wright represents the United States, has won 20 PPA Tour titles and entered the Pickleball Hall of Fame in 2026."
    },
    "vi": {
      "title": "Matt Wright - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Matt Wright đại diện Hoa Kỳ, đã giành 20 danh hiệu PPA Tour và được ghi danh vào Pickleball Hall of Fame năm 2026."
    }
  },
  "bio": {
    "en": [
      "Matt Wright represents the United States on the PPA Tour and is based in Wichita, Kansas. The right-handed player stands 187 cm and turned pro in 2016. The official PPA Title Race credits him with 20 career titles, including 18 in men's doubles and 2 in mixed doubles. No current DUPR rating is available in the profile data.",
      "In 2018, Wright won open-division gold at the US Open Pickleball Championship, the Tournament of Champions and the USA Pickleball National Championships. According to pickleball.com's retrospective, he and Riley Newman medaled at every event they played together across 2022-2023. He won men's doubles at the 2023 Vulcan Kansas City Open with Ben Johns and the 2024 Veolia Austin Open with Andrei Daescu. He then took men's doubles bronze at the 2024 Lapiplasty Pickleball World Championships with Federico Staksrud.",
      "Before pickleball, Wright was a tennis standout at the University of Michigan, and he has continued to work full-time as a corporate attorney alongside his pro career. Lucy Kovalova is his longtime mixed doubles partner. His run to the 2025 Veolia Bristol Open men's doubles final with Jaume Martinez Vich preceded his induction into the Pickleball Hall of Fame Class of 2026."
    ],
    "vi": [
      "Matt Wright đại diện Hoa Kỳ trên PPA Tour và sinh sống tại Wichita, Kansas. Anh thuận tay phải, cao 187 cm và chuyển sang thi đấu chuyên nghiệp năm 2016. Theo bảng PPA Title Race chính thức, Wright có 20 danh hiệu trong sự nghiệp, gồm 18 danh hiệu đôi nam và 2 danh hiệu đôi nam nữ. Dữ liệu hồ sơ hiện có không cung cấp điểm DUPR hiện tại của anh.",
      "Năm 2018, Wright giành huy chương vàng ở hạng đấu mở tại US Open Pickleball Championship, Tournament of Champions và USA Pickleball National Championships. Theo bài nhìn lại của pickleball.com, anh và Riley Newman giành huy chương ở mọi giải họ cùng thi đấu trong giai đoạn 2022-2023. Wright vô địch đôi nam tại Vulcan Kansas City Open năm 2023 cùng Ben Johns và Veolia Austin Open năm 2024 cùng Andrei Daescu. Sau đó, anh giành huy chương đồng đôi nam tại Lapiplasty Pickleball World Championships năm 2024 cùng Federico Staksrud.",
      "Trước khi đến với pickleball, Wright là tay vợt quần vợt nổi bật tại University of Michigan; anh vẫn làm luật sư doanh nghiệp toàn thời gian song song với sự nghiệp thi đấu chuyên nghiệp. Lucy Kovalova là người đánh cặp lâu năm với anh ở nội dung đôi nam nữ. Sau khi cùng Jaume Martinez Vich vào chung kết đôi nam tại Veolia Bristol Open năm 2025, Wright được ghi danh vào Pickleball Hall of Fame trong đợt vinh danh năm 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Pickleball Hall of Fame Class of 2026",
        "vi": "Ghi danh vào Pickleball Hall of Fame trong đợt vinh danh năm 2026"
      },
      "detail": {
        "en": "Inducted alongside Lucy Kovalova and Dave Weinbach as player members of the Class of 2026.",
        "vi": "Được ghi danh cùng Lucy Kovalova và Dave Weinbach ở hạng mục vận động viên trong đợt vinh danh năm 2026."
      }
    },
    {
      "year": 2018,
      "title": {
        "en": "Gold at all three major tournaments",
        "vi": "Huy chương vàng tại cả ba giải lớn"
      },
      "detail": {
        "en": "Won open-division gold at the US Open Pickleball Championship, the Tournament of Champions and the USA Pickleball National Championships.",
        "vi": "Giành huy chương vàng ở hạng đấu mở tại US Open Pickleball Championship, Tournament of Champions và USA Pickleball National Championships."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Veolia Austin Open men's doubles title",
        "vi": "Vô địch đôi nam tại Veolia Austin Open"
      },
      "detail": {
        "en": "Won men's doubles with Andrei Daescu; Christian Alshon and Zane Navratil were runners-up.",
        "vi": "Giành chức vô địch đôi nam cùng Andrei Daescu; Christian Alshon và Zane Navratil là cặp á quân."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Vulcan Kansas City Open men's doubles title",
        "vi": "Vô địch đôi nam tại Vulcan Kansas City Open"
      },
      "detail": {
        "en": "Teamed with Ben Johns to beat Dylan Frazier and JW Johnson in the final.",
        "vi": "Đánh cặp cùng Ben Johns và đánh bại Dylan Frazier cùng JW Johnson trong trận chung kết."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Lapiplasty Pickleball World Championships bronze",
        "vi": "Huy chương đồng tại Lapiplasty Pickleball World Championships"
      },
      "detail": {
        "en": "Earned men's doubles bronze with Federico Staksrud.",
        "vi": "Giành huy chương đồng đôi nam cùng Federico Staksrud."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Veolia Bristol Open men's doubles final",
        "vi": "Chung kết đôi nam tại Veolia Bristol Open"
      },
      "detail": {
        "en": "Reached the final with Jaume Martinez Vich, finishing runners-up to Ben Johns and Gabriel Tardio.",
        "vi": "Vào chung kết cùng Jaume Martinez Vich và giành ngôi á quân sau Ben Johns cùng Gabriel Tardio."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "How many PPA Tour titles has Matt Wright won?",
        "a": "He has won 20 PPA Tour titles: 18 in men's doubles and 2 in mixed doubles, according to the official PPA Title Race."
      },
      {
        "q": "Did Matt Wright win the men's doubles title with Hayden Patriquin at the November 2024 Lapiplasty Pickleball World Championships?",
        "a": "No. Riley Newman and Hayden Patriquin won the title, while Wright earned bronze with Federico Staksrud."
      },
      {
        "q": "What was the Newman-Wright partnership record?",
        "a": "According to pickleball.com's retrospective, they medaled at every event they played together across 2022-2023. The retrospective counts 27 events and 8 titles, while PPA's June 2023 report records 23 medals and 6 golds."
      },
      {
        "q": "What is Matt Wright's DUPR ID and rating?",
        "a": "His DUPR ID is 1RDGXQ, according to his pickleball.com profile. No current singles or doubles rating was retrieved from that profile or the DUPR North America tables."
      },
      {
        "q": "What does Matt Wright do besides pickleball, and where is he based?",
        "a": "Wright works full-time as a corporate attorney and is based in Wichita, Kansas."
      }
    ],
    "vi": [
      {
        "q": "Matt Wright đã giành bao nhiêu danh hiệu PPA Tour?",
        "a": "Theo bảng PPA Title Race chính thức, anh đã giành 20 danh hiệu PPA Tour: 18 ở nội dung đôi nam và 2 ở nội dung đôi nam nữ."
      },
      {
        "q": "Matt Wright có vô địch đôi nam cùng Hayden Patriquin tại Lapiplasty Pickleball World Championships tháng 11 năm 2024 không?",
        "a": "Không. Riley Newman và Hayden Patriquin giành chức vô địch, còn Wright giành huy chương đồng cùng Federico Staksrud."
      },
      {
        "q": "Cặp Newman-Wright đã đạt thành tích như thế nào?",
        "a": "Theo bài nhìn lại của pickleball.com, họ giành huy chương ở mọi giải cùng thi đấu trong giai đoạn 2022-2023. Bài này ghi nhận 27 giải và 8 danh hiệu, trong khi báo cáo tháng 6 năm 2023 của PPA nêu 23 huy chương và 6 huy chương vàng."
      },
      {
        "q": "DUPR ID và điểm DUPR của Matt Wright là gì?",
        "a": "Theo hồ sơ trên pickleball.com, DUPR ID của anh là 1RDGXQ. Không tìm thấy điểm đơn hoặc đôi hiện tại trong dữ liệu thu thập từ hồ sơ này hay các bảng DUPR khu vực Bắc Mỹ."
      },
      {
        "q": "Ngoài pickleball, Matt Wright làm công việc gì và sống ở đâu?",
        "a": "Wright là luật sư doanh nghiệp làm việc toàn thời gian và sinh sống tại Wichita, Kansas."
      }
    ]
  },
  "newsSlugToken": "matt-wright",
  "newsTitleToken": "Matt Wright"
};

export const KIORA_KUNIMOTO: PlayerProfile = {
  "slug": "kiora-kunimoto",
  "name": "Kiora Kunimoto",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "wprRank": 25,
  "wprPoints": "3,080",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.732",
    "doubles": "5.926",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "heroImage": "/images/players/kiora-kunimoto-hero.webp",
  "heroImage768": "/images/players/kiora-kunimoto-hero-768.webp",
  "heroAlt": {
    "en": "A studio portrait shows Kiora Kunimoto alone in a white halter top against a plain background.",
    "vi": "Kiora Kunimoto được chụp chân dung một mình trong phòng chụp ảnh, mặc áo cổ yếm màu trắng trước phông nền trơn."
  },
  "meta": {
    "en": {
      "title": "Kiora Kunimoto - Profile, Rankings, Titles and News",
      "description": "Kiora Kunimoto represents the United States and ranks No. 25 in women's WPR with 3,080 points as of November 25, 2026."
    },
    "vi": {
      "title": "Kiora Kunimoto - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Kiora Kunimoto đại diện Hoa Kỳ và đứng thứ 25 trên bảng WPR nữ với 3,080 điểm theo dữ liệu ngày 25 tháng 11 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Kiora Kunimoto represents the United States in professional pickleball. The November 25, 2026 WPR snapshot ranks her No. 25 among women with 3,080 points. She is No. 1 in both DUPR junior women's singles and doubles, with ratings of 5.732 and 5.926 respectively.",
      "Kunimoto chose pickleball over college tennis after winning the 2025 Hawaii state high school tennis singles championship. She won gold in women's singles and mixed doubles, along with silver in women's doubles, at the Raleigh PPA Challenger in December 2025. In fall 2026, she reached consecutive PPA Tour women's singles finals. At the Las Vegas Open, she upset No. 1 seed Kate Fahey in the semifinal before losing to Kaitlyn Christian in the final. At the Proton Daytona Beach Open, she beat defending champion Catherine Parenteau in the semifinal before losing to Judit Castillo in the final.",
      "From the Big Island of Hawaii, Kunimoto was introduced to pickleball by her father, Randy, a tennis and pickleball instructor. She moved from the California Black Bears to the Bay Area Breakers in a July 2026 MLP trade, and the Bay Area Breakers list her as a keeper for 2027."
    ],
    "vi": [
      "Kiora Kunimoto là vận động viên pickleball chuyên nghiệp đại diện Hoa Kỳ. Trong bản cập nhật WPR ngày 25 tháng 11 năm 2026, cô đứng thứ 25 ở bảng nữ với 3,080 điểm. Cô xếp hạng 1 ở cả đơn nữ trẻ và đôi nữ trẻ trên bảng DUPR, với điểm đánh giá lần lượt là 5.732 và 5.926.",
      "Sau khi giành chức vô địch đơn quần vợt trung học bang Hawaii năm 2025, Kunimoto chọn pickleball thay vì quần vợt đại học. Tại Raleigh PPA Challenger vào tháng 12 năm 2025, cô giành huy chương vàng đơn nữ và đôi nam nữ, cùng huy chương bạc đôi nữ. Mùa thu năm 2026, cô liên tiếp vào chung kết đơn nữ PPA Tour. Ở Las Vegas Open, cô vượt qua hạt giống số 1 Kate Fahey tại bán kết trước khi thua Kaitlyn Christian ở chung kết. Tại Proton Daytona Beach Open, cô đánh bại đương kim vô địch Catherine Parenteau ở bán kết rồi thua Judit Castillo trong trận chung kết.",
      "Kunimoto đến từ Big Island của Hawaii và làm quen với pickleball nhờ cha cô, Randy, một huấn luyện viên quần vợt và pickleball. Cô chuyển từ California Black Bears sang Bay Area Breakers trong một thương vụ trao đổi vận động viên tại MLP vào tháng 7 năm 2026. Bay Area Breakers đưa cô vào danh sách giữ lại cho năm 2027."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Proton Daytona Beach Open - Women's singles silver",
        "vi": "Proton Daytona Beach Open - Huy chương bạc đơn nữ"
      },
      "detail": {
        "en": "On November 22, 2026, she reached her second straight PPA Tour women's singles final after beating defending champion Catherine Parenteau in the semifinal, then lost to Judit Castillo.",
        "vi": "Ngày 22 tháng 11 năm 2026, cô vào chung kết đơn nữ PPA Tour lần thứ hai liên tiếp sau khi thắng đương kim vô địch Catherine Parenteau ở bán kết, rồi thua Judit Castillo trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Las Vegas Open - Women's singles silver",
        "vi": "Las Vegas Open - Huy chương bạc đơn nữ"
      },
      "detail": {
        "en": "On October 4, 2026, she finished runner-up to Kaitlyn Christian after upsetting No. 1 seed Kate Fahey in the semifinal.",
        "vi": "Ngày 4 tháng 10 năm 2026, cô giành ngôi á quân sau khi vượt qua hạt giống số 1 Kate Fahey ở bán kết và thua Kaitlyn Christian ở chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Raleigh PPA Challenger - Women's singles and mixed doubles gold",
        "vi": "Raleigh PPA Challenger - Huy chương vàng đơn nữ và đôi nam nữ"
      },
      "detail": {
        "en": "In December 2025, she won women's singles gold and mixed doubles gold with Will MacKinnon, as well as women's doubles silver with Ella Yeh.",
        "vi": "Tháng 12 năm 2025, cô giành huy chương vàng đơn nữ, huy chương vàng đôi nam nữ với Will MacKinnon và huy chương bạc đôi nữ với Ella Yeh."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Pickleball Central Indoor National Championships - Wins over Brooke Buckner and Zoey Wang",
        "vi": "Pickleball Central Indoor National Championships - Chiến thắng trước Brooke Buckner và Zoey Wang"
      },
      "detail": {
        "en": "She recorded upset wins over established professionals Brooke Buckner and Zoey Wang at the 2026 event.",
        "vi": "Tại giải năm 2026, cô đã gây bất ngờ khi đánh bại hai tay vợt chuyên nghiệp có tên tuổi là Brooke Buckner và Zoey Wang."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Hawaii state high school tennis - Singles champion",
        "vi": "Quần vợt trung học bang Hawaii - Vô địch đơn"
      },
      "detail": {
        "en": "She won the 2025 Hawaii state high school tennis singles championship before choosing pickleball over college tennis.",
        "vi": "Cô giành chức vô địch đơn quần vợt trung học bang Hawaii năm 2025 trước khi chọn pickleball thay vì theo đuổi quần vợt đại học."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What did Kiora Kunimoto win at the Raleigh PPA Challenger?",
        "a": "At the Raleigh PPA Challenger in December 2025, she won women's singles gold, mixed doubles gold with Will MacKinnon and women's doubles silver with Ella Yeh."
      },
      {
        "q": "Which two PPA Tour women's singles finals did Kiora Kunimoto reach in fall 2026?",
        "a": "She reached the Las Vegas Open final, losing to Kaitlyn Christian, and the Proton Daytona Beach Open final, losing to Judit Castillo."
      },
      {
        "q": "What is Kiora Kunimoto's DUPR ranking in junior women's singles?",
        "a": "She is No. 1 on the DUPR junior women's singles table with a rating of 5.732."
      },
      {
        "q": "What is Kiora Kunimoto's DUPR ranking in junior women's doubles?",
        "a": "She is No. 1 on the DUPR junior women's doubles table with a rating of 5.926."
      },
      {
        "q": "Which MLP teams has Kiora Kunimoto played for?",
        "a": "She started the 2026 MLP season with the California Black Bears and was traded to the Bay Area Breakers in July 2026."
      }
    ],
    "vi": [
      {
        "q": "Kiora Kunimoto đã giành những huy chương nào tại Raleigh PPA Challenger?",
        "a": "Tại Raleigh PPA Challenger vào tháng 12 năm 2025, cô giành huy chương vàng đơn nữ, huy chương vàng đôi nam nữ với Will MacKinnon và huy chương bạc đôi nữ với Ella Yeh."
      },
      {
        "q": "Kiora Kunimoto đã vào chung kết đơn nữ tại hai giải PPA Tour nào trong mùa thu năm 2026?",
        "a": "Cô vào chung kết Las Vegas Open và thua Kaitlyn Christian, sau đó vào chung kết Proton Daytona Beach Open và thua Judit Castillo."
      },
      {
        "q": "Kiora Kunimoto xếp hạng bao nhiêu trên bảng DUPR đơn nữ trẻ?",
        "a": "Cô xếp hạng 1 trên bảng DUPR đơn nữ trẻ với điểm đánh giá 5.732."
      },
      {
        "q": "Kiora Kunimoto xếp hạng bao nhiêu trên bảng DUPR đôi nữ trẻ?",
        "a": "Cô xếp hạng 1 trên bảng DUPR đôi nữ trẻ với điểm đánh giá 5.926."
      },
      {
        "q": "Kiora Kunimoto đã thi đấu cho những đội MLP nào?",
        "a": "Cô bắt đầu mùa giải MLP 2026 cùng California Black Bears, rồi được chuyển sang Bay Area Breakers trong một thương vụ trao đổi vận động viên vào tháng 7 năm 2026."
      }
    ]
  },
  "newsSlugToken": "kiora-kunimoto",
  "newsTitleToken": "Kiora Kunimoto"
};

export const CALLIE_SMITH: PlayerProfile = {
  "slug": "callie-smith",
  "name": "Callie Smith",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "doubles": "5.749",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "10",
        "vi": "10"
      },
      "sub": {
        "en": "9 doubles and 1 mixed doubles, per the PPA title race",
        "vi": "9 danh hiệu đôi và 1 danh hiệu đôi nam nữ, theo bảng xếp hạng cuộc đua danh hiệu PPA"
      }
    }
  ],
  "turnedPro": 2019,
  "heroImage": "/images/players/callie-smith-hero.webp",
  "heroImage768": "/images/players/callie-smith-hero-768.webp",
  "heroAlt": {
    "en": "Callie Smith stands alone in a low ready stance in side profile, wearing a white cap and orange top, with a long braid.",
    "vi": "Callie Smith đứng một mình trong tư thế sẵn sàng thấp, nhìn nghiêng, đội mũ trắng, mặc áo cam và để bím tóc dài."
  },
  "meta": {
    "en": {
      "title": "Callie Smith - Profile, Rankings, Titles and News",
      "description": "Callie Smith represents the United States and has a DUPR doubles rating of 5.749, ranked No. 38 on the North American women's doubles table."
    },
    "vi": {
      "title": "Callie Smith - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Callie Smith đại diện Hoa Kỳ, có điểm DUPR đôi 5.749 và đứng thứ 38 trên bảng xếp hạng đôi nữ Bắc Mỹ."
    }
  },
  "bio": {
    "en": [
      "Callie Smith represents the United States and has a DUPR doubles rating of 5.749, placing her at No. 38 on the North American women's doubles table.",
      "A former Division I tennis player at the University of Utah, Smith turned pro in 2019. She has won 10 career PPA Tour titles - 9 in doubles and 1 in mixed doubles - including 8 doubles titles with Lucy Kovalova; their last together came at Newport Beach in April 2023.",
      "Smith's long braid earned her the nickname 'Rapunzel'. She also coaches Nike pickleball camps and clinics and is part owner of The Kitchen Indoor Pickleball Courts. The supplied career notes do not identify a next tournament or career target."
    ],
    "vi": [
      "Callie Smith đại diện Hoa Kỳ, có điểm DUPR đôi 5.749 và đứng thứ 38 trên bảng xếp hạng đôi nữ Bắc Mỹ.",
      "Từng chơi quần vợt Division I tại University of Utah, Smith chuyển sang thi đấu chuyên nghiệp năm 2019. Cô đã giành 10 danh hiệu PPA Tour - 9 danh hiệu đôi và 1 danh hiệu đôi nam nữ - trong đó có 8 danh hiệu đôi cùng Lucy Kovalova; lần gần nhất họ cùng vô địch là tại Newport Beach vào tháng 4 năm 2023.",
      "Bím tóc dài giúp Smith có biệt danh 'Rapunzel'. Cô cũng huấn luyện tại các trại và lớp pickleball của Nike, đồng thời là đồng chủ sở hữu The Kitchen Indoor Pickleball Courts. Thông tin sự nghiệp được cung cấp không nêu giải đấu tiếp theo hoặc mục tiêu trong sự nghiệp."
    ]
  },
  "titles": [
    {
      "year": 2023,
      "title": {
        "en": "PPA Indoor National Championships - Women's Doubles",
        "vi": "PPA Indoor National Championships - đôi nữ"
      },
      "detail": {
        "en": "Smith and Lucy Kovalova won the women's doubles title at the PPA Indoor National Championships.",
        "vi": "Smith và Lucy Kovalova giành danh hiệu đôi nữ tại PPA Indoor National Championships."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Newport Beach Shootout - Women's Doubles",
        "vi": "Newport Beach Shootout - đôi nữ"
      },
      "detail": {
        "en": "Smith and Lucy Kovalova won the women's doubles title at the Newport Beach Shootout in April.",
        "vi": "Smith và Lucy Kovalova giành danh hiệu đôi nữ tại Newport Beach Shootout vào tháng 4."
      }
    },
    {
      "year": 2021,
      "title": {
        "en": "US Open - Women's Doubles",
        "vi": "US Open - đôi nữ"
      },
      "detail": {
        "en": "Secondary sources report that Smith won women's doubles gold with Catherine Parenteau.",
        "vi": "Các nguồn thứ cấp cho biết Smith giành huy chương vàng đôi nữ cùng Catherine Parenteau."
      }
    },
    {
      "year": 2019,
      "title": {
        "en": "Mesa Grand Slam - Women's Doubles",
        "vi": "Mesa Grand Slam - đôi nữ"
      },
      "detail": {
        "en": "Secondary sources report that Smith won the women's doubles title with Simone Jardim.",
        "vi": "Các nguồn thứ cấp cho biết Smith giành danh hiệu đôi nữ cùng Simone Jardim."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "How many PPA Tour titles has Callie Smith won?",
        "a": "She has won 10 career titles - 9 in doubles and 1 in mixed doubles."
      },
      {
        "q": "Who is Callie Smith's most successful doubles partner?",
        "a": "Lucy Kovalova; they won 8 PPA titles together, last at Newport Beach in April 2023."
      },
      {
        "q": "Why is Callie Smith nicknamed 'Rapunzel'?",
        "a": "The nickname refers to her signature long on-court braid, known as the 'Callie braid'."
      },
      {
        "q": "When did Callie Smith turn pro?",
        "a": "She turned pro in 2019 after playing Division I tennis at the University of Utah."
      },
      {
        "q": "What is Callie Smith's DUPR doubles rating?",
        "a": "Her rating is 5.749, listed at No. 38 on the DUPR North America continental women's doubles table read on December 2, 2026."
      }
    ],
    "vi": [
      {
        "q": "Callie Smith đã giành bao nhiêu danh hiệu PPA Tour?",
        "a": "Cô đã giành 10 danh hiệu trong sự nghiệp - 9 danh hiệu đôi và 1 danh hiệu đôi nam nữ."
      },
      {
        "q": "Callie Smith thi đấu đôi thành công nhất khi kết hợp với ai?",
        "a": "Lucy Kovalova; họ đã cùng giành 8 danh hiệu PPA, gần nhất tại Newport Beach vào tháng 4 năm 2023."
      },
      {
        "q": "Vì sao Callie Smith có biệt danh 'Rapunzel'?",
        "a": "Biệt danh này nói đến bím tóc dài đặc trưng của cô khi thi đấu, được gọi là 'Callie braid'."
      },
      {
        "q": "Callie Smith chuyển sang thi đấu chuyên nghiệp khi nào?",
        "a": "Cô chuyển sang thi đấu chuyên nghiệp năm 2019 sau khi chơi quần vợt Division I tại University of Utah."
      },
      {
        "q": "Điểm DUPR đôi của Callie Smith là bao nhiêu?",
        "a": "Điểm của cô là 5.749, đứng thứ 38 trên bảng xếp hạng đôi nữ lục địa Bắc Mỹ của DUPR được tra cứu ngày 2 tháng 12 năm 2026."
      }
    ]
  },
  "newsSlugToken": "callie-smith",
  "newsTitleToken": "Callie Smith"
};

export const LUCY_KOVALOVA: PlayerProfile = {
  "slug": "lucy-kovalova",
  "name": "Lucy Kovalova",
  "hasVi": true,
  "country": {
    "en": "Slovakia",
    "vi": "Slovakia"
  },
  "countryCode": "sk",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "doubles": "5.603",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Career PPA Tour titles",
        "vi": "Danh hiệu PPA Tour trong sự nghiệp"
      },
      "value": {
        "en": "23",
        "vi": "23"
      },
      "sub": {
        "en": "21 doubles and 2 mixed doubles, per the PPA title race",
        "vi": "21 danh hiệu đôi và 2 danh hiệu đôi nam nữ, theo bảng xếp hạng cuộc đua danh hiệu PPA."
      }
    }
  ],
  "turnedPro": 2016,
  "heightCm": 180,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Wichita, Kansas",
    "vi": "Wichita, Kansas"
  },
  "heroImage": "/images/players/lucy-kovalova-hero.webp",
  "heroImage768": "/images/players/lucy-kovalova-hero-768.webp",
  "heroAlt": {
    "en": "Lucy Kovalova is alone mid-stride with her paddle cocked overhead, wearing a fuchsia dress and white visor.",
    "vi": "Lucy Kovalova đang sải bước một mình, vợt giơ cao qua đầu, mặc váy màu hồng cánh sen và đội mũ lưỡi trai hở đỉnh màu trắng."
  },
  "meta": {
    "en": {
      "title": "Lucy Kovalova - Profile, Rankings, Titles and News",
      "description": "Slovak player Lucy Kovalova is based in Wichita and has a DUPR doubles rating of 5.603."
    },
    "vi": {
      "title": "Lucy Kovalova - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Lucy Kovalova là vận động viên pickleball người Slovakia, hiện sống tại Wichita và có điểm DUPR đôi 5.603."
    }
  },
  "bio": {
    "en": [
      "Lucy Kovalova is a Slovak pickleball player based in Wichita, Kansas, with a DUPR doubles rating of 5.603.",
      "Since turning pro in 2016, she has won 23 PPA Tour titles: 21 in doubles and 2 in mixed doubles, placing No. 10 on the all-time PPA title race list. With Simone Jardim, she won the first-ever PPA women's doubles title at the Mesa Grand Slam in February 2020, and the pair claimed 12 consecutive women's doubles titles across 2020-2021.",
      "Originally from Slovakia, Kovalova is 180 cm tall, right-handed, and has long been based in Wichita, where she has taught pickleball and tennis at a country club. Known as a right-side player and Matt Wright's longtime mixed doubles partner, she was inducted into the Pickleball Hall of Fame as part of the Class of 2026."
    ],
    "vi": [
      "Lucy Kovalova là vận động viên pickleball người Slovakia, hiện sống tại Wichita, Kansas, với điểm DUPR đôi 5.603.",
      "Kể từ khi thi đấu chuyên nghiệp vào năm 2016, cô đã giành 23 danh hiệu PPA Tour: 21 danh hiệu đôi và 2 danh hiệu đôi nam nữ, xếp thứ 10 trên bảng xếp hạng cuộc đua danh hiệu PPA mọi thời đại. Cùng Simone Jardim, cô giành danh hiệu đôi nữ PPA đầu tiên trong lịch sử tại Mesa Grand Slam vào tháng 2 năm 2020; cặp đôi này sau đó giành 12 danh hiệu đôi nữ liên tiếp trong giai đoạn 2020-2021.",
      "Xuất thân từ Slovakia, Kovalova cao 180 cm, thuận tay phải và đã sống lâu năm tại Wichita, nơi cô từng dạy pickleball và quần vợt tại một câu lạc bộ thể thao tư nhân. Được biết đến là người thường chơi ở bên phải sân và là đối tác đánh đôi nam nữ lâu năm của Matt Wright, cô được ghi danh vào Pickleball Hall of Fame với tư cách thành viên khóa 2026."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Pickleball Hall of Fame Class of 2026",
        "vi": "Pickleball Hall of Fame Class of 2026"
      },
      "detail": {
        "en": "Inducted in November 2026 as part of the Class of 2026.",
        "vi": "Được kết nạp vào Pickleball Hall of Fame vào tháng 11 năm 2026, thuộc khóa năm 2026."
      }
    },
    {
      "year": 2020,
      "title": {
        "en": "Mesa Grand Slam",
        "vi": "Mesa Grand Slam"
      },
      "detail": {
        "en": "With Simone Jardim, she won the first-ever PPA women's doubles title in February 2020.",
        "vi": "Cùng Simone Jardim, cô giành danh hiệu đôi nữ PPA đầu tiên trong lịch sử vào tháng 2 năm 2020."
      }
    },
    {
      "year": 2020,
      "title": {
        "en": "12 consecutive women's doubles titles",
        "vi": "12 danh hiệu đôi nữ liên tiếp"
      },
      "detail": {
        "en": "Kovalova and Simone Jardim won 12 consecutive women's doubles titles across 2020-2021, the longest such streak on record at the time.",
        "vi": "Kovalova và Simone Jardim giành 12 danh hiệu đôi nữ liên tiếp trong giai đoạn 2020-2021, chuỗi dài nhất được ghi nhận vào thời điểm đó."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Newport Beach",
        "vi": "Newport Beach"
      },
      "detail": {
        "en": "She won her most recent PPA title there with Callie Smith in April 2023; the pair won 8 PPA titles together.",
        "vi": "Cô giành danh hiệu PPA gần nhất tại đây cùng Callie Smith vào tháng 4 năm 2023; cả hai đã cùng nhau giành 8 danh hiệu PPA."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Which country does Lucy Kovalova represent?",
        "a": "She represents Slovakia and is based in Wichita, Kansas."
      },
      {
        "q": "How many PPA Tour titles has Lucy Kovalova won?",
        "a": "She has won 23 career titles: 21 in doubles and 2 in mixed doubles."
      },
      {
        "q": "Who did Lucy Kovalova win the first-ever PPA women's doubles title with?",
        "a": "She won it with Simone Jardim at the Mesa Grand Slam in February 2020."
      },
      {
        "q": "Who is Lucy Kovalova's longtime mixed doubles partner?",
        "a": "Her longtime mixed doubles partner is Matt Wright."
      },
      {
        "q": "When was Lucy Kovalova inducted into the Pickleball Hall of Fame?",
        "a": "She was inducted in November 2026 as part of the Class of 2026."
      }
    ],
    "vi": [
      {
        "q": "Lucy Kovalova đại diện cho quốc gia nào?",
        "a": "Cô đại diện Slovakia và hiện sống tại Wichita, Kansas."
      },
      {
        "q": "Lucy Kovalova đã giành bao nhiêu danh hiệu PPA Tour?",
        "a": "Cô đã giành tổng cộng 23 danh hiệu trong sự nghiệp: 21 ở nội dung đôi và 2 ở đôi nam nữ."
      },
      {
        "q": "Lucy Kovalova giành danh hiệu đôi nữ PPA đầu tiên trong lịch sử cùng ai?",
        "a": "Cô giành danh hiệu này cùng Simone Jardim tại Mesa Grand Slam vào tháng 2 năm 2020."
      },
      {
        "q": "Ai là bạn đánh đôi nam nữ lâu năm của Lucy Kovalova?",
        "a": "Bạn đánh đôi nam nữ lâu năm của cô là Matt Wright."
      },
      {
        "q": "Lucy Kovalova được đưa vào Pickleball Hall of Fame khi nào?",
        "a": "Cô được kết nạp vào Pickleball Hall of Fame vào tháng 11 năm 2026, thuộc khóa năm 2026."
      }
    ]
  },
  "newsSlugToken": "lucy-kovalova",
  "newsTitleToken": "Lucy Kovalova"
};

export const DEKEL_BAR: PlayerProfile = {
  "slug": "dekel-bar",
  "name": "Dekel Bar",
  "hasVi": true,
  "country": {
    "en": "Israel",
    "vi": "Israel"
  },
  "countryCode": "il",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "doubles": "6.444",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2018,
  "heightCm": 190,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Austin, Texas",
    "vi": "Austin, Texas"
  },
  "heroImage": "/images/players/dekel-bar-hero.webp",
  "heroImage768": "/images/players/dekel-bar-hero-768.webp",
  "heroAlt": {
    "en": "Dekel Bar appears alone in a head-and-shoulders studio portrait, wearing a JOOLA cap and navy shirt against a deep blue background.",
    "vi": "Dekel Bar xuất hiện một mình trong ảnh chân dung chụp từ đầu đến vai tại phòng chụp ảnh, đội mũ JOOLA và mặc áo xanh than trên nền xanh dương đậm."
  },
  "meta": {
    "en": {
      "title": "Dekel Bar - Profile, Rankings, Titles and News",
      "description": "Dekel Bar represents Israel, has a DUPR doubles rating of 6.444 and turned professional in pickleball in 2018."
    },
    "vi": {
      "title": "Dekel Bar - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Dekel Bar đại diện Israel, có điểm DUPR đôi 6.444 và trở thành tay vợt pickleball chuyên nghiệp năm 2018."
    }
  },
  "bio": {
    "en": [
      "Dekel Bar is a professional pickleball player representing Israel. As of November 30, 2026, his DUPR doubles rating is 6.444, with a ranking of No. 18 on the global men's doubles table and No. 5 on DUPR's Europe men's doubles table, which includes Israel.",
      "A former professional tennis player, Bar switched to pickleball after abdominal injuries and was introduced to the sport by Collin Johns and Ben Johns. He turned professional in pickleball in 2018. In October 2021, he won the PPA Championships men's doubles title with Adam Stone, beating Riley Newman and Tyson McGuffin in the final. He reached the 2024 Lapiplasty Pickleball World Championships men's doubles final with Pablo Tellez, then won the 2025 Black Desert Resort Red Rock Open mixed doubles title with Parris Todd. The Red Rock victory was his first mixed doubles title and his first PPA gold since 2021.",
      "Nicknamed \"Big D\", Bar is right-handed, stands 190 cm tall and lives in Austin, Texas, United States. His tennis background includes being Israel's No. 3 player and reaching a career-high ATP doubles ranking of No. 370. Alongside his playing career, he is a co-owner of Pickleball 360 and Pickleball Getaways."
    ],
    "vi": [
      "Dekel Bar là tay vợt pickleball chuyên nghiệp đại diện Israel. Tính đến ngày 30 tháng 11 năm 2026, anh có điểm DUPR đôi 6.444, đứng thứ 18 trong bảng xếp hạng đôi nam toàn cầu và thứ 5 trong bảng xếp hạng đôi nam châu Âu của DUPR, nơi Israel được xếp chung.",
      "Từng thi đấu quần vợt chuyên nghiệp, Bar chuyển sang pickleball sau những chấn thương vùng bụng và được Collin Johns cùng Ben Johns giới thiệu môn thể thao này. Anh trở thành tay vợt pickleball chuyên nghiệp năm 2018. Tháng 10 năm 2021, anh giành chức vô địch đôi nam tại PPA Championships cùng Adam Stone, đánh bại Riley Newman và Tyson McGuffin trong trận chung kết. Anh vào chung kết đôi nam tại Lapiplasty Pickleball World Championships năm 2024 cùng Pablo Tellez, rồi vô địch đôi nam nữ tại Black Desert Resort Red Rock Open năm 2025 cùng Parris Todd. Chiến thắng tại Red Rock là danh hiệu đôi nam nữ đầu tiên của anh và là huy chương vàng PPA đầu tiên kể từ năm 2021.",
      "Có biệt danh \"Big D\", Bar thuận tay phải, cao 190 cm và sống tại Austin, Texas, Hoa Kỳ. Trong quần vợt, anh từng đứng thứ 3 Israel và đạt thứ hạng đôi ATP cao nhất là 370. Bên cạnh sự nghiệp thi đấu, anh còn là đồng sở hữu Pickleball 360 và Pickleball Getaways."
    ]
  },
  "titles": [
    {
      "year": 2021,
      "title": {
        "en": "PPA Championships - Men's Doubles Champion",
        "vi": "PPA Championships - Vô địch đôi nam"
      },
      "detail": {
        "en": "Won in Las Vegas with Adam Stone, beating Riley Newman and Tyson McGuffin in the final.",
        "vi": "Giành chức vô địch tại Las Vegas cùng Adam Stone, đánh bại Riley Newman và Tyson McGuffin trong trận chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Black Desert Resort Red Rock Open - Mixed Doubles Champion",
        "vi": "Black Desert Resort Red Rock Open - Vô địch đôi nam nữ"
      },
      "detail": {
        "en": "Won his first mixed doubles title with Parris Todd, beating Catherine Parenteau and Christian Alshon in the final for his first PPA gold since 2021.",
        "vi": "Giành danh hiệu đôi nam nữ đầu tiên cùng Parris Todd, đánh bại Catherine Parenteau và Christian Alshon trong trận chung kết để có huy chương vàng PPA đầu tiên kể từ năm 2021."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Lapiplasty Pickleball World Championships - Men's Doubles Finalist",
        "vi": "Lapiplasty Pickleball World Championships - Á quân đôi nam"
      },
      "detail": {
        "en": "Reached the final in Farmers Branch, Texas, with Pablo Tellez, finishing runner-up to Riley Newman and Hayden Patriquin.",
        "vi": "Vào chung kết tại Farmers Branch, Texas, cùng Pablo Tellez và giành ngôi á quân sau khi thua Riley Newman và Hayden Patriquin."
      }
    },
    {
      "year": 2021,
      "title": {
        "en": "US Open - Men's Doubles Silver",
        "vi": "US Open - Huy chương bạc đôi nam"
      },
      "detail": {
        "en": "Won men's doubles silver with Adam Stone, finishing behind Collin Johns and Ben Johns.",
        "vi": "Giành huy chương bạc đôi nam cùng Adam Stone, xếp sau Collin Johns và Ben Johns."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Daytona Beach Open - Men's Doubles Finalist",
        "vi": "Daytona Beach Open - Á quân đôi nam"
      },
      "detail": {
        "en": "Reached a second consecutive major men's doubles final with Pablo Tellez, finishing runner-up to Andrei Daescu and CJ Klinger.",
        "vi": "Cùng Pablo Tellez vào chung kết đôi nam tại một giải lớn lần thứ hai liên tiếp, giành ngôi á quân sau khi thua Andrei Daescu và CJ Klinger."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Which country does Dekel Bar represent?",
        "a": "Dekel Bar represents Israel."
      },
      {
        "q": "What was Dekel Bar's first PPA Tour title?",
        "a": "His first PPA Tour title was the 2021 PPA Championships men's doubles title in Las Vegas, won with Adam Stone."
      },
      {
        "q": "Who did Dekel Bar reach back-to-back major men's doubles finals with in late 2024?",
        "a": "Pablo Tellez was his partner in both finals, at the Lapiplasty Pickleball World Championships and the Daytona Beach Open."
      },
      {
        "q": "What did Dekel Bar win at the 2025 Red Rock Open?",
        "a": "He won his first career mixed doubles title with Parris Todd, beating Catherine Parenteau and Christian Alshon in the final. It was his first PPA gold since 2021."
      },
      {
        "q": "What is Dekel Bar's sports background?",
        "a": "Bar is a former professional tennis player who was Israel's No. 3 and reached a career-high ATP doubles ranking of No. 370. He switched to pickleball in 2018 after abdominal injuries."
      }
    ],
    "vi": [
      {
        "q": "Dekel Bar đại diện quốc gia nào?",
        "a": "Dekel Bar đại diện Israel."
      },
      {
        "q": "Danh hiệu PPA Tour đầu tiên của Dekel Bar là gì?",
        "a": "Danh hiệu PPA Tour đầu tiên của anh là chức vô địch đôi nam tại PPA Championships năm 2021 ở Las Vegas, giành được cùng Adam Stone."
      },
      {
        "q": "Dekel Bar cùng ai vào chung kết đôi nam tại các giải lớn liên tiếp vào cuối năm 2024?",
        "a": "Pablo Tellez là đồng đội của anh trong cả hai trận chung kết, tại Lapiplasty Pickleball World Championships và Daytona Beach Open."
      },
      {
        "q": "Dekel Bar giành được danh hiệu gì tại Red Rock Open năm 2025?",
        "a": "Anh giành danh hiệu đôi nam nữ đầu tiên trong sự nghiệp cùng Parris Todd, đánh bại Catherine Parenteau và Christian Alshon trong trận chung kết. Đây là huy chương vàng PPA đầu tiên của anh kể từ năm 2021."
      },
      {
        "q": "Dekel Bar có nền tảng thể thao như thế nào?",
        "a": "Bar từng thi đấu quần vợt chuyên nghiệp, đứng thứ 3 Israel và đạt thứ hạng đôi ATP cao nhất là 370. Anh chuyển sang pickleball năm 2018 sau những chấn thương vùng bụng."
      }
    ]
  },
  "newsSlugToken": "dekel-bar",
  "newsTitleToken": "Dekel Bar"
};

export const PABLO_TELLEZ: PlayerProfile = {
  "slug": "pablo-tellez",
  "name": "Pablo Tellez",
  "hasVi": true,
  "country": {
    "en": "Colombia",
    "vi": "Colombia"
  },
  "countryCode": "co",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "doubles": "6.332",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2022,
  "heightCm": 182,
  "plays": {
    "en": "Left-handed",
    "vi": "Tay trái"
  },
  "residence": {
    "en": "Boca Raton, Florida",
    "vi": "Boca Raton, Florida"
  },
  "heroImage": "/images/players/pablo-tellez-hero.webp",
  "heroImage768": "/images/players/pablo-tellez-hero-768.webp",
  "heroAlt": {
    "en": "Pablo Tellez is alone in a low two-handed dink stance, wearing Selkirk kit in front of a PPA Tour banner.",
    "vi": "Pablo Tellez đứng một mình trong tư thế thấp, đánh bóng nhẹ qua lưới bằng hai tay, mặc trang phục Selkirk trước biểu ngữ PPA Tour."
  },
  "meta": {
    "en": {
      "title": "Pablo Tellez - Profile, Rankings, Titles and News",
      "description": "Pablo Tellez represents Colombia, has a doubles DUPR rating of 6.332 and reached 7 PPA doubles finals without a title."
    },
    "vi": {
      "title": "Pablo Tellez - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Pablo Tellez đại diện Colombia, có điểm DUPR đôi 6.332 và đã vào 7 trận chung kết đôi PPA mà chưa giành danh hiệu."
    }
  },
  "bio": {
    "en": [
      "Pablo Tellez represents Colombia and has a doubles DUPR rating of 6.332. He is left-handed, stands 182 cm tall and lives in Boca Raton, Florida.",
      "He turned pro in 2022 and reached back-to-back major men's doubles finals with Dekel Bar in late 2024, at the World Championships and the Daytona Beach Open, losing both. His PPA record includes 7 doubles finals without a title; in August 2025, he won an MLP Challenger title with the Las Vegas Night Owls.",
      "Tellez played college tennis at the University of West Florida and was part of its 2017 NCAA Division II national championship team. A first PPA title is the next milestone after 7 doubles finals."
    ],
    "vi": [
      "Pablo Tellez đại diện Colombia và có điểm DUPR đôi 6.332. Anh thuận tay trái, cao 182 cm và sống tại Boca Raton, Florida.",
      "Anh chuyển sang thi đấu chuyên nghiệp năm 2022 và cùng Dekel Bar liên tiếp vào chung kết đôi nam tại hai giải đấu lớn vào cuối năm 2024, World Championships và Daytona Beach Open, nhưng đều thất bại. Thành tích PPA của anh gồm 7 lần vào chung kết đôi mà chưa có danh hiệu; tháng 8 năm 2025, anh cùng Las Vegas Night Owls giành danh hiệu MLP Challenger.",
      "Tellez từng chơi quần vợt đại học tại University of West Florida và là thành viên đội vô địch quốc gia NCAA Division II của trường năm 2017. Danh hiệu PPA đầu tiên là cột mốc tiếp theo sau 7 lần vào chung kết đôi."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "MLP Challenger title",
        "vi": "Danh hiệu MLP Challenger"
      },
      "detail": {
        "en": "Won the title with the Las Vegas Night Owls at the DoorDash MLP Finals.",
        "vi": "Giành danh hiệu cùng Las Vegas Night Owls tại DoorDash MLP Finals."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Lapiplasty Pickleball World Championships men's doubles final",
        "vi": "Chung kết đôi nam Lapiplasty Pickleball World Championships"
      },
      "detail": {
        "en": "Reached the final with Dekel Bar and lost to Riley Newman and Hayden Patriquin.",
        "vi": "Cùng Dekel Bar vào chung kết và để thua Riley Newman cùng Hayden Patriquin."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Daytona Beach Open men's doubles final",
        "vi": "Chung kết đôi nam Daytona Beach Open"
      },
      "detail": {
        "en": "Reached the final with Dekel Bar and lost to Andrei Daescu and CJ Klinger.",
        "vi": "Cùng Dekel Bar vào chung kết và để thua Andrei Daescu cùng CJ Klinger."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "First final of 2024",
        "vi": "Trận chung kết đầu tiên năm 2024"
      },
      "detail": {
        "en": "Reached the final with Federico Staksrud after beating Christian Alshon and Tyler Loong in the semifinal.",
        "vi": "Cùng Federico Staksrud vào chung kết sau khi đánh bại Christian Alshon và Tyler Loong ở bán kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Which country does Pablo Tellez represent?",
        "a": "He represents Colombia, although he lives in Boca Raton, Florida."
      },
      {
        "q": "Who did Pablo Tellez reach back-to-back major men's doubles finals with in late 2024?",
        "a": "He reached them with Dekel Bar: the World Championships in November 2024 and the Daytona Beach Open in December 2024."
      },
      {
        "q": "Has Pablo Tellez won a PPA Tour title?",
        "a": "He has not won a PPA Tour title; his record includes 7 doubles finals. He won an MLP Challenger title with the Las Vegas Night Owls in August 2025."
      },
      {
        "q": "What is unusual about Pablo Tellez's game?",
        "a": "He is left-handed, which lets him pair naturally with right-handed players. He entered a pro tournament before having played pickleball."
      },
      {
        "q": "What is Pablo Tellez's tennis background?",
        "a": "He played college tennis at the University of West Florida and was on its 2017 NCAA Division II national championship team."
      }
    ],
    "vi": [
      {
        "q": "Pablo Tellez đại diện cho quốc gia nào?",
        "a": "Anh đại diện Colombia, dù sống tại Boca Raton, Florida."
      },
      {
        "q": "Pablo Tellez cùng ai liên tiếp vào chung kết đôi nam các giải đấu lớn vào cuối năm 2024?",
        "a": "Anh cùng Dekel Bar vào chung kết World Championships vào tháng 11 năm 2024 và Daytona Beach Open vào tháng 12 năm 2024."
      },
      {
        "q": "Pablo Tellez đã giành danh hiệu PPA Tour chưa?",
        "a": "Anh chưa giành danh hiệu PPA Tour; thành tích của anh gồm 7 lần vào chung kết đôi. Tháng 8 năm 2025, anh cùng Las Vegas Night Owls giành danh hiệu MLP Challenger."
      },
      {
        "q": "Điều gì đặc biệt trong lối chơi của Pablo Tellez?",
        "a": "Anh thuận tay trái, nên có thể kết hợp tự nhiên với các đồng đội thuận tay phải. Anh từng tham gia một giải đấu chuyên nghiệp trước khi chơi pickleball."
      },
      {
        "q": "Pablo Tellez có nền tảng quần vợt như thế nào?",
        "a": "Anh chơi quần vợt đại học tại University of West Florida và là thành viên đội vô địch quốc gia NCAA Division II của trường năm 2017."
      }
    ]
  },
  "newsSlugToken": "pablo-tellez",
  "newsTitleToken": "Pablo Tellez"
};

export const JADE_KAWAMOTO: PlayerProfile = {
  "slug": "jade-kawamoto",
  "name": "Jade Kawamoto",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "doubles": "6.138",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2021,
  "heightCm": 160,
  "plays": {
    "en": "Left-handed",
    "vi": "Tay trái"
  },
  "residence": {
    "en": "Indianapolis, Indiana",
    "vi": "Indianapolis, Indiana"
  },
  "heroImage": "/images/players/jade-kawamoto-hero.webp",
  "heroImage768": "/images/players/jade-kawamoto-hero-768.webp",
  "heroAlt": {
    "en": "Jade Kawamoto is pictured alone mid-forehand in a grey Selkirk tank top and visor, with her paddle cocked back in her left hand.",
    "vi": "Jade Kawamoto xuất hiện một mình trong động tác đánh thuận tay, mặc áo ba lỗ Selkirk màu xám, đội mũ lưỡi trai hở đỉnh và cầm vợt đưa ra sau bằng tay trái."
  },
  "meta": {
    "en": {
      "title": "Jade Kawamoto - Profile, Rankings, Titles and News",
      "description": "Jade Kawamoto represents the United States, has a 6.138 DUPR doubles rating and won her first PPA Tour title with Jackie Kawamoto in 2025."
    },
    "vi": {
      "title": "Jade Kawamoto - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Jade Kawamoto đại diện Hoa Kỳ, có điểm DUPR đôi 6.138 và giành danh hiệu PPA Tour đầu tiên cùng Jackie Kawamoto năm 2025."
    }
  },
  "bio": {
    "en": [
      "Jade Kawamoto is a left-handed professional pickleball player who represents the United States and lives in Indianapolis, Indiana. She is 160 cm tall, turned pro in 2021 and has a DUPR doubles rating of 6.138.",
      "Kawamoto and her twin sister, Jackie Kawamoto, won their first PPA Tour titles at the Veolia Cincinnati Showcase presented by Six Zero in September 2025. They beat top seeds Anna Leigh Waters and Anna Bright in the semifinal, then came back from 0-2 down against Tyra Black and Jorja Johnson in the final. Jade is the only left-handed woman to win a PPA Tour title. Further women's doubles finals with Jackie followed at the Veolia Lakeland Open presented by Six Zero in November 2025 and the Carvana Masters Powered by Invited in January 2026, both ending in defeat to Anna Bright and Anna Leigh Waters. She also won MLP Dallas with the Los Angeles Mad Drops in 2026.",
      "Kawamoto grew up in Maui, Hawaii, and played Division 1 tennis at the University of Dayton alongside Jackie before their father introduced her to pickleball in 2019. She works full-time for the NCAA, and the sisters help host tournaments in Indianapolis to raise money for Alzheimer's research. Alongside those commitments, she continues to partner with Jackie on the PPA Tour and Catherine Parenteau in women's doubles for the Los Angeles Mad Drops."
    ],
    "vi": [
      "Jade Kawamoto là tay vợt pickleball chuyên nghiệp thuận tay trái, đại diện cho Hoa Kỳ và sinh sống tại Indianapolis, Indiana. Cô cao 160 cm, chuyển sang thi đấu chuyên nghiệp năm 2021 và có điểm DUPR đôi 6.138.",
      "Kawamoto cùng người chị em sinh đôi Jackie Kawamoto giành danh hiệu PPA Tour đầu tiên của mỗi người tại Veolia Cincinnati Showcase presented by Six Zero vào tháng 9 năm 2025. Họ đánh bại cặp hạt giống hàng đầu Anna Leigh Waters và Anna Bright ở bán kết, rồi lội ngược dòng sau khi bị Tyra Black và Jorja Johnson dẫn 0-2 trong trận chung kết. Jade là tay vợt nữ thuận tay trái duy nhất từng giành danh hiệu PPA Tour. Cô cùng Jackie tiếp tục vào chung kết đôi nữ tại Veolia Lakeland Open presented by Six Zero vào tháng 11 năm 2025 và Carvana Masters Powered by Invited vào tháng 1 năm 2026, nhưng đều thua Anna Bright và Anna Leigh Waters. Cô còn cùng Los Angeles Mad Drops vô địch MLP Dallas năm 2026.",
      "Kawamoto lớn lên ở Maui, Hawaii, và từng thi đấu quần vợt ở hạng 1 tại University of Dayton cùng Jackie trước khi được cha giới thiệu môn pickleball vào năm 2019. Cô làm việc toàn thời gian cho NCAA, đồng thời cùng Jackie hỗ trợ tổ chức các giải đấu tại Indianapolis để gây quỹ nghiên cứu bệnh Alzheimer. Song song với những công việc đó, cô tiếp tục đánh đôi cùng Jackie trên PPA Tour và cùng Catherine Parenteau ở nội dung đôi nữ cho Los Angeles Mad Drops."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Veolia Cincinnati Showcase presented by Six Zero - Women's doubles title",
        "vi": "Veolia Cincinnati Showcase presented by Six Zero - Vô địch đôi nữ"
      },
      "detail": {
        "en": "On September 14, 2025, Jade and Jackie Kawamoto won their first PPA Tour titles. After beating top seeds Anna Leigh Waters and Anna Bright in the semifinal, they recovered from 0-2 down against Tyra Black and Jorja Johnson to win the final 8-11, 7-11, 11-6, 11-8, 11-7.",
        "vi": "Ngày 14 tháng 9 năm 2025, Jade và Jackie Kawamoto giành danh hiệu PPA Tour đầu tiên của mỗi người. Sau khi đánh bại cặp hạt giống hàng đầu Anna Leigh Waters và Anna Bright ở bán kết, họ lội ngược dòng từ thế bị Tyra Black và Jorja Johnson dẫn 0-2 để thắng chung kết với tỷ số 8-11, 7-11, 11-6, 11-8, 11-7."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MLP Dallas - Team title",
        "vi": "MLP Dallas - Vô địch đồng đội"
      },
      "detail": {
        "en": "Kawamoto won MLP Dallas with the Los Angeles Mad Drops, who beat the Columbus Sliders 3-1 in the final. She and Ben Johns secured the title in mixed doubles.",
        "vi": "Kawamoto cùng Los Angeles Mad Drops vô địch MLP Dallas sau chiến thắng 3-1 trước Columbus Sliders ở chung kết. Cô và Ben Johns mang về chiến thắng quyết định ở nội dung đôi nam nữ."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Carvana Masters Powered by Invited - Women's doubles silver",
        "vi": "Carvana Masters Powered by Invited - Huy chương bạc đôi nữ"
      },
      "detail": {
        "en": "On January 18, 2026, she and Jackie Kawamoto earned women's doubles silver in Rancho Mirage, California, losing the final to Anna Bright and Anna Leigh Waters.",
        "vi": "Ngày 18 tháng 1 năm 2026, cô và Jackie Kawamoto giành huy chương bạc đôi nữ tại Rancho Mirage, California, sau khi thua Anna Bright và Anna Leigh Waters ở chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Veolia Lakeland Open presented by Six Zero - Women's doubles silver",
        "vi": "Veolia Lakeland Open presented by Six Zero - Huy chương bạc đôi nữ"
      },
      "detail": {
        "en": "On November 23, 2025, she and Jackie Kawamoto finished as women's doubles runners-up, losing the final to Anna Bright and Anna Leigh Waters.",
        "vi": "Ngày 23 tháng 11 năm 2025, cô và Jackie Kawamoto giành huy chương bạc đôi nữ sau khi thua Anna Bright và Anna Leigh Waters ở chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Jade Kawamoto's doubles partner?",
        "a": "Her regular women's doubles partner is her twin sister, Jackie Kawamoto. They won their first PPA Tour titles together at the Veolia Cincinnati Showcase presented by Six Zero in 2025."
      },
      {
        "q": "Is Jade Kawamoto left-handed?",
        "a": "Yes, Kawamoto plays left-handed. She is the only left-handed woman to have won a PPA Tour title."
      },
      {
        "q": "What is Jade Kawamoto's DUPR doubles rating?",
        "a": "Her DUPR doubles rating is 6.138."
      },
      {
        "q": "How did the Kawamoto sisters win their first PPA Tour title?",
        "a": "At the Veolia Cincinnati Showcase presented by Six Zero in 2025, they beat top seeds Anna Leigh Waters and Anna Bright in the semifinal. They then came back from 0-2 down in the final to beat Tyra Black and Jorja Johnson."
      },
      {
        "q": "Which MLP team does Jade Kawamoto play for?",
        "a": "She plays for the Los Angeles Mad Drops, where her women's doubles partner is Catherine Parenteau. The team won MLP Dallas in 2026."
      }
    ],
    "vi": [
      {
        "q": "Ai là người đánh đôi cùng Jade Kawamoto?",
        "a": "Người thường xuyên đánh đôi nữ cùng cô là Jackie Kawamoto, người chị em sinh đôi của cô. Họ cùng giành danh hiệu PPA Tour đầu tiên tại Veolia Cincinnati Showcase presented by Six Zero năm 2025."
      },
      {
        "q": "Jade Kawamoto có thuận tay trái không?",
        "a": "Có, Kawamoto thi đấu bằng tay trái. Cô là tay vợt nữ thuận tay trái duy nhất từng giành danh hiệu PPA Tour."
      },
      {
        "q": "Điểm DUPR đôi của Jade Kawamoto là bao nhiêu?",
        "a": "Điểm DUPR đôi của cô là 6.138."
      },
      {
        "q": "Hai chị em Kawamoto đã giành danh hiệu PPA Tour đầu tiên như thế nào?",
        "a": "Tại Veolia Cincinnati Showcase presented by Six Zero năm 2025, họ đánh bại cặp hạt giống hàng đầu Anna Leigh Waters và Anna Bright ở bán kết. Sau đó, họ lội ngược dòng từ thế bị dẫn 0-2 để thắng Tyra Black và Jorja Johnson ở chung kết."
      },
      {
        "q": "Jade Kawamoto thi đấu cho đội MLP nào?",
        "a": "Cô thi đấu cho Los Angeles Mad Drops, nơi Catherine Parenteau là đồng đội của cô ở nội dung đôi nữ. Đội vô địch MLP Dallas năm 2026."
      }
    ]
  },
  "newsSlugToken": "jade-kawamoto",
  "newsTitleToken": "Jade Kawamoto"
};

export const JACKIE_KAWAMOTO: PlayerProfile = {
  "slug": "jackie-kawamoto",
  "name": "Jackie Kawamoto",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "doubles": "6.189",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2021,
  "heightCm": 160,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Indianapolis, Indiana",
    "vi": "Indianapolis, Indiana"
  },
  "heroImage": "/images/players/jackie-kawamoto-hero.webp",
  "heroImage768": "/images/players/jackie-kawamoto-hero-768.webp",
  "heroAlt": {
    "en": "Jackie Kawamoto smiles alone on court with her paddle resting over her right shoulder.",
    "vi": "Jackie Kawamoto mỉm cười một mình trên sân với cây vợt tựa trên vai phải."
  },
  "meta": {
    "en": {
      "title": "Jackie Kawamoto - Profile, Rankings, Titles and News",
      "description": "Jackie Kawamoto represents the United States and won her first PPA Tour title with Jade Kawamoto at the 2025 Veolia Cincinnati Showcase."
    },
    "vi": {
      "title": "Jackie Kawamoto - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Jackie Kawamoto đại diện Hoa Kỳ, giành danh hiệu PPA Tour đầu tiên cùng Jade Kawamoto tại Veolia Cincinnati Showcase năm 2025."
    }
  },
  "bio": {
    "en": [
      "Jackie Kawamoto is a professional pickleball player representing the United States, with a current DUPR doubles rating of 6.189. Based in Indianapolis, Indiana, she is right-handed, stands 160 cm and turned professional in 2021. Her regular women's doubles partner is her twin sister, Jade Kawamoto.",
      "Her earlier PPA finals included appearances with Lea Jansen and Jessie Irvine, and she reached the Veolia Milwaukee Open final with Jade in 2024. The sisters won their first PPA Tour titles at the Veolia Cincinnati Showcase in September 2025, beating top seeds Anna Bright and Anna Leigh Waters in the semifinals before coming back from 0-2 down against Tyra Black and Jorja Johnson in the final. They followed that title with women's doubles finals at the Veolia Lakeland Open in November 2025 and The Carvana Masters in January 2026, losing both to Bright and Waters.",
      "Kawamoto grew up in Maui, Hawaii, and played college tennis at the University of Dayton alongside Jade. Their father introduced them to pickleball in 2019. Away from competition, she works for the NCAA and volunteers with Jade to host tournaments supporting Alzheimer's research. Alongside her PPA Tour career, she is listed on Brooklyn Pickleball Team's 2026 MLP Pro Roster."
    ],
    "vi": [
      "Jackie Kawamoto là tay vợt pickleball chuyên nghiệp đại diện Hoa Kỳ, hiện có điểm DUPR đôi là 6.189. Cô sống tại Indianapolis, Indiana, thuận tay phải, cao 160 cm và chuyển sang thi đấu chuyên nghiệp năm 2021. Cô thường xuyên thi đấu đôi nữ cùng người chị em sinh đôi Jade Kawamoto.",
      "Trước đó, Kawamoto từng vào chung kết PPA cùng các bạn đánh đôi như Lea Jansen và Jessie Irvine, đồng thời cùng Jade góp mặt ở chung kết Veolia Milwaukee Open năm 2024. Hai chị em giành những danh hiệu PPA Tour đầu tiên tại Veolia Cincinnati Showcase vào tháng 9 năm 2025, sau khi đánh bại cặp hạt giống hàng đầu Anna Bright và Anna Leigh Waters ở bán kết rồi lội ngược dòng từ thế bị dẫn 0-2 trước Tyra Black và Jorja Johnson trong trận chung kết. Sau chức vô địch này, họ tiếp tục vào chung kết đôi nữ tại Veolia Lakeland Open vào tháng 11 năm 2025 và The Carvana Masters vào tháng 1 năm 2026, đều thua Bright và Waters.",
      "Kawamoto lớn lên ở Maui, Hawaii, và từng chơi quần vợt đại học tại University of Dayton cùng Jade. Cha của họ giới thiệu môn pickleball cho hai chị em vào năm 2019. Ngoài thi đấu, cô làm việc tại NCAA và cùng Jade tình nguyện tổ chức các giải đấu hỗ trợ nghiên cứu bệnh Alzheimer. Bên cạnh việc thi đấu trên PPA Tour, cô còn có tên trong danh sách vận động viên chuyên nghiệp năm 2026 của Brooklyn Pickleball Team tại MLP."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Veolia Cincinnati Showcase - Women's doubles champion",
        "vi": "Veolia Cincinnati Showcase - Vô địch đôi nữ"
      },
      "detail": {
        "en": "Jackie and Jade Kawamoto won their first PPA Tour titles on September 14, 2025. They beat top seeds Anna Bright and Anna Leigh Waters in the semifinals, then came back from 0-2 down to defeat Tyra Black and Jorja Johnson in the final.",
        "vi": "Jackie và Jade Kawamoto giành những danh hiệu PPA Tour đầu tiên vào ngày 14 tháng 9 năm 2025. Họ đánh bại cặp hạt giống hàng đầu Anna Bright và Anna Leigh Waters ở bán kết, rồi lội ngược dòng từ thế bị dẫn 0-2 để thắng Tyra Black và Jorja Johnson trong trận chung kết."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "MLP Dallas - Champion",
        "vi": "MLP Dallas - Vô địch"
      },
      "detail": {
        "en": "Won the 2023 MLP Dallas event.",
        "vi": "Cô giành chức vô địch tại sự kiện MLP Dallas năm 2023."
      }
    },
    {
      "year": 2022,
      "title": {
        "en": "MLP Newport - Champion",
        "vi": "MLP Newport - Vô địch"
      },
      "detail": {
        "en": "Won the 2022 MLP Newport event.",
        "vi": "Cô giành chức vô địch tại sự kiện MLP Newport năm 2022."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Beer City Open - Women's doubles champion",
        "vi": "Beer City Open - Vô địch đôi nữ"
      },
      "detail": {
        "en": "Won women's doubles gold with Jade Kawamoto, defeating Lacy Schneemann and Tyra Black in the final. The event was not a PPA Tour tournament.",
        "vi": "Cô cùng Jade Kawamoto giành huy chương vàng đôi nữ sau khi thắng Lacy Schneemann và Tyra Black trong trận chung kết. Giải đấu này không thuộc PPA Tour."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "The Carvana Masters - Women's doubles finalist",
        "vi": "The Carvana Masters - Á quân đôi nữ"
      },
      "detail": {
        "en": "Finished runner-up with Jade Kawamoto on January 18, 2026, losing to Anna Bright and Anna Leigh Waters in the final.",
        "vi": "Cô cùng Jade Kawamoto giành ngôi á quân vào ngày 18 tháng 1 năm 2026, sau khi thua Anna Bright và Anna Leigh Waters trong trận chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Veolia Lakeland Open - Women's doubles finalist",
        "vi": "Veolia Lakeland Open - Á quân đôi nữ"
      },
      "detail": {
        "en": "Earned women's doubles silver with Jade Kawamoto on November 23, 2025, losing the final to Anna Bright and Anna Leigh Waters.",
        "vi": "Cô cùng Jade Kawamoto giành huy chương bạc đôi nữ vào ngày 23 tháng 11 năm 2025, sau khi thua Anna Bright và Anna Leigh Waters trong trận chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Jackie Kawamoto's regular doubles partner?",
        "a": "Her regular doubles partner on the PPA Tour is her twin sister, Jade Kawamoto."
      },
      {
        "q": "When did Jackie Kawamoto win her first PPA Tour title?",
        "a": "She won her first PPA Tour title on September 14, 2025, taking women's doubles with Jade Kawamoto at the Veolia Cincinnati Showcase. They beat top seeds Anna Bright and Anna Leigh Waters in the semifinals and came back from 0-2 down against Tyra Black and Jorja Johnson in the final."
      },
      {
        "q": "What is Jackie Kawamoto's DUPR doubles rating?",
        "a": "Her DUPR doubles rating is 6.189, according to the DUPR North America women's doubles table read on December 2, 2026."
      },
      {
        "q": "Which hand does Jackie Kawamoto play with?",
        "a": "She plays right-handed."
      },
      {
        "q": "Where did Jackie Kawamoto play college tennis?",
        "a": "She played college tennis at the University of Dayton alongside her twin sister, Jade Kawamoto."
      }
    ],
    "vi": [
      {
        "q": "Bạn đánh đôi thường xuyên của Jackie Kawamoto là ai?",
        "a": "Bạn đánh đôi thường xuyên của cô trên PPA Tour là Jade Kawamoto, người chị em sinh đôi của cô."
      },
      {
        "q": "Jackie Kawamoto giành danh hiệu PPA Tour đầu tiên khi nào?",
        "a": "Cô giành danh hiệu PPA Tour đầu tiên vào ngày 14 tháng 9 năm 2025 khi vô địch đôi nữ cùng Jade Kawamoto tại Veolia Cincinnati Showcase. Họ đánh bại cặp hạt giống hàng đầu Anna Bright và Anna Leigh Waters ở bán kết, rồi lội ngược dòng từ thế bị dẫn 0-2 trước Tyra Black và Jorja Johnson trong trận chung kết."
      },
      {
        "q": "Điểm DUPR đôi của Jackie Kawamoto là bao nhiêu?",
        "a": "Điểm DUPR đôi của cô là 6.189, theo bảng xếp hạng đôi nữ khu vực Bắc Mỹ của DUPR được tra cứu vào ngày 2 tháng 12 năm 2026."
      },
      {
        "q": "Jackie Kawamoto thuận tay nào?",
        "a": "Cô thuận tay phải."
      },
      {
        "q": "Jackie Kawamoto từng chơi quần vợt đại học ở đâu?",
        "a": "Cô chơi quần vợt đại học tại University of Dayton cùng người chị em sinh đôi Jade Kawamoto."
      }
    ]
  },
  "newsSlugToken": "jackie-kawamoto",
  "newsTitleToken": "Jackie Kawamoto"
};

export const NICOLAS_ACEVEDO: PlayerProfile = {
  "slug": "nicolas-acevedo",
  "name": "Nicolas Acevedo",
  "hasVi": true,
  "country": {
    "en": "Chile",
    "vi": "Chile"
  },
  "countryCode": "cl",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "doubles": "6.663",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Albuquerque, New Mexico",
    "vi": "Albuquerque, New Mexico"
  },
  "heroImage": "/images/players/nicolas-acevedo-hero.webp",
  "heroImage768": "/images/players/nicolas-acevedo-hero-768.webp",
  "heroAlt": {
    "en": "Nicolas Acevedo stands alone in a ready stance at dusk, wearing a white Selkirk polo and a cap, with his paddle held low in front of him.",
    "vi": "Nicolas Acevedo đứng một mình trong tư thế sẵn sàng lúc chạng vạng, mặc áo polo Selkirk trắng, đội mũ và cầm vợt thấp phía trước người."
  },
  "meta": {
    "en": {
      "title": "Nicolas Acevedo - Profile, Rankings, Titles and News",
      "description": "Nicolas Acevedo represents Chile, holds a 6.663 DUPR doubles rating and won PPA 500 mixed doubles gold with Isabella Dunlap in 2026."
    },
    "vi": {
      "title": "Nicolas Acevedo - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Nicolas Acevedo đại diện cho Chile, có điểm DUPR đôi 6.663 và giành huy chương vàng đôi nam nữ PPA 500 cùng Isabella Dunlap năm 2026."
    }
  },
  "bio": {
    "en": [
      "Nicolas Acevedo, known as \"Nico\", is a right-handed professional pickleball player who represents Chile and is based in Albuquerque, New Mexico. As of December 2, 2026, his DUPR doubles rating is 6.663.",
      "His breakout 2026 season brought three men's doubles finals: the Veolia Arizona Open with Yuta Funemizu, the Veolia Chicago Cup with Jaume Martinez Vich and the PPA 500 during the PPA Finals weekend with Clayton Powell. In Arizona, he and Funemizu beat top seeds Ben Johns and Federico Staksrud on the way to the final. At the PPA 500, he also won mixed doubles gold with Isabella Dunlap.",
      "Originally from Concepcion, Chile, Acevedo moved to the United States to play Division I tennis at Wichita State University, then completed his college career at Florida Atlantic University. After graduation, he coached tennis while playing pickleball part-time. Pickleball is now his full-time focus. Drafted by the Miami Pickleball Club in 2026 and traded that year, he finished the MLP season with the Texas Ranchers, partnering Eric Oncins in men's doubles."
    ],
    "vi": [
      "Nicolas Acevedo, còn được gọi là \"Nico\", là tay vợt pickleball chuyên nghiệp thuận tay phải, đại diện cho Chile và hiện sinh sống tại Albuquerque, New Mexico. Tính đến ngày 2 tháng 12 năm 2026, điểm DUPR đôi của anh là 6.663.",
      "Năm 2026 là mùa giải đột phá của Acevedo với 3 trận chung kết đôi nam: Veolia Arizona Open cùng Yuta Funemizu, Veolia Chicago Cup cùng Jaume Martinez Vich và PPA 500 cùng Clayton Powell vào cuối tuần diễn ra PPA Finals. Trên đường vào chung kết ở Arizona, anh và Funemizu đánh bại cặp hạt giống hàng đầu Ben Johns và Federico Staksrud. Tại PPA 500, anh còn giành huy chương vàng đôi nam nữ cùng Isabella Dunlap.",
      "Đến từ Concepcion, Chile, Acevedo chuyển đến Hoa Kỳ để chơi quần vợt đại học Division I tại Wichita State University, rồi hoàn tất sự nghiệp thi đấu đại học tại Florida Atlantic University. Sau khi tốt nghiệp, anh huấn luyện quần vợt và chơi pickleball bán thời gian. Hiện anh theo đuổi pickleball toàn thời gian. Được Miami Pickleball Club tuyển chọn trong năm 2026 rồi chuyển nhượng cùng năm, anh khép lại mùa giải MLP cùng Texas Ranchers, đánh cặp với Eric Oncins ở nội dung đôi nam."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "PPA 500 mixed doubles gold",
        "vi": "Huy chương vàng đôi nam nữ PPA 500"
      },
      "detail": {
        "en": "Won mixed doubles gold with Isabella Dunlap at the PPA 500 during the PPA Finals weekend in San Clemente, defeating Layne Sleeth and Tyler Loong in the final.",
        "vi": "Giành huy chương vàng đôi nam nữ cùng Isabella Dunlap tại PPA 500 vào cuối tuần diễn ra PPA Finals ở San Clemente, đánh bại Layne Sleeth và Tyler Loong trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Veolia Arizona Open men's doubles final",
        "vi": "Chung kết đôi nam Veolia Arizona Open"
      },
      "detail": {
        "en": "Reached the men's doubles final with Yuta Funemizu after beating top seeds Ben Johns and Federico Staksrud on the way. They finished runner-up to Christian Alshon and Andrei Daescu.",
        "vi": "Vào chung kết đôi nam cùng Yuta Funemizu sau hành trình có chiến thắng trước cặp hạt giống hàng đầu Ben Johns và Federico Staksrud. Họ giành ngôi á quân sau khi thua Christian Alshon và Andrei Daescu trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Veolia Chicago Cup men's doubles final",
        "vi": "Chung kết đôi nam Veolia Chicago Cup"
      },
      "detail": {
        "en": "Reached the men's doubles final with Jaume Martinez Vich, finishing runner-up to Federico Staksrud and Hayden Patriquin.",
        "vi": "Vào chung kết đôi nam cùng Jaume Martinez Vich và giành ngôi á quân sau khi thua Federico Staksrud và Hayden Patriquin."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA 500 men's doubles silver",
        "vi": "Huy chương bạc đôi nam PPA 500"
      },
      "detail": {
        "en": "Won men's doubles silver with Clayton Powell at the PPA 500 during the PPA Finals weekend, losing the final to Tama Shimabukuro and Yuta Funemizu.",
        "vi": "Giành huy chương bạc đôi nam cùng Clayton Powell tại PPA 500 vào cuối tuần diễn ra PPA Finals, sau khi thua Tama Shimabukuro và Yuta Funemizu trong trận chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MLP Nations Cup runner-up",
        "vi": "Á quân MLP Nations Cup"
      },
      "detail": {
        "en": "Played for Team Latin America at the first MLP Nations Cup in Farmers Branch, Texas, where the team lost the final 3-0 to Team USA.",
        "vi": "Thi đấu cho Team Latin America tại kỳ MLP Nations Cup đầu tiên ở Farmers Branch, Texas; đội thua Team USA với tỷ số 3-0 trong trận chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Nicolas Acevedo from?",
        "a": "Nicolas Acevedo is from Concepcion, Chile, and represents Chile in competition."
      },
      {
        "q": "What is Nicolas Acevedo's DUPR doubles rating?",
        "a": "His DUPR doubles rating is 6.663 as of December 2, 2026."
      },
      {
        "q": "How many PPA Tour finals has Nicolas Acevedo reached?",
        "a": "He reached three men's doubles finals in 2026: the PPA 500 during the PPA Finals weekend, the Veolia Arizona Open and the Veolia Chicago Cup. He also won PPA 500 mixed doubles gold with Isabella Dunlap."
      },
      {
        "q": "Who did Acevedo partner with in his two fall 2026 PPA men's doubles finals?",
        "a": "He partnered Yuta Funemizu at the Veolia Arizona Open and Jaume Martinez Vich at the Veolia Chicago Cup."
      },
      {
        "q": "Which MLP teams has Nicolas Acevedo played for?",
        "a": "He was drafted by the Miami Pickleball Club on February 27, 2026, then traded to the Texas Ranchers on June 2, 2026."
      }
    ],
    "vi": [
      {
        "q": "Nicolas Acevedo đến từ đâu?",
        "a": "Nicolas Acevedo đến từ Concepcion, Chile, và đại diện cho Chile khi thi đấu."
      },
      {
        "q": "Điểm DUPR đôi của Nicolas Acevedo là bao nhiêu?",
        "a": "Tính đến ngày 2 tháng 12 năm 2026, điểm DUPR đôi của anh là 6.663."
      },
      {
        "q": "Nicolas Acevedo đã vào bao nhiêu trận chung kết PPA Tour?",
        "a": "Anh vào 3 trận chung kết đôi nam trong năm 2026: PPA 500 vào cuối tuần diễn ra PPA Finals, Veolia Arizona Open và Veolia Chicago Cup. Anh cũng giành huy chương vàng đôi nam nữ PPA 500 cùng Isabella Dunlap."
      },
      {
        "q": "Acevedo đánh cặp với ai trong hai trận chung kết đôi nam PPA vào mùa thu năm 2026?",
        "a": "Anh đánh cặp với Yuta Funemizu tại Veolia Arizona Open và Jaume Martinez Vich tại Veolia Chicago Cup."
      },
      {
        "q": "Nicolas Acevedo đã thi đấu cho những đội MLP nào?",
        "a": "Anh được Miami Pickleball Club tuyển chọn vào ngày 27 tháng 2 năm 2026, rồi được chuyển nhượng sang Texas Ranchers vào ngày 2 tháng 6 năm 2026."
      }
    ]
  },
  "newsSlugToken": "nicolas-acevedo",
  "newsTitleToken": "Nicolas Acevedo"
};

export const LUC_PHAM: PlayerProfile = {
  "slug": "luc-pham",
  "name": "Luc Pham",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / PPA Tour Asia / MLP",
  "wprRank": 33,
  "wprPoints": "2,073",
  "wprAsOf": {
    "en": "November 25, 2026",
    "vi": "Ngày 25 tháng 11 năm 2026"
  },
  "dupr": {
    "singles": "5.973",
    "doubles": "5.880",
    "note": {
      "en": "DUPR singles rating from the dupr.com rankings and doubles rating shown on the player's official pickleball.com profile, read Dec 2, 2026.",
      "vi": "Điểm DUPR đơn theo bảng xếp hạng dupr.com và điểm đôi hiển thị trên hồ sơ chính thức của vận động viên tại pickleball.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2025,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Los Angeles, California",
    "vi": "Los Angeles, California"
  },
  "heroImage": "/images/players/luc-pham-hero.webp",
  "heroImage768": "/images/players/luc-pham-hero-768.webp",
  "heroAlt": {
    "en": "A head-and-shoulders portrait of Luc Pham alone.",
    "vi": "Ảnh chân dung Luc Pham một mình với khuôn hình từ đầu đến vai."
  },
  "meta": {
    "en": {
      "title": "Luc Pham - Profile, Rankings, Titles and News",
      "description": "Luc Pham represents the United States and won mixed doubles gold at the Leapmotor Singapore Open with Jaeda Minniefield in July 2026."
    },
    "vi": {
      "title": "Luc Pham - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Luc Pham đại diện Hoa Kỳ và giành huy chương vàng đôi nam nữ tại Leapmotor Singapore Open cùng Jaeda Minniefield vào tháng 7 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Luc Pham is a professional pickleball player who represents the United States and lives in Los Angeles, California. The November 25, 2026 World Pickleball Rankings (WPR) snapshot places him No. 33 among men with 2,073 points. His DUPR ratings are 5.973 in singles and 5.880 in doubles.",
      "Pham turned professional in 2025 and signed with the PPA Tour late that year after reaching the Rate Vegas Cup men's doubles quarterfinals with Will MacKinnon in October 2025. His only pro title came in July 2026, when he and Jaeda Minniefield won mixed doubles gold at the Leapmotor Singapore Open, a PPA Tour Asia 500 event, in their first tournament together. He added men's singles silver at the MB Ho Chi Minh City Open in August 2026 after beating Hong Kit Wong in the semifinal, then upset top seed Christopher Haworth at the Rate Las Vegas Open in October 2026. At the Opendoor Pickleball World Championships, he beat No. 10 seed Zane Ford in the round of 32 before losing to Roscoe Bellamy in the round of 16.",
      "A Vietnamese-American originally from Vietnam, Pham plays right-handed. He graduated from the University of Southern California in May 2025 with a degree in human biology. He heads into the next stage of his career with 1 pro title from 2 finals."
    ],
    "vi": [
      "Luc Pham là tay vợt pickleball chuyên nghiệp đại diện Hoa Kỳ và sống tại Los Angeles, California. Dữ liệu World Pickleball Rankings (WPR) ngày 25 tháng 11 năm 2026 ghi nhận anh ở vị trí 33 trên bảng xếp hạng nam với 2,073 điểm. Điểm DUPR của anh là 5.973 ở nội dung đơn và 5.880 ở nội dung đôi.",
      "Pham chuyển sang thi đấu chuyên nghiệp năm 2025 và ký hợp đồng với PPA Tour vào cuối năm đó, sau khi vào tứ kết đôi nam tại Rate Vegas Cup cùng Will MacKinnon vào tháng 10 năm 2025. Danh hiệu chuyên nghiệp duy nhất của anh đến vào tháng 7 năm 2026, khi anh cùng Jaeda Minniefield giành huy chương vàng đôi nam nữ tại Leapmotor Singapore Open, một sự kiện PPA Tour Asia 500, ngay trong giải đầu tiên họ thi đấu cùng nhau. Anh giành thêm huy chương bạc đơn nam tại MB Ho Chi Minh City Open vào tháng 8 năm 2026 sau khi thắng Hong Kit Wong ở bán kết, rồi đánh bại hạt giống hàng đầu Christopher Haworth tại Rate Las Vegas Open vào tháng 10 năm 2026. Tại Opendoor Pickleball World Championships, anh thắng hạt giống số 10 Zane Ford ở vòng 32 tay vợt trước khi thua Roscoe Bellamy ở vòng 16 tay vợt.",
      "Là người Mỹ gốc Việt, vốn đến từ Việt Nam, Pham thi đấu thuận tay phải. Anh tốt nghiệp University of Southern California vào tháng 5 năm 2025 với bằng chuyên ngành sinh học người. Anh bước vào chặng tiếp theo của sự nghiệp với 1 danh hiệu chuyên nghiệp sau 2 lần vào chung kết."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Mixed doubles gold at the Leapmotor Singapore Open",
        "vi": "Huy chương vàng đôi nam nữ tại Leapmotor Singapore Open"
      },
      "detail": {
        "en": "On July 26, 2026, Pham claimed his first and only pro title alongside Jaeda Minniefield at this PPA Tour Asia 500 event, in their first tournament together. They beat Xiao Yi Wang-Beckvall and Robert Stirling 11-9, 7-11, 11-5 in the final.",
        "vi": "Ngày 26 tháng 7 năm 2026, Pham giành danh hiệu chuyên nghiệp đầu tiên và duy nhất cùng Jaeda Minniefield tại sự kiện PPA Tour Asia 500 này, ngay trong giải đầu tiên họ thi đấu cùng nhau. Họ thắng Xiao Yi Wang-Beckvall và Robert Stirling 11-9, 7-11, 11-5 ở chung kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Men's singles silver at the MB Ho Chi Minh City Open",
        "vi": "Huy chương bạc đơn nam tại MB Ho Chi Minh City Open"
      },
      "detail": {
        "en": "He earned silver on August 9, 2026, after beating Hong Kit Wong 5-11, 11-7, 11-9 in the semifinal. Adam Harvey won the final 11-4, 11-4.",
        "vi": "Anh giành huy chương bạc ngày 9 tháng 8 năm 2026 sau khi thắng Hong Kit Wong 5-11, 11-7, 11-9 ở bán kết. Adam Harvey thắng trận chung kết với tỷ số 11-4, 11-4."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Men's singles quarterfinals at the Rate Las Vegas Open",
        "vi": "Tứ kết đơn nam tại Rate Las Vegas Open"
      },
      "detail": {
        "en": "On October 1, 2026, he upset No. 1 seed Christopher Haworth 4-11, 11-7, 11-8 in the round of 16 to reach the quarterfinals.",
        "vi": "Ngày 1 tháng 10 năm 2026, anh thắng hạt giống số 1 Christopher Haworth 4-11, 11-7, 11-8 ở vòng 16 tay vợt để vào tứ kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Singles and doubles round of 16 at the Opendoor Pickleball World Championships",
        "vi": "Vòng 16 ở nội dung đơn nam và đôi nam tại Opendoor Pickleball World Championships"
      },
      "detail": {
        "en": "He beat No. 10 seed Zane Ford 11-1, 11-3 in the men's singles round of 32 before losing to Roscoe Bellamy in the round of 16. He also reached the men's doubles round of 16 with Rafa Hewett.",
        "vi": "Anh thắng hạt giống số 10 Zane Ford 11-1, 11-3 ở vòng 32 tay vợt đơn nam trước khi thua Roscoe Bellamy ở vòng 16 tay vợt. Anh cũng cùng Rafa Hewett vào vòng 16 cặp ở nội dung đôi nam."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Men's doubles quarterfinals at the Rate Vegas Cup",
        "vi": "Tứ kết đôi nam tại Rate Vegas Cup"
      },
      "detail": {
        "en": "He reached the quarterfinals with Will MacKinnon in October 2025 and signed with the PPA Tour late that year.",
        "vi": "Anh vào tứ kết cùng Will MacKinnon vào tháng 10 năm 2025 và ký hợp đồng với PPA Tour vào cuối năm đó."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "How many pro titles has Luc Pham won?",
        "a": "He has won 1 pro title: mixed doubles gold at the Leapmotor Singapore Open in July 2026, a PPA Tour Asia 500 event, with Jaeda Minniefield. It was their first event together, and his career finals record is 1-1."
      },
      {
        "q": "Which MLP team drafted Luc Pham in 2026?",
        "a": "The Bay Area Breakers selected him with pick 49 in the 2026 MLP Draft on February 27, 2026. He was traded to Miami Pickleball Club on June 23, 2026 and waived the same day."
      },
      {
        "q": "What is Luc Pham's DUPR singles rating?",
        "a": "His DUPR singles rating is 5.973, placing him No. 47 on the DUPR men's singles top rankings table."
      },
      {
        "q": "Where does Luc Pham live and which hand does he play with?",
        "a": "He lives in Los Angeles, California, and plays right-handed."
      },
      {
        "q": "What was Luc Pham's best result at the 2026 Opendoor Pickleball World Championships?",
        "a": "He reached the men's singles round of 16, beating No. 10 seed Zane Ford 11-1, 11-3 in the round of 32 before losing to Roscoe Bellamy. He also reached the men's doubles round of 16 with Rafa Hewett."
      }
    ],
    "vi": [
      {
        "q": "Luc Pham đã giành bao nhiêu danh hiệu chuyên nghiệp?",
        "a": "Anh đã giành 1 danh hiệu chuyên nghiệp: huy chương vàng đôi nam nữ tại Leapmotor Singapore Open vào tháng 7 năm 2026, một sự kiện PPA Tour Asia 500, cùng Jaeda Minniefield. Đây là giải đầu tiên họ thi đấu cùng nhau, và thành tích chung kết trong sự nghiệp của anh là 1-1."
      },
      {
        "q": "Đội MLP nào đã chọn Luc Pham trong kỳ tuyển chọn năm 2026?",
        "a": "Bay Area Breakers chọn anh ở lượt 49 tại 2026 MLP Draft ngày 27 tháng 2 năm 2026. Anh được trao đổi sang Miami Pickleball Club vào ngày 23 tháng 6 năm 2026 rồi bị loại khỏi danh sách đội trong cùng ngày."
      },
      {
        "q": "Điểm DUPR nội dung đơn của Luc Pham là bao nhiêu?",
        "a": "Điểm DUPR nội dung đơn của anh là 5.973, đưa anh lên vị trí 47 trên bảng xếp hạng đơn nam hàng đầu của DUPR."
      },
      {
        "q": "Luc Pham sống ở đâu và thi đấu thuận tay nào?",
        "a": "Anh sống tại Los Angeles, California và thi đấu thuận tay phải."
      },
      {
        "q": "Thành tích tốt nhất của Luc Pham tại Opendoor Pickleball World Championships năm 2026 là gì?",
        "a": "Anh vào vòng 16 tay vợt đơn nam, thắng hạt giống số 10 Zane Ford 11-1, 11-3 ở vòng 32 tay vợt trước khi thua Roscoe Bellamy. Anh cũng cùng Rafa Hewett vào vòng 16 cặp ở nội dung đôi nam."
      }
    ]
  },
  "newsSlugToken": "luc-pham",
  "newsTitleToken": "Luc Pham"
};

export const GENIE_BOUCHARD: PlayerProfile = {
  "slug": "genie-bouchard",
  "name": "Genie Bouchard",
  "hasVi": true,
  "country": {
    "en": "Canada",
    "vi": "Canada"
  },
  "countryCode": "ca",
  "tourLabel": "PPA Tour",
  "dupr": {
    "singles": "5.541",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Tennis career high",
        "vi": "Hạng quần vợt cao nhất sự nghiệp"
      },
      "value": {
        "en": "WTA No. 5",
        "vi": "Số 5 WTA"
      },
      "sub": {
        "en": "2014 Wimbledon finalist before switching to pickleball",
        "vi": "Vào chung kết Wimbledon 2014 trước khi chuyển sang pickleball"
      }
    }
  ],
  "turnedPro": 2024,
  "heightCm": 178,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Miami, Florida",
    "vi": "Miami, Florida"
  },
  "born": {
    "en": "February 25, 1994, Montreal, Canada",
    "vi": "Ngày 25 tháng 2 năm 1994, Montreal, Canada"
  },
  "birthDateISO": "1994-02-25",
  "heroImage": "/images/players/genie-bouchard-hero.webp",
  "heroImage768": "/images/players/genie-bouchard-hero-768.webp",
  "heroAlt": {
    "en": "Genie Bouchard appears alone in frame mid-rally at a PPA event, wearing an all-white kit with her paddle behind her back.",
    "vi": "Genie Bouchard xuất hiện một mình trong khung hình giữa một pha bóng tại sự kiện PPA, mặc trang phục toàn trắng với vợt ở sau lưng."
  },
  "meta": {
    "en": {
      "title": "Genie Bouchard - Profile, Rankings, Titles and News",
      "description": "Genie Bouchard represents Canada on the PPA Tour and earned silver in two women's singles finals in 2025."
    },
    "vi": {
      "title": "Genie Bouchard - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Genie Bouchard đại diện Canada trên PPA Tour và giành huy chương bạc ở hai trận chung kết đơn nữ năm 2025."
    }
  },
  "bio": {
    "en": [
      "Eugenie Bouchard, known as Genie Bouchard, represents Canada on the PPA Tour. As of December 2, 2026, she has a DUPR singles rating of 5.541 and is No. 17 on the DUPR North America continental women's singles table.",
      "Her move to full-time pickleball for the 2024 season was announced on September 7, 2023. She went winless at her Hyundai Masters debut in January 2024 before recording her first professional pickleball wins at the North Carolina Cup in April 2024, where she reached the singles quarterfinals. Her first PPA Tour women's singles final came at the Sacramento Vintage Open in September 2025, where she lost to Kate Fahey. At the Rate Vegas Cup in October 2025, she beat Catherine Parenteau and Kate Fahey before losing her second final to Anna Leigh Waters. Both runs ended in silver, and she has not yet won a PPA title.",
      "Born on February 25, 1994, in Montreal, Bouchard lives in Miami, Florida. She is 178 cm tall and plays right-handed. In tennis, she reached the 2014 Wimbledon women's singles final and a career-high WTA singles ranking of No. 5. A first PPA title would mark the next step beyond her pickleball singles silver medals."
    ],
    "vi": [
      "Eugenie Bouchard, thường được biết đến với tên Genie Bouchard, đại diện Canada thi đấu trên PPA Tour. Tính đến ngày 2 tháng 12 năm 2026, cô có điểm DUPR đơn 5.541 và đứng thứ 17 trên bảng đơn nữ khu vực Bắc Mỹ của DUPR.",
      "Việc cô chuyển sang thi đấu pickleball toàn thời gian từ mùa giải 2024 được công bố ngày 7 tháng 9 năm 2023. Sau khi không thắng trận nào ở lần ra mắt tại Hyundai Masters vào tháng 1 năm 2024, cô có những chiến thắng pickleball chuyên nghiệp đầu tiên tại North Carolina Cup vào tháng 4 năm 2024 và vào tứ kết đơn nữ. Trận chung kết đơn nữ PPA Tour đầu tiên của cô diễn ra tại Sacramento Vintage Open vào tháng 9 năm 2025, nơi cô thua Kate Fahey. Tại Rate Vegas Cup vào tháng 10 năm 2025, cô vượt qua Catherine Parenteau và Kate Fahey trước khi thua Anna Leigh Waters trong trận chung kết thứ hai. Cô giành huy chương bạc ở cả hai giải và chưa có danh hiệu PPA nào.",
      "Sinh ngày 25 tháng 2 năm 1994 tại Montreal, Bouchard hiện sống ở Miami, Florida. Cô cao 178 cm và thuận tay phải. Trong quần vợt, cô vào chung kết đơn nữ Wimbledon năm 2014 và đạt thứ hạng đơn WTA cao nhất sự nghiệp là hạng 5. Giành danh hiệu PPA đầu tiên sẽ là bước tiến tiếp theo sau những tấm huy chương bạc đơn nữ pickleball."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Rate Vegas Cup - women's singles silver",
        "vi": "Rate Vegas Cup - huy chương bạc đơn nữ"
      },
      "detail": {
        "en": "Reached her second PPA Tour women's singles final on October 26, 2025, after beating Catherine Parenteau and Kate Fahey, then lost to Anna Leigh Waters 11-5, 11-5.",
        "vi": "Vào ngày 26 tháng 10 năm 2025, cô vào chung kết đơn nữ PPA Tour lần thứ hai sau khi thắng Catherine Parenteau và Kate Fahey, rồi thua Anna Leigh Waters 11-5, 11-5."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Sacramento Vintage Open - women's singles silver",
        "vi": "Sacramento Vintage Open - huy chương bạc đơn nữ"
      },
      "detail": {
        "en": "Reached her first PPA Tour women's singles final in September 2025, beating Lea Jansen in the semifinal before losing to Kate Fahey.",
        "vi": "Vào tháng 9 năm 2025, cô lần đầu vào chung kết đơn nữ PPA Tour sau khi thắng Lea Jansen ở bán kết, rồi thua Kate Fahey."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "PPA women's singles semifinal in Las Vegas",
        "vi": "Bán kết đơn nữ PPA tại Las Vegas"
      },
      "detail": {
        "en": "Reached a women's singles semifinal in Las Vegas in October 2024, her career-best PPA result until 2025.",
        "vi": "Cô vào bán kết đơn nữ tại Las Vegas vào tháng 10 năm 2024, thành tích PPA tốt nhất trong sự nghiệp của cô cho đến năm 2025."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "North Carolina Cup - first professional wins",
        "vi": "North Carolina Cup - những chiến thắng chuyên nghiệp đầu tiên"
      },
      "detail": {
        "en": "Recorded her first professional pickleball wins in April 2024, including a women's singles victory over Lauren Stratman, and reached the singles quarterfinals.",
        "vi": "Cô có những chiến thắng pickleball chuyên nghiệp đầu tiên vào tháng 4 năm 2024, trong đó có trận thắng đơn nữ trước Lauren Stratman, và vào tứ kết đơn nữ."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "When did Genie Bouchard turn pro in pickleball?",
        "a": "She turned to full-time pickleball for the 2024 PPA Tour season, a move announced on September 7, 2023. This was separate from her earlier tennis career."
      },
      {
        "q": "What is Genie Bouchard's best PPA Tour result?",
        "a": "She reached two women's singles finals in 2025, at the Sacramento Vintage Open and the Rate Vegas Cup, earning silver at both. She has not yet won a PPA title."
      },
      {
        "q": "When did Genie Bouchard get her first pro pickleball win?",
        "a": "Her first professional pickleball wins came at the North Carolina Cup in April 2024, including a women's singles victory over Lauren Stratman. They followed a winless debut at the Hyundai Masters in January 2024."
      },
      {
        "q": "What is Genie Bouchard's DUPR singles rating?",
        "a": "Her DUPR singles rating is 5.541, and she is No. 17 on the DUPR North America continental women's singles table as checked on December 2, 2026."
      },
      {
        "q": "What was Genie Bouchard's best tennis achievement?",
        "a": "She reached the 2014 Wimbledon women's singles final and a career-high WTA singles ranking of No. 5 in October 2014."
      }
    ],
    "vi": [
      {
        "q": "Genie Bouchard chuyển sang thi đấu pickleball chuyên nghiệp khi nào?",
        "a": "Cô chuyển sang thi đấu pickleball toàn thời gian từ mùa giải PPA Tour 2024, theo thông báo ngày 7 tháng 9 năm 2023. Mốc này tách biệt với sự nghiệp quần vợt trước đó của cô."
      },
      {
        "q": "Thành tích tốt nhất của Genie Bouchard trên PPA Tour là gì?",
        "a": "Cô vào hai trận chung kết đơn nữ năm 2025, tại Sacramento Vintage Open và Rate Vegas Cup, và đều giành huy chương bạc. Cô chưa giành danh hiệu PPA nào."
      },
      {
        "q": "Genie Bouchard có chiến thắng pickleball chuyên nghiệp đầu tiên khi nào?",
        "a": "Cô có những chiến thắng pickleball chuyên nghiệp đầu tiên tại North Carolina Cup vào tháng 4 năm 2024, trong đó có trận thắng đơn nữ trước Lauren Stratman. Trước đó, cô không thắng trận nào khi ra mắt tại Hyundai Masters vào tháng 1 năm 2024."
      },
      {
        "q": "Điểm DUPR đơn của Genie Bouchard là bao nhiêu?",
        "a": "Theo dữ liệu tra cứu ngày 2 tháng 12 năm 2026, cô có điểm DUPR đơn 5.541 và đứng thứ 17 trên bảng đơn nữ khu vực Bắc Mỹ của DUPR."
      },
      {
        "q": "Thành tích quần vợt nổi bật nhất của Genie Bouchard là gì?",
        "a": "Cô vào chung kết đơn nữ Wimbledon năm 2014 và đạt hạng 5 đơn nữ WTA vào tháng 10 năm 2014, thứ hạng cao nhất trong sự nghiệp quần vợt của cô."
      }
    ]
  },
  "newsSlugToken": "genie-bouchard",
  "newsTitleToken": "Genie Bouchard"
};

export const ISABELLA_DUNLAP: PlayerProfile = {
  "slug": "isabella-dunlap",
  "name": "Isabella Dunlap",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "singles": "5.624",
    "doubles": "5.796",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2026,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Oklahoma City, Oklahoma",
    "vi": "Oklahoma City, Oklahoma"
  },
  "heroImage": "/images/players/isabella-dunlap-hero.webp",
  "heroImage768": "/images/players/isabella-dunlap-hero-768.webp",
  "heroAlt": {
    "en": "Isabella Dunlap, alone in a pink long-sleeve dress, hits a two-handed backhand.",
    "vi": "Isabella Dunlap một mình thực hiện cú trái tay bằng hai tay trong chiếc váy dài tay màu hồng."
  },
  "meta": {
    "en": {
      "title": "Isabella Dunlap - Profile, Rankings, Titles and News",
      "description": "Isabella Dunlap represents the United States and won her first PPA Tour title in mixed doubles with Nicolas Acevedo at the PPA 500 in May 2026."
    },
    "vi": {
      "title": "Isabella Dunlap - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Isabella Dunlap đại diện Hoa Kỳ và giành danh hiệu PPA Tour đầu tiên ở nội dung đôi nam nữ cùng Nicolas Acevedo tại PPA 500 vào tháng 5 năm 2026."
    }
  },
  "bio": {
    "en": [
      "Isabella Dunlap is a right-handed professional pickleball player who represents the United States and is based in Oklahoma City, Oklahoma. As recorded on December 2, 2026, her DUPR ratings are 5.624 in singles and 5.796 in doubles. She stands at No. 14 in singles and No. 33 in doubles on the DUPR North America continental women's tables.",
      "Dunlap won her first PPA Challenger title in women's singles at the Rock City Rally PPA Challenger in October 2025. She turned pro in 2026 and claimed her first PPA Tour title that May, winning mixed doubles with Nicolas Acevedo at the PPA 500 held alongside the PPA Finals in San Clemente. The pair later reached the mixed doubles semifinal at the Rate Las Vegas Open. At the Proton Daytona Beach Open in November 2026, Dunlap and Will Howells lost to Ben Johns and Anna Leigh Waters in the mixed doubles round of 16.",
      "Her sporting background includes collegiate tennis at Iowa State University. In MLP, the Miami Pickleball Club acquired her from the Carolina Hogs on March 14, 2026. She moves into the next stage of her career with PPA Tour and PPA Challenger titles on her record, alongside MLP experience with Miami."
    ],
    "vi": [
      "Isabella Dunlap là tay vợt pickleball chuyên nghiệp thuận tay phải, đại diện Hoa Kỳ và sinh sống tại Oklahoma City, Oklahoma. Theo dữ liệu ghi nhận ngày 2 tháng 12 năm 2026, cô có điểm DUPR đơn 5.624 và điểm đôi 5.796. Trên các bảng xếp hạng nữ khu vực Bắc Mỹ của DUPR, cô đứng thứ 14 ở nội dung đơn và thứ 33 ở nội dung đôi.",
      "Dunlap giành danh hiệu PPA Challenger đầu tiên ở nội dung đơn nữ tại Rock City Rally PPA Challenger vào tháng 10 năm 2025. Cô chuyển sang thi đấu chuyên nghiệp năm 2026 và giành danh hiệu PPA Tour đầu tiên vào tháng 5 cùng năm, vô địch đôi nam nữ với Nicolas Acevedo tại PPA 500 diễn ra cùng thời điểm với PPA Finals ở San Clemente. Sau đó, cặp đôi vào bán kết đôi nam nữ tại Rate Las Vegas Open. Tại Proton Daytona Beach Open vào tháng 11 năm 2026, Dunlap và Will Howells thua Ben Johns và Anna Leigh Waters ở vòng 1/8 nội dung đôi nam nữ.",
      "Nền tảng thể thao của Dunlap bao gồm thời gian thi đấu quần vợt đại học tại Iowa State University. Ở MLP, Miami Pickleball Club đã chiêu mộ cô từ Carolina Hogs vào ngày 14 tháng 3 năm 2026. Bước sang chặng tiếp theo của sự nghiệp, cô đã có các danh hiệu PPA Tour và PPA Challenger cùng kinh nghiệm thi đấu MLP với Miami."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "PPA 500 mixed doubles champion",
        "vi": "Vô địch đôi nam nữ tại PPA 500"
      },
      "detail": {
        "en": "Won her first PPA Tour title with Nicolas Acevedo in San Clemente in May 2026, at the PPA 500 held alongside the PPA Finals.",
        "vi": "Giành danh hiệu PPA Tour đầu tiên cùng Nicolas Acevedo tại San Clemente vào tháng 5 năm 2026, ở PPA 500 diễn ra cùng thời điểm với PPA Finals."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Rock City Rally PPA Challenger women's singles champion",
        "vi": "Vô địch đơn nữ tại Rock City Rally PPA Challenger"
      },
      "detail": {
        "en": "Claimed her first PPA Challenger title in Little Rock, Arkansas, beating Zoey Weil 11-8, 9-11, 11-3 in the women's singles final in October 2025.",
        "vi": "Giành danh hiệu PPA Challenger đầu tiên tại Little Rock, Arkansas, sau khi thắng Zoey Weil 11-8, 9-11, 11-3 trong trận chung kết đơn nữ vào tháng 10 năm 2025."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Macon PPA Challenger women's doubles champion",
        "vi": "Vô địch đôi nữ tại Macon PPA Challenger"
      },
      "detail": {
        "en": "Won women's doubles gold with Lina Padegimaite at the Macon PPA Challenger in Macon, Georgia, in July 2026.",
        "vi": "Giành HCV đôi nữ cùng Lina Padegimaite tại Macon PPA Challenger ở Macon, Georgia, vào tháng 7 năm 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Rate Las Vegas Open mixed doubles semifinalist",
        "vi": "Vào bán kết đôi nam nữ tại Rate Las Vegas Open"
      },
      "detail": {
        "en": "Reached the semifinal with Nicolas Acevedo, beating Eric Oncins and Catherine Parenteau 11-4, 11-5 in the quarterfinals before losing to Ben Johns and Anna Leigh Waters.",
        "vi": "Cùng Nicolas Acevedo vào bán kết sau khi thắng Eric Oncins và Catherine Parenteau 11-4, 11-5 ở tứ kết, rồi thua Ben Johns và Anna Leigh Waters."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Seattle PPA Challenger mixed doubles silver",
        "vi": "HCB đôi nam nữ tại Seattle PPA Challenger"
      },
      "detail": {
        "en": "Earned mixed doubles silver with James Delgado at the Seattle PPA Challenger in August 2026.",
        "vi": "Giành HCB đôi nam nữ cùng James Delgado tại Seattle PPA Challenger vào tháng 8 năm 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "When did Isabella Dunlap turn pro?",
        "a": "She turned pro in 2026, according to her PPA Tour athlete page."
      },
      {
        "q": "What was Isabella Dunlap's first PPA Tour title?",
        "a": "She won mixed doubles at the PPA 500 in San Clemente in May 2026 with Nicolas Acevedo."
      },
      {
        "q": "What are Isabella Dunlap's DUPR ratings?",
        "a": "Her DUPR ratings are 5.624 in singles and 5.796 in doubles on the DUPR North America continental tables, read on December 2, 2026."
      },
      {
        "q": "Which MLP team does Isabella Dunlap play for?",
        "a": "She plays for the Miami Pickleball Club, which acquired her from the Carolina Hogs in a March 2026 trade."
      },
      {
        "q": "Where is Isabella Dunlap based?",
        "a": "She is based in Oklahoma City, Oklahoma, according to her PPA Tour athlete page."
      }
    ],
    "vi": [
      {
        "q": "Isabella Dunlap chuyển sang thi đấu chuyên nghiệp khi nào?",
        "a": "Cô chuyển sang thi đấu chuyên nghiệp vào năm 2026, theo hồ sơ vận động viên của PPA Tour."
      },
      {
        "q": "Danh hiệu PPA Tour đầu tiên của Isabella Dunlap là gì?",
        "a": "Cô giành danh hiệu đôi nam nữ tại PPA 500 ở San Clemente vào tháng 5 năm 2026 cùng Nicolas Acevedo."
      },
      {
        "q": "Điểm DUPR của Isabella Dunlap là bao nhiêu?",
        "a": "Cô có điểm DUPR 5.624 ở nội dung đơn và 5.796 ở nội dung đôi trên các bảng xếp hạng châu lục Bắc Mỹ của DUPR, ghi nhận ngày 2 tháng 12 năm 2026."
      },
      {
        "q": "Isabella Dunlap thi đấu cho đội MLP nào?",
        "a": "Cô thi đấu cho Miami Pickleball Club sau khi được chuyển đến từ Carolina Hogs qua một vụ trao đổi vào tháng 3 năm 2026."
      },
      {
        "q": "Isabella Dunlap sinh sống ở đâu?",
        "a": "Cô sinh sống tại Oklahoma City, Oklahoma, theo hồ sơ vận động viên của PPA Tour."
      }
    ]
  },
  "newsSlugToken": "isabella-dunlap",
  "newsTitleToken": "Isabella Dunlap"
};

export const JOEY_WILD: PlayerProfile = {
  "slug": "joey-wild",
  "name": "Joey Wild",
  "hasVi": true,
  "country": {
    "en": "Australia",
    "vi": "Úc"
  },
  "countryCode": "au",
  "tourLabel": "PPA Tour / PPA Tour Australia / MLP",
  "dupr": {
    "note": {
      "en": "No current DUPR rating was available from the public dupr.com rankings as of Dec 2, 2026.",
      "vi": "Chưa có điểm DUPR hiện tại trên bảng xếp hạng công khai của dupr.com tính đến ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Australian national ranking",
        "vi": "Xếp hạng quốc gia Úc"
      },
      "value": {
        "en": "No. 1 men's doubles",
        "vi": "Số 1 đôi nam"
      },
      "sub": {
        "en": "Pickleball Australia rankings (not a DUPR rating)",
        "vi": "Bảng xếp hạng Pickleball Australia (không phải điểm DUPR)"
      }
    }
  ],
  "heroImage": "/images/players/joey-wild-hero.webp",
  "heroImage768": "/images/players/joey-wild-hero-768.webp",
  "heroAlt": {
    "en": "Joey Wild volleys alone at the net on an outdoor blue court, wearing a navy Franklin shirt.",
    "vi": "Joey Wild mặc áo Franklin màu xanh lam đậm, một mình đánh vô lê sát lưới trên sân ngoài trời màu xanh dương."
  },
  "meta": {
    "en": {
      "title": "Joey Wild - Profile, Rankings, Titles and News",
      "description": "Joey Wild, whose full name is Joseph Wild, represents Australia and is on the California Black Bears roster for the 2026 MLP season."
    },
    "vi": {
      "title": "Joey Wild - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Joey Wild, tên đầy đủ là Joseph Wild, đại diện cho Australia và có tên trong đội hình California Black Bears ở mùa giải MLP 2026."
    }
  },
  "bio": {
    "en": [
      "Joseph Wild competes as Joey Wild and represents Australia. He leads Pickleball Australia's national men's doubles and mixed doubles rankings, which use its own points system rather than DUPR.",
      "The PPA Tour credits him with one career doubles title from his 2023 season. In 2025, he won PPA Tour Australia men's doubles gold with George Wall at the Tweed Heads Pickleball Cup, and mixed doubles gold with Danni-Elle Townsend at the New Zealand Pickleball Cup, Melbourne Pickleball Cup and QLD Pickleball Slam. At Tweed Heads in 2026, he won men's doubles gold with Mitchell Hargreaves and mixed doubles gold with Selina Turulja.",
      "Wild played soccer for more than 20 years before taking up pickleball in Austin, Texas, in 2020 while studying for a master's degree. He played early pickleball alongside Jared Paul and returned to Australia in 2023. His team career includes a place on the California Black Bears roster for the 2026 MLP season."
    ],
    "vi": [
      "Joseph Wild thi đấu với tên Joey Wild và đại diện cho Australia. Anh dẫn đầu bảng xếp hạng quốc gia của Pickleball Australia ở nội dung đôi nam và đôi nam nữ, theo hệ thống điểm riêng chứ không phải DUPR.",
      "Hồ sơ của PPA Tour ghi nhận một danh hiệu đôi trong sự nghiệp của Wild, thuộc mùa giải 2023. Tại PPA Tour Australia năm 2025, anh giành huy chương vàng đôi nam cùng George Wall ở Tweed Heads Pickleball Cup, đồng thời giành huy chương vàng đôi nam nữ cùng Danni-Elle Townsend ở New Zealand Pickleball Cup, Melbourne Pickleball Cup và QLD Pickleball Slam. Tại Tweed Heads năm 2026, anh giành huy chương vàng đôi nam cùng Mitchell Hargreaves và huy chương vàng đôi nam nữ cùng Selina Turulja.",
      "Wild từng chơi bóng đá hơn 20 năm trước khi bắt đầu chơi pickleball tại Austin, Texas, vào năm 2020 trong thời gian học thạc sĩ. Anh chơi pickleball cùng Jared Paul trong giai đoạn đầu và trở về Australia vào năm 2023. Ở nội dung thi đấu đồng đội, anh có tên trong đội hình California Black Bears ở mùa giải MLP 2026."
    ]
  },
  "titles": [
    {
      "year": 2023,
      "title": {
        "en": "PPA Tour - Doubles title",
        "vi": "PPA Tour - Danh hiệu đôi"
      },
      "detail": {
        "en": "The PPA Tour athlete page credits Wild with one career doubles title, recorded in his 2023 season.",
        "vi": "Hồ sơ vận động viên của PPA Tour ghi nhận Wild có một danh hiệu đôi trong sự nghiệp, thuộc mùa giải 2023."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Tweed Heads - Men's and mixed doubles gold",
        "vi": "Tweed Heads - Huy chương vàng đôi nam và đôi nam nữ"
      },
      "detail": {
        "en": "Won men's doubles gold with Mitchell Hargreaves and mixed doubles gold with Selina Turulja at this PPA Tour Australia stop.",
        "vi": "Giành huy chương vàng đôi nam cùng Mitchell Hargreaves và huy chương vàng đôi nam nữ cùng Selina Turulja tại chặng đấu thuộc PPA Tour Australia."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "New Zealand Pickleball Cup - Mixed doubles gold",
        "vi": "New Zealand Pickleball Cup - Huy chương vàng đôi nam nữ"
      },
      "detail": {
        "en": "Won mixed doubles gold with Danni-Elle Townsend in Auckland and men's doubles silver with Kim Eunggwon.",
        "vi": "Giành huy chương vàng đôi nam nữ cùng Danni-Elle Townsend tại Auckland và huy chương bạc đôi nam cùng Kim Eunggwon."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "QLD Pickleball Slam - Mixed doubles gold",
        "vi": "QLD Pickleball Slam - Huy chương vàng đôi nam nữ"
      },
      "detail": {
        "en": "Won mixed doubles gold with Danni-Elle Townsend, beating Roos van Reek and George Wall 11-5, 11-9 in the final; also reached the men's doubles final with George Wall.",
        "vi": "Giành huy chương vàng đôi nam nữ cùng Danni-Elle Townsend sau khi thắng Roos van Reek và George Wall 11-5, 11-9 ở chung kết; anh cũng vào chung kết đôi nam cùng George Wall."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Tweed Heads Pickleball Cup - Men's doubles gold",
        "vi": "Tweed Heads Pickleball Cup - Huy chương vàng đôi nam"
      },
      "detail": {
        "en": "Won men's doubles gold with George Wall on PPA Tour Australia.",
        "vi": "Giành huy chương vàng đôi nam cùng George Wall tại chặng đấu thuộc PPA Tour Australia."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Melbourne Pickleball Cup - Mixed doubles gold",
        "vi": "Melbourne Pickleball Cup - Huy chương vàng đôi nam nữ"
      },
      "detail": {
        "en": "Won mixed doubles gold with Danni-Elle Townsend, beating Nicola Schoeman and Mitchell Hargreaves 11-5, 11-7 in the final.",
        "vi": "Giành huy chương vàng đôi nam nữ cùng Danni-Elle Townsend sau khi thắng Nicola Schoeman và Mitchell Hargreaves 11-5, 11-7 ở chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Is Joey Wild the same player as Joseph Wild?",
        "a": "Yes. He competes as Joey Wild, while Joseph Wild is his full name and appears in Australian ranking records."
      },
      {
        "q": "How many PPA Tour titles has Joey Wild won?",
        "a": "His PPA Tour athlete page credits him with 1 career doubles title from the 2023 season. His PPA Tour Australia titles are separate from that count."
      },
      {
        "q": "Which MLP team does Joey Wild play for?",
        "a": "He is on the California Black Bears roster for the 2026 MLP season."
      },
      {
        "q": "Where did Joey Wild first play pickleball?",
        "a": "He first played in Austin, Texas, in 2020 while studying for a master's degree. He returned to Australia in 2023."
      },
      {
        "q": "What is Joey Wild's DUPR rating?",
        "a": "No DUPR rating is available in the current profile data. He leads Pickleball Australia's national men's doubles and mixed doubles rankings, which use a separate points system, not DUPR."
      }
    ],
    "vi": [
      {
        "q": "Joey Wild và Joseph Wild có phải là cùng một vận động viên không?",
        "a": "Có. Anh thi đấu với tên Joey Wild, còn Joseph Wild là tên đầy đủ được dùng trong hồ sơ xếp hạng của Australia."
      },
      {
        "q": "Joey Wild đã giành bao nhiêu danh hiệu PPA Tour?",
        "a": "Theo hồ sơ vận động viên của PPA Tour, anh có 1 danh hiệu đôi trong sự nghiệp, được ghi nhận ở mùa giải 2023. Các danh hiệu tại PPA Tour Australia được tính riêng."
      },
      {
        "q": "Joey Wild thi đấu cho đội MLP nào?",
        "a": "Anh có tên trong đội hình California Black Bears ở mùa giải MLP 2026."
      },
      {
        "q": "Joey Wild bắt đầu chơi pickleball ở đâu?",
        "a": "Anh bắt đầu chơi tại Austin, Texas, vào năm 2020 khi đang theo học thạc sĩ. Anh trở về Australia vào năm 2023."
      },
      {
        "q": "Chỉ số DUPR của Joey Wild là bao nhiêu?",
        "a": "Dữ liệu hiện có cho hồ sơ này không có chỉ số DUPR của anh. Anh dẫn đầu bảng xếp hạng quốc gia của Pickleball Australia ở nội dung đôi nam và đôi nam nữ, dựa trên hệ thống điểm riêng chứ không phải DUPR."
      }
    ]
  },
  "newsSlugToken": "joey-wild",
  "newsTitleToken": "Joey Wild"
};

export const CAILYN_CAMPBELL: PlayerProfile = {
  "slug": "cailyn-campbell",
  "name": "Cailyn Campbell",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "dupr": {
    "singles": "5.523",
    "doubles": "5.702",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "heroImage": "/images/players/cailyn-campbell-hero.webp",
  "heroImage768": "/images/players/cailyn-campbell-hero-768.webp",
  "heroAlt": {
    "en": "Cailyn Campbell is alone at the net in a navy dress and reflective sunglasses, winding up a two-handed backhand.",
    "vi": "Cailyn Campbell đứng một mình bên lưới, mặc váy xanh nước biển đậm và đeo kính râm phản quang, lấy đà cho cú đánh trái tay bằng hai tay."
  },
  "meta": {
    "en": {
      "title": "Cailyn Campbell - Profile, Rankings, Titles and News",
      "description": "Cailyn Campbell represents the United States, with DUPR ratings of 5.523 in singles and 5.702 in doubles."
    },
    "vi": {
      "title": "Cailyn Campbell - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Cailyn Campbell đại diện cho Hoa Kỳ, có điểm DUPR 5.523 ở nội dung đơn và 5.702 ở nội dung đôi."
    }
  },
  "bio": {
    "en": [
      "Cailyn Campbell is a professional pickleball player representing the United States. Her DUPR ratings are 5.523 in singles and 5.702 in doubles, according to the North America continental tables checked on December 2, 2026.",
      "In 2025, Campbell beat defending women's singles champion Mary Brascia at the Black Desert Resort Red Rock Open. She earned her first PPA Tour medal with women's doubles bronze alongside Tina Pisnik at the Fasenra Sacramento Open in April 2026, then added mixed doubles bronze with Blaine Hovenier at the PPA 500 in San Clemente in May 2026. Her Rate Las Vegas Open run later in 2026 took her to the women's singles semifinal, with wins over Isabella Dunlap and No. 4 seed Chao Yi Wang before a loss to Kiora Kunimoto.",
      "Campbell first picked up pickleball as a practice partner for her older brother, PPA Tour pro Cason Campbell. She plays for the SoCal Hard Eights in MLP and signed with Six Zero Pickleball in 2026. She uses the Six Zero Coral Pro Hybrid. The available information does not identify her next tournament."
    ],
    "vi": [
      "Cailyn Campbell là vận động viên pickleball chuyên nghiệp đại diện cho Hoa Kỳ. Điểm DUPR của cô là 5.523 ở nội dung đơn và 5.702 ở nội dung đôi, theo các bảng xếp hạng khu vực Bắc Mỹ được tra cứu ngày 2 tháng 12 năm 2026.",
      "Năm 2025, Campbell đánh bại Mary Brascia, đương kim vô địch đơn nữ, tại Black Desert Resort Red Rock Open. Cô giành huy chương đầu tiên trên PPA Tour với tấm đồng đôi nữ cùng Tina Pisnik tại Fasenra Sacramento Open vào tháng 4 năm 2026, rồi giành thêm huy chương đồng đôi nam nữ cùng Blaine Hovenier tại PPA 500 ở San Clemente vào tháng 5 năm 2026. Tại Rate Las Vegas Open diễn ra sau đó trong năm 2026, cô vào bán kết đơn nữ sau khi thắng Isabella Dunlap và hạt giống số 4 Chao Yi Wang, trước khi thua Kiora Kunimoto.",
      "Campbell bắt đầu chơi pickleball khi làm bạn tập cho anh trai Cason Campbell, cũng là vận động viên chuyên nghiệp trên PPA Tour. Cô thi đấu cho SoCal Hard Eights tại MLP và ký hợp đồng với Six Zero Pickleball vào năm 2026. Cô sử dụng vợt Six Zero Coral Pro Hybrid. Thông tin hiện có chưa nêu giải đấu tiếp theo của cô."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Rate Las Vegas Open women's singles semifinal",
        "vi": "Bán kết đơn nữ tại Rate Las Vegas Open"
      },
      "detail": {
        "en": "Beat Isabella Dunlap 11-6, 11-8 and No. 4 seed Chao Yi Wang 11-6, 11-3 before losing to Kiora Kunimoto in the semifinal.",
        "vi": "Đánh bại Isabella Dunlap 11-6, 11-8 và hạt giống số 4 Chao Yi Wang 11-6, 11-3 trước khi thua Kiora Kunimoto ở bán kết."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Fasenra Sacramento Open women's doubles bronze",
        "vi": "Huy chương đồng đôi nữ tại Fasenra Sacramento Open"
      },
      "detail": {
        "en": "Her first PPA Tour medal was women's doubles bronze with Tina Pisnik, decided when Catherine Parenteau and Meghan Dizon withdrew mid-match.",
        "vi": "Đây là huy chương đầu tiên của cô trên PPA Tour, tấm đồng đôi nữ cùng Tina Pisnik, được xác định khi Catherine Parenteau và Meghan Dizon rút lui giữa trận."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "PPA 500 mixed doubles bronze",
        "vi": "Huy chương đồng đôi nam nữ tại PPA 500"
      },
      "detail": {
        "en": "Won mixed doubles bronze with Blaine Hovenier in San Clemente, California, in May 2026, at the event held alongside the PPA Finals.",
        "vi": "Giành huy chương đồng đôi nam nữ cùng Blaine Hovenier tại San Clemente, California, vào tháng 5 năm 2026, ở giải đấu diễn ra song song với PPA Finals."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Win over Mary Brascia at the Black Desert Resort Red Rock Open",
        "vi": "Thắng Mary Brascia tại Black Desert Resort Red Rock Open"
      },
      "detail": {
        "en": "Beat the defending women's singles champion 13-11, 11-6 in the women's singles draw in Utah.",
        "vi": "Đánh bại đương kim vô địch đơn nữ với tỷ số 13-11, 11-6 ở nội dung đơn nữ tại Utah."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What was Cailyn Campbell's breakthrough result?",
        "a": "She reached the women's singles semifinal at the Rate Las Vegas Open in 2026 after beating Isabella Dunlap and No. 4 seed Chao Yi Wang, then lost to Kiora Kunimoto."
      },
      {
        "q": "What was Cailyn Campbell's first PPA Tour medal?",
        "a": "Her first PPA Tour medal was women's doubles bronze with Tina Pisnik at the Fasenra Sacramento Open in April 2026."
      },
      {
        "q": "Which MLP team does Cailyn Campbell play for?",
        "a": "She plays for the SoCal Hard Eights."
      },
      {
        "q": "What are Cailyn Campbell's DUPR ratings?",
        "a": "Her ratings were 5.523 in singles and 5.702 in doubles on the DUPR North America continental tables checked on December 2, 2026."
      },
      {
        "q": "Is Cailyn Campbell related to Cason Campbell?",
        "a": "Yes - she is his younger sister and first picked up pickleball as his practice partner."
      }
    ],
    "vi": [
      {
        "q": "Thành tích đột phá của Cailyn Campbell là gì?",
        "a": "Cô vào bán kết đơn nữ tại Rate Las Vegas Open năm 2026 sau khi thắng Isabella Dunlap và hạt giống số 4 Chao Yi Wang, rồi thua Kiora Kunimoto."
      },
      {
        "q": "Huy chương PPA Tour đầu tiên của Cailyn Campbell là gì?",
        "a": "Đó là huy chương đồng đôi nữ cùng Tina Pisnik tại Fasenra Sacramento Open vào tháng 4 năm 2026."
      },
      {
        "q": "Cailyn Campbell thi đấu cho đội MLP nào?",
        "a": "Cô thi đấu cho SoCal Hard Eights."
      },
      {
        "q": "Điểm DUPR của Cailyn Campbell là bao nhiêu?",
        "a": "Cô có điểm đơn 5.523 và điểm đôi 5.702 trên các bảng xếp hạng khu vực Bắc Mỹ của DUPR được tra cứu ngày 2 tháng 12 năm 2026."
      },
      {
        "q": "Cailyn Campbell có phải là người thân của Cason Campbell không?",
        "a": "Có - cô là em gái của Cason Campbell và bắt đầu chơi pickleball khi làm bạn tập cho anh."
      }
    ]
  },
  "newsSlugToken": "cailyn-campbell",
  "newsTitleToken": "Cailyn Campbell"
};

export const JULIAN_ARNOLD: PlayerProfile = {
  "slug": "julian-arnold",
  "name": "Julian Arnold",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "doubles": "6.080",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "MLP highlight",
        "vi": "Dấu ấn MLP"
      },
      "value": {
        "en": "Event champion and MVP, 2023",
        "vi": "Vô địch giải và giành danh hiệu vận động viên xuất sắc nhất, 2023"
      },
      "sub": {
        "en": "With the LA Mad Drops at MLP Mesa",
        "vi": "Cùng LA Mad Drops tại MLP Mesa"
      }
    }
  ],
  "turnedPro": 2022,
  "heightCm": 177,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Nashville, Tennessee",
    "vi": "Nashville, Tennessee"
  },
  "heroImage": "/images/players/julian-arnold-hero.webp",
  "heroImage768": "/images/players/julian-arnold-hero-768.webp",
  "heroAlt": {
    "en": "Julian Arnold appears alone in a backwards cap, lunging for a dink at the net with the ball on his paddle face.",
    "vi": "Julian Arnold xuất hiện một mình, đội ngược mũ lưỡi trai và vươn người thực hiện cú bỏ nhỏ ở lưới, với bóng trên mặt vợt."
  },
  "meta": {
    "en": {
      "title": "Julian Arnold - Profile, Rankings, Titles and News",
      "description": "Julian Arnold represents the United States, has a DUPR doubles rating of 6.080 and won MLP Mesa with the LA Mad Drops in February 2023."
    },
    "vi": {
      "title": "Julian Arnold - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Julian Arnold đại diện Hoa Kỳ, có điểm DUPR đôi 6.080 và vô địch MLP tại Mesa cùng LA Mad Drops vào tháng 2 năm 2023."
    }
  },
  "bio": {
    "en": [
      "Julian Arnold is a professional pickleball player who represents the United States and lives in Nashville, Tennessee. He plays right-handed, stands 177 cm tall and has a DUPR doubles rating of 6.080, recorded on December 2, 2026.",
      "Arnold started playing pickleball in April 2021 and turned pro in 2022, less than a year later. His results include three PPA Tour finals: men's singles at the PPA Peachtree Open and Margaritaville USA Pickleball National Championships in 2022, and men's doubles with Thomas Wilson at the Red Clay Hot Sauce Florida Open in 2023. He took silver at both singles events, finishing behind Ben Johns at the national championships. In February 2023, he won the Major League Pickleball event in Mesa with the LA Mad Drops and was named event MVP.",
      "Arnold grew up in San Luis Obispo, California, played NCAA Division 1 tennis at UCLA and taught tennis professionally for 9 years. His on-court signature is \"Andiamo!\", Italian for \"let's go\", which he shouts after big points. His men's doubles partnership with Hunter Johnson in later PPA Tour seasons provides another thread to follow beyond those early results."
    ],
    "vi": [
      "Julian Arnold là tay vợt pickleball chuyên nghiệp đại diện Hoa Kỳ và sống tại Nashville, Tennessee. Anh thuận tay phải, cao 177 cm và có điểm DUPR đôi 6.080, ghi nhận ngày 2 tháng 12 năm 2026.",
      "Arnold bắt đầu chơi pickleball vào tháng 4 năm 2021 và chuyển sang thi đấu chuyên nghiệp năm 2022, chưa đầy một năm sau đó. Anh có ba lần vào chung kết PPA Tour: đơn nam tại PPA Peachtree Open và Margaritaville USA Pickleball National Championships năm 2022, cùng đôi nam với Thomas Wilson tại Red Clay Hot Sauce Florida Open năm 2023. Anh giành huy chương bạc ở cả hai giải đơn nam, trong đó xếp sau Ben Johns tại giải vô địch quốc gia. Vào tháng 2 năm 2023, anh cùng LA Mad Drops vô địch sự kiện Major League Pickleball tại Mesa và được vinh danh là vận động viên xuất sắc nhất của sự kiện.",
      "Arnold lớn lên tại San Luis Obispo, California, thi đấu quần vợt ở hạng I NCAA cho UCLA và làm nghề dạy quần vợt trong 9 năm. Câu hô đặc trưng của anh trên sân là \"Andiamo!\", có nghĩa là \"tiến lên\" trong tiếng Ý; anh hô vang câu này sau những điểm số quan trọng. Việc anh đánh đôi nam cùng Hunter Johnson trong các mùa PPA Tour sau đó cũng là một khía cạnh đáng theo dõi bên cạnh những thành tích ban đầu ấy."
    ]
  },
  "titles": [
    {
      "year": 2023,
      "title": {
        "en": "Major League Pickleball - Mesa champion and MVP",
        "vi": "Major League Pickleball - Vô địch tại Mesa và giành danh hiệu vận động viên xuất sắc nhất"
      },
      "detail": {
        "en": "Won the February 2023 event in Mesa with the LA Mad Drops and was named event MVP.",
        "vi": "Cùng LA Mad Drops vô địch sự kiện tại Mesa vào tháng 2 năm 2023 và được vinh danh là vận động viên xuất sắc nhất của sự kiện."
      }
    },
    {
      "year": 2022,
      "title": {
        "en": "Margaritaville USA Pickleball National Championships - Men's singles silver",
        "vi": "Margaritaville USA Pickleball National Championships - Huy chương bạc đơn nam"
      },
      "detail": {
        "en": "Won men's singles silver behind Ben Johns at Indian Wells, California, in November 2022.",
        "vi": "Giành huy chương bạc đơn nam sau Ben Johns tại Indian Wells, California vào tháng 11 năm 2022."
      }
    },
    {
      "year": 2022,
      "title": {
        "en": "PPA Peachtree Open - Men's singles silver",
        "vi": "PPA Peachtree Open - Huy chương bạc đơn nam"
      },
      "detail": {
        "en": "Reached the men's singles final and earned silver at the PPA Peachtree Open.",
        "vi": "Vào chung kết đơn nam và giành huy chương bạc tại PPA Peachtree Open."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Red Clay Hot Sauce Florida Open - Men's doubles finalist",
        "vi": "Red Clay Hot Sauce Florida Open - Vào chung kết đôi nam"
      },
      "detail": {
        "en": "Reached the men's doubles final with Thomas Wilson on March 12, 2023, losing to Ben Johns and Collin Johns.",
        "vi": "Cùng Thomas Wilson vào chung kết đôi nam ngày 12 tháng 3 năm 2023 và thua Ben Johns cùng Collin Johns."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Takeya Showcase - Men's doubles bronze",
        "vi": "Takeya Showcase - Huy chương đồng đôi nam"
      },
      "detail": {
        "en": "Won men's doubles bronze with Thomas Wilson on August 6, 2023.",
        "vi": "Giành huy chương đồng đôi nam cùng Thomas Wilson ngày 6 tháng 8 năm 2023."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Why is Julian Arnold called \"Andiamo\"?",
        "a": "\"Andiamo\" is Italian for \"let's go\" and is his signature on-court catchphrase, shouted after big points."
      },
      {
        "q": "When did Julian Arnold turn pro?",
        "a": "He turned pro in 2022, less than a year after first playing pickleball in April 2021."
      },
      {
        "q": "What was Julian Arnold's biggest Major League Pickleball moment?",
        "a": "He won the February 2023 MLP event in Mesa with the LA Mad Drops and was named the event's MVP."
      },
      {
        "q": "How tall is Julian Arnold?",
        "a": "He is 5'10\" (177 cm) tall, according to his pickleball.com profile."
      },
      {
        "q": "What is Julian Arnold's DUPR doubles rating?",
        "a": "His DUPR doubles rating is 6.080 on the DUPR North America continental men's doubles table, as read on December 2, 2026."
      }
    ],
    "vi": [
      {
        "q": "Vì sao Julian Arnold được gọi là \"Andiamo\"?",
        "a": "\"Andiamo\" có nghĩa là \"tiến lên\" trong tiếng Ý và là câu hô đặc trưng của anh trên sân sau những điểm số quan trọng."
      },
      {
        "q": "Julian Arnold chuyển sang thi đấu chuyên nghiệp khi nào?",
        "a": "Anh chuyển sang thi đấu chuyên nghiệp năm 2022, chưa đầy một năm sau khi bắt đầu chơi pickleball vào tháng 4 năm 2021."
      },
      {
        "q": "Dấu mốc nổi bật nhất của Julian Arnold tại Major League Pickleball là gì?",
        "a": "Anh cùng LA Mad Drops vô địch sự kiện MLP tại Mesa vào tháng 2 năm 2023 và được vinh danh là vận động viên xuất sắc nhất của sự kiện."
      },
      {
        "q": "Julian Arnold cao bao nhiêu?",
        "a": "Theo hồ sơ trên pickleball.com, anh cao 5'10\" (177 cm)."
      },
      {
        "q": "Điểm DUPR đôi của Julian Arnold là bao nhiêu?",
        "a": "Điểm DUPR đôi của anh là 6.080 trên bảng đôi nam khu vực Bắc Mỹ của DUPR, ghi nhận ngày 2 tháng 12 năm 2026."
      }
    ]
  },
  "newsSlugToken": "julian-arnold",
  "newsTitleToken": "Julian Arnold"
};

export const WILL_HOWELLS: PlayerProfile = {
  "slug": "will-howells",
  "name": "Will Howells",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / APP Tour / MLP",
  "dupr": {
    "doubles": "6.448",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "APP Tour highlight",
        "vi": "Dấu ấn APP Tour"
      },
      "value": {
        "en": "Triple Crown, Fort Lauderdale 2025",
        "vi": "Cú ăn ba, Fort Lauderdale 2025"
      },
      "sub": {
        "en": "Singles, men's doubles and mixed doubles at one event",
        "vi": "Đơn, đôi nam và đôi nam nữ trong cùng một giải"
      }
    }
  ],
  "residence": {
    "en": "Boynton Beach, Florida",
    "vi": "Boynton Beach, Florida"
  },
  "heroImage": "/images/players/will-howells-hero.webp",
  "heroImage768": "/images/players/will-howells-hero-768.webp",
  "heroAlt": {
    "en": "Will Howells, alone in an all-white kit, reaches for a backhand dink at the net.",
    "vi": "Will Howells xuất hiện một mình trong trang phục toàn màu trắng, vươn người đón bóng để thực hiện cú dink trái tay sát lưới."
  },
  "meta": {
    "en": {
      "title": "Will Howells - Profile, Rankings, Titles and News",
      "description": "Will Howells represents the United States and won a triple crown at the APP Fort Lauderdale Open in 2025."
    },
    "vi": {
      "title": "Will Howells - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Will Howells đại diện Hoa Kỳ và giành cú ăn ba tại APP Fort Lauderdale Open năm 2025."
    }
  },
  "bio": {
    "en": [
      "Will Howells is a professional pickleball player representing the United States and based in Boynton Beach, Florida. His DUPR doubles rating is 6.448, placing him No. 10 on the DUPR North America continental men's doubles table.",
      "His early APP results included men's doubles gold with CJ Klinger at the APP Punta Gorda Open and men's singles gold at the APP Sacramento Open in 2024. At the APP Fort Lauderdale Open in 2025, he completed a triple crown with singles gold, men's doubles gold alongside Jack Munro and mixed doubles gold with Bobbi Oshiro. At the Proton Daytona Beach Open in 2026, he reached the men's doubles semifinal with AJ Koller after upsetting No. 4 seeds Federico Staksrud and Pablo Tellez. In mixed doubles at that event, he and Isabella Dunlap lost to Ben Johns and Anna Leigh Waters in the round of 16.",
      "Howells grew up in Richmond, Virginia, trained at the Saviano Tennis Academy in South Florida and played Division 1 tennis at the University of Notre Dame, where he studied finance. An ankle injury ended his professional tennis ambitions, and he began playing pickleball in 2023. Alongside his tournament career, team competition remains part of his work: he has been a New Jersey 5s regular from 2024 to 2026, compiling a 15-6 mixed doubles record with Jorja Johnson."
    ],
    "vi": [
      "Will Howells là vận động viên pickleball chuyên nghiệp đại diện Hoa Kỳ, hiện sinh sống tại Boynton Beach, Florida. Anh có chỉ số DUPR đôi 6.448, xếp thứ 10 trên bảng đôi nam khu vực Bắc Mỹ của DUPR.",
      "Những thành tích đầu tiên của anh tại APP bao gồm huy chương vàng đôi nam cùng CJ Klinger tại APP Punta Gorda Open và huy chương vàng đơn nam tại APP Sacramento Open năm 2024. Tại APP Fort Lauderdale Open năm 2025, anh giành cú ăn ba với huy chương vàng đơn nam, đôi nam cùng Jack Munro và đôi nam nữ cùng Bobbi Oshiro. Tại Proton Daytona Beach Open năm 2026, anh cùng AJ Koller vào bán kết đôi nam sau khi đánh bại cặp hạt giống số 4 Federico Staksrud và Pablo Tellez. Ở nội dung đôi nam nữ tại giải này, anh cùng Isabella Dunlap thua Ben Johns và Anna Leigh Waters tại vòng 16 đội.",
      "Howells lớn lên tại Richmond, Virginia, tập luyện ở Saviano Tennis Academy tại Nam Florida và thi đấu quần vợt đại học hạng I cho University of Notre Dame, nơi anh theo học tài chính. Chấn thương mắt cá chân khiến anh phải từ bỏ tham vọng thi đấu quần vợt chuyên nghiệp, và anh bắt đầu chơi pickleball vào năm 2023. Bên cạnh việc tham gia các giải đấu, anh vẫn gắn bó với thi đấu đồng đội: anh thường xuyên góp mặt trong đội hình New Jersey 5s từ năm 2024 đến năm 2026, đạt thành tích 15-6 ở nội dung đôi nam nữ cùng Jorja Johnson."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "APP Fort Lauderdale Open triple crown",
        "vi": "Cú ăn ba tại APP Fort Lauderdale Open"
      },
      "detail": {
        "en": "Won gold in men's singles, men's doubles with Jack Munro and mixed doubles with Bobbi Oshiro at the same event, recording the 14th triple crown in APP history.",
        "vi": "Giành huy chương vàng đơn nam, đôi nam cùng Jack Munro và đôi nam nữ cùng Bobbi Oshiro tại cùng một giải, ghi dấu cú ăn ba thứ 14 trong lịch sử APP."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "APP Sacramento Open singles gold",
        "vi": "Huy chương vàng đơn nam tại APP Sacramento Open"
      },
      "detail": {
        "en": "Beat Jack Foster in the men's singles final and also won men's doubles silver with JW Johnson.",
        "vi": "Đánh bại Jack Foster trong trận chung kết đơn nam, đồng thời giành huy chương bạc đôi nam cùng JW Johnson."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "APP Punta Gorda Open men's doubles gold",
        "vi": "Huy chương vàng đôi nam tại APP Punta Gorda Open"
      },
      "detail": {
        "en": "Won men's doubles gold with CJ Klinger.",
        "vi": "Giành huy chương vàng đôi nam cùng CJ Klinger."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Proton Daytona Beach Open men's doubles semifinal",
        "vi": "Bán kết đôi nam tại Proton Daytona Beach Open"
      },
      "detail": {
        "en": "Reached the semifinal with AJ Koller as the No. 13 seeds, upsetting No. 4 seeds Federico Staksrud and Pablo Tellez before losing to No. 2 seeds JW Johnson and Augustus Ge.",
        "vi": "Cùng AJ Koller vào bán kết với tư cách hạt giống số 13, đánh bại cặp hạt giống số 4 Federico Staksrud và Pablo Tellez trước khi thua cặp hạt giống số 2 JW Johnson và Augustus Ge."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "APP Newport Beach Open doubles silvers",
        "vi": "Huy chương bạc đôi nam và đôi nam nữ tại APP Newport Beach Open"
      },
      "detail": {
        "en": "Won men's doubles silver with Patrick Kawka and mixed doubles silver with Bobbi Oshiro.",
        "vi": "Giành huy chương bạc đôi nam cùng Patrick Kawka và huy chương bạc đôi nam nữ cùng Bobbi Oshiro."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What is Will Howells best known for?",
        "a": "He won a triple crown at the APP Fort Lauderdale Open in April 2025, taking gold in singles, men's doubles and mixed doubles at the same event. It was the 14th triple crown in APP history."
      },
      {
        "q": "Which MLP team does Will Howells play for?",
        "a": "He plays for the New Jersey 5s and has been a regular across the 2024, 2025 and 2026 seasons."
      },
      {
        "q": "What is Will Howells's DUPR doubles rating?",
        "a": "His DUPR doubles rating is 6.448, listed at No. 10 on the DUPR North America continental men's doubles table when checked on December 2, 2026."
      },
      {
        "q": "Where did Will Howells play college tennis?",
        "a": "He played at the University of Notre Dame, where he studied finance and went 45-18 in singles over his first two years."
      },
      {
        "q": "When did Will Howells start playing pickleball?",
        "a": "He began playing pickleball in 2023. Before that, he played Division 1 tennis, but an ankle injury ended his professional tennis ambitions."
      }
    ],
    "vi": [
      {
        "q": "Will Howells được biết đến nhiều nhất nhờ thành tích nào?",
        "a": "Anh giành cú ăn ba tại APP Fort Lauderdale Open vào tháng 4 năm 2025, đoạt huy chương vàng đơn nam, đôi nam và đôi nam nữ tại cùng một giải. Đây là cú ăn ba thứ 14 trong lịch sử APP."
      },
      {
        "q": "Will Howells thi đấu cho đội MLP nào?",
        "a": "Anh thi đấu cho New Jersey 5s và thường xuyên góp mặt trong đội hình trong các mùa giải 2024, 2025 và 2026."
      },
      {
        "q": "Chỉ số DUPR đôi của Will Howells là bao nhiêu?",
        "a": "Chỉ số DUPR đôi của anh là 6.448, xếp thứ 10 trên bảng đôi nam khu vực Bắc Mỹ của DUPR khi được kiểm tra vào ngày 2 tháng 12 năm 2026."
      },
      {
        "q": "Will Howells từng thi đấu quần vợt đại học ở đâu?",
        "a": "Anh thi đấu cho University of Notre Dame, nơi anh theo học tài chính và đạt thành tích 45-18 ở nội dung đơn trong hai năm đầu."
      },
      {
        "q": "Will Howells bắt đầu chơi pickleball khi nào?",
        "a": "Anh bắt đầu chơi pickleball vào năm 2023. Trước đó, anh thi đấu quần vợt đại học hạng I, nhưng chấn thương mắt cá chân khiến anh phải từ bỏ tham vọng thi đấu quần vợt chuyên nghiệp."
      }
    ]
  },
  "newsSlugToken": "will-howells",
  "newsTitleToken": "Will Howells"
};

export const LIZ_TRULUCK: PlayerProfile = {
  "slug": "liz-truluck",
  "name": "Liz Truluck",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / PPA Tour Asia",
  "dupr": {
    "singles": "5.502",
    "doubles": "5.777",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2023,
  "heightCm": 173,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Charlotte, North Carolina",
    "vi": "Charlotte, North Carolina"
  },
  "heroImage": "/images/players/liz-truluck-hero.webp",
  "heroImage768": "/images/players/liz-truluck-hero-768.webp",
  "heroAlt": {
    "en": "Liz Truluck is alone mid-forehand on a blue court, wearing a two-tone red skirt and a white visor, with a purple PPA Tour backdrop behind her.",
    "vi": "Liz Truluck một mình thực hiện cú thuận tay trên sân màu xanh dương, mặc váy đỏ hai tông màu và đội mũ nửa đầu màu trắng, phía sau là phông nền PPA Tour màu tím."
  },
  "meta": {
    "en": {
      "title": "Liz Truluck - Profile, Rankings, Titles and News",
      "description": "Liz Truluck represents the United States and has DUPR ratings of 5.502 in singles and 5.777 in doubles."
    },
    "vi": {
      "title": "Liz Truluck - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Liz Truluck đại diện cho Hoa Kỳ và có điểm DUPR 5.502 ở nội dung đơn, 5.777 ở nội dung đôi."
    }
  },
  "bio": {
    "en": [
      "Liz Truluck is a professional pickleball player representing the United States. Based in Charlotte, North Carolina, she is right-handed and 173 cm tall. Her current DUPR ratings are 5.502 in singles and 5.777 in doubles, placing her No. 32 in the DUPR women's singles rankings and No. 49 in the DUPR women's doubles rankings.",
      "Truluck turned pro in 2023 and played her first PPA Tour event in May 2023. She earned her first PPA Tour medal with women's singles bronze at The Carvana Masters Powered by Invited in January 2026, beating Brooke Buckner in the quarterfinals and Kaitlyn Christian in the bronze medal match. In July 2026, she won mixed doubles gold with Anouar Braham and women's doubles bronze with Estee Widdershoven at the Macon PPA Challenger.",
      "Truluck grew up in Myrtle Beach, South Carolina, and played Division I tennis at Davidson College, where she earned a degree in studio art. Her professional pickleball career also includes Major League Pickleball, where she plays for the Las Vegas Night Owls."
    ],
    "vi": [
      "Liz Truluck là tay vợt pickleball chuyên nghiệp đại diện cho Hoa Kỳ. Cô sinh sống tại Charlotte, North Carolina, thuận tay phải và cao 173 cm. Điểm DUPR hiện tại của cô là 5.502 ở nội dung đơn và 5.777 ở nội dung đôi, tương ứng với vị trí 32 trên bảng xếp hạng đơn nữ DUPR và vị trí 49 trên bảng xếp hạng đôi nữ DUPR.",
      "Truluck chuyển sang thi đấu chuyên nghiệp vào năm 2023 và dự giải PPA Tour đầu tiên vào tháng 5 năm 2023. Cô giành huy chương PPA Tour đầu tiên với tấm đồng đơn nữ tại The Carvana Masters Powered by Invited vào tháng 1 năm 2026, đánh bại Brooke Buckner ở tứ kết và Kaitlyn Christian trong trận tranh huy chương đồng. Tại Macon PPA Challenger vào tháng 7 năm 2026, cô giành huy chương vàng đôi nam nữ cùng Anouar Braham và huy chương đồng đôi nữ cùng Estee Widdershoven.",
      "Truluck lớn lên tại Myrtle Beach, South Carolina, và thi đấu quần vợt Division I cho Davidson College, nơi cô tốt nghiệp ngành mỹ thuật thực hành. Bên cạnh sự nghiệp trên PPA Tour, cô còn thi đấu tại Major League Pickleball trong màu áo Las Vegas Night Owls."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "The Carvana Masters Powered by Invited - Women's singles bronze",
        "vi": "The Carvana Masters Powered by Invited - Huy chương đồng đơn nữ"
      },
      "detail": {
        "en": "Earned her first PPA Tour medal in January 2026, beating Brooke Buckner in the quarterfinals and Kaitlyn Christian in the bronze medal match.",
        "vi": "Giành huy chương PPA Tour đầu tiên vào tháng 1 năm 2026, đánh bại Brooke Buckner ở tứ kết và Kaitlyn Christian trong trận tranh huy chương đồng."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Macon PPA Challenger - Mixed doubles gold",
        "vi": "Macon PPA Challenger - Huy chương vàng đôi nam nữ"
      },
      "detail": {
        "en": "Won mixed doubles gold with Anouar Braham in July 2026, beating Isabella Dunlap and Rafa Hewett in the final.",
        "vi": "Cùng Anouar Braham giành huy chương vàng đôi nam nữ vào tháng 7 năm 2026, đánh bại Isabella Dunlap và Rafa Hewett trong trận chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "MB Vietnam Cup 2025 - Women's singles medal",
        "vi": "MB Vietnam Cup 2025 - Huy chương đơn nữ"
      },
      "detail": {
        "en": "Earned a women's singles medal at the PPA Tour Asia event in October 2025, beating Kaitlyn Christian in the semifinal 11-5, 8-11, 11-9.",
        "vi": "Giành huy chương đơn nữ tại giải thuộc PPA Tour Asia vào tháng 10 năm 2025, đánh bại Kaitlyn Christian ở bán kết với tỷ số 11-5, 8-11, 11-9."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Macon PPA Challenger - Women's doubles bronze",
        "vi": "Macon PPA Challenger - Huy chương đồng đôi nữ"
      },
      "detail": {
        "en": "Won women's doubles bronze with Estee Widdershoven in July 2026.",
        "vi": "Giành huy chương đồng đôi nữ cùng Estee Widdershoven vào tháng 7 năm 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Liz Truluck?",
        "a": "Liz Truluck is a professional pickleball player representing the United States. She lives in Charlotte, North Carolina, and turned pro in 2023."
      },
      {
        "q": "What is Liz Truluck's DUPR rating?",
        "a": "Her DUPR ratings are 5.502 in singles and 5.777 in doubles."
      },
      {
        "q": "When did Liz Truluck win her first PPA Tour medal?",
        "a": "She won her first PPA Tour medal in January 2026, taking women's singles bronze at The Carvana Masters Powered by Invited."
      },
      {
        "q": "Where did Liz Truluck play college tennis?",
        "a": "She played Division I tennis at Davidson College, where she earned a degree in studio art."
      },
      {
        "q": "Which MLP team does Liz Truluck play for?",
        "a": "She plays Major League Pickleball for the Las Vegas Night Owls."
      }
    ],
    "vi": [
      {
        "q": "Liz Truluck là ai?",
        "a": "Liz Truluck là tay vợt pickleball chuyên nghiệp đại diện cho Hoa Kỳ. Cô sinh sống tại Charlotte, North Carolina, và chuyển sang thi đấu chuyên nghiệp vào năm 2023."
      },
      {
        "q": "Điểm DUPR của Liz Truluck là bao nhiêu?",
        "a": "Điểm DUPR của cô là 5.502 ở nội dung đơn và 5.777 ở nội dung đôi."
      },
      {
        "q": "Liz Truluck giành huy chương PPA Tour đầu tiên khi nào?",
        "a": "Cô giành huy chương PPA Tour đầu tiên vào tháng 1 năm 2026, với tấm đồng đơn nữ tại The Carvana Masters Powered by Invited."
      },
      {
        "q": "Liz Truluck thi đấu quần vợt đại học ở đâu?",
        "a": "Cô thi đấu quần vợt Division I cho Davidson College, nơi cô tốt nghiệp ngành mỹ thuật thực hành."
      },
      {
        "q": "Liz Truluck thi đấu cho đội MLP nào?",
        "a": "Cô thi đấu tại Major League Pickleball trong màu áo Las Vegas Night Owls."
      }
    ]
  },
  "newsSlugToken": "liz-truluck",
  "newsTitleToken": "Liz Truluck"
};

export const ETTA_TUIONETOA: PlayerProfile = {
  "slug": "etta-tuionetoa",
  "name": "Etta Tuionetoa",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "singles": "5.384",
    "doubles": "6.014",
    "note": {
      "en": "DUPR doubles rating from the dupr.com rankings and singles rating shown on the player's official pickleball.com profile, read Dec 2, 2026.",
      "vi": "Điểm DUPR đôi theo bảng xếp hạng dupr.com và điểm đơn hiển thị trên hồ sơ chính thức của vận động viên tại pickleball.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2022,
  "heightCm": 178,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "American Fork, Utah",
    "vi": "American Fork, Utah"
  },
  "heroImage": "/images/players/etta-tuionetoa-hero.webp",
  "heroImage768": "/images/players/etta-tuionetoa-hero-768.webp",
  "heroAlt": {
    "en": "Etta Tuionetoa appears alone in a head-and-shoulders studio portrait, wearing a white top against a plain gray background.",
    "vi": "Etta Tuionetoa xuất hiện một mình trong ảnh chân dung chụp từ vai trở lên tại phòng chụp, mặc áo trắng trước phông nền xám trơn."
  },
  "meta": {
    "en": {
      "title": "Etta Tuionetoa - Profile, Rankings, Titles and News",
      "description": "Etta Tuionetoa represents the United States and won women's doubles silver with Callie Smith at the 2025 CIBC Texas Open."
    },
    "vi": {
      "title": "Etta Tuionetoa - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Etta Tuionetoa đại diện Hoa Kỳ và giành huy chương bạc đôi nữ cùng Callie Smith tại CIBC Texas Open năm 2025."
    }
  },
  "bio": {
    "en": [
      "Etta Tuionetoa, whose full name is Marietta Tuionetoa, is a professional pickleball player representing the United States. She has a DUPR doubles rating of 6.014 and is No. 19 in DUPR's public women's doubles rankings; her singles rating is 5.384.",
      "She turned professional in 2022 and earned her first PPA medal that November, taking mixed doubles bronze at the PPA Baird Wealth Management Texas Open with Travis Rettenmaier. She signed as a full-time PPA Tour pro in 2023 and won women's doubles silver with Callie Smith at the CIBC Texas Open in March 2025. In their first tournament together, they defeated top seeds Anna Leigh Waters and Catherine Parenteau in the quarterfinals, handing them their first loss of 2025.",
      "Originally from New Zealand and of Tongan heritage, Tuionetoa grew up in Menlo Park, California. She played Division II tennis at BYU-Hawaii and later served as an assistant coach for the team. Based in American Fork, Utah, she is right-handed and stands 178 cm. She competed as Etta Wright through 2024 and now plays under her maiden name, Tuionetoa, which she restored in early 2025."
    ],
    "vi": [
      "Etta Tuionetoa, tên đầy đủ là Marietta Tuionetoa, là tay vợt pickleball chuyên nghiệp đại diện Hoa Kỳ. Cô có điểm DUPR đôi 6.014, đứng thứ 19 trên bảng xếp hạng đôi nữ công khai của DUPR; điểm DUPR đơn của cô là 5.384.",
      "Cô chuyển sang thi đấu chuyên nghiệp năm 2022 và giành huy chương PPA đầu tiên vào tháng 11 năm 2022, khi đoạt huy chương đồng đôi nam nữ cùng Travis Rettenmaier tại PPA Baird Wealth Management Texas Open. Cô ký hợp đồng thi đấu toàn thời gian với PPA Tour năm 2023, rồi giành huy chương bạc đôi nữ cùng Callie Smith tại CIBC Texas Open vào tháng 3 năm 2025. Ngay ở giải đầu tiên đánh cặp, họ đánh bại cặp hạt giống hàng đầu Anna Leigh Waters và Catherine Parenteau tại tứ kết, khiến cặp đôi này nhận trận thua đầu tiên trong năm 2025.",
      "Tuionetoa đến từ New Zealand, có nguồn gốc Tonga và lớn lên tại Menlo Park, California. Cô từng thi đấu quần vợt ở hạng II tại BYU-Hawaii, sau đó làm trợ lý huấn luyện viên cho đội. Hiện sống tại American Fork, Utah, cô thuận tay phải và cao 178 cm. Cô thi đấu với tên Etta Wright đến hết năm 2024 và hiện thi đấu với họ thời con gái là Tuionetoa, sau khi lấy lại họ này vào đầu năm 2025."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "CIBC Texas Open women's doubles silver",
        "vi": "Huy chương bạc đôi nữ tại CIBC Texas Open"
      },
      "detail": {
        "en": "Won silver with Callie Smith in March 2025, their first tournament as a pair. They beat top seeds Anna Leigh Waters and Catherine Parenteau in the quarterfinals, handing them their first loss of 2025.",
        "vi": "Giành huy chương bạc cùng Callie Smith vào tháng 3 năm 2025, ngay ở giải đầu tiên đánh cặp. Họ đánh bại cặp hạt giống hàng đầu Anna Leigh Waters và Catherine Parenteau tại tứ kết, khiến cặp đôi này nhận trận thua đầu tiên trong năm 2025."
      }
    },
    {
      "year": 2022,
      "title": {
        "en": "First PPA medal - mixed doubles bronze",
        "vi": "Huy chương PPA đầu tiên - đồng đôi nam nữ"
      },
      "detail": {
        "en": "Earned her first PPA pro medal with Travis Rettenmaier at the PPA Baird Wealth Management Texas Open in November 2022, taking mixed doubles bronze.",
        "vi": "Giành huy chương PPA chuyên nghiệp đầu tiên khi đoạt huy chương đồng đôi nam nữ cùng Travis Rettenmaier tại PPA Baird Wealth Management Texas Open vào tháng 11 năm 2022."
      }
    },
    {
      "year": 2022,
      "title": {
        "en": "APP Mesa Open women's doubles silver",
        "vi": "Huy chương bạc đôi nữ tại APP Mesa Open"
      },
      "detail": {
        "en": "Partnered Susannah Barr to take silver in December 2022, finishing runners-up to Simone Jardim and Jorja Johnson.",
        "vi": "Cùng Susannah Barr giành huy chương bạc vào tháng 12 năm 2022, sau khi thua Simone Jardim và Jorja Johnson ở trận chung kết."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "Full-time PPA Tour signing",
        "vi": "Ký hợp đồng thi đấu toàn thời gian với PPA Tour"
      },
      "detail": {
        "en": "Signed as a full-time touring professional for the 2023 PPA Tour season.",
        "vi": "Ký hợp đồng trở thành tay vợt chuyên nghiệp thi đấu toàn thời gian trên PPA Tour cho mùa giải 2023."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "Texas Ranchers Premier Level playoff roster",
        "vi": "Góp mặt trong đội hình Texas Ranchers dự vòng loại trực tiếp hạng Premier"
      },
      "detail": {
        "en": "Listed on the Texas Ranchers roster for the Major League Pickleball Premier Level playoffs in Orlando in November 2024, under her former tour name Etta Wright.",
        "vi": "Có tên trong đội hình Texas Ranchers dự vòng loại trực tiếp hạng Premier của Major League Pickleball tại Orlando vào tháng 11 năm 2024, với tên thi đấu trước đây là Etta Wright."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Etta Tuionetoa and why did she used to play as Etta Wright?",
        "a": "Etta Tuionetoa is an American professional pickleball player whose full name is Marietta Tuionetoa. She competed as Etta Wright through 2024 before restoring her maiden name, Tuionetoa, in early 2025."
      },
      {
        "q": "What is Etta Tuionetoa's DUPR rating?",
        "a": "Her DUPR doubles rating is 6.014 and her singles rating is 5.384. She is No. 19 in DUPR's public women's doubles rankings."
      },
      {
        "q": "What was Etta Tuionetoa's biggest result on the PPA Tour?",
        "a": "She won women's doubles silver with Callie Smith at the CIBC Texas Open in March 2025. In the quarterfinals, they beat top seeds Anna Leigh Waters and Catherine Parenteau, handing them their first loss of 2025."
      },
      {
        "q": "Which MLP team has Etta Tuionetoa played for?",
        "a": "She was listed on the Texas Ranchers roster for the Major League Pickleball Premier Level playoffs in Orlando in November 2024, under her former tour name Etta Wright."
      },
      {
        "q": "Where is Etta Tuionetoa from?",
        "a": "She is originally from New Zealand, grew up in Menlo Park, California, and lives in American Fork, Utah. She has Tongan heritage and represents the United States in competition."
      }
    ],
    "vi": [
      {
        "q": "Etta Tuionetoa là ai và vì sao trước đây cô thi đấu với tên Etta Wright?",
        "a": "Etta Tuionetoa là tay vợt pickleball chuyên nghiệp người Mỹ, có tên đầy đủ là Marietta Tuionetoa. Cô thi đấu với tên Etta Wright đến hết năm 2024, rồi trở lại dùng họ thời con gái Tuionetoa vào đầu năm 2025."
      },
      {
        "q": "Điểm DUPR của Etta Tuionetoa là bao nhiêu?",
        "a": "Điểm DUPR của cô là 6.014 ở nội dung đôi và 5.384 ở nội dung đơn. Cô đứng thứ 19 trên bảng xếp hạng đôi nữ công khai của DUPR."
      },
      {
        "q": "Thành tích nổi bật nhất của Etta Tuionetoa trên PPA Tour là gì?",
        "a": "Cô giành huy chương bạc đôi nữ cùng Callie Smith tại CIBC Texas Open vào tháng 3 năm 2025. Ở tứ kết, họ đánh bại cặp hạt giống hàng đầu Anna Leigh Waters và Catherine Parenteau, khiến cặp đôi này nhận trận thua đầu tiên trong năm 2025."
      },
      {
        "q": "Etta Tuionetoa từng thi đấu cho đội MLP nào?",
        "a": "Cô có tên trong đội hình Texas Ranchers dự vòng loại trực tiếp hạng Premier của Major League Pickleball tại Orlando vào tháng 11 năm 2024, với tên thi đấu trước đây là Etta Wright."
      },
      {
        "q": "Etta Tuionetoa đến từ đâu?",
        "a": "Cô đến từ New Zealand, lớn lên tại Menlo Park, California và hiện sống tại American Fork, Utah. Cô có nguồn gốc Tonga và đại diện Hoa Kỳ khi thi đấu."
      }
    ]
  },
  "newsSlugToken": "etta-tuionetoa",
  "newsTitleToken": "Etta Tuionetoa"
};

export const BLAINE_HOVENIER: PlayerProfile = {
  "slug": "blaine-hovenier",
  "name": "Blaine Hovenier",
  "hasVi": true,
  "country": {
    "en": "Canada",
    "vi": "Canada"
  },
  "countryCode": "ca",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "singles": "5.636",
    "doubles": "6.267",
    "note": {
      "en": "DUPR doubles rating from the dupr.com rankings and singles rating shown on the player's official pickleball.com profile, read Dec 2, 2026.",
      "vi": "Điểm DUPR đôi theo bảng xếp hạng dupr.com và điểm đơn hiển thị trên hồ sơ chính thức của vận động viên tại pickleball.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2024,
  "heightCm": 193,
  "plays": {
    "en": "Right-handed",
    "vi": "Tay phải"
  },
  "residence": {
    "en": "Dallas, Texas",
    "vi": "Dallas, Texas"
  },
  "heroImage": "/images/players/blaine-hovenier-hero.webp",
  "heroImage768": "/images/players/blaine-hovenier-hero-768.webp",
  "heroAlt": {
    "en": "Blaine Hovenier lunges for a forehand alone on an indoor blue court, wearing a neon pink shirt and neon yellow shoes.",
    "vi": "Blaine Hovenier vươn người đánh thuận tay, một mình trên sân màu xanh dương trong nhà, mặc áo hồng neon và đi giày vàng neon."
  },
  "meta": {
    "en": {
      "title": "Blaine Hovenier - Profile, Rankings, Titles and News",
      "description": "Blaine Hovenier represents Canada, holds a DUPR doubles rating of 6.267 and won PPA 500 mixed doubles bronze with Cailyn Campbell."
    },
    "vi": {
      "title": "Blaine Hovenier - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Blaine Hovenier đại diện Canada, có điểm DUPR đôi 6.267 và giành huy chương đồng đôi nam nữ PPA 500 cùng Cailyn Campbell."
    }
  },
  "bio": {
    "en": [
      "Blaine Hovenier represents Canada in professional pickleball and lives in Dallas, Texas. He is No. 27 in the DUPR men's doubles rankings, with a doubles rating of 6.267 and a singles rating of 5.636.",
      "Hovenier took up pickleball in summer 2023 after his collegiate tennis career and turned pro in 2024. As captain of the SoCal Hard Eights, he was named DUPR's Most Improved Player for the 2025 MLP season and led the league in underdog wins. In May 2026, he won PPA 500 mixed doubles bronze with Cailyn Campbell in San Clemente.",
      "A Los Angeles native, Hovenier is right-handed and stands 193 cm tall. He won the Pac-12 tennis championship with UCLA in 2019 and the American Conference tennis championship with SMU in 2023. His international commitments include selection to Team Canada for the 2026 MLP Nations Cup in Dallas."
    ],
    "vi": [
      "Blaine Hovenier đại diện Canada thi đấu pickleball chuyên nghiệp và sinh sống tại Dallas, Texas. Anh đứng hạng 27 trong bảng xếp hạng đôi nam của DUPR, với điểm đôi 6.267 và điểm đơn 5.636.",
      "Hovenier bắt đầu chơi pickleball vào mùa hè năm 2023 sau khi kết thúc sự nghiệp quần vợt đại học và chuyển sang thi đấu chuyên nghiệp năm 2024. Trên cương vị đội trưởng SoCal Hard Eights, anh nhận danh hiệu Vận động viên tiến bộ nhất của DUPR cho mùa giải MLP 2025 và dẫn đầu giải về số trận thắng khi bị đánh giá thấp hơn đối thủ. Vào tháng 5 năm 2026, anh giành huy chương đồng đôi nam nữ PPA 500 cùng Cailyn Campbell tại San Clemente.",
      "Hovenier là người gốc Los Angeles, thuận tay phải và cao 193 cm. Anh giành chức vô địch quần vợt Pac-12 cùng UCLA năm 2019 và American Conference cùng SMU năm 2023. Ở đấu trường quốc tế, anh được chọn vào Team Canada tham dự MLP Nations Cup 2026 tại Dallas."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "PPA 500 mixed doubles bronze",
        "vi": "Huy chương đồng đôi nam nữ PPA 500"
      },
      "detail": {
        "en": "Won bronze with Cailyn Campbell in San Clemente in May 2026 at the PPA 500 held alongside the PPA Finals.",
        "vi": "Giành huy chương đồng cùng Cailyn Campbell tại San Clemente vào tháng 5 năm 2026, ở giải PPA 500 diễn ra cùng PPA Finals."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "DUPR's Most Improved Player",
        "vi": "Danh hiệu Vận động viên tiến bộ nhất của DUPR"
      },
      "detail": {
        "en": "Named DUPR's Most Improved Player for the 2025 MLP season while captaining the SoCal Hard Eights and leading the league in underdog wins.",
        "vi": "Nhận danh hiệu Vận động viên tiến bộ nhất của DUPR cho mùa giải MLP 2025 khi làm đội trưởng SoCal Hard Eights và dẫn đầu giải về số trận thắng khi bị đánh giá thấp hơn đối thủ."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Team Canada selection for MLP Nations Cup",
        "vi": "Được chọn vào Team Canada dự MLP Nations Cup"
      },
      "detail": {
        "en": "Named to Team Canada's roster for the 2026 MLP Nations Cup in Dallas.",
        "vi": "Có tên trong đội hình Team Canada tham dự MLP Nations Cup 2026 tại Dallas."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Sacramento Open men's doubles win",
        "vi": "Chiến thắng đôi nam tại Sacramento Open"
      },
      "detail": {
        "en": "Partnered with Jaume Martinez Vich to beat Len Yang and Collin Johns 11-6, 14-12, 11-5 in the men's doubles round of 16.",
        "vi": "Cùng Jaume Martinez Vich đánh bại Len Yang và Collin Johns với tỷ số 11-6, 14-12, 11-5 ở vòng 16 đội nội dung đôi nam."
      }
    },
    {
      "year": 2023,
      "title": {
        "en": "American Conference tennis championship",
        "vi": "Vô địch quần vợt American Conference"
      },
      "detail": {
        "en": "Won the American Conference tennis championship with SMU.",
        "vi": "Giành chức vô địch quần vợt American Conference cùng SMU."
      }
    },
    {
      "year": 2019,
      "title": {
        "en": "Pac-12 tennis championship",
        "vi": "Vô địch quần vợt Pac-12"
      },
      "detail": {
        "en": "Won the Pac-12 tennis championship with UCLA.",
        "vi": "Giành chức vô địch quần vợt Pac-12 cùng UCLA."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Blaine Hovenier?",
        "a": "Blaine Hovenier is a professional pickleball player who represents Canada, lives in Dallas, Texas, and turned pro in 2024."
      },
      {
        "q": "What is Blaine Hovenier's DUPR rating?",
        "a": "His DUPR doubles rating is 6.267, placing him No. 27 in the DUPR men's doubles rankings, and his singles rating is 5.636."
      },
      {
        "q": "Which country does Blaine Hovenier represent in pickleball?",
        "a": "He represents Canada and was named to Team Canada for the 2026 MLP Nations Cup."
      },
      {
        "q": "Where did Blaine Hovenier play college tennis?",
        "a": "He played collegiate tennis at UCLA and SMU, winning the Pac-12 championship with UCLA in 2019 and the American Conference championship with SMU in 2023."
      },
      {
        "q": "What MLP teams has Blaine Hovenier played for?",
        "a": "He played for the Los Angeles Mad Drops in 2024 and captained the SoCal Hard Eights during the 2025 MLP season."
      }
    ],
    "vi": [
      {
        "q": "Blaine Hovenier là ai?",
        "a": "Blaine Hovenier là vận động viên pickleball chuyên nghiệp đại diện Canada, sinh sống tại Dallas, Texas, và chuyển sang thi đấu chuyên nghiệp năm 2024."
      },
      {
        "q": "Điểm DUPR của Blaine Hovenier là bao nhiêu?",
        "a": "Anh có điểm DUPR đôi 6.267, đứng hạng 27 trong bảng xếp hạng đôi nam của DUPR, và điểm đơn 5.636."
      },
      {
        "q": "Blaine Hovenier đại diện quốc gia nào trong môn pickleball?",
        "a": "Anh đại diện Canada và được chọn vào Team Canada tham dự MLP Nations Cup 2026."
      },
      {
        "q": "Blaine Hovenier từng chơi quần vợt đại học ở đâu?",
        "a": "Anh từng chơi quần vợt đại học tại UCLA và SMU, giành chức vô địch Pac-12 cùng UCLA năm 2019 và American Conference cùng SMU năm 2023."
      },
      {
        "q": "Blaine Hovenier từng thi đấu cho những đội MLP nào?",
        "a": "Anh thi đấu cho Los Angeles Mad Drops năm 2024 và làm đội trưởng SoCal Hard Eights trong mùa giải MLP 2025."
      }
    ]
  },
  "newsSlugToken": "blaine-hovenier",
  "newsTitleToken": "Blaine Hovenier"
};

export const MAX_FREEMAN: PlayerProfile = {
  "slug": "max-freeman",
  "name": "Max Freeman",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "singles": "5.805",
    "doubles": "6.219",
    "note": {
      "en": "DUPR doubles rating from the dupr.com rankings and singles rating shown on the player's official pickleball.com profile, read Dec 2, 2026.",
      "vi": "Điểm DUPR đôi theo bảng xếp hạng dupr.com và điểm đơn hiển thị trên hồ sơ chính thức của vận động viên tại pickleball.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2024,
  "plays": {
    "en": "Left-handed",
    "vi": "Tay trái"
  },
  "residence": {
    "en": "Delray Beach, Florida",
    "vi": "Delray Beach, Florida"
  },
  "heroImage": "/images/players/max-freeman-hero.webp",
  "heroImage768": "/images/players/max-freeman-hero-768.webp",
  "heroAlt": {
    "en": "Max Freeman alone in a two-handed backhand ready stance, wearing a white Nike tee and teal shorts.",
    "vi": "Max Freeman đứng một mình trong tư thế sẵn sàng đánh trái tay bằng hai tay, mặc áo thun Nike trắng và quần soóc màu xanh mòng két."
  },
  "meta": {
    "en": {
      "title": "Max Freeman - Profile, Rankings, Titles and News",
      "description": "Max Freeman is a United States pro with DUPR ratings of 6.219 in doubles and 5.805 in singles."
    },
    "vi": {
      "title": "Max Freeman - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Max Freeman là vận động viên chuyên nghiệp đại diện Hoa Kỳ, có điểm DUPR đôi 6.219 và đơn 5.805."
    }
  },
  "bio": {
    "en": [
      "Maxwell Freeman competes as Max Freeman for the United States. His current DUPR ratings are 6.219 in doubles and 5.805 in singles.",
      "He made his professional pickleball debut at the APP Delray Beach Open in April 2024. At the Veolia Cape Coral Open in March 2025, he reached the men's singles semifinal after beating Jack Sock in the quarterfinal. At the Veolia Bristol Open in August 2025, he upset No. 5 seed Ben Johns in the men's singles round of 32 and reached the men's doubles semifinal with Tyson McGuffin.",
      "Freeman grew up in Ashland, Massachusetts, and played five years of Division I tennis at Vanderbilt University. He ranked as high as No. 112 in NCAA singles and No. 19 in doubles, beat future ATP star Ben Shelton in straight sets, and completed a master's degree in marketing in 2022. His next chapter is the continuation of his professional pickleball career."
    ],
    "vi": [
      "Maxwell Freeman thi đấu với tên Max Freeman, đại diện Hoa Kỳ. Điểm DUPR hiện tại của anh là 6.219 ở nội dung đôi và 5.805 ở nội dung đơn.",
      "Anh ra mắt pickleball chuyên nghiệp tại APP Delray Beach Open vào tháng 4 năm 2024. Tại Veolia Cape Coral Open vào tháng 3 năm 2025, anh vào bán kết đơn nam sau khi thắng Jack Sock ở tứ kết. Tại Veolia Bristol Open vào tháng 8 năm 2025, anh gây bất ngờ khi thắng hạt giống số 5 Ben Johns ở vòng 32 tay vợt ở nội dung đơn nam và vào bán kết đôi nam cùng Tyson McGuffin.",
      "Freeman lớn lên ở Ashland, Massachusetts, và thi đấu quần vợt hạng I tại Vanderbilt University trong năm năm. Anh từng đạt thứ hạng cao nhất là số 112 ở nội dung đơn NCAA và số 19 ở nội dung đôi, đánh bại Ben Shelton, ngôi sao ATP tương lai, mà không để thua ván nào, và nhận bằng thạc sĩ tiếp thị vào năm 2022. Trong chặng đường tiếp theo, anh sẽ tiếp tục sự nghiệp pickleball chuyên nghiệp."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Veolia Bristol Open men's singles upset",
        "vi": "Chiến thắng bất ngờ ở đơn nam Veolia Bristol Open"
      },
      "detail": {
        "en": "Upset No. 5 seed Ben Johns in the men's singles round of 32 and reached the men's doubles semifinal with Tyson McGuffin.",
        "vi": "Thắng hạt giống số 5 Ben Johns ở vòng 32 tay vợt ở nội dung đơn nam và vào bán kết đôi nam cùng Tyson McGuffin."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Veolia Cape Coral Open men's singles semifinal",
        "vi": "Bán kết đơn nam Veolia Cape Coral Open"
      },
      "detail": {
        "en": "Reached the men's singles semifinal after beating Jack Sock in the quarterfinal.",
        "vi": "Vào bán kết đơn nam sau khi thắng Jack Sock ở tứ kết."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "PPA Virginia Beach Open men's doubles quarterfinal",
        "vi": "Tứ kết đôi nam PPA Virginia Beach Open"
      },
      "detail": {
        "en": "Reached the quarterfinal with Casey Diamond, beating Jaume Martinez Vich and Tyson McGuffin 11-5, 11-2.",
        "vi": "Vào tứ kết cùng Casey Diamond, thắng Jaume Martinez Vich và Tyson McGuffin với tỷ số 11-5, 11-2."
      }
    },
    {
      "year": 2024,
      "title": {
        "en": "APP Delray Beach Open professional debut",
        "vi": "Ra mắt chuyên nghiệp tại APP Delray Beach Open"
      },
      "detail": {
        "en": "Made his professional pickleball debut at the APP Delray Beach Open.",
        "vi": "Ra mắt pickleball chuyên nghiệp tại APP Delray Beach Open."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Max Freeman?",
        "a": "Max Freeman is the competition name of Maxwell Freeman, a pro pickleball player representing the United States."
      },
      {
        "q": "What is Max Freeman's DUPR rating?",
        "a": "His DUPR rating is 6.219 in doubles and 5.805 in singles."
      },
      {
        "q": "Is Max Freeman left-handed?",
        "a": "Yes, he is left-handed."
      },
      {
        "q": "When did Max Freeman beat Ben Johns?",
        "a": "He beat Ben Johns at the Veolia Bristol Open in August 2025, in the men's singles round of 32."
      },
      {
        "q": "Where did Max Freeman play college tennis?",
        "a": "He played Division I tennis at Vanderbilt University."
      }
    ],
    "vi": [
      {
        "q": "Max Freeman là ai?",
        "a": "Max Freeman là tên thi đấu của Maxwell Freeman, vận động viên pickleball chuyên nghiệp đại diện Hoa Kỳ."
      },
      {
        "q": "Điểm DUPR của Max Freeman là bao nhiêu?",
        "a": "Điểm DUPR của anh là 6.219 ở nội dung đôi và 5.805 ở nội dung đơn."
      },
      {
        "q": "Max Freeman có thuận tay trái không?",
        "a": "Có, anh thuận tay trái."
      },
      {
        "q": "Max Freeman thắng Ben Johns khi nào?",
        "a": "Anh thắng Ben Johns tại Veolia Bristol Open vào tháng 8 năm 2025, ở vòng 32 tay vợt ở nội dung đơn nam."
      },
      {
        "q": "Max Freeman chơi quần vợt đại học ở đâu?",
        "a": "Anh chơi quần vợt Division I tại Vanderbilt University."
      }
    ]
  },
  "newsSlugToken": "max-freeman",
  "newsTitleToken": "Max Freeman"
};

export const TRANG_HUYNH: PlayerProfile = {
  "slug": "trang-huynh",
  "name": "Trang Huynh",
  "hasVi": true,
  "country": {
    "en": "Vietnam",
    "vi": "Việt Nam"
  },
  "countryCode": "vn",
  "tourLabel": "PPA Tour Asia / PPA Tour",
  "dupr": {
    "singles": "5.57",
    "doubles": "5.60",
    "note": {
      "en": "DUPR ratings from the dupr.com rankings, read Dec 2, 2026.",
      "vi": "Điểm DUPR theo bảng xếp hạng dupr.com, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2023,
  "residence": {
    "en": "Orange County, California",
    "vi": "Orange County, California"
  },
  "heroImage": "/images/players/trang-huynh-hero.webp",
  "heroImage768": "/images/players/trang-huynh-hero-768.webp",
  "heroAlt": {
    "en": "Trang Huynh alone hits a forehand dink at the kitchen line in a white shirt and black cap, with the ball just off her paddle.",
    "vi": "Trang Huynh một mình thực hiện cú bỏ nhỏ thuận tay tại vạch giới hạn khu vực cấm vô-lê, mặc áo trắng và đội mũ đen; quả bóng vừa rời khỏi vợt."
  },
  "meta": {
    "en": {
      "title": "Trang Huynh - Profile, Rankings, Titles and News",
      "description": "Trang Huynh represents Vietnam, with DUPR ratings of 5.57 in singles and 5.60 in doubles."
    },
    "vi": {
      "title": "Trang Huynh - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Trang Huynh đại diện Việt Nam, với điểm DUPR 5.57 ở đơn và 5.60 ở đôi."
    }
  },
  "bio": {
    "en": [
      "Trang Huynh-McClain, who competes as Trang Huynh, represents Vietnam and is based in Orange County, California, United States. In the DUPR Asia tables, she is No. 1 in women's singles with a 5.57 rating and No. 3 in women's doubles with a 5.60 rating.",
      "Competing as a pro since 2023, Huynh and Len Yang beat Andre Agassi and Anna Leigh Waters in pro mixed doubles at the 2025 US Open Pickleball Championships. In August 2026, she won the women's singles silver at the MB Ho Chi Minh City Open, reaching her first PPA Tour Asia singles final after beating Ho Tam in the quarterfinal. In September 2026, she won the D-Joy Pickleball Tour Leg 3 Pro Women's Singles title, reported as the first Vietnamese player to win that title on the circuit.",
      "Before pickleball, Huynh was Vietnam's No. 1 women's tennis player for six consecutive years, had WTA career rankings of 380 in doubles and 880 in singles, and played college tennis at Washington State University. She captained Vietnam in its first Fed Cup appearance in 2013 and competed at the Asian Games and the SEA Games. At the November 2026 Vietnam Masters, she beat Aaliya Ebrahim in the women's singles quarterfinal; she had entered the event as the highest-placed Vietnamese woman in the D-Joy race standings, with 1,050 points."
    ],
    "vi": [
      "Trang Huynh-McClain thi đấu với tên Trang Huynh, đại diện Việt Nam và hiện sống tại Orange County, California, Hoa Kỳ. Trong các bảng DUPR châu Á, cô xếp hạng 1 ở đơn nữ với điểm 5.57 và hạng 3 ở đôi nữ với điểm 5.60.",
      "Bắt đầu thi đấu chuyên nghiệp từ năm 2023, Huynh cùng Len Yang đánh bại Andre Agassi và Anna Leigh Waters ở nội dung đôi nam nữ chuyên nghiệp tại US Open Pickleball Championships năm 2025. Tháng 8 năm 2026, cô giành huy chương bạc đơn nữ tại MB Ho Chi Minh City Open, vào chung kết đơn PPA Tour Asia lần đầu tiên sau khi đánh bại Ho Tam ở tứ kết. Tháng 9 năm 2026, cô vô địch nội dung đơn nữ chuyên nghiệp tại D-Joy Pickleball Tour Leg 3, được đưa tin là tay vợt Việt Nam đầu tiên giành danh hiệu này trên hệ thống D-Joy.",
      "Trước khi chơi pickleball, Huynh là vận động viên quần vợt nữ số 1 Việt Nam trong 6 năm liên tiếp, từng xếp hạng 380 ở nội dung đôi và 880 ở nội dung đơn trên bảng xếp hạng WTA, và từng thi đấu quần vợt ở bậc đại học tại Washington State University. Cô làm đội trưởng tuyển Việt Nam trong lần đầu đội tuyển tham dự Fed Cup năm 2013 và tranh tài tại Asian Games cùng SEA Games. Tại Vietnam Masters tháng 11 năm 2026, cô đánh bại Aaliya Ebrahim ở tứ kết đơn nữ; cô bước vào giải với tư cách tay vợt nữ Việt Nam có thứ hạng cao nhất trên bảng xếp hạng tích điểm D-Joy, với 1,050 điểm."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "D-Joy Pickleball Tour Leg 3, Petrolimex Saigon Cup",
        "vi": "D-Joy Pickleball Tour Leg 3, Petrolimex Saigon Cup"
      },
      "detail": {
        "en": "Won the Pro Women's Singles title, reported as the first Vietnamese player to win that title on the D-Joy circuit.",
        "vi": "Vô địch nội dung đơn nữ chuyên nghiệp, được đưa tin là tay vợt Việt Nam đầu tiên giành danh hiệu này trên hệ thống D-Joy."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MB Ho Chi Minh City Open",
        "vi": "MB Ho Chi Minh City Open"
      },
      "detail": {
        "en": "Won the women's singles silver and reached her first PPA Tour Asia singles final, beating Ho Tam in the quarterfinal.",
        "vi": "Giành huy chương bạc đơn nữ và lần đầu vào chung kết đơn PPA Tour Asia, sau khi đánh bại Ho Tam ở tứ kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "US Open Pickleball Championships",
        "vi": "US Open Pickleball Championships"
      },
      "detail": {
        "en": "With Len Yang, beat Andre Agassi and Anna Leigh Waters in pro mixed doubles.",
        "vi": "Cùng Len Yang đánh bại Andre Agassi và Anna Leigh Waters ở nội dung đôi nam nữ chuyên nghiệp."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Vietnam Masters",
        "vi": "Vietnam Masters"
      },
      "detail": {
        "en": "Beat Aaliya Ebrahim in the women's singles quarterfinal and entered the event as the highest-placed Vietnamese woman in the D-Joy race standings, with 1,050 points.",
        "vi": "Đánh bại Aaliya Ebrahim ở tứ kết đơn nữ và bước vào giải với tư cách tay vợt nữ Việt Nam có thứ hạng cao nhất trên bảng xếp hạng tích điểm D-Joy, với 1,050 điểm."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Trang Huynh?",
        "a": "Trang Huynh-McClain competes as Trang Huynh and represents Vietnam in pickleball. She is based in Orange County, California, and has been competing as a pro since 2023."
      },
      {
        "q": "What is Trang Huynh's DUPR rating?",
        "a": "Her DUPR Asia ratings are 5.57 in singles and 5.60 in doubles."
      },
      {
        "q": "Did Trang Huynh really beat Andre Agassi and Anna Leigh Waters?",
        "a": "Yes. At the 2025 US Open Pickleball Championships, she and Len Yang beat Andre Agassi and Anna Leigh Waters in pro mixed doubles, 7-11, 11-4, 11-7."
      },
      {
        "q": "What is Trang Huynh's best result on the PPA Tour Asia?",
        "a": "Her best result is the women's singles silver at the MB Ho Chi Minh City Open in August 2026, her first PPA Tour Asia singles final."
      },
      {
        "q": "What did Trang Huynh achieve in tennis before pickleball?",
        "a": "She was Vietnam's No. 1 women's tennis player for six consecutive years, had WTA career rankings of 380 in doubles and 880 in singles, and played college tennis at Washington State University."
      }
    ],
    "vi": [
      {
        "q": "Trang Huynh là ai?",
        "a": "Trang Huynh-McClain thi đấu với tên Trang Huynh và đại diện Việt Nam trong môn pickleball. Cô sống tại Orange County, California và thi đấu chuyên nghiệp từ năm 2023."
      },
      {
        "q": "Điểm DUPR của Trang Huynh là bao nhiêu?",
        "a": "Điểm DUPR châu Á của cô là 5.57 ở nội dung đơn và 5.60 ở nội dung đôi."
      },
      {
        "q": "Trang Huynh có thật sự đánh bại Andre Agassi và Anna Leigh Waters không?",
        "a": "Có. Tại US Open Pickleball Championships năm 2025, cô cùng Len Yang đánh bại Andre Agassi và Anna Leigh Waters ở nội dung đôi nam nữ chuyên nghiệp với tỷ số 7-11, 11-4, 11-7."
      },
      {
        "q": "Thành tích tốt nhất của Trang Huynh tại PPA Tour Asia là gì?",
        "a": "Thành tích tốt nhất của cô là huy chương bạc đơn nữ tại MB Ho Chi Minh City Open vào tháng 8 năm 2026, nơi cô lần đầu vào chung kết đơn PPA Tour Asia."
      },
      {
        "q": "Trang Huynh đạt thành tích gì trong quần vợt trước khi chơi pickleball?",
        "a": "Cô là vận động viên quần vợt nữ số 1 Việt Nam trong 6 năm liên tiếp, từng xếp hạng 380 ở nội dung đôi và 880 ở nội dung đơn trên bảng xếp hạng WTA, và từng thi đấu quần vợt ở bậc đại học tại Washington State University."
      }
    ]
  },
  "newsSlugToken": "trang-huynh",
  "newsTitleToken": "Trang Huynh"
};

export const ANOUAR_BRAHAM: PlayerProfile = {
  "slug": "anouar-braham",
  "name": "Anouar Braham",
  "hasVi": true,
  "country": {
    "en": "Tunisia",
    "vi": "Tunisia"
  },
  "countryCode": "tn",
  "tourLabel": "PPA Tour / MLP",
  "dupr": {
    "note": {
      "en": "No current DUPR rating was available from the public dupr.com rankings as of Dec 2, 2026.",
      "vi": "Chưa có điểm DUPR hiện tại trên bảng xếp hạng công khai của dupr.com tính đến ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "MLP draft",
        "vi": "Kỳ tuyển chọn MLP"
      },
      "value": {
        "en": "No. 28 overall, 2026",
        "vi": "Lượt chọn thứ 28 toàn kỳ năm 2026"
      },
      "sub": {
        "en": "California Black Bears, later traded to Miami",
        "vi": "California Black Bears, sau đó được trao đổi sang Miami"
      }
    }
  ],
  "turnedPro": 2025,
  "heroImage": "/images/players/anouar-braham-hero.webp",
  "heroImage768": "/images/players/anouar-braham-hero-768.webp",
  "heroAlt": {
    "en": "Anouar Braham stands alone at the net in a ready stance, holding his paddle with both hands and wearing a white Selkirk shirt and black cap.",
    "vi": "Anouar Braham đứng một mình bên lưới trong tư thế sẵn sàng, cầm vợt bằng cả hai tay, mặc áo Selkirk trắng và đội mũ lưỡi trai đen."
  },
  "meta": {
    "en": {
      "title": "Anouar Braham - Profile, Rankings, Titles and News",
      "description": "Anouar Braham represents Tunisia and won the 2026 Macon PPA Challenger mixed doubles title with Liz Truluck."
    },
    "vi": {
      "title": "Anouar Braham - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Anouar Braham đại diện Tunisia và vô địch đôi nam nữ tại Macon PPA Challenger năm 2026 cùng Liz Truluck."
    }
  },
  "bio": {
    "en": [
      "Mohamed Anouar Braham, who competes as Anouar Braham, represents Tunisia in professional pickleball. He turned pro in 2025 and was selected No. 28 by the California Black Bears in the February 2026 Major League Pickleball draft before being traded to the Miami Pickleball Club in July 2026.",
      "He earned a Selkirk Sparta contract at the first-ever Selkirk Pickleball Combine in September 2025. In 2026, he won the Macon PPA Challenger mixed doubles title with Liz Truluck and reached the men's doubles quarterfinal with Clayton Powell at the Proton Daytona Beach Open. At Daytona, he reached the round of 16 in all three events and beat No. 9 seed Adam Harvey in singles.",
      "Originally from Sousse, Tunisia, Braham moved to the United States in 2019 and played college tennis for Montreat College before discovering pickleball. He has since earned a PPA Tour contract, marking the next stage of his transition from college tennis to professional pickleball."
    ],
    "vi": [
      "Mohamed Anouar Braham là tay vợt pickleball chuyên nghiệp đại diện Tunisia, thi đấu dưới tên Anouar Braham. Anh chuyển sang thi đấu chuyên nghiệp năm 2025 và được California Black Bears chọn ở lượt thứ 28 trong kỳ tuyển chọn Major League Pickleball tháng 2 năm 2026, trước khi được trao đổi sang Miami Pickleball Club vào tháng 7 năm 2026.",
      "Anh giành hợp đồng Selkirk Sparta tại kỳ Selkirk Pickleball Combine đầu tiên, diễn ra vào tháng 9 năm 2025. Năm 2026, anh vô địch đôi nam nữ cùng Liz Truluck tại Macon PPA Challenger và vào tứ kết đôi nam cùng Clayton Powell tại Proton Daytona Beach Open. Tại Daytona, anh góp mặt ở vòng 1/8 của cả ba nội dung và đánh bại hạt giống số 9 Adam Harvey ở nội dung đơn nam.",
      "Braham đến từ Sousse, Tunisia, chuyển đến Hoa Kỳ năm 2019 và từng thi đấu quần vợt đại học cho Montreat College trước khi biết đến pickleball. Hợp đồng với PPA Tour mà anh giành được sau đó đánh dấu bước tiếp theo trong quá trình chuyển từ quần vợt đại học sang pickleball chuyên nghiệp."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Macon PPA Challenger mixed doubles title",
        "vi": "Vô địch đôi nam nữ tại Macon PPA Challenger"
      },
      "detail": {
        "en": "Won the mixed doubles title with Liz Truluck at the Macon PPA Challenger in Macon, Georgia.",
        "vi": "Giành chức vô địch đôi nam nữ cùng Liz Truluck tại Macon PPA Challenger ở Macon, Georgia."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Proton Daytona Beach Open men's doubles quarterfinal",
        "vi": "Tứ kết đôi nam tại Proton Daytona Beach Open"
      },
      "detail": {
        "en": "Reached the men's doubles quarterfinal with Clayton Powell, made the round of 16 in all three events and beat No. 9 seed Adam Harvey in singles.",
        "vi": "Vào tứ kết đôi nam cùng Clayton Powell, góp mặt ở vòng 1/8 của cả ba nội dung và đánh bại hạt giống số 9 Adam Harvey ở nội dung đơn nam."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Challenger Showdown title in Dallas",
        "vi": "Vô địch Challenger Showdown tại Dallas"
      },
      "detail": {
        "en": "Won the Challenger Showdown in Dallas during PPA Worlds week in November 2026.",
        "vi": "Giành chức vô địch Challenger Showdown tại Dallas trong tuần lễ PPA Worlds vào tháng 11 năm 2026."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "The Kitchen Open Atlanta Open Division finalist",
        "vi": "Á quân nội dung mở tại The Kitchen Open Atlanta"
      },
      "detail": {
        "en": "Reached the Open Division final with Matthew Barlow, losing to Luca Mack and Juan Varon.",
        "vi": "Cùng Matthew Barlow vào chung kết nội dung mở, nhưng thua Luca Mack và Juan Varon."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Where is Anouar Braham from?",
        "a": "He is originally from Sousse, Tunisia, and represents Tunisia in professional pickleball."
      },
      {
        "q": "How did Anouar Braham become a professional pickleball player?",
        "a": "After moving to the United States in 2019 and playing college tennis for Montreat College, he discovered pickleball and turned pro in 2025. He earned a Selkirk Sparta contract at the first-ever Selkirk Pickleball Combine in September 2025, followed by a PPA Tour contract."
      },
      {
        "q": "Which Major League Pickleball teams has Anouar Braham played for?",
        "a": "The California Black Bears selected him No. 28 in the February 2026 draft. He was traded to the Miami Pickleball Club in July 2026."
      },
      {
        "q": "What is Anouar Braham's best result on the PPA Tour?",
        "a": "He reached the men's doubles quarterfinal with Clayton Powell at the 2026 Proton Daytona Beach Open. He also reached the round of 16 in all three events there and beat No. 9 seed Adam Harvey in singles."
      },
      {
        "q": "What has Anouar Braham won on the PPA Challenger circuit?",
        "a": "He won mixed doubles with Liz Truluck at the 2026 Macon PPA Challenger. He also won the Challenger Showdown in Dallas during PPA Worlds week in November 2026."
      }
    ],
    "vi": [
      {
        "q": "Anouar Braham đến từ đâu?",
        "a": "Anh đến từ Sousse, Tunisia và đại diện Tunisia thi đấu pickleball chuyên nghiệp."
      },
      {
        "q": "Anouar Braham trở thành vận động viên pickleball chuyên nghiệp như thế nào?",
        "a": "Sau khi chuyển đến Hoa Kỳ năm 2019 và thi đấu quần vợt đại học cho Montreat College, anh biết đến pickleball rồi chuyển sang thi đấu chuyên nghiệp năm 2025. Anh giành hợp đồng Selkirk Sparta tại kỳ Selkirk Pickleball Combine đầu tiên, diễn ra vào tháng 9 năm 2025, sau đó có hợp đồng với PPA Tour."
      },
      {
        "q": "Anouar Braham đã thi đấu cho những đội nào tại Major League Pickleball?",
        "a": "California Black Bears chọn anh ở lượt thứ 28 trong kỳ tuyển chọn tháng 2 năm 2026. Anh được trao đổi sang Miami Pickleball Club vào tháng 7 năm 2026."
      },
      {
        "q": "Thành tích tốt nhất của Anouar Braham tại PPA Tour là gì?",
        "a": "Anh vào tứ kết đôi nam cùng Clayton Powell tại Proton Daytona Beach Open năm 2026. Tại giải này, anh cũng góp mặt ở vòng 1/8 của cả ba nội dung và đánh bại hạt giống số 9 Adam Harvey ở nội dung đơn nam."
      },
      {
        "q": "Anouar Braham đã giành những danh hiệu nào trên hệ thống PPA Challenger?",
        "a": "Anh vô địch đôi nam nữ cùng Liz Truluck tại Macon PPA Challenger năm 2026. Anh cũng giành chức vô địch Challenger Showdown tại Dallas trong tuần lễ PPA Worlds vào tháng 11 năm 2026."
      }
    ]
  },
  "newsSlugToken": "anouar-braham",
  "newsTitleToken": "Anouar Braham"
};

export const HARRISON_BROWN: PlayerProfile = {
  "slug": "harrison-brown",
  "name": "Harrison Brown",
  "hasVi": true,
  "country": {
    "en": "Australia",
    "vi": "Úc"
  },
  "countryCode": "au",
  "tourLabel": "PPA Tour Australia / PPA Tour",
  "dupr": {
    "singles": "5.646",
    "doubles": "5.650",
    "note": {
      "en": "DUPR ratings shown on the player's official National Pickleball League player profile, read Dec 2, 2026.",
      "vi": "Điểm DUPR hiển thị trên hồ sơ chính thức của vận động viên tại National Pickleball League, đọc ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "Australian ranking",
        "vi": "Xếp hạng tại Úc"
      },
      "value": {
        "en": "Year-end No. 1 singles, 2025",
        "vi": "Số 1 đơn cuối năm 2025"
      },
      "sub": {
        "en": "Pickleball Australia year-end rankings",
        "vi": "Bảng xếp hạng cuối năm của Pickleball Australia"
      }
    }
  ],
  "residence": {
    "en": "Gold Coast, Queensland",
    "vi": "Gold Coast, Queensland"
  },
  "heroImage": "/images/players/harrison-brown-hero.webp",
  "heroImage768": "/images/players/harrison-brown-hero-768.webp",
  "heroAlt": {
    "en": "Harrison Brown smiles in a green team shirt in a solo head-and-shoulders portrait.",
    "vi": "Harrison Brown xuất hiện một mình trong ảnh chân dung từ đầu đến vai, mỉm cười và mặc áo của đội màu xanh lá."
  },
  "meta": {
    "en": {
      "title": "Harrison Brown - Profile, Rankings, Titles and News",
      "description": "Harrison Brown represents Australia and won singles and mixed doubles gold at the 2025 Australian Pickleball Championships."
    },
    "vi": {
      "title": "Harrison Brown - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Harrison Brown đại diện Australia, giành HCV đơn nam và đôi nam nữ tại Australian Pickleball Championships năm 2025."
    }
  },
  "bio": {
    "en": [
      "Harrison Brown is a professional pickleball player representing Australia and based on the Gold Coast, Queensland. His official National Pickleball League profile lists DUPR ratings of 5.646 in singles and 5.650 in doubles. He finished 2025 as Pickleball Australia's year-end No. 1 in men's singles.",
      "Brown took up pickleball in 2024 and reached the men's singles final at that year's Australian National Championships. At the 2025 Australian Pickleball Championships, he won Open Men's Singles and partnered with Sarah Burr to win Open Mixed Doubles. He also captained Outback to the NPL Season 3 championship and earned Finals MVP. At the January 2026 Carvana PPA Masters, he beat Armaan Bhatia before taking a game off No. 10 seed John Lucian Goins in defeat.",
      "Known as Harry in NPL coverage, Brown trained at the Smith Stearns Tennis Academy in South Carolina, United States, before playing four seasons of NCAA Division I tennis at the University of Michigan, where he compiled a 45-31 doubles record. His team career also includes selection as the first overall pick in the 2026 MLP Australia Premier Draft, with captain Joey Wild choosing him for the Brisbane Breakers."
    ],
    "vi": [
      "Harrison Brown là tay vợt pickleball chuyên nghiệp đại diện Australia, sinh sống tại Gold Coast, Queensland. Hồ sơ chính thức của anh trên National Pickleball League ghi nhận điểm DUPR đơn là 5.646 và đôi là 5.650. Anh kết thúc năm 2025 ở vị trí số 1 trên bảng xếp hạng đơn nam cuối năm của Pickleball Australia.",
      "Brown bắt đầu chơi pickleball vào năm 2024 và lọt vào chung kết đơn nam tại Australian National Championships ngay trong năm đó. Tại Australian Pickleball Championships năm 2025, anh vô địch đơn nam mở rộng và cùng Sarah Burr giành chức vô địch đôi nam nữ mở rộng. Anh cũng dẫn dắt Outback giành chức vô địch mùa giải thứ 3 của NPL với vai trò đội trưởng và nhận danh hiệu vận động viên xuất sắc nhất vòng chung kết. Tại Carvana PPA Masters vào tháng 1 năm 2026, anh đánh bại Armaan Bhatia rồi thắng một ván trước hạt giống số 10 John Lucian Goins nhưng thua chung cuộc.",
      "Được NPL gọi bằng biệt danh Harry, Brown từng tập luyện tại Smith Stearns Tennis Academy ở South Carolina, Hoa Kỳ, trước khi thi đấu bốn mùa quần vợt NCAA Division I cho University of Michigan, nơi anh có thành tích đánh đôi 45-31. Sự nghiệp thi đấu đồng đội của anh còn có dấu mốc được đội trưởng Joey Wild chọn đầu tiên tại 2026 MLP Australia Premier Draft để khoác áo Brisbane Breakers."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Australian Pickleball Championships - Open Men's Singles",
        "vi": "Australian Pickleball Championships - vô địch đơn nam mở rộng"
      },
      "detail": {
        "en": "Won the Open Men's Singles title on the Gold Coast.",
        "vi": "Giành chức vô địch đơn nam mở rộng tại Gold Coast."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Australian Pickleball Championships - Open Mixed Doubles",
        "vi": "Australian Pickleball Championships - vô địch đôi nam nữ mở rộng"
      },
      "detail": {
        "en": "Partnered with Sarah Burr to win Open Mixed Doubles on the Gold Coast.",
        "vi": "Cùng Sarah Burr giành chức vô địch đôi nam nữ mở rộng tại Gold Coast."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "National Pickleball League Season 3 - team title",
        "vi": "National Pickleball League mùa giải thứ 3 - vô địch đồng đội"
      },
      "detail": {
        "en": "Captained Outback to the championship and was named Finals MVP.",
        "vi": "Dẫn dắt Outback giành chức vô địch với vai trò đội trưởng và nhận danh hiệu vận động viên xuất sắc nhất vòng chung kết."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "AO Pickleball Slam - team title",
        "vi": "AO Pickleball Slam - vô địch đồng đội"
      },
      "detail": {
        "en": "Won with Hosier - Pink alongside Joseph Wild, Michaela Haet and Nicola Schoeman at the Australian Open invitational in Melbourne.",
        "vi": "Là thành viên đội vô địch Hosier - Pink cùng Joseph Wild, Michaela Haet và Nicola Schoeman tại giải mời thuộc Australian Open ở Melbourne."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "NPL Mid-Season Festival - mixed doubles",
        "vi": "NPL Mid-Season Festival - vô địch đôi nam nữ"
      },
      "detail": {
        "en": "Won the mixed doubles title with Katy Hart.",
        "vi": "Cùng Katy Hart giành chức vô địch đôi nam nữ."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Who is Harrison Brown?",
        "a": "Harrison Brown is a professional pickleball player representing Australia and based on the Gold Coast, Queensland. He finished 2025 as Pickleball Australia's year-end No. 1 in men's singles."
      },
      {
        "q": "What is Harrison Brown's DUPR rating?",
        "a": "His official National Pickleball League profile lists a singles DUPR of 5.646 and a doubles DUPR of 5.650."
      },
      {
        "q": "What titles has Harrison Brown won in Australia?",
        "a": "He won Open Men's Singles and Open Mixed Doubles with Sarah Burr at the 2025 Australian Pickleball Championships. He also captained Outback to the NPL Season 3 title and won the 2026 NPL Mid-Season Festival mixed doubles title with Katy Hart."
      },
      {
        "q": "How did Harrison Brown perform at the PPA Masters in California?",
        "a": "At the January 2026 Carvana PPA Masters, he beat Armaan Bhatia 11-6, 7-11, 11-5 in the men's singles round of 128. He then took a game off No. 10 seed John Lucian Goins before losing 3-11, 11-5, 4-11."
      },
      {
        "q": "What is Harrison Brown's tennis background?",
        "a": "He trained at the Smith Stearns Tennis Academy in South Carolina before playing four seasons of NCAA Division I tennis at the University of Michigan. His doubles record there was 45-31."
      }
    ],
    "vi": [
      {
        "q": "Harrison Brown là ai?",
        "a": "Harrison Brown là tay vợt pickleball chuyên nghiệp đại diện Australia, sinh sống tại Gold Coast, Queensland. Anh kết thúc năm 2025 ở vị trí số 1 trên bảng xếp hạng đơn nam cuối năm của Pickleball Australia."
      },
      {
        "q": "Điểm DUPR của Harrison Brown là bao nhiêu?",
        "a": "Hồ sơ chính thức của anh trên National Pickleball League ghi nhận điểm DUPR đơn là 5.646 và đôi là 5.650."
      },
      {
        "q": "Harrison Brown đã giành những danh hiệu nào tại Australia?",
        "a": "Anh vô địch đơn nam mở rộng và cùng Sarah Burr giành chức vô địch đôi nam nữ mở rộng tại Australian Pickleball Championships năm 2025. Anh cũng dẫn dắt Outback giành chức vô địch mùa giải thứ 3 của NPL với vai trò đội trưởng và cùng Katy Hart vô địch đôi nam nữ tại NPL Mid-Season Festival năm 2026."
      },
      {
        "q": "Harrison Brown thi đấu thế nào tại PPA Masters ở California?",
        "a": "Tại Carvana PPA Masters vào tháng 1 năm 2026, anh đánh bại Armaan Bhatia với tỷ số 11-6, 7-11, 11-5 ở vòng 128 nội dung đơn nam. Sau đó, anh thắng một ván trước hạt giống số 10 John Lucian Goins nhưng thua chung cuộc với tỷ số 3-11, 11-5, 4-11."
      },
      {
        "q": "Harrison Brown có nền tảng quần vợt như thế nào?",
        "a": "Anh từng tập luyện tại Smith Stearns Tennis Academy ở South Carolina trước khi thi đấu bốn mùa quần vợt NCAA Division I cho University of Michigan. Thành tích đánh đôi của anh tại đây là 45-31."
      }
    ]
  },
  "newsSlugToken": "harrison-brown",
  "newsTitleToken": "Harrison Brown"
};

export const MIHAE_KWON: PlayerProfile = {
  "slug": "mihae-kwon",
  "name": "Mihae Kwon",
  "hasVi": true,
  "country": {
    "en": "South Korea",
    "vi": "Hàn Quốc"
  },
  "countryCode": "kr",
  "tourLabel": "PPA Tour Asia / MLP Asia",
  "dupr": {
    "note": {
      "en": "No current DUPR rating was available from the public dupr.com rankings as of Dec 2, 2026.",
      "vi": "Chưa có điểm DUPR hiện tại trên bảng xếp hạng công khai của dupr.com tính đến ngày 2 tháng 12 năm 2026."
    }
  },
  "extraStats": [
    {
      "label": {
        "en": "UPA Asia",
        "vi": "UPA Asia"
      },
      "value": {
        "en": "Trailblazers Class of 2026",
        "vi": "Khóa Trailblazers 2026"
      },
      "sub": {
        "en": "Two-year UPA Asia pro contract",
        "vi": "Hợp đồng chuyên nghiệp UPA Asia thời hạn 2 năm"
      }
    }
  ],
  "heroImage": "/images/players/mihae-kwon-hero.webp",
  "heroImage768": "/images/players/mihae-kwon-hero-768.webp",
  "heroAlt": {
    "en": "Mihae Kwon, wearing a white dress, hits a two-handed backhand alone at the net on an outdoor pickleball court.",
    "vi": "Mihae Kwon mặc váy trắng, một mình thực hiện cú trái tay bằng hai tay ở sát lưới trên sân pickleball ngoài trời."
  },
  "meta": {
    "en": {
      "title": "Mihae Kwon - Profile, Rankings, Titles and News",
      "description": "Mihae Kwon represents South Korea and won women's doubles silver at the Panas Malaysia Open 2025 and Macao Open 2026."
    },
    "vi": {
      "title": "Mihae Kwon - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Mihae Kwon đại diện Hàn Quốc và giành huy chương bạc đôi nữ tại Panas Malaysia Open 2025 và Macao Open 2026."
    }
  },
  "bio": {
    "en": [
      "Mihae Kwon is a professional pickleball player representing South Korea. Her PPA Tour Asia results include medals in women's singles, women's doubles and mixed doubles.",
      "Kwon won women's doubles silver with Yufei Long at the Panas Malaysia Open 2025, the first event PPA Tour Asia ever staged. At the Panas Kuala Lumpur Open 2026, she earned women's singles bronze after beating No. 3 seed Yufei Long in the quarterfinals, marking her first singles run beyond the round of 16. She also won women's doubles silver with Ho Tam at the Macao Open 2026 and mixed doubles silver with Julian Chow at the Tomaz Cup 2026.",
      "Her team-league background includes a substitute role with the Melbourne Mavericks in 2024 and a place on Mumbai Pickle Power in World Pickleball League Season 1, where match coverage called her the \"Ice Queen\". She was named to the UPA Asia Trailblazers Class of 2026 on a two-year UPA Asia Pro Contract and drafted by THE DOTS TOKYO in MLP Asia."
    ],
    "vi": [
      "Mihae Kwon là vận động viên pickleball chuyên nghiệp đại diện Hàn Quốc. Cô đã giành huy chương ở các nội dung đơn nữ, đôi nữ và đôi nam nữ trên PPA Tour Asia.",
      "Kwon giành huy chương bạc đôi nữ cùng Yufei Long tại Panas Malaysia Open 2025, giải đấu đầu tiên do PPA Tour Asia tổ chức. Tại Panas Kuala Lumpur Open 2026, cô giành huy chương đồng đơn nữ sau khi đánh bại hạt giống số 3 Yufei Long ở tứ kết, đánh dấu lần đầu vượt qua vòng 16 tay vợt ở nội dung đơn. Cô cũng giành huy chương bạc đôi nữ cùng Ho Tam tại Macao Open 2026 và huy chương bạc đôi nam nữ cùng Julian Chow tại Tomaz Cup 2026.",
      "Kwon từng giữ vai trò dự bị cho Melbourne Mavericks vào năm 2024 và góp mặt trong đội hình Mumbai Pickle Power ở mùa giải đầu tiên của World Pickleball League. Trong phần tường thuật trận đấu tại giải, cô được gọi là \"Ice Queen\". Cô được chọn vào khóa 2026 của chương trình UPA Asia Trailblazers và nhận hợp đồng thi đấu chuyên nghiệp có thời hạn hai năm với UPA Asia, đồng thời được THE DOTS TOKYO tuyển chọn tại MLP Asia."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Panas Malaysia Open 2025 - Women's doubles silver",
        "vi": "Panas Malaysia Open 2025 - Huy chương bạc đôi nữ"
      },
      "detail": {
        "en": "Kwon partnered with Yufei Long to win silver at the first event PPA Tour Asia ever staged.",
        "vi": "Kwon cùng Yufei Long giành huy chương bạc tại giải đấu đầu tiên do PPA Tour Asia tổ chức."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Macao Open 2026 - Women's doubles silver",
        "vi": "Macao Open 2026 - Huy chương bạc đôi nữ"
      },
      "detail": {
        "en": "Kwon won women's doubles silver alongside Ho Tam.",
        "vi": "Kwon giành huy chương bạc đôi nữ cùng Ho Tam."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Panas Kuala Lumpur Open 2026 - Women's singles bronze",
        "vi": "Panas Kuala Lumpur Open 2026 - Huy chương đồng đơn nữ"
      },
      "detail": {
        "en": "Kwon beat No. 3 seed Yufei Long in the quarterfinals and earned bronze in her first singles run beyond the round of 16.",
        "vi": "Kwon đánh bại hạt giống số 3 Yufei Long ở tứ kết và giành huy chương đồng trong lần đầu vượt qua vòng 16 tay vợt ở nội dung đơn."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Tomaz Cup 2026 - Mixed doubles silver",
        "vi": "Tomaz Cup 2026 - Huy chương bạc đôi nam nữ"
      },
      "detail": {
        "en": "Kwon partnered with Julian Chow to win mixed doubles silver.",
        "vi": "Kwon cùng Julian Chow giành huy chương bạc đôi nam nữ."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Which country does Mihae Kwon represent in professional pickleball?",
        "a": "Mihae Kwon represents South Korea."
      },
      {
        "q": "What is Mihae Kwon's best result on PPA Tour Asia?",
        "a": "Her best results include women's doubles silver at the Panas Malaysia Open 2025 with Yufei Long and at the Macao Open 2026 with Ho Tam. She also won women's singles bronze at the Panas Kuala Lumpur Open 2026."
      },
      {
        "q": "Who did Mihae Kwon upset at the Panas Kuala Lumpur Open 2026?",
        "a": "She defeated No. 3 seed Yufei Long of China 8-11, 11-8, 11-9 in the women's singles quarterfinals."
      },
      {
        "q": "Which MLP Asia team drafted Mihae Kwon?",
        "a": "THE DOTS TOKYO selected her in Round 2 with pick 11 of the inaugural MLP Asia International Draft."
      },
      {
        "q": "Is Mihae Kwon part of the UPA Asia Trailblazers Program?",
        "a": "Yes. She was named to the Class of 2026 on 14 January 2026 and received a two-year UPA Asia Pro Contract."
      }
    ],
    "vi": [
      {
        "q": "Mihae Kwon đại diện quốc gia nào khi thi đấu pickleball chuyên nghiệp?",
        "a": "Mihae Kwon đại diện Hàn Quốc."
      },
      {
        "q": "Thành tích tốt nhất của Mihae Kwon trên PPA Tour Asia là gì?",
        "a": "Các thành tích tốt nhất của cô gồm huy chương bạc đôi nữ tại Panas Malaysia Open 2025 cùng Yufei Long và Macao Open 2026 cùng Ho Tam. Cô cũng giành huy chương đồng đơn nữ tại Panas Kuala Lumpur Open 2026."
      },
      {
        "q": "Mihae Kwon đã gây bất ngờ khi đánh bại ai tại Panas Kuala Lumpur Open 2026?",
        "a": "Cô đánh bại Yufei Long của Trung Quốc, hạt giống số 3, với tỷ số 8-11, 11-8, 11-9 ở tứ kết đơn nữ."
      },
      {
        "q": "Đội MLP Asia nào đã tuyển chọn Mihae Kwon?",
        "a": "THE DOTS TOKYO chọn cô ở vòng 2, lượt chọn 11 tại MLP Asia International Draft đầu tiên."
      },
      {
        "q": "Mihae Kwon có thuộc UPA Asia Trailblazers Program không?",
        "a": "Có. Cô được chọn vào khóa 2026 của chương trình UPA Asia Trailblazers vào ngày 14 tháng 1 năm 2026 và nhận hợp đồng thi đấu chuyên nghiệp có thời hạn hai năm với UPA Asia."
      }
    ]
  },
  "newsSlugToken": "mihae-kwon",
  "newsTitleToken": "Mihae Kwon"
};

export const LAUREN_STRATMAN: PlayerProfile = {
  "slug": "lauren-stratman",
  "name": "Lauren Stratman",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour / APP Tour",
  "dupr": {
    "singles": "5.635",
    "doubles": "5.678",
    "note": {
      "en": "From her DUPR profile, read on December 3, 2026.",
      "vi": "Theo hồ sơ DUPR của cô, đọc ngày 3 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2020,
  "heightCm": 170,
  "plays": {
    "en": "Right-handed",
    "vi": "Thuận tay phải"
  },
  "residence": {
    "en": "Nashville, Tennessee",
    "vi": "Nashville, Tennessee"
  },
  "heroImage": "/images/players/lauren-stratman-hero.webp",
  "heroImage768": "/images/players/lauren-stratman-hero-768.webp",
  "heroAlt": {
    "en": "Lauren Stratman is alone on court in a pink top and dark visor, holding her paddle with both hands, with a blue PPA Tour backdrop behind her.",
    "vi": "Lauren Stratman một mình trên sân, mặc áo màu hồng và đội mũ lưỡi trai không có phần chóp màu tối, cầm vợt bằng cả hai tay, phía sau là phông nền PPA Tour màu xanh dương."
  },
  "meta": {
    "en": {
      "title": "Lauren Stratman - Profile, Rankings, Titles and News",
      "description": "Lauren Stratman represents the United States and has DUPR ratings of 5.635 in singles and 5.678 in doubles."
    },
    "vi": {
      "title": "Lauren Stratman - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Lauren Stratman đại diện Hoa Kỳ và có điểm DUPR 5.635 ở nội dung đơn, 5.678 ở nội dung đôi."
    }
  },
  "bio": {
    "en": [
      "Lauren Stratman is a professional pickleball player representing the United States and based in Nashville, Tennessee. The right-handed player stands 170 cm tall. Her current DUPR ratings are 5.635 in singles and 5.678 in doubles.",
      "Stratman came to pickleball from D1 tennis at Columbia and Westmont. She started playing pickleball in 2018, entered her first tournament in February 2019 and turned pro in 2020. She finished 2021 as the APP Tour's No. 1 women's player and has won several APP gold medals. Her PPA results include reaching the PPA Masters women's doubles final and the PPA Arizona Grand Slam mixed doubles final.",
      "Stratman grew up in Santa Barbara, California, and is known by the nickname Lolo. She has been engaged to PPA pro Julian Arnold since May 2025."
    ],
    "vi": [
      "Lauren Stratman là tay vợt pickleball chuyên nghiệp đại diện Hoa Kỳ, hiện sinh sống tại Nashville, Tennessee. Cô thuận tay phải và cao 170 cm. Điểm DUPR hiện tại của cô là 5.635 ở nội dung đơn và 5.678 ở nội dung đôi.",
      "Trước khi đến với pickleball, Stratman chơi quần vợt D1 tại Columbia và Westmont. Cô bắt đầu chơi pickleball vào năm 2018, dự giải đấu đầu tiên vào tháng 2 năm 2019 và chuyển sang chuyên nghiệp vào năm 2020. Cô kết thúc năm 2021 với tư cách là tay vợt nữ số 1 của APP Tour và đã giành nhiều huy chương vàng APP. Tại PPA, cô từng vào chung kết đôi nữ PPA Masters và chung kết đôi nam nữ PPA Arizona Grand Slam.",
      "Stratman lớn lên tại Santa Barbara, California, và được biết đến với biệt danh Lolo. Cô đã đính hôn với Julian Arnold, một tay vợt chuyên nghiệp thi đấu tại PPA Tour, từ tháng 5 năm 2025."
    ]
  },
  "titles": [],
  "faq": {
    "en": [
      {
        "q": "Which country does Lauren Stratman represent?",
        "a": "Lauren Stratman represents the United States."
      },
      {
        "q": "What are Lauren Stratman's DUPR ratings?",
        "a": "Her DUPR ratings are 5.635 in singles and 5.678 in doubles."
      },
      {
        "q": "When did Lauren Stratman start playing pickleball and turn pro?",
        "a": "She started playing pickleball in 2018 and turned pro in 2020."
      },
      {
        "q": "What are Lauren Stratman's main career results?",
        "a": "She finished 2021 as the APP Tour's No. 1 women's player. She also reached the PPA Masters women's doubles final and the PPA Arizona Grand Slam mixed doubles final."
      },
      {
        "q": "Who is Lauren Stratman engaged to?",
        "a": "She is engaged to PPA pro Julian Arnold."
      }
    ],
    "vi": [
      {
        "q": "Lauren Stratman đại diện quốc gia nào?",
        "a": "Lauren Stratman đại diện Hoa Kỳ."
      },
      {
        "q": "Điểm DUPR của Lauren Stratman là bao nhiêu?",
        "a": "Điểm DUPR của cô là 5.635 ở nội dung đơn và 5.678 ở nội dung đôi."
      },
      {
        "q": "Lauren Stratman bắt đầu chơi pickleball và chuyển sang chuyên nghiệp khi nào?",
        "a": "Cô bắt đầu chơi pickleball vào năm 2018 và chuyển sang chuyên nghiệp vào năm 2020."
      },
      {
        "q": "Những thành tích chính trong sự nghiệp của Lauren Stratman là gì?",
        "a": "Cô kết thúc năm 2021 với tư cách là tay vợt nữ số 1 của APP Tour. Cô cũng từng vào chung kết đôi nữ PPA Masters và chung kết đôi nam nữ PPA Arizona Grand Slam."
      },
      {
        "q": "Lauren Stratman đính hôn với ai?",
        "a": "Cô đã đính hôn với Julian Arnold, một tay vợt chuyên nghiệp thi đấu tại PPA Tour."
      }
    ]
  },
  "newsSlugToken": "lauren-stratman",
  "newsTitleToken": "Lauren Stratman"
};

export const ALLYCE_JONES: PlayerProfile = {
  "slug": "allyce-jones",
  "name": "Allyce Jones",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "dupr": {
    "singles": "5.386",
    "doubles": "5.829",
    "note": {
      "en": "From her DUPR profile, read on December 3, 2026.",
      "vi": "Theo hồ sơ DUPR của cô, đọc ngày 3 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2021,
  "heightCm": 157,
  "plays": {
    "en": "Right-handed",
    "vi": "Thuận tay phải"
  },
  "residence": {
    "en": "Pleasant Grove, Utah",
    "vi": "Pleasant Grove, Utah"
  },
  "heroImage": "/images/players/allyce-jones-hero.webp",
  "heroImage768": "/images/players/allyce-jones-hero-768.webp",
  "heroAlt": {
    "en": "Allyce Jones celebrates alone with both arms raised and her paddle held high, wearing a white top and black skirt in front of a crowd.",
    "vi": "Allyce Jones ăn mừng một mình với hai tay giơ cao và cầm vợt trên cao, mặc áo trắng và váy đen trước đám đông."
  },
  "meta": {
    "en": {
      "title": "Allyce Jones - Profile, Rankings, Titles and News",
      "description": "Allyce Jones is a right-handed United States pro with DUPR ratings of 5.386 in singles and 5.829 in doubles."
    },
    "vi": {
      "title": "Allyce Jones - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Allyce Jones là vận động viên pickleball chuyên nghiệp thuận tay phải của Hoa Kỳ, có DUPR đơn 5.386 và đôi 5.829."
    }
  },
  "bio": {
    "en": [
      "Allyce Jones, known as Mighty Mouse, is a right-handed professional pickleball player representing the United States. She is 157 cm tall, lives in Pleasant Grove, Utah, and has DUPR ratings of 5.386 in singles and 5.829 in doubles.",
      "She turned pro in 2021 after starting pickleball in her school gym. Her biggest listed title is the 2025 PPA Tour Asia Fukuoka Open mixed doubles gold. Her coaching page reports 20 professional medals: 1 gold, 7 silver, and 12 bronze.",
      "A former D1 volleyball libero at Utah Valley and a championship-winning volleyball coach, Jones is known for diving and rolling returns. She plays for the Utah Black Diamonds in MLP as she continues her professional pickleball career."
    ],
    "vi": [
      "Allyce Jones, có biệt danh Mighty Mouse, là vận động viên pickleball chuyên nghiệp thuận tay phải đại diện cho Hoa Kỳ. Cô cao 157 cm, sống tại Pleasant Grove, Utah, và có điểm DUPR đơn 5.386, đôi 5.829.",
      "Cô chuyển sang thi đấu chuyên nghiệp vào năm 2021 sau khi bắt đầu chơi pickleball tại phòng thể dục của trường. Danh hiệu nổi bật nhất được nêu là chức vô địch đôi nam nữ tại PPA Tour Asia Fukuoka Open 2025. Trang huấn luyện của cô ghi nhận 20 huy chương chuyên nghiệp: 1 vàng, 7 bạc và 12 đồng.",
      "Từng là libero bóng chuyền D1 tại Utah Valley và là huấn luyện viên bóng chuyền từng vô địch, Jones nổi tiếng với những pha cứu bóng bằng cách lao người và lăn trên sân. Cô thi đấu cho Utah Black Diamonds tại MLP và tiếp tục sự nghiệp pickleball chuyên nghiệp."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "PPA Tour Asia Fukuoka Open Mixed Doubles",
        "vi": "Đôi nam nữ PPA Tour Asia Fukuoka Open"
      },
      "detail": {
        "en": "Won gold in mixed doubles; her partner is not recorded.",
        "vi": "Giành huy chương vàng nội dung đôi nam nữ; không có thông tin về bạn đánh cặp."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What are Allyce Jones's DUPR ratings?",
        "a": "Her singles rating is 5.386 and her doubles rating is 5.829."
      },
      {
        "q": "When did Allyce Jones turn pro?",
        "a": "She turned pro in 2021."
      },
      {
        "q": "What is Allyce Jones's biggest listed pickleball title?",
        "a": "She won gold in mixed doubles at the PPA Tour Asia Fukuoka Open in 2025."
      },
      {
        "q": "Which team does Allyce Jones play for in MLP?",
        "a": "She plays for the Utah Black Diamonds."
      },
      {
        "q": "What is Allyce Jones's volleyball background?",
        "a": "She was a D1 libero at Utah Valley and later became a championship-winning volleyball coach."
      }
    ],
    "vi": [
      {
        "q": "Điểm DUPR của Allyce Jones là bao nhiêu?",
        "a": "Điểm đơn của cô là 5.386 và điểm đôi là 5.829."
      },
      {
        "q": "Allyce Jones chuyển sang thi đấu chuyên nghiệp khi nào?",
        "a": "Cô chuyển sang thi đấu chuyên nghiệp vào năm 2021."
      },
      {
        "q": "Danh hiệu pickleball nổi bật nhất được nêu của Allyce Jones là gì?",
        "a": "Cô giành huy chương vàng đôi nam nữ tại PPA Tour Asia Fukuoka Open năm 2025."
      },
      {
        "q": "Allyce Jones thi đấu cho đội nào tại MLP?",
        "a": "Cô thi đấu cho Utah Black Diamonds."
      },
      {
        "q": "Allyce Jones có nền tảng bóng chuyền như thế nào?",
        "a": "Cô từng là libero D1 tại Utah Valley và sau đó trở thành huấn luyện viên bóng chuyền từng vô địch."
      }
    ]
  },
  "newsSlugToken": "allyce-jones",
  "newsTitleToken": "Allyce Jones"
};

export const LINDSEY_NEWMAN: PlayerProfile = {
  "slug": "lindsey-newman",
  "name": "Lindsey Newman",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "dupr": {
    "singles": "4.878",
    "doubles": "5.586",
    "note": {
      "en": "From her DUPR profile, read on December 3, 2026.",
      "vi": "Theo hồ sơ DUPR của cô, đọc ngày 3 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2017,
  "plays": {
    "en": "Right-handed",
    "vi": "Thuận tay phải"
  },
  "residence": {
    "en": "Queen Creek, Arizona",
    "vi": "Queen Creek, Arizona"
  },
  "heroImage": "/images/players/lindsey-newman-hero.webp",
  "heroImage768": "/images/players/lindsey-newman-hero-768.webp",
  "heroAlt": {
    "en": "Lindsey Newman smiles alone while holding her signature Gamma paddle and a gold medal at the 2021 Nationals.",
    "vi": "Lindsey Newman xuất hiện một mình, mỉm cười và cầm cây vợt Gamma phiên bản riêng của cô cùng một huy chương vàng tại Nationals 2021."
  },
  "meta": {
    "en": {
      "title": "Lindsey Newman - Profile, Rankings, Titles and News",
      "description": "Lindsey Newman is a right-handed American pickleball pro with DUPR ratings of 4.878 in singles and 5.586 in doubles."
    },
    "vi": {
      "title": "Lindsey Newman - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Lindsey Newman là vận động viên pickleball chuyên nghiệp người Mỹ thuận tay phải, với điểm DUPR đơn là 4.878 và điểm DUPR đôi là 5.586."
    }
  },
  "bio": {
    "en": [
      "Lindsey Newman represents the United States and is based in Queen Creek, Arizona. Her DUPR ratings are 4.878 in singles and 5.586 in doubles.",
      "She turned pro in 2017 after playing Division I tennis at Seattle University, and took up pickleball while officiating women's college basketball. In 2021, she won the USA Pickleball National Championships mixed doubles title with her brother Riley Newman while six months pregnant. She also won gold at her first-ever 5.0 tournament with Riley.",
      "Raised on Whidbey Island, Washington, Newman earned a sociology degree at Seattle University and is a PCI-certified teacher. She plays for the Atlanta Bouncers in MLP."
    ],
    "vi": [
      "Lindsey Newman đại diện Hoa Kỳ và sống tại Queen Creek, Arizona. DUPR của cô là 4.878 ở nội dung đơn và 5.586 ở nội dung đôi.",
      "Cô thi đấu chuyên nghiệp từ năm 2017, sau khi thi đấu quần vợt đại học hạng I tại Seattle University, và bắt đầu chơi pickleball khi đang làm trọng tài bóng rổ nữ cấp đại học. Năm 2021, cô cùng em trai Riley Newman giành danh hiệu đôi nam nữ tại USA Pickleball National Championships khi đang mang thai 6 tháng. Cô cũng giành huy chương vàng ở giải đấu 5.0 đầu tiên của mình cùng Riley.",
      "Lớn lên ở Whidbey Island, Washington, Newman lấy bằng xã hội học tại Seattle University và là giáo viên được chứng nhận PCI. Cô thi đấu cho Atlanta Bouncers tại MLP."
    ]
  },
  "titles": [
    {
      "year": 2021,
      "title": {
        "en": "USA Pickleball National Championships mixed doubles title",
        "vi": "Danh hiệu đôi nam nữ tại USA Pickleball National Championships"
      },
      "detail": {
        "en": "Won with her brother Riley Newman while six months pregnant.",
        "vi": "Giành danh hiệu cùng em trai Riley Newman khi đang mang thai 6 tháng."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Which country does Lindsey Newman represent?",
        "a": "She represents the United States."
      },
      {
        "q": "What are her DUPR ratings?",
        "a": "Her singles rating is 4.878 and her doubles rating is 5.586."
      },
      {
        "q": "Where does she live?",
        "a": "She lives in Queen Creek, Arizona."
      },
      {
        "q": "Which MLP team does she play for?",
        "a": "She plays for the Atlanta Bouncers."
      },
      {
        "q": "What title did she win at the 2021 USA Pickleball National Championships?",
        "a": "She won the mixed doubles title with her brother Riley Newman."
      }
    ],
    "vi": [
      {
        "q": "Lindsey Newman đại diện cho quốc gia nào?",
        "a": "Cô đại diện Hoa Kỳ."
      },
      {
        "q": "DUPR của cô là bao nhiêu?",
        "a": "Điểm đơn của cô là 4.878 và điểm đôi là 5.586."
      },
      {
        "q": "Cô sống ở đâu?",
        "a": "Cô sống tại Queen Creek, Arizona."
      },
      {
        "q": "Cô thi đấu cho đội MLP nào?",
        "a": "Cô thi đấu cho Atlanta Bouncers."
      },
      {
        "q": "Cô đã giành danh hiệu nào tại USA Pickleball National Championships năm 2021?",
        "a": "Cô giành danh hiệu đôi nam nữ cùng em trai Riley Newman."
      }
    ]
  },
  "newsSlugToken": "lindsey-newman",
  "newsTitleToken": "Lindsey Newman"
};

export const TYLER_LOONG: PlayerProfile = {
  "slug": "tyler-loong",
  "name": "Tyler Loong",
  "hasVi": true,
  "country": {
    "en": "United States",
    "vi": "Hoa Kỳ"
  },
  "countryCode": "us",
  "tourLabel": "PPA Tour",
  "dupr": {
    "singles": "6.388",
    "doubles": "6.513",
    "note": {
      "en": "From his DUPR profile, read on December 3, 2026.",
      "vi": "Theo hồ sơ DUPR của anh, đọc ngày 3 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2020,
  "heightCm": 182,
  "plays": {
    "en": "Left-handed",
    "vi": "Thuận tay trái"
  },
  "residence": {
    "en": "Vineyard, Utah",
    "vi": "Vineyard, Utah"
  },
  "heroImage": "/images/players/tyler-loong-hero.webp",
  "heroImage768": "/images/players/tyler-loong-hero-768.webp",
  "heroAlt": {
    "en": "Tyler Loong, alone in a light blue kit, hits a two-handed backhand in front of a blue PPA Tour backdrop.",
    "vi": "Tyler Loong mặc trang phục xanh lam nhạt, một mình thực hiện cú trái tay bằng hai tay trước phông nền PPA Tour màu xanh lam."
  },
  "meta": {
    "en": {
      "title": "Tyler Loong - Profile, Rankings, Titles and News",
      "description": "Tyler Loong represents the United States, has DUPR ratings of 6.388 in singles and 6.513 in doubles, and plays for the Utah Black Diamonds."
    },
    "vi": {
      "title": "Tyler Loong - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Tyler Loong đại diện Hoa Kỳ, có chỉ số DUPR đơn 6.388, đôi 6.513 và thi đấu cho Utah Black Diamonds."
    }
  },
  "bio": {
    "en": [
      "Tyler Loong is a professional pickleball player representing the United States. The left-hander stands 182 cm tall and lives in Vineyard, Utah. His current DUPR ratings are 6.388 in singles and 6.513 in doubles.",
      "Introduced to pickleball by a neighbor around 2014, Loong turned pro in 2020. In 2025, he won the PPA Tour Asia Fukuoka Open men's doubles title with Connor Garnett, defeating Miyoshi/Stirling 2-0 in the final.",
      "Originally from Salt Lake City, Utah, Loong played D1 tennis at BYU, graduated in sociology and worked in higher-education sports management before going pro. Known as the \"Erne King,\" he is recognized for turning rallies into Erne attacks. He also plays for the Utah Black Diamonds in MLP."
    ],
    "vi": [
      "Tyler Loong là tay vợt pickleball chuyên nghiệp đại diện Hoa Kỳ. Anh thuận tay trái, cao 182 cm và sống tại Vineyard, Utah. Chỉ số DUPR hiện tại của anh là 6.388 ở nội dung đơn và 6.513 ở nội dung đôi.",
      "Được một người hàng xóm giới thiệu môn pickleball vào khoảng năm 2014, Loong chuyển sang thi đấu chuyên nghiệp năm 2020. Năm 2025, anh cùng Connor Garnett giành chức vô địch đôi nam PPA Tour Asia Fukuoka Open sau khi thắng Miyoshi/Stirling 2-0 trong trận chung kết.",
      "Đến từ Salt Lake City, Utah, Loong từng chơi quần vợt D1 tại BYU, tốt nghiệp ngành xã hội học và làm công việc quản lý thể thao trong lĩnh vực giáo dục đại học trước khi thi đấu chuyên nghiệp. Mang biệt danh \"Erne King\", anh nổi tiếng với khả năng chuyển các loạt bóng qua lại thành những pha tấn công Erne. Anh cũng khoác áo Utah Black Diamonds tại MLP."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "PPA Tour Asia Fukuoka Open men's doubles champion",
        "vi": "Vô địch đôi nam PPA Tour Asia Fukuoka Open"
      },
      "detail": {
        "en": "Won the title with Connor Garnett, defeating Miyoshi/Stirling 2-0 in the final.",
        "vi": "Giành chức vô địch cùng Connor Garnett sau khi đánh bại Miyoshi/Stirling 2-0 trong trận chung kết."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What are Tyler Loong's DUPR ratings?",
        "a": "His DUPR ratings are 6.388 in singles and 6.513 in doubles."
      },
      {
        "q": "When did Tyler Loong turn pro?",
        "a": "He turned pro in 2020 after being introduced to pickleball by a neighbor around 2014."
      },
      {
        "q": "Which MLP team does Tyler Loong play for?",
        "a": "He plays for the Utah Black Diamonds in MLP."
      },
      {
        "q": "Which title did Tyler Loong win with Connor Garnett?",
        "a": "They won the PPA Tour Asia Fukuoka Open men's doubles title in 2025, beating Miyoshi/Stirling 2-0 in the final."
      },
      {
        "q": "Why is Tyler Loong known as the \"Erne King\"?",
        "a": "He is known for turning rallies into Erne attacks. He made 10 Ernes in a Las Vegas Cup semifinal with Connor Garnett."
      }
    ],
    "vi": [
      {
        "q": "Chỉ số DUPR của Tyler Loong là bao nhiêu?",
        "a": "Chỉ số DUPR của anh là 6.388 ở nội dung đơn và 6.513 ở nội dung đôi."
      },
      {
        "q": "Tyler Loong chuyển sang thi đấu chuyên nghiệp khi nào?",
        "a": "Anh chuyển sang thi đấu chuyên nghiệp năm 2020 sau khi được một người hàng xóm giới thiệu môn pickleball vào khoảng năm 2014."
      },
      {
        "q": "Tyler Loong thi đấu cho đội nào tại MLP?",
        "a": "Anh thi đấu cho Utah Black Diamonds tại MLP."
      },
      {
        "q": "Tyler Loong đã giành danh hiệu nào cùng Connor Garnett?",
        "a": "Họ giành chức vô địch đôi nam PPA Tour Asia Fukuoka Open năm 2025 sau khi thắng Miyoshi/Stirling 2-0 trong trận chung kết."
      },
      {
        "q": "Vì sao Tyler Loong được biết đến với biệt danh \"Erne King\"?",
        "a": "Anh nổi tiếng với khả năng chuyển các loạt bóng qua lại thành những pha tấn công Erne. Anh đã thực hiện 10 pha Erne trong một trận bán kết Las Vegas Cup cùng Connor Garnett."
      }
    ]
  },
  "newsSlugToken": "tyler-loong",
  "newsTitleToken": "Tyler Loong"
};

export const RAFAEL_LENHARD: PlayerProfile = {
  "slug": "rafael-lenhard",
  "name": "Rafael Lenhard",
  "hasVi": true,
  "country": {
    "en": "Brazil",
    "vi": "Brazil"
  },
  "countryCode": "br",
  "tourLabel": "PPA Tour",
  "dupr": {
    "singles": "5.846",
    "doubles": "5.282",
    "note": {
      "en": "From his DUPR profile, read on December 3, 2026.",
      "vi": "Theo hồ sơ DUPR của anh, đọc ngày 3 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2024,
  "plays": {
    "en": "Right-handed",
    "vi": "Thuận tay phải"
  },
  "residence": {
    "en": "Las Vegas, Nevada",
    "vi": "Las Vegas, Nevada"
  },
  "heroImage": "/images/players/rafael-lenhard-hero.webp",
  "heroImage768": "/images/players/rafael-lenhard-hero-768.webp",
  "heroAlt": {
    "en": "Rafael Lenhard stands alone in a ready stance, holding his Selkirk paddle with both hands on a blue court, wearing a white shirt and black cap.",
    "vi": "Rafael Lenhard đứng một mình trong tư thế sẵn sàng, cầm vợt Selkirk bằng cả hai tay trên sân màu xanh, mặc áo trắng và đội mũ đen."
  },
  "meta": {
    "en": {
      "title": "Rafael Lenhard - Profile, Rankings, Titles and News",
      "description": "Brazilian pro Rafael Lenhard is based in Las Vegas and competes on tour and for the SoCal Hard Eights."
    },
    "vi": {
      "title": "Rafael Lenhard - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Tay vợt chuyên nghiệp người Brazil Rafael Lenhard sống tại Las Vegas và thi đấu trên hệ thống giải đấu chuyên nghiệp, đồng thời chơi cho SoCal Hard Eights."
    }
  },
  "bio": {
    "en": [
      "Representing Brazil, Rafael Lenhard is a right-handed player based in Las Vegas, Nevada, who turned pro in 2024. His DUPR ratings are 5.846 in singles and 5.282 in doubles. His 2,650 PPA singles points place him 18th in the singles discipline standings, not as a world ranking.",
      "At the Proton Daytona Beach Open in November 2026, the No. 10 seed beat No. 5 seed Christian Alshon in the men's singles round of 16 after losing the first game 0-11.",
      "Based in Las Vegas, Lenhard also plays for the SoCal Hard Eights in MLP in 2026. The supplied record lists no verified tour title, leaving future results to shape the next step in his career."
    ],
    "vi": [
      "Đại diện Brazil, Rafael Lenhard là tay vợt thuận tay phải sống tại Las Vegas, Nevada và chuyển sang thi đấu chuyên nghiệp vào năm 2024. DUPR của anh là 5.846 ở nội dung đơn và 5.282 ở nội dung đôi. Với 2,650 điểm PPA ở nội dung đơn, anh đứng thứ 18 trong bảng xếp hạng nội dung đơn, không phải thứ hạng thế giới.",
      "Tại Proton Daytona Beach Open vào tháng 11 năm 2026, hạt giống số 10 Lenhard đánh bại hạt giống số 5 Christian Alshon ở vòng 1/8 nội dung đơn nam, sau khi thua ván đầu tiên 0-11.",
      "Sống tại Las Vegas, Lenhard cũng thi đấu cho SoCal Hard Eights ở MLP trong năm 2026. Hồ sơ được cung cấp không ghi nhận danh hiệu nào ở các giải đấu chuyên nghiệp đã được xác minh; những kết quả sắp tới sẽ định hình bước tiếp theo trong sự nghiệp của anh."
    ]
  },
  "titles": [],
  "faq": {
    "en": [
      {
        "q": "Which country does Rafael Lenhard represent?",
        "a": "He represents Brazil."
      },
      {
        "q": "Where is Rafael Lenhard based?",
        "a": "He is based in Las Vegas, Nevada."
      },
      {
        "q": "What are his singles and doubles DUPR ratings?",
        "a": "His singles DUPR is 5.846 and his doubles DUPR is 5.282."
      },
      {
        "q": "What is his PPA singles standing?",
        "a": "His 2,650 PPA singles points place him 18th in the singles discipline standings, not as a world ranking."
      },
      {
        "q": "What was his result at the Proton Daytona Beach Open?",
        "a": "In November 2026, the No. 10 seed beat No. 5 seed Christian Alshon in the men's singles round of 16 after losing the first game 0-11."
      }
    ],
    "vi": [
      {
        "q": "Rafael Lenhard đại diện cho quốc gia nào?",
        "a": "Anh đại diện Brazil."
      },
      {
        "q": "Rafael Lenhard sống ở đâu?",
        "a": "Anh sống tại Las Vegas, Nevada."
      },
      {
        "q": "DUPR nội dung đơn và đôi của anh là bao nhiêu?",
        "a": "DUPR đơn của anh là 5.846 và DUPR đôi là 5.282."
      },
      {
        "q": "Thứ hạng PPA đơn của anh là gì?",
        "a": "Với 2,650 điểm PPA ở nội dung đơn, anh đứng thứ 18 trong bảng xếp hạng nội dung đơn, không phải thứ hạng thế giới."
      },
      {
        "q": "Anh đạt kết quả gì tại Proton Daytona Beach Open?",
        "a": "Vào tháng 11 năm 2026, hạt giống số 10 đánh bại hạt giống số 5 Christian Alshon ở vòng 1/8 nội dung đơn nam, sau khi thua ván đầu tiên 0-11."
      }
    ]
  },
  "newsSlugToken": "rafael-lenhard",
  "newsTitleToken": "Rafael Lenhard"
};

export const GEORGE_WALL: PlayerProfile = {
  "slug": "george-wall",
  "name": "George Wall",
  "hasVi": true,
  "country": {
    "en": "Australia",
    "vi": "Úc"
  },
  "countryCode": "au",
  "tourLabel": "PPA Tour / PPA Tour Australia",
  "dupr": {
    "singles": "4.436",
    "doubles": "6.103",
    "note": {
      "en": "From his DUPR profile, read on December 3, 2026.",
      "vi": "Theo hồ sơ DUPR của anh, đọc ngày 3 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2025,
  "heightCm": 190,
  "plays": {
    "en": "Right-handed",
    "vi": "Thuận tay phải"
  },
  "residence": {
    "en": "Hawthorne, Queensland",
    "vi": "Hawthorne, Queensland"
  },
  "heroImage": "/images/players/george-wall-hero.webp",
  "heroImage768": "/images/players/george-wall-hero-768.webp",
  "heroAlt": {
    "en": "A head-and-shoulders portrait of George Wall smiling, wearing a medal lanyard against a dark navy background.",
    "vi": "Ảnh chân dung George Wall từ vai trở lên, đang mỉm cười và đeo dây huy chương trước nền xanh hải quân đậm."
  },
  "meta": {
    "en": {
      "title": "George Wall - Profile, Rankings, Titles and News",
      "description": "Australian pro George Wall has DUPR ratings of 4.436 in singles and 6.103 in doubles."
    },
    "vi": {
      "title": "George Wall - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Vận động viên chuyên nghiệp người Australia George Wall có điểm DUPR đơn 4.436 và đôi 6.103."
    }
  },
  "bio": {
    "en": [
      "George Wall represents Australia and has current DUPR ratings of 4.436 in singles and 6.103 in doubles.",
      "Wall turned pro in 2025. That year, he won Brisbane Cup men's doubles gold with Joey Wild and mixed doubles gold with Roos van Reek, Gold Coast Slam mixed doubles gold with van Reek, and Vietnam Open men's doubles silver with Wild.",
      "He played college tennis at Dartmouth, is 190 cm tall and right-handed, and resides in Hawthorne, Queensland. Joey Wild is his most frequent partner. The supplied information does not name an upcoming event or next goal."
    ],
    "vi": [
      "George Wall đại diện Australia và hiện có điểm DUPR đơn 4.436, đôi 6.103.",
      "Wall chuyển sang thi đấu chuyên nghiệp vào năm 2025. Trong năm đó, anh giành huy chương vàng đôi nam tại Brisbane Cup cùng Joey Wild và huy chương vàng đôi nam nữ cùng Roos van Reek, huy chương vàng đôi nam nữ tại Gold Coast Slam cùng van Reek, cùng huy chương bạc đôi nam tại Vietnam Open với Wild.",
      "Anh từng chơi quần vợt đại học tại Dartmouth, cao 190 cm, thuận tay phải và cư trú tại Hawthorne, Queensland. Joey Wild là đối tác thi đấu thường xuyên nhất của anh. Thông tin được cung cấp không nêu giải đấu sắp tới hay mục tiêu tiếp theo."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Brisbane Cup - Men's Doubles Gold",
        "vi": "Brisbane Cup - Đôi nam, huy chương vàng"
      },
      "detail": {
        "en": "Won gold with Joey Wild.",
        "vi": "Giành huy chương vàng cùng Joey Wild."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Brisbane Cup - Mixed Doubles Gold",
        "vi": "Brisbane Cup - Đôi nam nữ, huy chương vàng"
      },
      "detail": {
        "en": "Won gold with Roos van Reek.",
        "vi": "Giành huy chương vàng cùng Roos van Reek."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Gold Coast Slam - Mixed Doubles Gold",
        "vi": "Gold Coast Slam - Đôi nam nữ, huy chương vàng"
      },
      "detail": {
        "en": "Won gold with van Reek.",
        "vi": "Giành huy chương vàng cùng van Reek."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Vietnam Open - Men's Doubles Silver",
        "vi": "Vietnam Open - Đôi nam, huy chương bạc"
      },
      "detail": {
        "en": "Won silver with Wild.",
        "vi": "Giành huy chương bạc cùng Wild."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What country does George Wall represent?",
        "a": "He represents Australia."
      },
      {
        "q": "What are George Wall's DUPR ratings?",
        "a": "His singles rating is 4.436 and his doubles rating is 6.103."
      },
      {
        "q": "How tall is George Wall?",
        "a": "He is 190 cm tall."
      },
      {
        "q": "Where did George Wall play college tennis?",
        "a": "He played college tennis at Dartmouth."
      },
      {
        "q": "Who is George Wall's most frequent partner?",
        "a": "His most frequent partner is Joey Wild."
      }
    ],
    "vi": [
      {
        "q": "George Wall đại diện cho quốc gia nào?",
        "a": "Anh đại diện Australia."
      },
      {
        "q": "Điểm DUPR của George Wall là bao nhiêu?",
        "a": "Điểm đơn của anh là 4.436 và điểm đôi là 6.103."
      },
      {
        "q": "George Wall cao bao nhiêu?",
        "a": "Anh cao 190 cm."
      },
      {
        "q": "George Wall chơi quần vợt đại học ở đâu?",
        "a": "Anh chơi quần vợt đại học tại Dartmouth."
      },
      {
        "q": "Đối tác thi đấu thường xuyên nhất của George Wall là ai?",
        "a": "Đối tác thi đấu thường xuyên nhất của anh là Joey Wild."
      }
    ]
  },
  "newsSlugToken": "george-wall",
  "newsTitleToken": "George Wall"
};

export const NOK_YIU_TANG: PlayerProfile = {
  "slug": "nok-yiu-tang",
  "name": "Nok Yiu Tang",
  "hasVi": true,
  "country": {
    "en": "Hong Kong",
    "vi": "Hồng Kông"
  },
  "countryCode": "hk",
  "tourLabel": "PPA Tour Asia",
  "dupr": {
    "note": {
      "en": "No DUPR rating was listed on her DUPR profile when it was read on December 3, 2026; this profile will be updated when a rating is published.",
      "vi": "Hồ sơ DUPR của cô chưa có điểm khi đọc ngày 3 tháng 12 năm 2026; hồ sơ này sẽ cập nhật khi điểm được công bố."
    }
  },
  "plays": {
    "en": "Right-handed",
    "vi": "Thuận tay phải"
  },
  "heroImage": "/images/players/nok-yiu-tang-hero.webp",
  "heroImage768": "/images/players/nok-yiu-tang-hero-768.webp",
  "heroAlt": {
    "en": "Nok Yiu Tang is pictured alone, wearing a white shirt and black visor as she lunges low for a forehand dink at the net.",
    "vi": "Nok Yiu Tang xuất hiện một mình, mặc áo trắng và đội mũ lưỡi trai hở chóp màu đen, hạ thấp người vươn tới thực hiện cú dink thuận tay sát lưới."
  },
  "meta": {
    "en": {
      "title": "Nok Yiu Tang - Profile, Rankings, Titles and News",
      "description": "Nok Yiu Tang represents Hong Kong and won women's singles and doubles titles at the 2026 Skechers Shandong Challenger."
    },
    "vi": {
      "title": "Nok Yiu Tang - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Nok Yiu Tang đại diện Hong Kong và giành danh hiệu đơn nữ, đôi nữ tại Skechers Shandong Challenger 2026."
    }
  },
  "bio": {
    "en": [
      "Nok Yiu Tang, also known as Tang Nok Yiu, is a right-handed pickleball player representing Hong Kong. She has no published DUPR rating, and no WPR ranking is available in the current data.",
      "Her first-ever PPA event, the Panas Malaysia Open 2025, brought bronze in women's singles and mixed doubles with Hong Kit Wong, who competes as Jack Wong. That experience inspired her to turn professional. In 2026, she won the Skechers Shandong Challenger women's singles title and the women's doubles title with Yufei Long, and earned women's doubles silver with Xiao Yi Wang-Beckvall at the MB Ho Chi Minh City Open 2026.",
      "Tang played tennis from primary school and favors finesse over power. She now plays for the Hong Kong Cannons in MLP Asia and is part of the UPA Asia Trailblazers class."
    ],
    "vi": [
      "Nok Yiu Tang, còn được biết đến với tên Tang Nok Yiu, là tay vợt pickleball thuận tay phải, đại diện Hong Kong. Cô chưa có chỉ số DUPR được công bố, còn dữ liệu hiện có không ghi nhận thứ hạng WPR của cô.",
      "Ngay tại sự kiện PPA đầu tiên tham dự, Panas Malaysia Open 2025, cô giành huy chương đồng đơn nữ và đôi nam nữ cùng Hong Kit Wong, người thi đấu với tên Jack Wong. Trải nghiệm đó đã thôi thúc cô theo đuổi con đường chuyên nghiệp. Năm 2026, cô giành chức vô địch đơn nữ và đôi nữ cùng Yufei Long tại Skechers Shandong Challenger, đồng thời giành huy chương bạc đôi nữ cùng Xiao Yi Wang-Beckvall tại MB Ho Chi Minh City Open 2026.",
      "Tang chơi quần vợt từ bậc tiểu học và có lối chơi thiên về sự tinh tế hơn sức mạnh. Cô hiện thi đấu cho Hong Kong Cannons tại MLP Asia và thuộc lớp vận động viên UPA Asia Trailblazers."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Skechers Shandong Challenger 2026 - Women's singles title",
        "vi": "Skechers Shandong Challenger 2026 - Vô địch đơn nữ"
      },
      "detail": {
        "en": "Won the women's singles gold medal.",
        "vi": "Giành huy chương vàng nội dung đơn nữ."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Skechers Shandong Challenger 2026 - Women's doubles title",
        "vi": "Skechers Shandong Challenger 2026 - Vô địch đôi nữ"
      },
      "detail": {
        "en": "Won the women's doubles title with Yufei Long.",
        "vi": "Giành chức vô địch đôi nữ cùng Yufei Long."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MB Ho Chi Minh City Open 2026 - Women's doubles silver",
        "vi": "MB Ho Chi Minh City Open 2026 - Huy chương bạc đôi nữ"
      },
      "detail": {
        "en": "Earned women's doubles silver with Xiao Yi Wang-Beckvall.",
        "vi": "Giành huy chương bạc đôi nữ cùng Xiao Yi Wang-Beckvall."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Hangzhou Open 2025 - Mixed doubles silver",
        "vi": "Hangzhou Open 2025 - Huy chương bạc đôi nam nữ"
      },
      "detail": {
        "en": "Earned mixed doubles silver with Eunggwon Kim.",
        "vi": "Giành huy chương bạc đôi nam nữ cùng Eunggwon Kim."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Panas Malaysia Open 2025 - Women's singles bronze",
        "vi": "Panas Malaysia Open 2025 - Huy chương đồng đơn nữ"
      },
      "detail": {
        "en": "Won women's singles bronze at her first-ever PPA event.",
        "vi": "Giành huy chương đồng đơn nữ ngay tại sự kiện PPA đầu tiên tham dự."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Panas Malaysia Open 2025 - Mixed doubles bronze",
        "vi": "Panas Malaysia Open 2025 - Huy chương đồng đôi nam nữ"
      },
      "detail": {
        "en": "Won mixed doubles bronze with Hong Kit Wong, who competes as Jack Wong, at her first-ever PPA event.",
        "vi": "Giành huy chương đồng đôi nam nữ cùng Hong Kit Wong, người thi đấu với tên Jack Wong, ngay tại sự kiện PPA đầu tiên tham dự."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Which country does Nok Yiu Tang represent?",
        "a": "Nok Yiu Tang represents Hong Kong. Her name also appears as Tang Nok Yiu."
      },
      {
        "q": "What is Nok Yiu Tang's playing background and style?",
        "a": "She played tennis from primary school. She is right-handed and favors finesse over power."
      },
      {
        "q": "What did Nok Yiu Tang win at the Skechers Shandong Challenger 2026?",
        "a": "She won the women's singles title and the women's doubles title with Yufei Long."
      },
      {
        "q": "How did Nok Yiu Tang perform at her first PPA event?",
        "a": "At her first-ever PPA event, the Panas Malaysia Open 2025, she won bronze in women's singles and mixed doubles with Hong Kit Wong, who competes as Jack Wong. The experience inspired her to turn professional."
      },
      {
        "q": "Which MLP Asia team does Nok Yiu Tang play for?",
        "a": "She plays for the Hong Kong Cannons in MLP Asia. She is also part of the UPA Asia Trailblazers class."
      }
    ],
    "vi": [
      {
        "q": "Nok Yiu Tang đại diện quốc gia nào?",
        "a": "Nok Yiu Tang đại diện Hong Kong. Tên cô cũng được viết là Tang Nok Yiu."
      },
      {
        "q": "Nok Yiu Tang có nền tảng thể thao và lối chơi như thế nào?",
        "a": "Cô chơi quần vợt từ bậc tiểu học. Cô thuận tay phải và có lối chơi thiên về sự tinh tế hơn sức mạnh."
      },
      {
        "q": "Nok Yiu Tang giành được những danh hiệu nào tại Skechers Shandong Challenger 2026?",
        "a": "Cô giành chức vô địch đơn nữ và chức vô địch đôi nữ cùng Yufei Long."
      },
      {
        "q": "Nok Yiu Tang thi đấu ra sao tại sự kiện PPA đầu tiên tham dự?",
        "a": "Tại sự kiện PPA đầu tiên tham dự, Panas Malaysia Open 2025, cô giành huy chương đồng đơn nữ và đôi nam nữ cùng Hong Kit Wong, người thi đấu với tên Jack Wong. Trải nghiệm đó đã thôi thúc cô theo đuổi con đường chuyên nghiệp."
      },
      {
        "q": "Nok Yiu Tang thi đấu cho đội nào tại MLP Asia?",
        "a": "Cô thi đấu cho Hong Kong Cannons tại MLP Asia. Cô cũng thuộc lớp vận động viên UPA Asia Trailblazers."
      }
    ]
  },
  "newsSlugToken": "nok-yiu-tang",
  "newsTitleToken": "Nok Yiu Tang"
};

export const AIKO_YOSHITOMI: PlayerProfile = {
  "slug": "aiko-yoshitomi",
  "name": "Aiko Yoshitomi",
  "hasVi": true,
  "country": {
    "en": "Japan",
    "vi": "Nhật Bản"
  },
  "countryCode": "jp",
  "tourLabel": "PPA Tour Asia",
  "dupr": {
    "singles": "4.605",
    "doubles": "5.176",
    "note": {
      "en": "From her DUPR profile, read on December 3, 2026.",
      "vi": "Theo hồ sơ DUPR của cô, đọc ngày 3 tháng 12 năm 2026."
    }
  },
  "turnedPro": 2025,
  "plays": {
    "en": "Right-handed",
    "vi": "Thuận tay phải"
  },
  "residence": {
    "en": "Saitama, Japan",
    "vi": "Saitama, Nhật Bản"
  },
  "heroImage": "/images/players/aiko-yoshitomi-hero.webp",
  "heroImage768": "/images/players/aiko-yoshitomi-hero-768.webp",
  "heroAlt": {
    "en": "Aiko Yoshitomi stands alone in a ready stance at the net, wearing a white visor and reflective sunglasses with her paddle in front of her.",
    "vi": "Aiko Yoshitomi đứng một mình trong tư thế sẵn sàng bên lưới, đội mũ lưỡi trai hở chóp màu trắng, đeo kính râm phản quang và giữ vợt phía trước người."
  },
  "meta": {
    "en": {
      "title": "Aiko Yoshitomi - Profile, Rankings, Titles and News",
      "description": "Aiko Yoshitomi represents Japan, with DUPR ratings of 4.605 in singles and 5.176 in doubles."
    },
    "vi": {
      "title": "Aiko Yoshitomi - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Aiko Yoshitomi đại diện Nhật Bản, có điểm DUPR đơn 4.605 và đôi 5.176."
    }
  },
  "bio": {
    "en": [
      "Aiko Yoshitomi is a professional pickleball player who represents Japan. Her current DUPR ratings are 4.605 in singles and 5.176 in doubles.",
      "Yoshitomi turned pro in 2025 and reached the Hangzhou Open 2025 women's doubles semifinal. She won women's doubles silver at the Capital Securities Beijing Open 2026 with Chao Yi Wang and women's doubles bronze at the MB Ho Chi Minh City Open 2026 with Kei Sawaki.",
      "The right-handed player lives in Saitama, Japan. She was a near-ever-present across the 2026 PPA Tour Asia calendar and also played US stops, including Atlanta, Chicago and the World Championships."
    ],
    "vi": [
      "Aiko Yoshitomi là vận động viên pickleball chuyên nghiệp đại diện Nhật Bản. Điểm DUPR hiện tại của cô là 4.605 ở nội dung đơn và 5.176 ở nội dung đôi.",
      "Yoshitomi chuyển sang thi đấu chuyên nghiệp năm 2025 và vào bán kết đôi nữ tại Hangzhou Open 2025. Cô giành huy chương bạc đôi nữ tại Capital Securities Beijing Open 2026 cùng Chao Yi Wang và huy chương đồng đôi nữ tại MB Ho Chi Minh City Open 2026 cùng Kei Sawaki.",
      "Tay vợt thuận tay phải này sinh sống tại Saitama, Nhật Bản. Cô góp mặt ở gần như mọi chặng thuộc lịch thi đấu PPA Tour Asia năm 2026 và cũng thi đấu tại các chặng ở Hoa Kỳ, bao gồm Atlanta, Chicago và World Championships."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Capital Securities Beijing Open 2026 women's doubles silver",
        "vi": "Huy chương bạc đôi nữ tại Capital Securities Beijing Open 2026"
      },
      "detail": {
        "en": "Won women's doubles silver with Chao Yi Wang.",
        "vi": "Giành huy chương bạc đôi nữ cùng Chao Yi Wang."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "MB Ho Chi Minh City Open 2026 women's doubles bronze",
        "vi": "Huy chương đồng đôi nữ tại MB Ho Chi Minh City Open 2026"
      },
      "detail": {
        "en": "Won women's doubles bronze with Kei Sawaki.",
        "vi": "Giành huy chương đồng đôi nữ cùng Kei Sawaki."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "Which country does Aiko Yoshitomi represent?",
        "a": "Aiko Yoshitomi represents Japan and lives in Saitama, Japan."
      },
      {
        "q": "What are Aiko Yoshitomi's DUPR ratings?",
        "a": "Her DUPR ratings are 4.605 in singles and 5.176 in doubles."
      },
      {
        "q": "When did Aiko Yoshitomi turn pro?",
        "a": "Aiko Yoshitomi turned pro in 2025."
      },
      {
        "q": "Which women's doubles medals did Aiko Yoshitomi win in 2026?",
        "a": "She won women's doubles silver at the Capital Securities Beijing Open 2026 with Chao Yi Wang. She also won women's doubles bronze at the MB Ho Chi Minh City Open 2026 with Kei Sawaki."
      },
      {
        "q": "What was Aiko Yoshitomi's result at the Hangzhou Open 2025?",
        "a": "She reached the Hangzhou Open 2025 women's doubles semifinal."
      }
    ],
    "vi": [
      {
        "q": "Aiko Yoshitomi đại diện quốc gia nào?",
        "a": "Aiko Yoshitomi đại diện Nhật Bản và sinh sống tại Saitama, Nhật Bản."
      },
      {
        "q": "Điểm DUPR của Aiko Yoshitomi là bao nhiêu?",
        "a": "Điểm DUPR của cô là 4.605 ở nội dung đơn và 5.176 ở nội dung đôi."
      },
      {
        "q": "Aiko Yoshitomi chuyển sang thi đấu chuyên nghiệp khi nào?",
        "a": "Aiko Yoshitomi chuyển sang thi đấu chuyên nghiệp năm 2025."
      },
      {
        "q": "Aiko Yoshitomi giành những huy chương đôi nữ nào trong năm 2026?",
        "a": "Cô giành huy chương bạc đôi nữ tại Capital Securities Beijing Open 2026 cùng Chao Yi Wang. Cô cũng giành huy chương đồng đôi nữ tại MB Ho Chi Minh City Open 2026 cùng Kei Sawaki."
      },
      {
        "q": "Aiko Yoshitomi đạt kết quả gì tại Hangzhou Open 2025?",
        "a": "Cô vào bán kết đôi nữ tại Hangzhou Open 2025."
      }
    ]
  },
  "newsSlugToken": "aiko-yoshitomi",
  "newsTitleToken": "Aiko Yoshitomi"
};

export const KEI_SAWAKI: PlayerProfile = {
  "slug": "kei-sawaki",
  "name": "Kei Sawaki",
  "hasVi": true,
  "country": {
    "en": "Japan",
    "vi": "Nhật Bản"
  },
  "countryCode": "jp",
  "tourLabel": "PPA Tour Asia",
  "dupr": {
    "singles": "5.285",
    "doubles": "5.375",
    "note": {
      "en": "From her official website's DUPR listing, read on December 3, 2026 (rating dated November 7, 2026).",
      "vi": "Theo mục DUPR trên trang chính thức của cô, đọc ngày 3 tháng 12 năm 2026 (điểm ghi ngày 7 tháng 11 năm 2026)."
    }
  },
  "turnedPro": 2025,
  "heightCm": 165,
  "plays": {
    "en": "Right-handed",
    "vi": "Thuận tay phải"
  },
  "residence": {
    "en": "Tokyo, Japan",
    "vi": "Tokyo, Nhật Bản"
  },
  "born": {
    "en": "August 3, 2010, Shibuya, Tokyo",
    "vi": "Ngày 3 tháng 8 năm 2010, tại Shibuya, Tokyo"
  },
  "birthDateISO": "2010-08-03",
  "heroImage": "/images/players/kei-sawaki-hero.webp",
  "heroImage768": "/images/players/kei-sawaki-hero-768.webp",
  "heroAlt": {
    "en": "Kei Sawaki stands alone, fist-pumping with her paddle in her left hand, wearing a white top and red skirt.",
    "vi": "Kei Sawaki đứng một mình, giơ nắm đấm ăn mừng, tay trái cầm vợt, mặc áo trắng và váy đỏ."
  },
  "meta": {
    "en": {
      "title": "Kei Sawaki - Profile, Rankings, Titles and News",
      "description": "Kei Sawaki is a Japanese professional pickleball player with DUPR ratings of 5.375 in doubles and 5.285 in singles."
    },
    "vi": {
      "title": "Kei Sawaki - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Kei Sawaki là vận động viên pickleball chuyên nghiệp người Nhật Bản, có DUPR đôi 5.375 và đơn 5.285."
    }
  },
  "bio": {
    "en": [
      "Kei Sawaki represents Japan and is a 16-year-old pro based in Tokyo. Born on August 3, 2010, in Shibuya, Tokyo, she is one of the youngest pros on tour. She is 165 cm tall and right-handed. Her official website lists DUPR ratings of 5.375 in doubles and 5.285 in singles, dated November 7, 2026.",
      "A dual-sport athlete, Sawaki was an elite Japanese junior tennis player from age five and discovered pickleball in autumn 2024. At the 2025 Jenius Bank World Championships in Dallas, she won three junior golds: U16 women's singles, U16 mixed doubles and 5.0 women's doubles. In 2026, she won women's doubles silver at Sansan Tokyo Open with Rika Fujiwara and bronze at MB Ho Chi Minh City Open with Aiko Yoshitomi.",
      "Sawaki represents Japan's national team. She signed a UPA pro contract in June 2026, made a paddle deal with Team LUZZ in September 2026 and was drafted into MLP Asia."
    ],
    "vi": [
      "Kei Sawaki đại diện cho Nhật Bản và là vận động viên chuyên nghiệp 16 tuổi, sống tại Tokyo. Cô sinh ngày 3 tháng 8 năm 2010 tại Shibuya, Tokyo, và là một trong những vận động viên chuyên nghiệp trẻ nhất trong hệ thống giải đấu. Cô cao 165 cm, thuận tay phải. Trang web chính thức của cô ghi nhận DUPR đôi 5.375 và đơn 5.285, theo dữ liệu ngày 7 tháng 11 năm 2026.",
      "Là vận động viên theo đuổi hai môn, Sawaki từng là vận động viên quần vợt trẻ ưu tú của Nhật Bản từ khi lên 5 tuổi và biết đến pickleball vào mùa thu năm 2024. Tại Jenius Bank World Championships 2025 ở Dallas, cô giành ba huy chương vàng ở các nội dung dành cho vận động viên trẻ: đơn nữ U16, đôi hỗn hợp U16 và đôi nữ 5.0. Năm 2026, cô giành huy chương bạc đôi nữ tại Sansan Tokyo Open cùng Rika Fujiwara và huy chương đồng đôi nữ tại MB Ho Chi Minh City Open cùng Aiko Yoshitomi.",
      "Sawaki đại diện cho đội tuyển quốc gia Nhật Bản. Cô ký hợp đồng chuyên nghiệp với UPA vào tháng 6 năm 2026, đạt thỏa thuận hợp tác về vợt với Team LUZZ vào tháng 9 năm 2026 và được chọn trong kỳ tuyển quân của MLP Asia."
    ]
  },
  "titles": [
    {
      "year": 2025,
      "title": {
        "en": "Junior U16 women's singles gold",
        "vi": "Huy chương vàng đơn nữ trẻ U16"
      },
      "detail": {
        "en": "Won the junior gold at the 2025 Jenius Bank World Championships in Dallas.",
        "vi": "Giành huy chương vàng ở nội dung trẻ tại Jenius Bank World Championships 2025 ở Dallas."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Junior U16 mixed doubles gold",
        "vi": "Huy chương vàng đôi hỗn hợp trẻ U16"
      },
      "detail": {
        "en": "Won the junior gold at the 2025 Jenius Bank World Championships in Dallas.",
        "vi": "Giành huy chương vàng ở nội dung trẻ tại Jenius Bank World Championships 2025 ở Dallas."
      }
    },
    {
      "year": 2025,
      "title": {
        "en": "Junior 5.0 women's doubles gold",
        "vi": "Huy chương vàng đôi nữ trẻ hạng 5.0"
      },
      "detail": {
        "en": "Won the junior gold at the 2025 Jenius Bank World Championships in Dallas.",
        "vi": "Giành huy chương vàng ở nội dung trẻ tại Jenius Bank World Championships 2025 ở Dallas."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Women's doubles silver at Sansan Tokyo Open",
        "vi": "Huy chương bạc đôi nữ tại Sansan Tokyo Open"
      },
      "detail": {
        "en": "Won silver with Rika Fujiwara at Sansan Tokyo Open 2026.",
        "vi": "Giành huy chương bạc cùng Rika Fujiwara tại Sansan Tokyo Open 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Women's doubles bronze at MB Ho Chi Minh City Open",
        "vi": "Huy chương đồng đôi nữ tại MB Ho Chi Minh City Open"
      },
      "detail": {
        "en": "Won bronze with Aiko Yoshitomi at MB Ho Chi Minh City Open 2026.",
        "vi": "Giành huy chương đồng cùng Aiko Yoshitomi tại MB Ho Chi Minh City Open 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "When and where was Kei Sawaki born?",
        "a": "She was born on August 3, 2010, in Shibuya, Tokyo."
      },
      {
        "q": "What are her latest DUPR ratings?",
        "a": "Her official website lists doubles 5.375 and singles 5.285, dated November 7, 2026."
      },
      {
        "q": "When did she discover pickleball?",
        "a": "She discovered pickleball in autumn 2024."
      },
      {
        "q": "What titles did she win at the 2025 Jenius Bank World Championships?",
        "a": "She won gold medals in U16 women's singles, U16 mixed doubles and 5.0 women's doubles."
      },
      {
        "q": "Which women's doubles medals did she earn in 2026?",
        "a": "She won silver at Sansan Tokyo Open with Rika Fujiwara and bronze at MB Ho Chi Minh City Open with Aiko Yoshitomi."
      }
    ],
    "vi": [
      {
        "q": "Kei Sawaki sinh khi nào và ở đâu?",
        "a": "Cô sinh ngày 3 tháng 8 năm 2010 tại Shibuya, Tokyo."
      },
      {
        "q": "Các chỉ số DUPR gần nhất của cô là bao nhiêu?",
        "a": "Trang web chính thức ghi nhận chỉ số đôi 5.375 và đơn 5.285, theo dữ liệu ngày 7 tháng 11 năm 2026."
      },
      {
        "q": "Cô bắt đầu chơi pickleball khi nào?",
        "a": "Cô bắt đầu chơi pickleball vào mùa thu năm 2024."
      },
      {
        "q": "Cô giành những danh hiệu nào tại Jenius Bank World Championships 2025?",
        "a": "Cô giành huy chương vàng ở các nội dung đơn nữ U16, đôi hỗn hợp U16 và đôi nữ trình độ 5.0."
      },
      {
        "q": "Cô giành những huy chương đôi nữ nào trong năm 2026?",
        "a": "Cô giành huy chương bạc tại Sansan Tokyo Open cùng Rika Fujiwara và huy chương đồng tại MB Ho Chi Minh City Open cùng Aiko Yoshitomi."
      }
    ]
  },
  "newsSlugToken": "kei-sawaki",
  "newsTitleToken": "Kei Sawaki"
};

export const YU_CHIEH_HSIEH: PlayerProfile = {
  "slug": "yu-chieh-hsieh",
  "name": "Yu-Chieh Hsieh",
  "hasVi": true,
  "country": {
    "en": "Chinese Taipei",
    "vi": "Đài Bắc Trung Hoa"
  },
  "countryCode": "tw",
  "tourLabel": "PPA Tour Asia",
  "dupr": {
    "singles": "5.733",
    "doubles": "5.554",
    "note": {
      "en": "From her DUPR profile, read on December 3, 2026.",
      "vi": "Theo hồ sơ DUPR của cô, đọc ngày 3 tháng 12 năm 2026."
    }
  },
  "heightCm": 167,
  "residence": {
    "en": "Taipei City, Taiwan",
    "vi": "Đài Bắc, Đài Loan"
  },
  "born": {
    "en": "July 23, 1993, Hsinchu, Taiwan",
    "vi": "Ngày 23 tháng 7 năm 1993, tại Tân Trúc, Đài Loan"
  },
  "birthDateISO": "1993-07-23",
  "heroImage": "/images/players/yu-chieh-hsieh-hero.webp",
  "heroImage768": "/images/players/yu-chieh-hsieh-hero-768.webp",
  "heroAlt": {
    "en": "Yu-Chieh Hsieh stands alone at the net, smiling and holding her paddle and the ball in her right hand.",
    "vi": "Yu-Chieh Hsieh đứng một mình ở lưới, mỉm cười và cầm vợt cùng quả bóng bằng tay phải."
  },
  "meta": {
    "en": {
      "title": "Yu-Chieh Hsieh - Profile, Rankings, Titles and News",
      "description": "Yu-Chieh Hsieh represents Chinese Taipei and earned three medals at the 2026 PPA Asia 125 Skechers Nanjing Challenger."
    },
    "vi": {
      "title": "Hsieh Yu-chieh - Hồ sơ, thứ hạng, danh hiệu và tin tức",
      "description": "Yu-Chieh Hsieh đại diện Đài Bắc Trung Hoa và giành ba huy chương tại PPA Asia 125 Skechers Nanjing Challenger 2026."
    }
  },
  "bio": {
    "en": [
      "Yu-Chieh Hsieh, whose full name is Hsieh Yu-chieh, represents Chinese Taipei. Her DUPR ratings are 5.733 in singles and 5.554 in doubles.",
      "In pickleball, she won women's singles gold and women's doubles silver with Zhe Chen, plus mixed doubles silver with Yaxuann Miao at the PPA Asia 125 Skechers Nanjing Challenger 2026. She also took women's doubles bronze with A. Huang at Shenzhen Open 2026. Separately, her tennis career included a WTA doubles career-high of No. 129, a WTA 125 doubles title with her sister at the 2017 Hawaii Open, and an appearance at the Tokyo 2020 Olympics.",
      "Born July 23, 1993, in Hsinchu, Taiwan, and based in Taipei City, she is 167 cm tall and the younger sister of tennis star Hsieh Su-wei. Formerly known as Hsieh Shu-ying, she brings her tennis background into pickleball, where her 2026 podiums are the latest achievements in her career record."
    ],
    "vi": [
      "Yu-Chieh Hsieh, tên đầy đủ là Hsieh Yu-chieh, đại diện Đài Bắc Trung Hoa. Điểm DUPR của cô là 5.733 ở nội dung đơn và 5.554 ở nội dung đôi.",
      "Ở môn pickleball, cô giành huy chương vàng đơn nữ và huy chương bạc đôi nữ cùng Zhe Chen, đồng thời giành huy chương bạc đôi nam nữ cùng Yaxuann Miao tại PPA Asia 125 Skechers Nanjing Challenger 2026. Cô cũng giành huy chương đồng đôi nữ cùng A. Huang tại Shenzhen Open 2026. Riêng trong quần vợt, thứ hạng đôi WTA cao nhất trong sự nghiệp của cô là hạng 129; cô giành danh hiệu đôi WTA 125 cùng chị gái tại Hawaii Open 2017 và tham dự Thế vận hội Tokyo 2020.",
      "Sinh ngày 23 tháng 7 năm 1993 tại Hsinchu, Đài Loan và hiện sinh sống tại thành phố Đài Bắc, cô cao 167 cm và là em gái của ngôi sao quần vợt Hsieh Su-wei. Trước đây được biết đến với tên Hsieh Shu-ying, cô vận dụng nền tảng quần vợt khi thi đấu pickleball; những lần giành huy chương trong năm 2026 là các thành tích mới nhất trong sự nghiệp của cô."
    ]
  },
  "titles": [
    {
      "year": 2026,
      "title": {
        "en": "Women's singles gold",
        "vi": "Huy chương vàng đơn nữ"
      },
      "detail": {
        "en": "PPA Asia 125 Skechers Nanjing Challenger 2026.",
        "vi": "PPA Asia 125 Skechers Nanjing Challenger 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Women's doubles silver",
        "vi": "Huy chương bạc đôi nữ"
      },
      "detail": {
        "en": "With Zhe Chen at PPA Asia 125 Skechers Nanjing Challenger 2026.",
        "vi": "Cùng Zhe Chen tại PPA Asia 125 Skechers Nanjing Challenger 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Mixed doubles silver",
        "vi": "Huy chương bạc đôi nam nữ"
      },
      "detail": {
        "en": "With Yaxuann Miao at PPA Asia 125 Skechers Nanjing Challenger 2026.",
        "vi": "Cùng Yaxuann Miao tại PPA Asia 125 Skechers Nanjing Challenger 2026."
      }
    },
    {
      "year": 2026,
      "title": {
        "en": "Women's doubles bronze",
        "vi": "Huy chương đồng đôi nữ"
      },
      "detail": {
        "en": "With A. Huang at Shenzhen Open 2026.",
        "vi": "Cùng A. Huang tại Shenzhen Open 2026."
      }
    }
  ],
  "faq": {
    "en": [
      {
        "q": "What name was Yu-Chieh Hsieh formerly known by?",
        "a": "She was formerly known as Hsieh Shu-ying; her full name is Hsieh Yu-chieh."
      },
      {
        "q": "What are her DUPR ratings?",
        "a": "Her DUPR ratings are 5.733 in singles and 5.554 in doubles."
      },
      {
        "q": "What pickleball medals has she won?",
        "a": "She won women's singles gold, women's doubles silver with Zhe Chen, and mixed doubles silver with Yaxuann Miao at PPA Asia 125 Skechers Nanjing Challenger 2026. She also won women's doubles bronze with A. Huang at Shenzhen Open 2026."
      },
      {
        "q": "What are her notable tennis achievements?",
        "a": "Her WTA doubles career-high was No. 129, and she won a WTA 125 doubles title with her sister at the 2017 Hawaii Open. She also competed at the Tokyo 2020 Olympics."
      },
      {
        "q": "Where was she born, and where is she based?",
        "a": "She was born July 23, 1993, in Hsinchu, Taiwan, and is based in Taipei City."
      }
    ],
    "vi": [
      {
        "q": "Yu-Chieh Hsieh từng được biết đến với tên nào?",
        "a": "Trước đây cô được biết đến với tên Hsieh Shu-ying; tên đầy đủ của cô là Hsieh Yu-chieh."
      },
      {
        "q": "Điểm DUPR của cô là bao nhiêu?",
        "a": "Điểm DUPR của cô là 5.733 ở nội dung đơn và 5.554 ở nội dung đôi."
      },
      {
        "q": "Cô đã giành những huy chương pickleball nào?",
        "a": "Cô giành huy chương vàng đơn nữ, huy chương bạc đôi nữ cùng Zhe Chen và huy chương bạc đôi nam nữ cùng Yaxuann Miao tại PPA Asia 125 Skechers Nanjing Challenger 2026. Cô cũng giành huy chương đồng đôi nữ cùng A. Huang tại Shenzhen Open 2026."
      },
      {
        "q": "Những thành tích quần vợt đáng chú ý của cô là gì?",
        "a": "Thứ hạng đôi WTA cao nhất trong sự nghiệp của cô là hạng 129 và cô giành danh hiệu đôi WTA 125 cùng chị gái tại Hawaii Open 2017. Cô cũng thi đấu tại Thế vận hội Tokyo 2020."
      },
      {
        "q": "Cô sinh ở đâu và hiện ở đâu?",
        "a": "Cô sinh ngày 23 tháng 7 năm 1993 tại Hsinchu, Đài Loan, và hiện ở Taipei City."
      }
    ]
  },
  "newsSlugToken": "yu-chieh-hsieh",
  "newsTitleToken": "Yu-Chieh Hsieh"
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
  { slug: "phuc-huynh", name: "Phuc Huynh", nameVi: "Phúc Huỳnh", countryCode: "vn", status: "live", hasVi: true },
  { slug: "anna-bright", name: "Anna Bright", countryCode: "us", status: "live", hasVi: true },
  { slug: "gabriel-tardio", name: "Gabriel Tardio", countryCode: "bo", status: "live", hasVi: true },
  { slug: "federico-staksrud", name: "Federico Staksrud", countryCode: "ar", status: "live", hasVi: true },
  { slug: "hunter-johnson", name: "Hunter Johnson", countryCode: "us", status: "live", hasVi: true },
  { slug: "chris-haworth", name: "Chris Haworth", countryCode: "us", status: "live", hasVi: true },
  { slug: "catherine-parenteau", name: "Catherine Parenteau", countryCode: "ca", status: "live", hasVi: true },
  { slug: "jw-johnson", name: "JW Johnson", countryCode: "us", status: "live", hasVi: true },
  { slug: "jack-wong", name: "Jack Wong", countryCode: "hk", status: "live", hasVi: true },
  { slug: "alix-truong", name: "Alix Truong", countryCode: "us", status: "live", hasVi: true },
  { slug: "jonathan-truong", name: "Jonathan Truong", countryCode: "us", status: "live", hasVi: true },
  { slug: "hayden-patriquin", name: "Hayden Patriquin", countryCode: "us", status: "live", hasVi: true },
  { slug: "zane-navratil", name: "Zane Navratil", countryCode: "us", status: "live", hasVi: true },
  { slug: "john-lucian-goins", name: "John Lucian Goins", countryCode: "us", status: "live", hasVi: true },
  { slug: "tama-shimabukuro", name: "Tama Shimabukuro", countryCode: "us", status: "live", hasVi: true },
  { slug: "dan-linh-huong", name: "Dan Linh Huong", nameVi: "Đan Linh Hương", countryCode: "vn", status: "live", hasVi: true },
  { slug: "jorja-johnson", name: "Jorja Johnson", countryCode: "us", status: "live", hasVi: true },
  { slug: "collin-johns", name: "Collin Johns", countryCode: "us", status: "live", hasVi: true },
  { slug: "christian-alshon", name: "Christian Alshon", countryCode: "us", status: "live", hasVi: true },
  { slug: "tyson-mcguffin", name: "Tyson McGuffin", countryCode: "us", status: "live", hasVi: true },
  { slug: "kaitlyn-christian", name: "Kaitlyn Christian", countryCode: "us", status: "live", hasVi: true },
  { slug: "connor-garnett", name: "Connor Garnett", countryCode: "us", status: "live", hasVi: true },
  { slug: "trinh-linh-giang", name: "Trinh Linh Giang", nameVi: "Trịnh Linh Giang", countryCode: "vn", status: "live", hasVi: true },
  { slug: "sophia-phuong-anh", name: "Sophia Phuong Anh", nameVi: "Sophia Phương Anh", countryCode: "vn", status: "live", hasVi: true },
  { slug: "sophia-nhi-huynh", name: "Sophia Nhi Huynh", nameVi: "Sophia Nhi Huỳnh", countryCode: "vn", status: "live", hasVi: true },
  { slug: "do-minh-quan", name: "Do Minh Quan", nameVi: "Đỗ Minh Quân", countryCode: "vn", status: "live", hasVi: true },
  { slug: "jack-sock", name: "Jack Sock", countryCode: "us", status: "live", hasVi: true },
  { slug: "andrei-daescu", name: "Andrei Daescu", countryCode: "ro", status: "live", hasVi: true },
  { slug: "parris-todd", name: "Parris Todd", countryCode: "us", status: "live", hasVi: true },
  { slug: "rachel-rohrabacher", name: "Rachel Rohrabacher", countryCode: "us", status: "live", hasVi: true },
  { slug: "lea-jansen", name: "Lea Jansen", countryCode: "us", status: "live", hasVi: true },
  { slug: "tina-pisnik", name: "Tina Pisnik", countryCode: "si", status: "live", hasVi: true },
  { slug: "tyra-hurricane-black", name: "Tyra Black", countryCode: "us", status: "live", hasVi: true },
  { slug: "kate-fahey", name: "Kate Fahey", countryCode: "us", status: "live", hasVi: true },
  { slug: "eric-oncins", name: "Eric Oncins", countryCode: "br", status: "live", hasVi: true },
  { slug: "mari-humberg", name: "Mari Humberg", countryCode: "br", status: "live", hasVi: true },
  { slug: "sofia-sewing", name: "Sofia Sewing", countryCode: "us", status: "live", hasVi: true },
  { slug: "roscoe-bellamy", name: "Roscoe Bellamy", countryCode: "us", status: "live", hasVi: true },
  { slug: "chao-yi-wang", name: "Chao Yi Wang", countryCode: "tw", status: "live", hasVi: true },
  { slug: "sahra-dennehy", name: "Sahra Dennehy", countryCode: "au", status: "live", hasVi: true },
  { slug: "cj-klinger", name: "CJ Klinger", countryCode: "us", status: "live", hasVi: true },
  { slug: "noe-khlif", name: "Noe Khlif", countryCode: "fr", status: "live", hasVi: true },
  { slug: "dylan-frazier", name: "Dylan Frazier", countryCode: "us", status: "live", hasVi: true },
  { slug: "lacy-schneemann", name: "Lacy Schneemann", countryCode: "us", status: "live", hasVi: true },
  { slug: "jessie-irvine", name: "Jessie Irvine", countryCode: "us", status: "live", hasVi: true },
  { slug: "jaume-martinez-vich", name: "Jaume Martinez Vich", countryCode: "es", status: "live", hasVi: true },
  { slug: "meghan-dizon", name: "Meghan Dizon", countryCode: "us", status: "live", hasVi: true },
  { slug: "len-yang", name: "Len Yang", countryCode: "us", status: "live", hasVi: true },
  { slug: "brooke-buckner", name: "Brooke Buckner", countryCode: "us", status: "live", hasVi: true },
  { slug: "augustus-ge", name: "Augustus Ge", countryCode: "us", status: "live", hasVi: true },
  { slug: "riley-newman", name: "Riley Newman", countryCode: "us", status: "live", hasVi: true },
  { slug: "ting-chieh-wei", name: "Ting Chieh Wei", countryCode: "tw", status: "live", hasVi: true },
  { slug: "judit-castillo", name: "Judit Castillo", countryCode: "es", status: "live", hasVi: true },
  { slug: "armaan-bhatia", name: "Armaan Bhatia", countryCode: "in", status: "live", hasVi: true },
  { slug: "eunggwon-kim", name: "Eunggwon Kim", countryCode: "kr", status: "live", hasVi: true },
  { slug: "danni-elle-townsend", name: "Danni-Elle Townsend", countryCode: "au", status: "live", hasVi: true },
  { slug: "layne-sleeth", name: "Layne Sleeth", countryCode: "ca", status: "live", hasVi: true },
  { slug: "milan-rane", name: "Milan Rane", countryCode: "us", status: "live", hasVi: true },
  { slug: "truong-vinh-hien", name: "Truong Vinh Hien", countryCode: "vn", status: "live", hasVi: true },
  { slug: "yufei-long", name: "Yufei Long", countryCode: "cn", status: "live", hasVi: true },
  { slug: "andie-dikosavljevic", name: "Andie Dikosavljevic", countryCode: "au", status: "live", hasVi: true },
  { slug: "yuta-funemizu", name: "Yuta Funemizu", countryCode: "jp", status: "live", hasVi: true },
  { slug: "roos-van-reek", name: "Roos van Reek", countryCode: "nl", status: "live", hasVi: true },
  { slug: "grayson-goldin", name: "Grayson Goldin", countryCode: "us", status: "live", hasVi: true },
  { slug: "ho-tam", name: "Ho Tam", countryCode: "vn", status: "live", hasVi: true },
  { slug: "lingwei-kong", name: "Lingwei Kong", countryCode: "cn", status: "live", hasVi: true },
  { slug: "rika-fujiwara", name: "Rika Fujiwara", countryCode: "jp", status: "live", hasVi: true },
  { slug: "thomas-yu", name: "Thomas Yu", countryCode: "cn", status: "live", hasVi: true },
  { slug: "kenta-miyoshi", name: "Kenta Miyoshi", countryCode: "jp", status: "live", hasVi: true },
  { slug: "daniel-moore", name: "Daniel Moore", countryCode: "us", status: "live", hasVi: true },
  { slug: "matt-wright", name: "Matt Wright", countryCode: "us", status: "live", hasVi: true },
  { slug: "kiora-kunimoto", name: "Kiora Kunimoto", countryCode: "us", status: "live", hasVi: true },
  { slug: "callie-smith", name: "Callie Smith", countryCode: "us", status: "live", hasVi: true },
  { slug: "lucy-kovalova", name: "Lucy Kovalova", countryCode: "sk", status: "live", hasVi: true },
  { slug: "dekel-bar", name: "Dekel Bar", countryCode: "il", status: "live", hasVi: true },
  { slug: "pablo-tellez", name: "Pablo Tellez", countryCode: "co", status: "live", hasVi: true },
  { slug: "jade-kawamoto", name: "Jade Kawamoto", countryCode: "us", status: "live", hasVi: true },
  { slug: "jackie-kawamoto", name: "Jackie Kawamoto", countryCode: "us", status: "live", hasVi: true },
  { slug: "nicolas-acevedo", name: "Nicolas Acevedo", countryCode: "cl", status: "live", hasVi: true },
  { slug: "luc-pham", name: "Luc Pham", countryCode: "us", status: "live", hasVi: true },
  { slug: "genie-bouchard", name: "Genie Bouchard", countryCode: "ca", status: "live", hasVi: true },
  { slug: "isabella-dunlap", name: "Isabella Dunlap", countryCode: "us", status: "live", hasVi: true },
  { slug: "joey-wild", name: "Joey Wild", countryCode: "au", status: "live", hasVi: true },
  { slug: "cailyn-campbell", name: "Cailyn Campbell", countryCode: "us", status: "live", hasVi: true },
  { slug: "julian-arnold", name: "Julian Arnold", countryCode: "us", status: "live", hasVi: true },
  { slug: "will-howells", name: "Will Howells", countryCode: "us", status: "live", hasVi: true },
  { slug: "liz-truluck", name: "Liz Truluck", countryCode: "us", status: "live", hasVi: true },
  { slug: "etta-tuionetoa", name: "Etta Tuionetoa", countryCode: "us", status: "live", hasVi: true },
  { slug: "blaine-hovenier", name: "Blaine Hovenier", countryCode: "ca", status: "live", hasVi: true },
  { slug: "max-freeman", name: "Max Freeman", countryCode: "us", status: "live", hasVi: true },
  { slug: "trang-huynh", name: "Trang Huynh", countryCode: "vn", status: "live", hasVi: true },
  { slug: "anouar-braham", name: "Anouar Braham", countryCode: "tn", status: "live", hasVi: true },
  { slug: "harrison-brown", name: "Harrison Brown", countryCode: "au", status: "live", hasVi: true },
  { slug: "mihae-kwon", name: "Mihae Kwon", countryCode: "kr", status: "live", hasVi: true },
  { slug: "lauren-stratman", name: "Lauren Stratman", countryCode: "us", status: "live", hasVi: true },
  { slug: "allyce-jones", name: "Allyce Jones", countryCode: "us", status: "live", hasVi: true },
  { slug: "lindsey-newman", name: "Lindsey Newman", countryCode: "us", status: "live", hasVi: true },
  { slug: "tyler-loong", name: "Tyler Loong", countryCode: "us", status: "live", hasVi: true },
  { slug: "rafael-lenhard", name: "Rafael Lenhard", countryCode: "br", status: "live", hasVi: true },
  { slug: "george-wall", name: "George Wall", countryCode: "au", status: "live", hasVi: true },
  { slug: "nok-yiu-tang", name: "Nok Yiu Tang", countryCode: "hk", status: "live", hasVi: true },
  { slug: "aiko-yoshitomi", name: "Aiko Yoshitomi", countryCode: "jp", status: "live", hasVi: true },
  { slug: "kei-sawaki", name: "Kei Sawaki", countryCode: "jp", status: "live", hasVi: true },
  { slug: "yu-chieh-hsieh", name: "Yu-Chieh Hsieh", countryCode: "tw", status: "live", hasVi: true },
];

const PROFILES: Record<string, PlayerProfile> = {
  [ANNA_LEIGH_WATERS.slug]: ANNA_LEIGH_WATERS,
  [BEN_JOHNS.slug]: BEN_JOHNS,
  [QUANG_DUONG.slug]: QUANG_DUONG,
  [LY_HOANG_NAM.slug]: LY_HOANG_NAM,
  [PHUC_HUYNH.slug]: PHUC_HUYNH,
  [ANNA_BRIGHT.slug]: ANNA_BRIGHT,
  [GABRIEL_TARDIO.slug]: GABRIEL_TARDIO,
  [FEDERICO_STAKSRUD.slug]: FEDERICO_STAKSRUD,
  [HUNTER_JOHNSON.slug]: HUNTER_JOHNSON,
  [CHRIS_HAWORTH.slug]: CHRIS_HAWORTH,
  [CATHERINE_PARENTEAU.slug]: CATHERINE_PARENTEAU,
  [JW_JOHNSON.slug]: JW_JOHNSON,
  [JACK_WONG.slug]: JACK_WONG,
  [ALIX_TRUONG.slug]: ALIX_TRUONG,
  [JONATHAN_TRUONG.slug]: JONATHAN_TRUONG,
  [HAYDEN_PATRIQUIN.slug]: HAYDEN_PATRIQUIN,
  [ZANE_NAVRATIL.slug]: ZANE_NAVRATIL,
  [JOHN_LUCIAN_GOINS.slug]: JOHN_LUCIAN_GOINS,
  [TAMA_SHIMABUKURO.slug]: TAMA_SHIMABUKURO,
  [DAN_LINH_HUONG.slug]: DAN_LINH_HUONG,
  [JORJA_JOHNSON.slug]: JORJA_JOHNSON,
  [COLLIN_JOHNS.slug]: COLLIN_JOHNS,
  [CHRISTIAN_ALSHON.slug]: CHRISTIAN_ALSHON,
  [TYSON_MCGUFFIN.slug]: TYSON_MCGUFFIN,
  [KAITLYN_CHRISTIAN.slug]: KAITLYN_CHRISTIAN,
  [CONNOR_GARNETT.slug]: CONNOR_GARNETT,
  [TRINH_LINH_GIANG.slug]: TRINH_LINH_GIANG,
  [SOPHIA_PHUONG_ANH.slug]: SOPHIA_PHUONG_ANH,
  [SOPHIA_NHI_HUYNH.slug]: SOPHIA_NHI_HUYNH,
  [DO_MINH_QUAN.slug]: DO_MINH_QUAN,
  [JACK_SOCK.slug]: JACK_SOCK,
  [ANDREI_DAESCU.slug]: ANDREI_DAESCU,
  [PARRIS_TODD.slug]: PARRIS_TODD,
  [RACHEL_ROHABACHER.slug]: RACHEL_ROHABACHER,
  [LEA_JANSEN.slug]: LEA_JANSEN,
  [TINA_PISNIK.slug]: TINA_PISNIK,
  [TYRA_HURRICANE_BLACK.slug]: TYRA_HURRICANE_BLACK,
  [KATE_FAHEY.slug]: KATE_FAHEY,
  [ERIC_ONCINS.slug]: ERIC_ONCINS,
  [MARI_HUMBERG.slug]: MARI_HUMBERG,
  [SOFIA_SEWING.slug]: SOFIA_SEWING,
  [ROSCOE_BELLAMY.slug]: ROSCOE_BELLAMY,
  [CHAO_YI_WANG.slug]: CHAO_YI_WANG,
  [SAHRA_DENNEHY.slug]: SAHRA_DENNEHY,
  [CJ_KLINGER.slug]: CJ_KLINGER,
  [NOE_KHLIF.slug]: NOE_KHLIF,
  [DYLAN_FRAZIER.slug]: DYLAN_FRAZIER,
  [LACY_SCHNEEMANN.slug]: LACY_SCHNEEMANN,
  [JESSIE_IRVINE.slug]: JESSIE_IRVINE,
  [JAUME_MARTINEZ_VICH.slug]: JAUME_MARTINEZ_VICH,
  [MEGHAN_DIZON.slug]: MEGHAN_DIZON,
  [LEN_YANG.slug]: LEN_YANG,
  [BROOKE_BUCKNER.slug]: BROOKE_BUCKNER,
  [AUGUSTUS_GE.slug]: AUGUSTUS_GE,
  [RILEY_NEWMAN.slug]: RILEY_NEWMAN,
  [TING_CHIEH_WEI.slug]: TING_CHIEH_WEI,
  [JUDIT_CASTILLO.slug]: JUDIT_CASTILLO,
  [ARMAAN_BHATIA.slug]: ARMAAN_BHATIA,
  [EUNGGWON_KIM.slug]: EUNGGWON_KIM,
  [DANNI_ELLE_TOWNSEND.slug]: DANNI_ELLE_TOWNSEND,
  [LAYNE_SLEETH.slug]: LAYNE_SLEETH,
  [MILAN_RANE.slug]: MILAN_RANE,
  [TRUONG_VINH_HIEN.slug]: TRUONG_VINH_HIEN,
  [YUFEI_LONG.slug]: YUFEI_LONG,
  [ANDIE_DIKOSAVLJEVIC.slug]: ANDIE_DIKOSAVLJEVIC,
  [YUTA_FUNEMIZU.slug]: YUTA_FUNEMIZU,
  [ROOS_VAN_REEK.slug]: ROOS_VAN_REEK,
  [GRAYSON_GOLDIN.slug]: GRAYSON_GOLDIN,
  [HO_TAM.slug]: HO_TAM,
  [LINGWEI_KONG.slug]: LINGWEI_KONG,
  [RIKA_FUJIWARA.slug]: RIKA_FUJIWARA,
  [THOMAS_YU.slug]: THOMAS_YU,
  [KENTA_MIYOSHI.slug]: KENTA_MIYOSHI,
  [DANIEL_MOORE.slug]: DANIEL_MOORE,
  [MATT_WRIGHT.slug]: MATT_WRIGHT,
  [KIORA_KUNIMOTO.slug]: KIORA_KUNIMOTO,
  [CALLIE_SMITH.slug]: CALLIE_SMITH,
  [LUCY_KOVALOVA.slug]: LUCY_KOVALOVA,
  [DEKEL_BAR.slug]: DEKEL_BAR,
  [PABLO_TELLEZ.slug]: PABLO_TELLEZ,
  [JADE_KAWAMOTO.slug]: JADE_KAWAMOTO,
  [JACKIE_KAWAMOTO.slug]: JACKIE_KAWAMOTO,
  [NICOLAS_ACEVEDO.slug]: NICOLAS_ACEVEDO,
  [LUC_PHAM.slug]: LUC_PHAM,
  [GENIE_BOUCHARD.slug]: GENIE_BOUCHARD,
  [ISABELLA_DUNLAP.slug]: ISABELLA_DUNLAP,
  [JOEY_WILD.slug]: JOEY_WILD,
  [CAILYN_CAMPBELL.slug]: CAILYN_CAMPBELL,
  [JULIAN_ARNOLD.slug]: JULIAN_ARNOLD,
  [WILL_HOWELLS.slug]: WILL_HOWELLS,
  [LIZ_TRULUCK.slug]: LIZ_TRULUCK,
  [ETTA_TUIONETOA.slug]: ETTA_TUIONETOA,
  [BLAINE_HOVENIER.slug]: BLAINE_HOVENIER,
  [MAX_FREEMAN.slug]: MAX_FREEMAN,
  [TRANG_HUYNH.slug]: TRANG_HUYNH,
  [ANOUAR_BRAHAM.slug]: ANOUAR_BRAHAM,
  [HARRISON_BROWN.slug]: HARRISON_BROWN,
  [MIHAE_KWON.slug]: MIHAE_KWON,
  [LAUREN_STRATMAN.slug]: LAUREN_STRATMAN,
  [ALLYCE_JONES.slug]: ALLYCE_JONES,
  [LINDSEY_NEWMAN.slug]: LINDSEY_NEWMAN,
  [TYLER_LOONG.slug]: TYLER_LOONG,
  [RAFAEL_LENHARD.slug]: RAFAEL_LENHARD,
  [GEORGE_WALL.slug]: GEORGE_WALL,
  [NOK_YIU_TANG.slug]: NOK_YIU_TANG,
  [AIKO_YOSHITOMI.slug]: AIKO_YOSHITOMI,
  [KEI_SAWAKI.slug]: KEI_SAWAKI,
  [YU_CHIEH_HSIEH.slug]: YU_CHIEH_HSIEH,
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

export const PLAYERS_COUNTRY_PAGES = {
  "united-states": {
    code: "us",
    pathSegments: {
      en: "united-states",
      vi: "hoa-ky",
    },
    meta: {
      en: {
        title: "US Pickleball Players | ThePickleHub",
        description:
          "Explore more than 40 US pickleball player profiles, with rankings, titles, DUPR ratings and news on ThePickleHub.",
      },
      vi: {
        title: "Vận động viên Pickleball Mỹ | ThePickleHub",
        description:
          "Khám phá hơn 40 hồ sơ vận động viên pickleball Mỹ cùng thứ hạng, danh hiệu, điểm DUPR và tin tức trên ThePickleHub.",
      },
    },
    h1: {
      en: "US Pickleball Players",
      vi: "Vận động viên Pickleball Mỹ",
    },
    intro: {
      en: [
        "The United States is the home of pickleball and the PPA Tour, and US players hold most of the top world rankings. Anna Leigh Waters is world No. 1 and has 46 PPA triple crowns. Other headliners include Ben Johns, JW Johnson, Collin Johns, Tyson McGuffin, Christian Alshon, Parris Todd and former tennis pro Jack Sock.",
        "ThePickleHub brings together more than 40 US player profiles. Find their rankings, titles, DUPR ratings and news in one place. Explore the players shaping the US pickleball scene.",
      ],
      vi: [
        "Hoa Kỳ là quê hương của pickleball và PPA Tour, đồng thời các vận động viên Mỹ nắm giữ phần lớn thứ hạng hàng đầu thế giới. Anna Leigh Waters là số 1 thế giới và có 46 danh hiệu triple crown tại PPA. Những tên tuổi nổi bật khác gồm Ben Johns, JW Johnson, Collin Johns, Tyson McGuffin, Christian Alshon, Parris Todd và cựu tay vợt chuyên nghiệp Jack Sock.",
        "ThePickleHub tập hợp hơn 40 hồ sơ vận động viên pickleball Mỹ. Tìm thứ hạng, danh hiệu, điểm DUPR và tin tức của họ tại một nơi. Khám phá những vận động viên góp phần tạo nên pickleball Mỹ.",
      ],
    },
  },
  vietnam: {
    code: "vn",
    pathSegments: {
      en: "vietnam",
      vi: "viet-nam",
    },
    meta: {
      en: {
        title: "Vietnamese Pickleball Players | ThePickleHub",
        description:
          "Meet Vietnamese pickleball pros, including Quang Duong and Ly Hoang Nam. Explore player rankings, titles, DUPR ratings and news in one place.",
      },
      vi: {
        title: "Tay vợt Pickleball Việt Nam | ThePickleHub",
        description:
          "Khám phá các tay vợt pickleball Việt Nam như Quang Duong, Ly Hoang Nam cùng thứ hạng, danh hiệu, điểm DUPR và tin tức tại ThePickleHub.",
      },
    },
    h1: {
      en: "Vietnamese Pickleball Players",
      vi: "Tay vợt Pickleball Việt Nam",
    },
    intro: {
      en: [
        "Vietnam's pro pickleball scene is growing fast through the PPA Tour Asia, APP Asia and the Viet Panthers in MLP Asia. Players featured here include Quang Duong, Ly Hoang Nam, Phuc Huynh, Trinh Linh Giang and Do Minh Quan. The page also features Sophia Phuong Anh, Dan Linh Huong, Ho Tam and Truong Vinh Hien. Find their rankings, titles, DUPR ratings and news in one place.",
        "Pickleball is scheduled to become an official medal sport at Vietnam's National Games for the first time in December 2026. At home, the D-Joy Tour runs a season-long pro circuit. Follow the featured players through their profiles and updates. This page brings their rankings, titles, DUPR ratings and news together for fans of Vietnamese pickleball.",
      ],
      vi: [
        "Pickleball chuyên nghiệp tại Việt Nam đang phát triển nhanh qua PPA Tour Asia, APP Asia và Viet Panthers tại MLP Asia. Các tay vợt được giới thiệu tại đây gồm Quang Duong, Ly Hoang Nam, Phuc Huynh, Trinh Linh Giang và Do Minh Quan. Trang này còn có Sophia Phuong Anh, Dan Linh Huong, Ho Tam và Truong Vinh Hien. Tìm thứ hạng, danh hiệu, điểm DUPR và tin tức của họ tại một nơi.",
        "Pickleball dự kiến lần đầu trở thành môn tranh huy chương chính thức tại Đại hội Thể thao Toàn quốc Việt Nam vào tháng 12 năm 2026. Trong nước, D-Joy Tour tổ chức một hệ thống thi đấu chuyên nghiệp xuyên suốt mùa giải. Người hâm mộ có thể theo dõi hồ sơ và cập nhật của các tay vợt. Trang này tổng hợp thứ hạng, danh hiệu, điểm DUPR và tin tức về pickleball Việt Nam.",
      ],
    },
  },
  australia: {
    code: "au",
    pathSegments: {
      en: "australia",
      vi: "uc",
    },
    meta: {
      en: {
        title: "Australian Pickleball Players | ThePickleHub",
        description:
          "Explore Australian pickleball pros across PPA Tour Australia and MLP Australia, including Danni-Elle Townsend and Joey Wild.",
      },
      vi: {
        title: "Vận động viên Pickleball Úc | ThePickleHub",
        description:
          "Khám phá các vận động viên pickleball Úc tại PPA Tour Australia và MLP Australia, gồm Danni-Elle Townsend và Joey Wild.",
      },
    },
    h1: {
      en: "Australian Pickleball Players",
      vi: "Vận động viên Pickleball Úc",
    },
    intro: {
      en: [
        "Australia has a full PPA Tour Australia circuit and MLP Australia, with standout pros including Danni-Elle Townsend, Andie Dikosavljevic and Joey Wild.",
        "ThePickleHub brings together profiles, results and tour context for the Australian pros profiled here. Townsend won the PPA 500 San Clemente women's doubles title in May 2026 alongside Sahra Dennehy, who is ranked No. 12 in the women's WPR. Dikosavljevic won both 2026 PPA 1500 women's singles titles. Wild leads Pickleball Australia's men's doubles rankings, won a PPA Tour title in 2023 and now plays for MLP Australia's California Black Bears. The hub also profiles Harrison Brown, who won double gold at the 2025 Australian Championships and finished the year as Pickleball Australia's No. 1 in men's singles.",
      ],
      vi: [
        "Pickleball Úc có hệ thống giải PPA Tour Australia đầy đủ và MLP Australia, với những gương mặt nổi bật như Danni-Elle Townsend, Andie Dikosavljevic và Joey Wild.",
        "ThePickleHub tập hợp hồ sơ, thành tích và thông tin giải đấu của các tay vợt Úc được giới thiệu tại đây. Townsend giành chức vô địch đôi nữ PPA 500 San Clemente vào tháng 5 năm 2026 cùng Sahra Dennehy, tay vợt đang đứng thứ 12 trên bảng xếp hạng WPR nữ. Dikosavljevic thắng cả hai danh hiệu đơn nữ PPA 1500 năm 2026. Wild dẫn đầu bảng xếp hạng đôi nam của Pickleball Australia, từng vô địch một giải PPA Tour năm 2023 và hiện thi đấu cho California Black Bears tại MLP Australia. Trang cũng giới thiệu Harrison Brown, người giành hai huy chương vàng tại Giải vô địch Úc 2025 và đứng đầu bảng xếp hạng đơn nam cuối năm của Pickleball Australia.",
      ],
    },
  },
} as const;

export function playerCountryPath(code: string, lang: "en" | "vi"): string {
  const page = Object.values(PLAYERS_COUNTRY_PAGES).find(
    (countryPage) => countryPage.code === code,
  );

  if (!page) {
    return lang === "vi" ? "/vi/van-dong-vien" : "/players";
  }

  return lang === "vi"
    ? `/vi/van-dong-vien/quoc-gia/${page.pathSegments.vi}`
    : `/players/country/${page.pathSegments.en}`;
}

export function getCountryPageByPathSegment(segment: string) {
  return Object.values(PLAYERS_COUNTRY_PAGES).find(
    (page) => page.pathSegments.en === segment || page.pathSegments.vi === segment,
  );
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
  allCountries: {
    en: "All countries",
    vi: "Tất cả quốc gia",
  },
  countryNames: {
    us: { en: "United States", vi: "Hoa Kỳ" },
    vn: { en: "Vietnam", vi: "Việt Nam" },
    br: { en: "Brazil", vi: "Brazil" },
    bo: { en: "Bolivia", vi: "Bolivia" },
    ar: { en: "Argentina", vi: "Argentina" },
    ca: { en: "Canada", vi: "Canada" },
    hk: { en: "Hong Kong", vi: "Hồng Kông" },
    ro: { en: "Romania", vi: "Romania" },
    si: { en: "Slovenia", vi: "Slovenia" },
    tw: { en: "Taiwan", vi: "Đài Loan" },
    au: { en: "Australia", vi: "Úc" },
    fr: { en: "France", vi: "Pháp" },
    es: { en: "Spain", vi: "Tây Ban Nha" },
    in: { en: "India", vi: "Ấn Độ" },
    kr: { en: "South Korea", vi: "Hàn Quốc" },
    jp: { en: "Japan", vi: "Nhật Bản" },
    nl: { en: "Netherlands", vi: "Hà Lan" },
    cn: { en: "China", vi: "Trung Quốc" },
    sk: { en: "Slovakia", vi: "Slovakia" },
    il: { en: "Israel", vi: "Israel" },
    co: { en: "Colombia", vi: "Colombia" },
    cl: { en: "Chile", vi: "Chile" },
    kg: { en: "Kyrgyzstan", vi: "Kyrgyzstan" },
    tn: { en: "Tunisia", vi: "Tunisia" },
  },
} as const;
