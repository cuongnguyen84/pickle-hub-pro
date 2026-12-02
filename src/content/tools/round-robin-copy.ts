/**
 * Shared EN + VI copy for the round robin generator landing pages
 * (/tools/round-robin and /vi/tools/round-robin).
 *
 * Single source for the React page (src/pages/RoundRobin.tsx) and the
 * bot SSR renderer (functions/_lib/render/tools.ts), same pattern as
 * hub-copy.ts and create-by-chat-copy.ts: the JSON-LD, the SSR body and
 * the human page cannot drift apart. Facts are the round-2 verified
 * Quick Tables facts (SEO expansion package B, 2026-11-29): 2-200
 * players per event, group round robin up to 48 players with suggested
 * groups of 2, 3, 4, 6 or 8 groups of 3 to 6 players, snake seeding,
 * standings by wins then point differential, at most one match per
 * player per round with best-effort ordering against three matches in
 * a row, NO Excel/CSV export (import of a player list by file works
 * through the chat creator only), NO print feature for brackets, and
 * rotating partners is a format the guide explains - NOT a mode of the
 * generator. A free account has a default limit of 3 tournaments in
 * total across the tournament creation tools.
 *
 * Inline links inside paragraph strings use a light [text](/path)
 * marker; both renderers convert it to an anchor. Paths are internal
 * and trusted, with each locale supplying its own link paths.
 */

export const ROUND_ROBIN_PATH = "/tools/round-robin";

export interface RoundRobinCopy {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  tagline: string;
  lead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  definitionHeading: string;
  definition: string[];
  stepsHeading: string;
  steps: string[];
  stepsNote: string;
  formatsHeading: string;
  formats: { heading: string; paras: string[] }[];
  builtForHeading: string;
  builtFor: string[];
  examplesHeading: string;
  examplesIntro: string;
  examplesHeaders: string[];
  examplesRows: string[][];
  examplesNotes: string[];
  faqHeading: string;
  faq: [string, string][];
  exploreHeading: string;
  explore: [string, string][];
  backLabel: string;
}

export const ROUND_ROBIN_COPY: Record<"en" | "vi", RoundRobinCopy> = {
  en: {

    metaTitle: "Free Pickleball Round Robin Generator | ThePickleHub",
    metaDescription:
      "Free pickleball round robin generator: group play with snake seeding, live standings and point differential, one shareable link. No download.",
    kicker: "◆ Free · No download · Quick Tables engine",
    h1: "Pickleball Round Robin Generator",
    tagline: "Snake-seeded groups, live standings and one shareable link",
    lead: "Free pickleball round robin generator. Build group round robins with snake seeding, follow live standings with point differential, and share one link with every player. Viewing is free for everyone; a free account is only needed to create and manage your event.",
    ctaPrimary: "Open Quick Tables",
    ctaSecondary: "Create the whole tournament by chat",
    definitionHeading: "What is a pickleball round robin generator?",
    definition: [
      "A pickleball round robin generator is a tool that builds a round robin schedule for a pickleball event, a format where every player or team in a group plays every other player or team in that group once. The Quick Tables round robin generator on ThePickleHub takes a list of 2 to 200 players or teams, splits the list into balanced groups, pairs every matchup inside each group, orders the matches across your courts, and updates live standings with point differential as you enter scores.",
      "A hand-drawn schedule or a spreadsheet stays static: every change means editing the file and sending a new version to every player. A generated round robin on ThePickleHub lives at one shareable link, so players check the match order and the standings on their phones while the event is running. Club social sessions, weekend tournament organizers and internal company or school events are the most common users of a group round robin, because the format guarantees every player several matches instead of a single elimination game.",
    ],
    stepsHeading: "How to generate a round robin schedule",
    steps: [
      "Enter your players or teams. Quick Tables takes 2 to 200 players in one event.",
      "Add a DUPR score or a skill rating next to a name if you want the groups seeded.",
      "Pick a group size. The tool suggests balanced groups of 3 to 6 players for club play.",
      "Set your court count so the match order fits your venue.",
      "Generate the schedule, share the one link, and enter scores live as matches finish.",
    ],
    stepsNote:
      "Quick Tables schedules at most one match per player in each round. The match order is optimized on a best-effort basis so that no player has to play three matches in a row, although back-to-back matches can still happen when the court count is tight.",
    formatsHeading: "Three round robin formats",
    formats: [
      {
        heading: "Fixed teams",
        paras: [
          "In a fixed teams round robin, doubles pairs stay together for the whole event and every team plays every other team in its group once. Quick Tables runs fixed teams group round robins with live standings, and the standings use point differential as the tiebreaker when teams finish level on wins. When you add a DUPR score or a skill rating for each team, Quick Tables seeds the groups with a snake draft, so the strongest teams are spread across the groups instead of landing in one group.",
        ],
      },
      {
        heading: "Singles",
        paras: [
          "In a singles round robin, individual players play every other player in their group once. Singles round robins on ThePickleHub run on the same Quick Tables engine as fixed teams, with the same group sizes of 3 to 6 players, the same snake seeding from a DUPR score or a skill rating, and the same live standings with point differential. A singles group round robin suits club ladder nights and internal ranking sessions where every player needs the same number of matches.",
        ],
      },
      {
        heading: "Rotating partners",
        paras: [
          "Rotating partners is a round robin format where players change partners every round and collect points as individuals instead of as a fixed pair. Social club sessions like rotating partners because every round pairs a player with a new partner and against new opponents, so a whole group mixes in one evening. Organizers usually run rotating partners for a fixed number of rounds and rank the individual players by their total points at the end. [ThePickleHub's guide to running a round robin](/blog/pickleball-round-robin-generator-guide) explains the rotating partners format and the other common formats in detail. To be clear about the tool itself: Quick Tables runs fixed-team doubles and singles round robins - rotating partners is a format explained in the guide, not a mode of this generator.",
        ],
      },
    ],
    builtForHeading: "Built for club round robins, not just a draw",
    builtFor: [
      "Group round robins with point differential. Quick Tables scores group play with live standings and point differential, the group format clubs in Vietnam and across Asia use every week. Most standalone round robin generators stop at a fixed draw and never track a point differential table.",
      "Snake seeding from real ratings. Quick Tables seeds groups with a snake draft from DUPR scores or skill ratings and keeps known teammates out of the same group, so every group is balanced instead of one group collecting all the strong players.",
      "A path from a schedule to a full tournament. A Quick Tables round robin already carries live scoring on a public event page, and an organizer with a long player list can [create the whole tournament by chat](/tools/create-by-chat) instead of typing every name into a form. Standalone generators end at a printable draw.",
      "One platform for the whole event. ThePickleHub keeps tournament results, the tournament calendar and court listings on the same platform as the generator, so a club round robin connects to the wider season instead of living in a separate file.",
    ],
    examplesHeading: "Round robin examples: 8, 12, 16 and 24 players",
    examplesIntro:
      "The matches in one group follow the formula n x (n - 1) / 2, where n is the number of players or teams in the group. The grouped columns below use the group sizes Quick Tables suggests for club play.",
    examplesHeaders: ["Players", "One group (matches)", "Suggested groups", "Grouped matches", "Rounds per group", "Byes", "Estimated time"],
    examplesRows: [
      ["8", "28", "2 groups of 4", "12", "3", "0", "Formula only, see the method below"],
      ["12", "66", "2 groups of 6", "30", "5", "0", "Formula only, see the method below"],
      ["16", "120", "4 groups of 4", "24", "3", "0", "Formula only, see the method below"],
      ["24", "276", "4 groups of 6", "60", "5", "0", "Formula only, see the method below"],
    ],
    examplesNotes: [
      "Two more options from the same suggestion set: 12 players also work as 3 groups of 4 with 18 grouped matches, and 24 players also work as 6 groups of 4 with 36 grouped matches.",
      "How to estimate court time: estimated time = grouped matches divided by the number of courts in use, multiplied by the minutes you allow for one match. A group of 6 on 2 courts, for example, runs 15 matches, so the court time is 15 divided by 2, multiplied by your minutes per match. ThePickleHub does not fix one match length for every club, because a game to 11 points runs shorter than a game to 15 or 21 points.",
      "Odd group sizes create byes: in a group of 5 or 7 players, one player sits out each round while the rest of the group plays, and the bye rotates so every player sits out the same number of rounds.",
      "Group round robins in Quick Tables run up to 48 players with the suggested group set of 2, 3, 4, 6 or 8 groups of 3 to 6 players. Above 48 players, Quick Tables switches the event to a large playoff format instead of group round robin.",
    ],
    faqHeading: "Frequently asked questions",
    faq: [
      [
        "Is the round robin generator free?",
        "Yes. The Quick Tables round robin generator on ThePickleHub is free, with no trial period and no subscription. Creating an event needs a free account, and a free account has a default limit of 3 tournaments in total across ThePickleHub's tournament creation tools.",
      ],
      [
        "Do I need an account?",
        "No account is needed to view a public event: anyone with the link can open the schedule and the live standings. A free ThePickleHub account is only needed to create and manage your own event.",
      ],
      [
        "Can I print the schedule?",
        "Quick Tables has no built-in print feature for brackets, so a paper copy means printing the event page from your browser. The normal way to share a round robin is the live link, because the printed page cannot update when scores come in.",
      ],
      [
        "Can I export the schedule to Excel or CSV?",
        "No. Quick Tables does not export the schedule or the standings to Excel or CSV. The way to share a round robin is its live link: anyone with the link sees the schedule and the standings update as scores come in. (Bringing players in works the other way: you can import a player list from an Excel or CSV file through the chat tournament creator.)",
      ],
      [
        "How many players can a round robin have?",
        "A Quick Tables event takes 2 to 200 players. Group round robins run up to 48 players with the suggested groups of 3 to 6 players, and above 48 players the tool switches the event to a large playoff format.",
      ],
      [
        "How are ties broken in the standings?",
        "The live standings in Quick Tables use point differential as the tiebreaker: when players or teams finish level on wins, the player or team with the better point differential ranks higher.",
      ],
    ],
    exploreHeading: "Keep exploring formats",
    explore: [
      ["Run a knockout instead: the double elimination bracket generator", "/tools/doubles-elimination"],
      ["Run a team event: the MLP team match generator", "/tools/team-match"],
      ["Run a custom format: the flex tournament builder", "/tools/flex-tournament"],
      ["Have a long player list? You can create the whole tournament by chat", "/tools/create-by-chat"],
    ],
    backLabel: "← All Tournament Tools",
  },
  vi: {
    "metaTitle": "Tạo lịch vòng tròn pickleball miễn phí | ThePickleHub",
    "metaDescription": "Tạo lịch vòng tròn pickleball miễn phí: chia bảng kiểu ziczac, cập nhật xếp hạng và hiệu số điểm trực tiếp, chia sẻ bằng một liên kết. Không cần tải xuống.",
    "kicker": "◆ Miễn phí · Không cần tải xuống · Công nghệ Quick Tables",
    "h1": "Công cụ tạo lịch vòng tròn pickleball",
    "tagline": "Chia bảng hạt giống kiểu ziczac, xếp hạng trực tiếp và một liên kết để chia sẻ",
    "lead": "Công cụ tạo lịch thi đấu vòng tròn pickleball miễn phí. Tạo các bảng vòng tròn với cách chia hạt giống kiểu ziczac, theo dõi bảng xếp hạng trực tiếp cùng hiệu số điểm và chia sẻ một liên kết với tất cả người chơi. Mọi người đều có thể xem miễn phí; chỉ cần tài khoản miễn phí để tạo và quản lý sự kiện của bạn.",
    "ctaPrimary": "Mở Quick Tables",
    "ctaSecondary": "Tạo toàn bộ giải đấu bằng chat",
    "definitionHeading": "Công cụ tạo lịch vòng tròn pickleball là gì?",
    "definition": [
      "Công cụ tạo lịch vòng tròn pickleball giúp lập lịch thi đấu vòng tròn cho một sự kiện pickleball. Đây là thể thức mà mỗi người chơi hoặc đội trong một bảng lần lượt gặp mọi người chơi hoặc đội khác trong cùng bảng đúng một lần. Công cụ tạo lịch vòng tròn Quick Tables trên ThePickleHub nhận danh sách từ 2 đến 200 người chơi hoặc đội, chia danh sách thành các bảng cân bằng, ghép cặp tất cả các trận trong từng bảng, sắp xếp thứ tự trận trên các sân và cập nhật bảng xếp hạng trực tiếp cùng hiệu số điểm khi bạn nhập điểm số.",
      "Lịch viết tay hoặc bảng tính sẽ không tự cập nhật: mỗi khi có thay đổi, bạn phải sửa tệp rồi gửi phiên bản mới cho từng người chơi. Lịch vòng tròn được tạo trên ThePickleHub nằm tại một liên kết có thể chia sẻ, nhờ đó người chơi xem thứ tự trận và bảng xếp hạng trên điện thoại trong lúc sự kiện diễn ra. Các buổi giao lưu của CLB, giải đấu cuối tuần và sự kiện nội bộ của công ty hoặc trường học là những dịp thường dùng thể thức vòng tròn theo bảng nhất, vì thể thức này đảm bảo mỗi người chơi được tham gia nhiều trận thay vì chỉ chơi một trận loại trực tiếp."
    ],
    "stepsHeading": "Cách tạo lịch thi đấu vòng tròn",
    "steps": [
      "Nhập tên người chơi hoặc đội. Quick Tables nhận từ 2 đến 200 người chơi trong một sự kiện.",
      "Thêm điểm DUPR hoặc mức trình độ bên cạnh tên nếu bạn muốn chia bảng theo hạt giống.",
      "Chọn số người mỗi bảng. Công cụ gợi ý các bảng cân bằng gồm 3 đến 6 người chơi để thi đấu tại CLB.",
      "Chọn số sân để thứ tự trận phù hợp với địa điểm tổ chức.",
      "Tạo lịch, chia sẻ một liên kết và nhập điểm trực tiếp khi các trận kết thúc."
    ],
    "stepsNote": "Quick Tables sắp lịch sao cho mỗi người chơi chỉ phải chơi tối đa một trận trong mỗi vòng. Thứ tự trận được tối ưu trong khả năng có thể để không ai phải chơi ba trận liên tiếp, dù vẫn có thể phải chơi hai trận liền nhau khi số sân hạn chế.",
    "formatsHeading": "Ba thể thức đánh vòng tròn",
    "formats": [
      {
        "heading": "Đội cố định",
        "paras": [
          "Với thể thức vòng tròn đội cố định, các cặp đánh đôi giữ nguyên trong suốt sự kiện và mỗi đội gặp mọi đội khác trong bảng đúng một lần. Quick Tables tổ chức các giải vòng tròn theo bảng với đội cố định và cập nhật bảng xếp hạng trực tiếp. Khi các đội có số trận thắng bằng nhau, bảng xếp hạng dùng hiệu số điểm để phân định. Nếu bạn thêm điểm DUPR hoặc mức trình độ cho từng đội, Quick Tables sẽ chia hạt giống các bảng theo kiểu ziczac, nhờ đó các đội mạnh được phân bổ đều thay vì tập trung vào một bảng."
        ]
      },
      {
        "heading": "Đánh đơn",
        "paras": [
          "Trong thể thức vòng tròn đơn, mỗi người chơi gặp mọi người chơi khác trong bảng đúng một lần. Các giải vòng tròn đơn trên ThePickleHub sử dụng cùng công nghệ Quick Tables như thể thức đội cố định, với cùng quy mô bảng từ 3 đến 6 người chơi, cùng cách chia hạt giống kiểu ziczac dựa trên điểm DUPR hoặc mức trình độ, và cùng bảng xếp hạng trực tiếp có hiệu số điểm. Giải vòng tròn đơn phù hợp với các buổi thi đấu xếp hạng của CLB và các buổi xếp hạng nội bộ, nơi mỗi người chơi cần có số trận bằng nhau."
        ]
      },
      {
        "heading": "Đổi bạn đánh luân phiên",
        "paras": [
          "Đổi bạn đánh luân phiên là thể thức vòng tròn trong đó người chơi đổi bạn đánh sau mỗi vòng và tích lũy điểm cá nhân thay vì tính điểm theo một cặp cố định. Các buổi giao lưu của CLB thường chọn thể thức này vì mỗi vòng người chơi được ghép với bạn đánh mới và gặp đối thủ mới, giúp cả nhóm giao lưu với nhau trong một buổi tối. Ban tổ chức thường quy định số vòng cố định rồi xếp hạng từng người chơi theo tổng điểm cuối cùng. [Hướng dẫn tổ chức giải vòng tròn của ThePickleHub](/blog/pickleball-round-robin-generator-guide) giải thích chi tiết thể thức đổi bạn đánh luân phiên và các thể thức phổ biến khác. Để nói rõ về chính công cụ này: Quick Tables hỗ trợ giải vòng tròn đánh đôi theo đội cố định và đánh đơn - đổi bạn đánh luân phiên là thể thức được giải thích trong hướng dẫn, không phải chế độ của công cụ tạo lịch này."
        ]
      }
    ],
    "builtForHeading": "Dành cho giải vòng tròn của CLB, không chỉ để chia lịch",
    "builtFor": [
      "Giải vòng tròn theo bảng có hiệu số điểm. Quick Tables hỗ trợ thi đấu theo bảng với bảng xếp hạng trực tiếp và hiệu số điểm, đúng thể thức mà các CLB ở Việt Nam và khắp châu Á sử dụng hằng tuần. Hầu hết công cụ tạo lịch vòng tròn độc lập chỉ tạo lịch cố định và không theo dõi bảng hiệu số điểm.",
      "Chia hạt giống kiểu ziczac dựa trên trình độ thực tế. Quick Tables chia hạt giống các bảng theo kiểu ziczac dựa trên điểm DUPR hoặc mức trình độ, đồng thời tránh xếp những người thường đánh cùng nhau vào cùng một bảng. Nhờ đó, các bảng được cân bằng thay vì có một bảng tập trung toàn người chơi mạnh.",
      "Từ lịch thi đấu đến giải đấu hoàn chỉnh. Giải vòng tròn trên Quick Tables đã có sẵn tính năng nhập điểm trực tiếp trên trang sự kiện công khai. Ban tổ chức có danh sách dài có thể [tạo toàn bộ giải đấu bằng chat](/tools/create-by-chat) thay vì nhập từng tên vào biểu mẫu. Các công cụ tạo lịch độc lập thường chỉ dừng ở lịch thi đấu có thể in ra.",
      "Một nền tảng cho toàn bộ sự kiện. ThePickleHub lưu kết quả giải đấu, lịch giải và danh sách sân trên cùng nền tảng với công cụ tạo lịch, giúp giải vòng tròn của CLB kết nối với cả mùa giải thay vì nằm riêng trong một tệp."
    ],
    "examplesHeading": "Ví dụ giải vòng tròn: 8, 12, 16 và 24 người chơi",
    "examplesIntro": "Số trận trong một bảng được tính theo công thức n x (n - 1) / 2, trong đó n là số người chơi hoặc đội trong bảng. Các cột chia bảng bên dưới sử dụng quy mô bảng Quick Tables gợi ý cho hoạt động của CLB.",
    "examplesHeaders": [
      "Người chơi",
      "Một bảng (số trận)",
      "Cách chia bảng đề xuất",
      "Số trận khi chia bảng",
      "Số vòng mỗi bảng",
      "Lượt nghỉ",
      "Thời gian ước tính"
    ],
    "examplesRows": [
      [
        "8",
        "28",
        "2 bảng, mỗi bảng 4 người",
        "12",
        "3",
        "0",
        "Chỉ theo công thức, xem cách tính bên dưới"
      ],
      [
        "12",
        "66",
        "2 bảng, mỗi bảng 6 người",
        "30",
        "5",
        "0",
        "Chỉ theo công thức, xem cách tính bên dưới"
      ],
      [
        "16",
        "120",
        "4 bảng, mỗi bảng 4 người",
        "24",
        "3",
        "0",
        "Chỉ theo công thức, xem cách tính bên dưới"
      ],
      [
        "24",
        "276",
        "4 bảng, mỗi bảng 6 người",
        "60",
        "5",
        "0",
        "Chỉ theo công thức, xem cách tính bên dưới"
      ]
    ],
    "examplesNotes": [
      "Hai phương án khác trong cùng nhóm gợi ý: 12 người chơi cũng có thể chia thành 3 bảng, mỗi bảng 4 người, với 18 trận; 24 người chơi cũng có thể chia thành 6 bảng, mỗi bảng 4 người, với 36 trận.",
      "Cách ước tính thời gian sử dụng sân: thời gian ước tính = số trận sau khi chia bảng chia cho số sân đang sử dụng, rồi nhân với số phút dành cho mỗi trận. Ví dụ, một bảng 6 người chơi trên 2 sân có 15 trận, vậy thời gian sử dụng sân là 15 chia cho 2, rồi nhân với số phút mỗi trận. ThePickleHub không cố định thời lượng mỗi trận cho mọi CLB, vì trận đấu đến 11 điểm sẽ ngắn hơn trận đấu đến 15 hoặc 21 điểm.",
      "Bảng có số người lẻ sẽ có lượt nghỉ: trong bảng 5 hoặc 7 người chơi, mỗi vòng một người nghỉ trong khi những người còn lại thi đấu. Lượt nghỉ sẽ luân phiên để mỗi người nghỉ cùng số vòng.",
      "Các giải vòng tròn theo bảng trên Quick Tables hỗ trợ tối đa 48 người chơi với các cách chia bảng gợi ý gồm 2, 3, 4, 6 hoặc 8 bảng, mỗi bảng có 3 đến 6 người chơi. Trên 48 người chơi, Quick Tables chuyển sự kiện sang thể thức vòng loại trực tiếp quy mô lớn thay vì vòng tròn theo bảng."
    ],
    "faqHeading": "Câu hỏi thường gặp",
    "faq": [
      [
        "Công cụ tạo lịch vòng tròn có miễn phí không?",
        "Có. Công cụ tạo lịch vòng tròn Quick Tables trên ThePickleHub miễn phí, không có thời gian dùng thử và không cần đăng ký thuê bao. Bạn cần tài khoản miễn phí để tạo sự kiện; tài khoản miễn phí có giới hạn mặc định tổng cộng 3 giải đấu trên toàn bộ các công cụ tạo giải của ThePickleHub."
      ],
      [
        "Tôi có cần tài khoản không?",
        "Không cần tài khoản để xem sự kiện công khai: bất kỳ ai có liên kết đều có thể mở lịch thi đấu và bảng xếp hạng trực tiếp. Bạn chỉ cần tài khoản ThePickleHub miễn phí để tạo và quản lý sự kiện của mình."
      ],
      [
        "Tôi có thể in lịch thi đấu không?",
        "Quick Tables không có tính năng in sơ đồ thi đấu tích hợp, nên muốn có bản giấy thì bạn cần in trang sự kiện từ trình duyệt. Cách thông thường để chia sẻ lịch vòng tròn là gửi liên kết trực tiếp, vì bản in không thể cập nhật khi có điểm số mới."
      ],
      [
        "Tôi có thể xuất lịch thi đấu sang Excel hoặc CSV không?",
        "Không. Quick Tables không xuất lịch thi đấu hoặc bảng xếp hạng sang Excel hay CSV. Cách chia sẻ lịch vòng tròn là dùng liên kết trực tiếp: bất kỳ ai có liên kết đều có thể xem lịch và bảng xếp hạng cập nhật khi có điểm số mới. (Việc thêm người chơi thì ngược lại: bạn có thể nhập danh sách người chơi từ tệp Excel hoặc CSV bằng công cụ tạo giải đấu qua chat.)"
      ],
      [
        "Giải vòng tròn có thể có bao nhiêu người chơi?",
        "Một sự kiện Quick Tables nhận từ 2 đến 200 người chơi. Giải vòng tròn theo bảng hỗ trợ tối đa 48 người chơi với các bảng được gợi ý gồm 3 đến 6 người. Trên 48 người chơi, công cụ sẽ chuyển sự kiện sang thể thức vòng loại trực tiếp quy mô lớn."
      ],
      [
        "Cách phân định khi bằng điểm trên bảng xếp hạng là gì?",
        "Bảng xếp hạng trực tiếp của Quick Tables dùng hiệu số điểm để phân định: khi người chơi hoặc đội có số trận thắng bằng nhau, người chơi hoặc đội có hiệu số điểm cao hơn sẽ xếp hạng trên."
      ]
    ],
    "exploreHeading": "Khám phá thêm các thể thức",
    "explore": [
      [
        "Tổ chức giải loại trực tiếp: công cụ tạo nhánh đấu loại kép",
        "/tools/doubles-elimination"
      ],
      [
        "Tổ chức giải đồng đội: công cụ tạo trận đấu đồng đội MLP",
        "/tools/team-match"
      ],
      [
        "Tổ chức giải theo thể thức tùy chỉnh: công cụ tạo giải linh hoạt",
        "/tools/flex-tournament"
      ],
      [
        "Có danh sách người chơi dài? Bạn có thể tạo toàn bộ giải đấu bằng chat",
        "/tools/create-by-chat"
      ]
    ],
    "backLabel": "← Tất cả công cụ giải đấu"
  }
};
