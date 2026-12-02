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
