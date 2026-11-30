// City hub copy layer for the two venue hubs refreshed in Package D
// (Hanoi + Ho Chi Minh City, EN + VI). Copy is verbatim from the
// approved drafts of 2026-11-29; district counts are the finalized
// figures after district normalization (Bot QA round 2). Featured
// courts: partner-verified price/hours only - a court without a
// partner price shows no price, per the round 2 price conclusion.
// Inline links are stored as [text](/path) markers and converted
// by the SSR renderer in functions/_lib/render/venues.ts.

export interface CityHubFeaturedVenue {
  name: string;
  slug: string;
  numCourts?: number;
  hoursVi?: string;
  hoursEn?: string;
  price?: string;
}

export interface CityHubFeaturedDistrict {
  vi: string;
  en: string;
  venues: CityHubFeaturedVenue[];
}

export interface CityHubCopy {
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  quickView: string;
  districtsHeading: string;
  districtsAnchor: string;
  districtsColArea: string;
  districtsColCount: string;
  districts: { name: string; count: number }[];
  districtsFootnote: string;
  districtsAfter: string;
  featuredHeading: string;
  featuredDistricts: CityHubFeaturedDistrict[];
  guideHeading: string;
  guide: { lead: string; text: string }[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
  links: string[];
}

export const CITY_HUB_COPY: Record<string, { vi: CityHubCopy; en: CityHubCopy }> = {
  "ha-noi": {
    vi: {
    metaTitle: "Sân Pickleball Hà Nội: Danh Sách Theo Quận",
    metaDescription: "Danh sách sân pickleball Hà Nội theo quận: số sân từng khu vực, sân nổi bật, giờ mở cửa và link trang chi tiết từng sân",
    intro: [
      "Hà Nội hiện có 184 sân pickleball được ThePickleHub ghi nhận trên hệ thống (chỉ tính các sân đang hoạt động), phân bố theo từng quận và huyện trong bảng tổng quan ngay dưới đây. Sân tập trung nhiều nhất ở quận Hoàng Mai (33 sân), quận Long Biên (30 sân), quận Cầu Giấy (18 sân), quận Hà Đông (15 sân) và quận Hai Bà Trưng (12 sân). Mỗi sân trong trang này đều có trang chi tiết riêng với địa chỉ, thông tin liên hệ và các thông tin đã kiểm chứng, để bạn xem kỹ trước khi quyết định tới chơi.",
      "Khi cần xem giá thuê và giờ mở cửa của một sân cụ thể, bạn xem ngay trong mục sân nổi bật bên dưới hoặc mở trang chi tiết của sân đó: trang chỉ hiển thị giá với các sân đã có giá kiểm chứng trực tiếp từ sân (hiện là 50 trong 184 sân tại Hà Nội), sân nào chưa có giá kiểm chứng thì không hiện giá, và trang chi tiết sẽ là nơi cập nhật trước tiên khi có thông tin mới.",
    ],
    quickView: "Xem nhanh: [Bảng tổng quan sân pickleball Hà Nội theo quận](#bang-tong-quan-ha-noi) - [Danh bạ sân pickleball toàn quốc](/vi/san)",
    districtsHeading: "Bảng tổng quan sân pickleball Hà Nội theo quận",
    districtsAnchor: "bang-tong-quan-ha-noi",
    districtsColArea: "Quận/Huyện",
    districtsColCount: "Số sân",
    districts: [
      { name: "Quận Hoàng Mai", count: 33 },
      { name: "Quận Long Biên", count: 30 },
      { name: "Quận Cầu Giấy", count: 18 },
      { name: "Quận Hà Đông", count: 15 },
      { name: "Quận Hai Bà Trưng", count: 12 },
      { name: "Quận Đống Đa", count: 11 },
      { name: "Quận Nam Từ Liêm", count: 10 },
      { name: "Huyện Thanh Trì", count: 9 },
      { name: "Quận Thanh Xuân", count: 8 },
      { name: "Quận Tây Hồ", count: 8 },
      { name: "Huyện Hoài Đức", count: 7 },
      { name: "Huyện Gia Lâm", count: 5 },
      { name: "Thị xã Sơn Tây", count: 4 },
      { name: "Quận Bắc Từ Liêm", count: 4 },
      { name: "Quận Hoàn Kiếm", count: 3 },
      { name: "Huyện Sóc Sơn", count: 2 },
      { name: "Quận Ba Đình", count: 2 },
      { name: "Huyện Đông Anh", count: 1 },
      { name: "Huyện Mê Linh", count: 1 },
    ],
    districtsFootnote: "Căn cứ số liệu: số sân theo quận/huyện trích từ cơ sở dữ liệu sân của ThePickleHub, chỉ tính sân đang hoạt động, và là bộ số đã chốt sau khi chuẩn hoá trường quận/huyện và suy quận từ địa chỉ cho các bản ghi ghi tên phường hoặc để trống quận/huyện. Bảng gán được quận/huyện cho 183 trong tổng số 184 sân của Hà Nội; 1 sân còn lại - \"Đại Linh Pickleball\" - có địa chỉ không đủ căn cứ để gán quận nên không hiện thành hàng riêng trong bảng này.",
    districtsAfter: "Nhìn vào bảng trên, sân pickleball tại Hà Nội tập trung dày nhất ở quận Hoàng Mai và quận Long Biên, tiếp theo là quận Cầu Giấy và quận Hà Đông. Khu vực trung tâm như quận Hoàn Kiếm (3 sân) và quận Ba Đình (2 sân) ít sân hơn, và các huyện xa trung tâm như huyện Đông Anh mới có 1 sân được ghi nhận trên hệ thống.",
    featuredHeading: "Sân nổi bật theo quận",
    guideHeading: "Hướng dẫn chọn sân ở Hà Nội",
    guide: [
      { lead: "Chọn theo khu vực.", text: "Cách nhanh nhất là bắt đầu từ bảng tổng quan theo quận ở trên: chọn quận nơi bạn ở hoặc nơi bạn làm việc, xem quận đó có bao nhiêu sân, rồi mở trang chi tiết của từng sân trong mục sân nổi bật để so địa chỉ cụ thể. Nếu quận của bạn còn ít sân, hãy xem thêm các quận liền kề trong cùng bảng, vì khoảng cách di chuyển thực tế giữa các quận nội thành thường ngắn hơn việc đi tới một sân xa chỉ vì nghe quen tên." },
      { lead: "Người mới chơi.", text: "Ưu tiên sân có ghi chú phù hợp trong dữ kiện, ví dụ sân có cho thuê vợt để bạn chưa cần mua vợt riêng ngay, hoặc sân có khung giờ giao lưu cho người mới. Nếu bạn chưa biết cách chơi, hãy đọc trước bài [cách chơi pickleball cho người mới](/vi/blog/cach-choi-pickleball-cho-nguoi-moi) rồi mới chọn sân cho buổi đầu tiên." },
      { lead: "Đội nhóm thuê định kỳ.", text: "Nếu nhóm của bạn chơi cố định hằng tuần, hãy mở trang chi tiết của sân gần nhất và dùng thông tin liên hệ trên đó để hỏi lịch thuê cố định theo tuần. Thuê định kỳ thường cần chốt trực tiếp với sân về khung giờ và số sân con, những thông tin này không nằm trên trang hub." },
    ],
    faqHeading: "Câu hỏi thường gặp về sân pickleball Hà Nội",
    faqs: [
      { q: "Sân pickleball ở Hà Nội tập trung ở những quận nào?", a: "Sân tập trung nhiều nhất ở quận Hoàng Mai (33 sân), quận Long Biên (30 sân), quận Cầu Giấy (18 sân), quận Hà Đông (15 sân) và quận Hai Bà Trưng (12 sân). Bảng tổng quan theo quận ở đầu trang cho bạn số sân cụ thể của từng quận và huyện trên hệ thống ThePickleHub." },
      { q: "Muốn đặt sân hoặc liên hệ sân thì làm thế nào?", a: "Trang hub không nhận đặt sân trực tiếp. Bạn mở trang chi tiết của sân muốn chơi từ mục sân nổi bật ở trên, thông tin liên hệ của sân nằm ngay trong trang chi tiết đó, và bạn liên hệ trực tiếp với sân để đặt lịch." },
      { q: "Người mới chơi nên chọn sân nào ở Hà Nội để bắt đầu?", a: "Hãy chọn sân gần nơi bạn ở nhất trong số các sân có ghi chú phù hợp với người mới ở mục hướng dẫn chọn sân, ví dụ sân có cho thuê vợt. Buổi đầu bạn chỉ cần một sân dễ tới và dễ liên hệ; tiêu chí chọn sân chi tiết nằm trong mục hướng dẫn chọn sân ở trên và bài [cách chơi pickleball cho người mới](/vi/blog/cach-choi-pickleball-cho-nguoi-moi)." },
    ],
    links: [
      "Bạn ở phía Nam? Xem [sân pickleball TP.HCM](/vi/san/khu-vuc/tp-hcm) với danh sách theo quận và sân nổi bật tương tự.",
      "Xem toàn bộ [danh bạ sân pickleball toàn quốc](/vi/san) để tìm sân ở các tỉnh thành khác.",
      "Mới làm quen với pickleball? Bắt đầu từ bài [cách chơi pickleball cho người mới](/vi/blog/cach-choi-pickleball-cho-nguoi-moi), sau đó quay lại trang này chọn sân cho buổi chơi đầu tiên.",
    ],
    featuredDistricts: [
      { vi: "Quận Hoàng Mai", en: "Hoang Mai District", venues: [
        { name: "Sân Pickleball HCCI Stadium", slug: "san-pickleball-hcci-stadium-ha-noi", numCourts: 4, hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "50.000đ–180.000đ" },
        { name: "Pickleball Công Viên Bắc Linh Đàm", slug: "pickleball-cong-vien-bac-linh-dam", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "80.000đ–160.000đ" },
      ] },
      { vi: "Quận Long Biên", en: "Long Bien District", venues: [
        { name: "Forheads Pickleball Club", slug: "forheads-pickleball-club", hoursVi: "05:00-23:00", hoursEn: "05:00-23:00", price: "100.000đ–200.000đ" },
        { name: "Kings Pickleball", slug: "kings-pickleball-ha-noi", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "70.000đ–110.000đ" },
      ] },
      { vi: "Quận Cầu Giấy", en: "Cau Giay District", venues: [
        { name: "Cầu Lông Trường Đại học TDTT Đà Nẵng", slug: "cau-long-truong-dai-hoc-tdtt-da-nang", hoursVi: "05:30-24:00", hoursEn: "05:30-24:00", price: "100.000đ–150.000đ" },
        { name: "Luxury Pickleball", slug: "luxury-pickleball-ha-noi", hoursVi: "06:00-24:00", hoursEn: "06:00-24:00", price: "100.000đ–240.000đ" },
      ] },
      { vi: "Quận Hà Đông", en: "Ha Dong District", venues: [
        { name: "Pickleball Khánh Hội", slug: "pickleball-khanh-hoi", hoursVi: "05:00-22:00", hoursEn: "05:00-22:00", price: "165.000đ–235.000đ" },
        { name: "SÂN CẦU LÔNG TQT - DƯƠNG NỘI", slug: "san-cau-long-tqt-duong-noi", hoursVi: "07:00-23:30", hoursEn: "07:00-23:30", price: "100.000đ–120.000đ" },
      ] },
      { vi: "Quận Hai Bà Trưng", en: "Hai Ba Trung District", venues: [
        { name: "Sân Pickleball 266 Vĩnh Hưng", slug: "san-pickleball-266-vinh-hung-ha-noi", numCourts: 4 },
      ] },
      { vi: "Quận Đống Đa", en: "Dong Da District", venues: [
        { name: "COCO PICKLE CLUB", slug: "coco-pickle-club-ha-noi" },
      ] },
      { vi: "Quận Nam Từ Liêm", en: "Nam Tu Liem District", venues: [
        { name: "Aiko Pickleball Phú Đô", slug: "aiko-pickleball-phu-do", hoursVi: "06:00-22:00", hoursEn: "06:00-22:00", price: "120.000đ–230.000đ" },
        { name: "Pickle Ball Phố Miêu", slug: "pickle-ball-pho-mieu", hoursVi: "05:00-23:00", hoursEn: "05:00-23:00", price: "90.000đ–100.000đ" },
      ] },
      { vi: "Huyện Thanh Trì", en: "Thanh Tri District", venues: [
        { name: "CLB Pickleball 189 Phạm Tu", slug: "clb-pickleball-189-pham-tu", hoursVi: "05:30-23:00", hoursEn: "05:30-23:00", price: "100.000đ–180.000đ" },
        { name: "Trang Trang Arena Pickleball Club", slug: "trang-trang-arena-pickleball-club", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "100.000đ–180.000đ" },
      ] },
      { vi: "Quận Thanh Xuân", en: "Thanh Xuan District", venues: [
        { name: "CLB Pickleball Vũ Đại Kim", slug: "clb-pickleball-vu-dai-kim", hoursVi: "06:00-23:00", hoursEn: "06:00-23:00", price: "50.000đ–200.000đ" },
        { name: "Pickleball Đầm Hồng 2 (có mái che)", slug: "pickleball-dam-hong-2-co-mai-che", hoursVi: "Mở cả ngày", hoursEn: "Open 24 hours", price: "100.000đ–220.000đ" },
      ] },
      { vi: "Quận Tây Hồ", en: "Tay Ho District", venues: [
        { name: "SPORT Tây Hồ", slug: "sport-tay-ho", hoursVi: "06:00-22:30", hoursEn: "06:00-22:30", price: "140.000đ–230.000đ" },
      ] },
      { vi: "Huyện Hoài Đức", en: "Hoai Duc District", venues: [
        { name: "ABA FIT MAX HUD", slug: "aba-fit-max-hud", hoursVi: "05:30-22:00", hoursEn: "05:30-22:00", price: "100.000đ–110.000đ" },
        { name: "FIT MAX HUD CN1", slug: "fit-max-hud-cn1", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "50.000đ–200.000đ" },
      ] },
      { vi: "Huyện Gia Lâm", en: "Gia Lam District", venues: [
        { name: "DROP SHOTS PICKLEBALL", slug: "drop-shots-pickleball-ha-noi", hoursVi: "06:00-24:00", hoursEn: "06:00-24:00", price: "100.000đ–160.000đ" },
        { name: "Lotus Pickleball Gia Lâm", slug: "lotus-pickleball-gia-lam", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "100.000đ–110.000đ" },
      ] },
      { vi: "Thị xã Sơn Tây", en: "Son Tay Town", venues: [
        { name: "PUZOLAN CAFE & PICK", slug: "puzolan-cafe-pick", hoursVi: "05:00-22:00", hoursEn: "05:00-22:00", price: "100.000đ–130.000đ" },
      ] },
      { vi: "Quận Bắc Từ Liêm", en: "Bac Tu Liem District", venues: [
        { name: "Kingdom Pickleball", slug: "kingdom-pickleball", hoursVi: "06:00-22:00", hoursEn: "06:00-22:00", price: "100.000đ–200.000đ" },
        { name: "NFS Arena Đông Ngạc", slug: "nfs-arena-dong-ngac", hoursVi: "07:00-22:00", hoursEn: "07:00-22:00", price: "100.000đ–110.000đ" },
      ] },
      { vi: "Quận Hoàn Kiếm", en: "Hoan Kiem District", venues: [
        { name: "HTL Pickleball Hàm Tử Quan", slug: "htl-pickleball-ham-tu-quan", hoursVi: "05:00-23:00", hoursEn: "05:00-23:00", price: "100.000đ–350.000đ" },
      ] },
      { vi: "Huyện Sóc Sơn", en: "Soc Son District", venues: [
        { name: "Pickleball Family Sóc Sơn", slug: "pickleball-family-soc-son-ha-noi" },
      ] },
      { vi: "Quận Ba Đình", en: "Ba Dinh District", venues: [
        { name: "OHLALA PickleBall", slug: "ohlala-pickleball-ha-noi" },
      ] },
      { vi: "Huyện Đông Anh", en: "Dong Anh District", venues: [
        { name: "CM Pickleball", slug: "cm-pickleball", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "100.000đ–110.000đ" },
      ] },
      { vi: "Huyện Mê Linh", en: "Me Linh District", venues: [
        { name: "URBAN PICKLEBALL 01", slug: "urban-pickleball-01", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "90.000đ–150.000đ" },
      ] },
    ],
    },
    en: {
    metaTitle: "Pickleball Courts in Hanoi: List by District",
    metaDescription: "List of pickleball courts in Hanoi by district: court counts per area, featured courts, opening hours and links to each court's detail page",
    intro: [
      "Hanoi currently has 184 pickleball courts recorded on ThePickleHub (active courts only), spread across the districts and suburban districts in the overview table right below. Courts are most concentrated in Hoang Mai District (33 courts), Long Bien District (30 courts), Cau Giay District (18 courts), Ha Dong District (15 courts) and Hai Ba Trung District (12 courts). Every court on this page has its own detail page with its address, contact information and verified details, so you can check carefully before deciding where to play.",
      "To see the rental price and opening hours of a specific court, check the featured courts section below or open that court's detail page: the page only shows a price for courts with a price verified directly with the court (currently 50 of the 184 courts in Hanoi); a court without a verified price shows no price, and its detail page is where new information appears first.",
    ],
    quickView: "Quick view: [Hanoi pickleball court overview by district](#bang-tong-quan-ha-noi) - [Nationwide pickleball court directory](/san)",
    districtsHeading: "Hanoi pickleball court overview by district",
    districtsAnchor: "bang-tong-quan-ha-noi",
    districtsColArea: "District",
    districtsColCount: "Courts",
    districts: [
      { name: "Hoang Mai District", count: 33 },
      { name: "Long Bien District", count: 30 },
      { name: "Cau Giay District", count: 18 },
      { name: "Ha Dong District", count: 15 },
      { name: "Hai Ba Trung District", count: 12 },
      { name: "Dong Da District", count: 11 },
      { name: "Nam Tu Liem District", count: 10 },
      { name: "Thanh Tri District", count: 9 },
      { name: "Thanh Xuan District", count: 8 },
      { name: "Tay Ho District", count: 8 },
      { name: "Hoai Duc District", count: 7 },
      { name: "Gia Lam District", count: 5 },
      { name: "Son Tay Town", count: 4 },
      { name: "Bac Tu Liem District", count: 4 },
      { name: "Hoan Kiem District", count: 3 },
      { name: "Soc Son District", count: 2 },
      { name: "Ba Dinh District", count: 2 },
      { name: "Dong Anh District", count: 1 },
      { name: "Me Linh District", count: 1 },
    ],
    districtsFootnote: "Data basis: court counts by district are taken from ThePickleHub's court database, active courts only, and are the finalized figures after the district field was normalized and districts were inferred from addresses for records stored under a ward name or with the district left blank. The table assigns a district to 183 of Hanoi's 184 courts; the remaining court - \"Dai Linh Pickleball\" - has an address without sufficient basis for assigning a district, so it does not appear as a separate row in this table.",
    districtsAfter: "Looking at the table, pickleball courts in Hanoi are densest in Hoang Mai District and Long Bien District, followed by Cau Giay District and Ha Dong District. Central districts such as Hoan Kiem District (3 courts) and Ba Dinh District (2 courts) have fewer courts, and outlying districts such as Dong Anh District have only 1 court recorded on the system so far.",
    featuredHeading: "Featured courts by district",
    guideHeading: "How to choose a court in Hanoi",
    guide: [
      { lead: "Choose by area.", text: "The fastest way is to start from the district overview table above: pick the district where you live or work, see how many courts it has, then open the detail page of each court in the featured courts section to compare exact addresses. If your district still has few courts, also check the neighbouring districts in the same table, because actual travel distances between inner-city districts are often shorter than going to a far-away court just because its name sounds familiar." },
      { lead: "New players.", text: "Prefer a court whose data notes something suitable, for example a court that rents out paddles so you do not need to buy your own right away, or a court with social sessions for beginners. If you do not know how to play yet, read the guide on [how to play pickleball for beginners](/blog/how-to-play-pickleball) first, then choose a court for your first session." },
      { lead: "Groups renting on a recurring basis.", text: "If your group plays on a fixed weekly schedule, open the detail page of the nearest court and use the contact information there to ask about a recurring weekly booking. Recurring rentals usually need to be settled directly with the court on time slots and the number of courts, and that information does not live on the hub page." },
    ],
    faqHeading: "Frequently asked questions about pickleball courts in Hanoi",
    faqs: [
      { q: "Which districts have the most pickleball courts in Hanoi?", a: "Courts are most concentrated in Hoang Mai District (33 courts), Long Bien District (30 courts), Cau Giay District (18 courts), Ha Dong District (15 courts) and Hai Ba Trung District (12 courts). The district overview table at the top of this page gives the specific court count of every district on ThePickleHub." },
      { q: "How do I book a court or contact one?", a: "The hub page does not take bookings directly. Open the detail page of the court you want to play at from the featured courts section above; the court's contact information is right on that detail page, and you contact the court directly to book." },
      { q: "Which Hanoi court should a new player choose to start?", a: "Choose the court closest to where you live among the courts noted as suitable for beginners in the how-to-choose section, for example a court that rents out paddles. For your first session you only need a court that is easy to reach and easy to contact; the detailed selection criteria are in the how-to-choose section above and in the guide on [how to play pickleball for beginners](/blog/how-to-play-pickleball)." },
    ],
    links: [
      "Down in the South? See [pickleball courts in Ho Chi Minh City](/san/khu-vuc/tp-hcm) with a similar district list and featured courts.",
      "Browse the full [nationwide pickleball court directory](/san) to find courts in other provinces and cities.",
      "New to pickleball? Start with the guide on [how to play pickleball for beginners](/blog/how-to-play-pickleball), then come back to this page to choose a court for your first session.",
    ],
    featuredDistricts: [
      { vi: "Quận Hoàng Mai", en: "Hoang Mai District", venues: [
        { name: "Sân Pickleball HCCI Stadium", slug: "san-pickleball-hcci-stadium-ha-noi", numCourts: 4, hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "50.000đ–180.000đ" },
        { name: "Pickleball Công Viên Bắc Linh Đàm", slug: "pickleball-cong-vien-bac-linh-dam", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "80.000đ–160.000đ" },
      ] },
      { vi: "Quận Long Biên", en: "Long Bien District", venues: [
        { name: "Forheads Pickleball Club", slug: "forheads-pickleball-club", hoursVi: "05:00-23:00", hoursEn: "05:00-23:00", price: "100.000đ–200.000đ" },
        { name: "Kings Pickleball", slug: "kings-pickleball-ha-noi", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "70.000đ–110.000đ" },
      ] },
      { vi: "Quận Cầu Giấy", en: "Cau Giay District", venues: [
        { name: "Cầu Lông Trường Đại học TDTT Đà Nẵng", slug: "cau-long-truong-dai-hoc-tdtt-da-nang", hoursVi: "05:30-24:00", hoursEn: "05:30-24:00", price: "100.000đ–150.000đ" },
        { name: "Luxury Pickleball", slug: "luxury-pickleball-ha-noi", hoursVi: "06:00-24:00", hoursEn: "06:00-24:00", price: "100.000đ–240.000đ" },
      ] },
      { vi: "Quận Hà Đông", en: "Ha Dong District", venues: [
        { name: "Pickleball Khánh Hội", slug: "pickleball-khanh-hoi", hoursVi: "05:00-22:00", hoursEn: "05:00-22:00", price: "165.000đ–235.000đ" },
        { name: "SÂN CẦU LÔNG TQT - DƯƠNG NỘI", slug: "san-cau-long-tqt-duong-noi", hoursVi: "07:00-23:30", hoursEn: "07:00-23:30", price: "100.000đ–120.000đ" },
      ] },
      { vi: "Quận Hai Bà Trưng", en: "Hai Ba Trung District", venues: [
        { name: "Sân Pickleball 266 Vĩnh Hưng", slug: "san-pickleball-266-vinh-hung-ha-noi", numCourts: 4 },
      ] },
      { vi: "Quận Đống Đa", en: "Dong Da District", venues: [
        { name: "COCO PICKLE CLUB", slug: "coco-pickle-club-ha-noi" },
      ] },
      { vi: "Quận Nam Từ Liêm", en: "Nam Tu Liem District", venues: [
        { name: "Aiko Pickleball Phú Đô", slug: "aiko-pickleball-phu-do", hoursVi: "06:00-22:00", hoursEn: "06:00-22:00", price: "120.000đ–230.000đ" },
        { name: "Pickle Ball Phố Miêu", slug: "pickle-ball-pho-mieu", hoursVi: "05:00-23:00", hoursEn: "05:00-23:00", price: "90.000đ–100.000đ" },
      ] },
      { vi: "Huyện Thanh Trì", en: "Thanh Tri District", venues: [
        { name: "CLB Pickleball 189 Phạm Tu", slug: "clb-pickleball-189-pham-tu", hoursVi: "05:30-23:00", hoursEn: "05:30-23:00", price: "100.000đ–180.000đ" },
        { name: "Trang Trang Arena Pickleball Club", slug: "trang-trang-arena-pickleball-club", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "100.000đ–180.000đ" },
      ] },
      { vi: "Quận Thanh Xuân", en: "Thanh Xuan District", venues: [
        { name: "CLB Pickleball Vũ Đại Kim", slug: "clb-pickleball-vu-dai-kim", hoursVi: "06:00-23:00", hoursEn: "06:00-23:00", price: "50.000đ–200.000đ" },
        { name: "Pickleball Đầm Hồng 2 (có mái che)", slug: "pickleball-dam-hong-2-co-mai-che", hoursVi: "Mở cả ngày", hoursEn: "Open 24 hours", price: "100.000đ–220.000đ" },
      ] },
      { vi: "Quận Tây Hồ", en: "Tay Ho District", venues: [
        { name: "SPORT Tây Hồ", slug: "sport-tay-ho", hoursVi: "06:00-22:30", hoursEn: "06:00-22:30", price: "140.000đ–230.000đ" },
      ] },
      { vi: "Huyện Hoài Đức", en: "Hoai Duc District", venues: [
        { name: "ABA FIT MAX HUD", slug: "aba-fit-max-hud", hoursVi: "05:30-22:00", hoursEn: "05:30-22:00", price: "100.000đ–110.000đ" },
        { name: "FIT MAX HUD CN1", slug: "fit-max-hud-cn1", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "50.000đ–200.000đ" },
      ] },
      { vi: "Huyện Gia Lâm", en: "Gia Lam District", venues: [
        { name: "DROP SHOTS PICKLEBALL", slug: "drop-shots-pickleball-ha-noi", hoursVi: "06:00-24:00", hoursEn: "06:00-24:00", price: "100.000đ–160.000đ" },
        { name: "Lotus Pickleball Gia Lâm", slug: "lotus-pickleball-gia-lam", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "100.000đ–110.000đ" },
      ] },
      { vi: "Thị xã Sơn Tây", en: "Son Tay Town", venues: [
        { name: "PUZOLAN CAFE & PICK", slug: "puzolan-cafe-pick", hoursVi: "05:00-22:00", hoursEn: "05:00-22:00", price: "100.000đ–130.000đ" },
      ] },
      { vi: "Quận Bắc Từ Liêm", en: "Bac Tu Liem District", venues: [
        { name: "Kingdom Pickleball", slug: "kingdom-pickleball", hoursVi: "06:00-22:00", hoursEn: "06:00-22:00", price: "100.000đ–200.000đ" },
        { name: "NFS Arena Đông Ngạc", slug: "nfs-arena-dong-ngac", hoursVi: "07:00-22:00", hoursEn: "07:00-22:00", price: "100.000đ–110.000đ" },
      ] },
      { vi: "Quận Hoàn Kiếm", en: "Hoan Kiem District", venues: [
        { name: "HTL Pickleball Hàm Tử Quan", slug: "htl-pickleball-ham-tu-quan", hoursVi: "05:00-23:00", hoursEn: "05:00-23:00", price: "100.000đ–350.000đ" },
      ] },
      { vi: "Huyện Sóc Sơn", en: "Soc Son District", venues: [
        { name: "Pickleball Family Sóc Sơn", slug: "pickleball-family-soc-son-ha-noi" },
      ] },
      { vi: "Quận Ba Đình", en: "Ba Dinh District", venues: [
        { name: "OHLALA PickleBall", slug: "ohlala-pickleball-ha-noi" },
      ] },
      { vi: "Huyện Đông Anh", en: "Dong Anh District", venues: [
        { name: "CM Pickleball", slug: "cm-pickleball", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "100.000đ–110.000đ" },
      ] },
      { vi: "Huyện Mê Linh", en: "Me Linh District", venues: [
        { name: "URBAN PICKLEBALL 01", slug: "urban-pickleball-01", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "90.000đ–150.000đ" },
      ] },
    ],
    },
  },
  "tp-hcm": {
    vi: {
    metaTitle: "Sân Pickleball TP.HCM: Danh Sách Theo Quận",
    metaDescription: "Danh sách sân pickleball TP.HCM theo quận, huyện và TP Thủ Đức: số sân từng khu vực, sân nổi bật và link trang chi tiết từng sân",
    intro: [
      "TP.HCM (Sài Gòn) hiện có 174 sân pickleball được ThePickleHub ghi nhận trên hệ thống (chỉ tính các sân đang hoạt động), phân bố theo từng quận, thành phố Thủ Đức và các huyện trong bảng tổng quan ngay dưới đây. Sân tập trung nhiều nhất ở thành phố Thủ Đức (74 sân), tiếp theo là Quận 7 (18 sân), Quận 12 (11 sân) và Quận 8 (8 sân). Mỗi sân trong trang này đều có trang chi tiết riêng với địa chỉ, thông tin liên hệ và các thông tin đã kiểm chứng, để bạn xem kỹ trước khi quyết định tới chơi.",
      "Khi cần xem giá thuê và giờ mở cửa của một sân cụ thể, bạn xem ngay trong mục sân nổi bật bên dưới hoặc mở trang chi tiết của sân đó: trang chỉ hiển thị giá với các sân đã có giá kiểm chứng trực tiếp từ sân (hiện là 26 trong 174 sân tại TP.HCM), sân nào chưa có giá kiểm chứng thì không hiện giá, và trang chi tiết sẽ là nơi cập nhật trước tiên khi có thông tin mới.",
    ],
    quickView: "Xem nhanh: [Bảng tổng quan sân pickleball TP.HCM theo quận](#bang-tong-quan-tphcm) - [Danh bạ sân pickleball toàn quốc](/vi/san)",
    districtsHeading: "Bảng tổng quan sân pickleball TP.HCM theo quận",
    districtsAnchor: "bang-tong-quan-tphcm",
    districtsColArea: "Quận/Huyện",
    districtsColCount: "Số sân",
    districts: [
      { name: "Thành phố Thủ Đức", count: 74 },
      { name: "Quận 7", count: 18 },
      { name: "Quận 12", count: 11 },
      { name: "Quận 8", count: 8 },
      { name: "Quận Bình Tân", count: 7 },
      { name: "Quận Tân Phú", count: 6 },
      { name: "Quận 1", count: 6 },
      { name: "Quận 10", count: 6 },
      { name: "Quận Gò Vấp", count: 6 },
      { name: "Quận Bình Thạnh", count: 5 },
      { name: "Quận Tân Bình", count: 5 },
      { name: "Quận 3", count: 5 },
      { name: "Huyện Nhà Bè", count: 4 },
      { name: "Quận Phú Nhuận", count: 3 },
      { name: "Quận 5", count: 2 },
      { name: "Quận 11", count: 2 },
      { name: "Quận 4", count: 2 },
      { name: "Huyện Hóc Môn", count: 1 },
      { name: "Quận 6", count: 1 },
    ],
    districtsFootnote: "Căn cứ số liệu: số sân theo quận/huyện trích từ cơ sở dữ liệu sân của ThePickleHub, chỉ tính sân đang hoạt động, và là bộ số đã chốt sau khi chuẩn hoá trường quận/huyện và suy quận từ địa chỉ cho các bản ghi ghi tên phường hoặc để trống quận/huyện. Riêng thành phố Thủ Đức được gộp từ 3 giá trị đang lưu trong cơ sở dữ liệu (Quận 2, Quận 9 và \"Thủ Đức\"). Bảng gán được quận/huyện cho 172 trong tổng số 174 sân của TP.HCM; 2 sân còn lại không gán được nên không hiện thành hàng riêng: \"002 Pickleball Club Khang Dien\" (không xác định được quận từ địa chỉ) và \"Sân Lazada\" (dữ kiện thành phố và địa chỉ đang xung đột nhau - việc sửa nằm ở tầng dữ liệu sân, không thuộc gói hub này).",
    districtsAfter: "Nhìn vào bảng trên, sân pickleball tại TP.HCM tập trung áp đảo ở thành phố Thủ Đức với 74 sân, cao hơn hẳn mọi khu vực còn lại; Quận 7 đứng thứ hai với 18 sân. Các quận trung tâm như Quận 1 có 6 sân, còn phần lớn huyện ngoại thành mới có rất ít sân trong bảng này, như huyện Hóc Môn 1 sân và huyện Nhà Bè 4 sân.",
    featuredHeading: "Sân nổi bật theo quận",
    guideHeading: "Hướng dẫn chọn sân ở TP.HCM",
    guide: [
      { lead: "Chọn theo khu vực.", text: "Cách nhanh nhất là bắt đầu từ bảng tổng quan theo quận ở trên: chọn khu vực nơi bạn ở hoặc nơi bạn làm việc, xem khu vực đó có bao nhiêu sân, rồi mở trang chi tiết của từng sân trong mục sân nổi bật để so địa chỉ cụ thể. TP.HCM rộng và thời gian di chuyển giữa các khu vực chênh nhau nhiều, nên sân gần nhất theo khu vực thường là lựa chọn thực tế hơn sân ở quận khác dù được nhắc tới nhiều." },
      { lead: "Người mới chơi.", text: "Ưu tiên sân có ghi chú phù hợp trong dữ kiện, ví dụ sân có cho thuê vợt để bạn chưa cần mua vợt riêng ngay, hoặc sân có khung giờ giao lưu cho người mới. Nếu bạn chưa biết cách chơi, hãy đọc trước bài [cách chơi pickleball cho người mới](/vi/blog/cach-choi-pickleball-cho-nguoi-moi) rồi mới chọn sân cho buổi đầu tiên." },
      { lead: "Đội nhóm thuê định kỳ.", text: "Nếu nhóm của bạn chơi cố định hằng tuần, hãy mở trang chi tiết của sân gần nhất và dùng thông tin liên hệ trên đó để hỏi lịch thuê cố định theo tuần. Thuê định kỳ thường cần chốt trực tiếp với sân về khung giờ và số sân con, những thông tin này không nằm trên trang hub." },
    ],
    faqHeading: "Câu hỏi thường gặp về sân pickleball TP.HCM",
    faqs: [
      { q: "Sân pickleball ở TP.HCM tập trung ở những quận nào?", a: "Sân tập trung nhiều nhất ở thành phố Thủ Đức (74 sân), tiếp theo là Quận 7 (18 sân), Quận 12 (11 sân) và Quận 8 (8 sân). Dù bạn quen gọi thành phố là Sài Gòn hay TP.HCM, bảng tổng quan theo quận ở đầu trang là cùng một danh sách sân để bạn tra cứu theo khu vực. Số sân cụ thể của từng quận, thành phố Thủ Đức và các huyện nằm trong bảng tổng quan đó." },
      { q: "Muốn đặt sân hoặc liên hệ sân thì làm thế nào?", a: "Trang hub không nhận đặt sân trực tiếp. Bạn mở trang chi tiết của sân muốn chơi từ mục sân nổi bật ở trên, thông tin liên hệ của sân nằm ngay trong trang chi tiết đó, và bạn liên hệ trực tiếp với sân để đặt lịch." },
      { q: "Người mới chơi nên chọn sân nào ở TP.HCM để bắt đầu?", a: "Hãy chọn sân gần nơi bạn ở nhất trong số các sân có ghi chú phù hợp với người mới ở mục hướng dẫn chọn sân, ví dụ sân có cho thuê vợt. Buổi đầu bạn chỉ cần một sân dễ tới và dễ liên hệ; tiêu chí chọn sân chi tiết nằm trong mục hướng dẫn chọn sân ở trên và bài [cách chơi pickleball cho người mới](/vi/blog/cach-choi-pickleball-cho-nguoi-moi)." },
    ],
    links: [
      "Bạn ở phía Bắc? Xem [sân pickleball Hà Nội](/vi/san/khu-vuc/ha-noi) với danh sách theo quận và sân nổi bật tương tự.",
      "Xem toàn bộ [danh bạ sân pickleball toàn quốc](/vi/san) để tìm sân ở các tỉnh thành khác.",
      "Mới làm quen với pickleball? Bắt đầu từ bài [cách chơi pickleball cho người mới](/vi/blog/cach-choi-pickleball-cho-nguoi-moi), sau đó quay lại trang này chọn sân cho buổi chơi đầu tiên.",
    ],
    featuredDistricts: [
      { vi: "Thành phố Thủ Đức", en: "Thu Duc City", venues: [
        { name: "002 PickleBall Club Thao Dien", slug: "002-pickleball-club-thao-dien", hoursVi: "06:00-22:00", hoursEn: "06:00-22:00", price: "100.000đ–130.000đ" },
        { name: "LEVEL UP Pickleball club", slug: "level-up-pickleball-club-tp-hcm", hoursVi: "05:30-24:00", hoursEn: "05:30-24:00", price: "100.000đ–320.000đ" },
        { name: "NEW SPORT", slug: "new-sport", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "100.000đ–250.000đ" },
      ] },
      { vi: "Quận 7", en: "District 7", venues: [
        { name: "Pickleball Sông Thương", slug: "pickleball-song-thuong-tp-hcm", hoursVi: "07:00-23:00", hoursEn: "07:00-23:00", price: "100.000đ–110.000đ" },
        { name: "Pickleball Win-Win", slug: "pickleball-win-win-tp-hcm", hoursVi: "05:00-23:30", hoursEn: "05:00-23:30", price: "50.000đ–70.000đ" },
      ] },
      { vi: "Quận 12", en: "District 12", venues: [
        { name: "ALP Pickleball & Coffee", slug: "alp-pickleball-coffee-tp-hcm" },
      ] },
      { vi: "Quận 8", en: "District 8", venues: [
        { name: "3T Pickleball Club", slug: "3t-pickleball-club-tp-hcm", numCourts: 4, hoursVi: "05:00-23:00", hoursEn: "05:00-23:00", price: "100.000đ–260.000đ" },
      ] },
      { vi: "Quận Bình Tân", en: "Binh Tan District", venues: [
        { name: "Pickoball Sài Gòn Club", slug: "pickoball-sai-gon-club", hoursVi: "07:00-22:00", hoursEn: "07:00-22:00", price: "100.000đ–230.000đ" },
      ] },
      { vi: "Quận Tân Phú", en: "Tan Phu District", venues: [
        { name: "Pickfit Thanh Xuân", slug: "pickfit-thanh-xuan", hoursVi: "05:30-22:00", hoursEn: "05:30-22:00", price: "120.000đ–240.000đ" },
      ] },
      { vi: "Quận 1", en: "District 1", venues: [
        { name: "Amber Pickleball Club", slug: "amber-pickleball-club-tp-hcm", numCourts: 8 },
      ] },
      { vi: "Quận 10", en: "District 10", venues: [
        { name: "Sân Pickleball Thành Thái Q10", slug: "san-pickleball-thanh-thai-q10-tp-hcm", numCourts: 4 },
      ] },
      { vi: "Quận Gò Vấp", en: "Go Vap District", venues: [
        { name: "Sân Pickleball Warehouse Gò Vấp", slug: "san-pickleball-warehouse-go-vap-tp-hcm", numCourts: 6 },
      ] },
      { vi: "Quận Bình Thạnh", en: "Binh Thanh District", venues: [
        { name: "Sân Pickleball 426", slug: "san-pickleball-426-tp-hcm", numCourts: 6 },
      ] },
      { vi: "Quận Tân Bình", en: "Tan Binh District", venues: [
        { name: "Sky Pickleball", slug: "sky-pickleball", hoursVi: "05:00-23:00", hoursEn: "05:00-23:00", price: "100.000đ–250.000đ" },
      ] },
      { vi: "Quận 3", en: "District 3", venues: [
        { name: "CLB Pickleball Hồ Xuân Hương", slug: "clb-pickleball-ho-xuan-huong-tp-hcm", numCourts: 5 },
      ] },
      { vi: "Huyện Nhà Bè", en: "Nha Be District", venues: [
        { name: "Pickle Farm", slug: "pickle-farm-tp-hcm", numCourts: 4 },
      ] },
      { vi: "Quận Phú Nhuận", en: "Phu Nhuan District", venues: [
        { name: "Sân Pickleball 3B Lê Quý Đôn", slug: "san-pickleball-3b-le-quy-don-tp-hcm", numCourts: 2 },
      ] },
      { vi: "Quận 5", en: "District 5", venues: [
        { name: "Sân Pickleball Keyfit", slug: "san-pickleball-keyfit-tp-hcm" },
      ] },
      { vi: "Quận 11", en: "District 11", venues: [
        { name: "CLB Pickleball Âu Cơ", slug: "clb-pickleball-au-co-tp-hcm" },
      ] },
      { vi: "Quận 4", en: "District 4", venues: [
        { name: "The Granary Happy Hub Pickleball", slug: "the-granary-happy-hub-pickleball-tp-hcm", numCourts: 9 },
      ] },
      { vi: "Huyện Hóc Môn", en: "Hoc Mon District", venues: [
        { name: "Khoẻ Pickleball", slug: "khoe-pickleball", hoursVi: "06:00-22:00", hoursEn: "06:00-22:00", price: "70.000đ–140.000đ" },
      ] },
      { vi: "Quận 6", en: "District 6", venues: [
        { name: "Sân PickleBall Vườn Lan", slug: "san-pickleball-vuon-lan-tp-hcm" },
      ] },
    ],
    },
    en: {
    metaTitle: "Pickleball Courts in Ho Chi Minh City: List by District",
    metaDescription: "List of pickleball courts in Ho Chi Minh City by district, including Thu Duc City: court counts per area, featured courts and links to each court's detail page",
    intro: [
      "Ho Chi Minh City (Saigon) currently has 174 pickleball courts recorded on ThePickleHub (active courts only), spread across the districts, Thu Duc City and the suburban districts in the overview table right below. Courts are most concentrated in Thu Duc City (74 courts), followed by District 7 (18 courts), District 12 (11 courts) and District 8 (8 courts). Every court on this page has its own detail page with its address, contact information and verified details, so you can check carefully before deciding where to play.",
      "To see the rental price and opening hours of a specific court, check the featured courts section below or open that court's detail page: the page only shows a price for courts with a price verified directly with the court (currently 26 of the 174 courts in Ho Chi Minh City); a court without a verified price shows no price, and its detail page is where new information appears first.",
    ],
    quickView: "Quick view: [Ho Chi Minh City pickleball court overview by district](#bang-tong-quan-tphcm) - [Nationwide pickleball court directory](/san)",
    districtsHeading: "Ho Chi Minh City pickleball court overview by district",
    districtsAnchor: "bang-tong-quan-tphcm",
    districtsColArea: "District",
    districtsColCount: "Courts",
    districts: [
      { name: "Thu Duc City", count: 74 },
      { name: "District 7", count: 18 },
      { name: "District 12", count: 11 },
      { name: "District 8", count: 8 },
      { name: "Binh Tan District", count: 7 },
      { name: "Tan Phu District", count: 6 },
      { name: "District 1", count: 6 },
      { name: "District 10", count: 6 },
      { name: "Go Vap District", count: 6 },
      { name: "Binh Thanh District", count: 5 },
      { name: "Tan Binh District", count: 5 },
      { name: "District 3", count: 5 },
      { name: "Nha Be District", count: 4 },
      { name: "Phu Nhuan District", count: 3 },
      { name: "District 5", count: 2 },
      { name: "District 11", count: 2 },
      { name: "District 4", count: 2 },
      { name: "Hoc Mon District", count: 1 },
      { name: "District 6", count: 1 },
    ],
    districtsFootnote: "Data basis: court counts by district are taken from ThePickleHub's court database, active courts only, and are the finalized figures after the district field was normalized and districts were inferred from addresses for records stored under a ward name or with the district left blank. Thu Duc City is merged from the 3 values stored in the database (District 2, District 9 and \"Thu Duc\"). The table assigns a district to 172 of Ho Chi Minh City's 174 courts; the remaining 2 courts cannot be assigned, so they do not appear as separate rows: \"002 Pickleball Club Khang Dien\" (its district cannot be determined from its address) and \"San Lazada\" (its city and address data conflict - fixing that belongs to the court data layer, not to this hub package).",
    districtsAfter: "Looking at the table, pickleball courts in Ho Chi Minh City are overwhelmingly concentrated in Thu Duc City with 74 courts, far above every other area; District 7 ranks second with 18 courts. Central districts such as District 1 have 6 courts, while most suburban districts still have very few courts in this table, such as Hoc Mon District with 1 court and Nha Be District with 4 courts.",
    featuredHeading: "Featured courts by district",
    guideHeading: "How to choose a court in Ho Chi Minh City",
    guide: [
      { lead: "Choose by area.", text: "The fastest way is to start from the district overview table above: pick the area where you live or work, see how many courts it has, then open the detail page of each court in the featured courts section to compare exact addresses. Ho Chi Minh City is large and travel times between areas differ a lot, so the nearest court in your area is usually a more practical choice than a court in another district that simply gets mentioned more often." },
      { lead: "New players.", text: "Prefer a court whose data notes something suitable, for example a court that rents out paddles so you do not need to buy your own right away, or a court with social sessions for beginners. If you do not know how to play yet, read the guide on [how to play pickleball for beginners](/blog/how-to-play-pickleball) first, then choose a court for your first session." },
      { lead: "Groups renting on a recurring basis.", text: "If your group plays on a fixed weekly schedule, open the detail page of the nearest court and use the contact information there to ask about a recurring weekly booking. Recurring rentals usually need to be settled directly with the court on time slots and the number of courts, and that information does not live on the hub page." },
    ],
    faqHeading: "Frequently asked questions about pickleball courts in Ho Chi Minh City",
    faqs: [
      { q: "Which districts have the most pickleball courts in Ho Chi Minh City?", a: "Courts are most concentrated in Thu Duc City (74 courts), followed by District 7 (18 courts), District 12 (11 courts) and District 8 (8 courts). Whether you call the city Saigon or Ho Chi Minh City, the district overview table at the top of this page is the same court list to search by area. The specific count for every district, Thu Duc City and the suburban districts is in that overview table." },
      { q: "How do I book a court or contact one?", a: "The hub page does not take bookings directly. Open the detail page of the court you want to play at from the featured courts section above; the court's contact information is right on that detail page, and you contact the court directly to book." },
      { q: "Which Ho Chi Minh City court should a new player choose to start?", a: "Choose the court closest to where you live among the courts noted as suitable for beginners in the how-to-choose section, for example a court that rents out paddles. For your first session you only need a court that is easy to reach and easy to contact; the detailed selection criteria are in the how-to-choose section above and in the guide on [how to play pickleball for beginners](/blog/how-to-play-pickleball)." },
    ],
    links: [
      "Up in the North? See [pickleball courts in Hanoi](/san/khu-vuc/ha-noi) with a similar district list and featured courts.",
      "Browse the full [nationwide pickleball court directory](/san) to find courts in other provinces and cities.",
      "New to pickleball? Start with the guide on [how to play pickleball for beginners](/blog/how-to-play-pickleball), then come back to this page to choose a court for your first session.",
    ],
    featuredDistricts: [
      { vi: "Thành phố Thủ Đức", en: "Thu Duc City", venues: [
        { name: "002 PickleBall Club Thao Dien", slug: "002-pickleball-club-thao-dien", hoursVi: "06:00-22:00", hoursEn: "06:00-22:00", price: "100.000đ–130.000đ" },
        { name: "LEVEL UP Pickleball club", slug: "level-up-pickleball-club-tp-hcm", hoursVi: "05:30-24:00", hoursEn: "05:30-24:00", price: "100.000đ–320.000đ" },
        { name: "NEW SPORT", slug: "new-sport", hoursVi: "05:00-24:00", hoursEn: "05:00-24:00", price: "100.000đ–250.000đ" },
      ] },
      { vi: "Quận 7", en: "District 7", venues: [
        { name: "Pickleball Sông Thương", slug: "pickleball-song-thuong-tp-hcm", hoursVi: "07:00-23:00", hoursEn: "07:00-23:00", price: "100.000đ–110.000đ" },
        { name: "Pickleball Win-Win", slug: "pickleball-win-win-tp-hcm", hoursVi: "05:00-23:30", hoursEn: "05:00-23:30", price: "50.000đ–70.000đ" },
      ] },
      { vi: "Quận 12", en: "District 12", venues: [
        { name: "ALP Pickleball & Coffee", slug: "alp-pickleball-coffee-tp-hcm" },
      ] },
      { vi: "Quận 8", en: "District 8", venues: [
        { name: "3T Pickleball Club", slug: "3t-pickleball-club-tp-hcm", numCourts: 4, hoursVi: "05:00-23:00", hoursEn: "05:00-23:00", price: "100.000đ–260.000đ" },
      ] },
      { vi: "Quận Bình Tân", en: "Binh Tan District", venues: [
        { name: "Pickoball Sài Gòn Club", slug: "pickoball-sai-gon-club", hoursVi: "07:00-22:00", hoursEn: "07:00-22:00", price: "100.000đ–230.000đ" },
      ] },
      { vi: "Quận Tân Phú", en: "Tan Phu District", venues: [
        { name: "Pickfit Thanh Xuân", slug: "pickfit-thanh-xuan", hoursVi: "05:30-22:00", hoursEn: "05:30-22:00", price: "120.000đ–240.000đ" },
      ] },
      { vi: "Quận 1", en: "District 1", venues: [
        { name: "Amber Pickleball Club", slug: "amber-pickleball-club-tp-hcm", numCourts: 8 },
      ] },
      { vi: "Quận 10", en: "District 10", venues: [
        { name: "Sân Pickleball Thành Thái Q10", slug: "san-pickleball-thanh-thai-q10-tp-hcm", numCourts: 4 },
      ] },
      { vi: "Quận Gò Vấp", en: "Go Vap District", venues: [
        { name: "Sân Pickleball Warehouse Gò Vấp", slug: "san-pickleball-warehouse-go-vap-tp-hcm", numCourts: 6 },
      ] },
      { vi: "Quận Bình Thạnh", en: "Binh Thanh District", venues: [
        { name: "Sân Pickleball 426", slug: "san-pickleball-426-tp-hcm", numCourts: 6 },
      ] },
      { vi: "Quận Tân Bình", en: "Tan Binh District", venues: [
        { name: "Sky Pickleball", slug: "sky-pickleball", hoursVi: "05:00-23:00", hoursEn: "05:00-23:00", price: "100.000đ–250.000đ" },
      ] },
      { vi: "Quận 3", en: "District 3", venues: [
        { name: "CLB Pickleball Hồ Xuân Hương", slug: "clb-pickleball-ho-xuan-huong-tp-hcm", numCourts: 5 },
      ] },
      { vi: "Huyện Nhà Bè", en: "Nha Be District", venues: [
        { name: "Pickle Farm", slug: "pickle-farm-tp-hcm", numCourts: 4 },
      ] },
      { vi: "Quận Phú Nhuận", en: "Phu Nhuan District", venues: [
        { name: "Sân Pickleball 3B Lê Quý Đôn", slug: "san-pickleball-3b-le-quy-don-tp-hcm", numCourts: 2 },
      ] },
      { vi: "Quận 5", en: "District 5", venues: [
        { name: "Sân Pickleball Keyfit", slug: "san-pickleball-keyfit-tp-hcm" },
      ] },
      { vi: "Quận 11", en: "District 11", venues: [
        { name: "CLB Pickleball Âu Cơ", slug: "clb-pickleball-au-co-tp-hcm" },
      ] },
      { vi: "Quận 4", en: "District 4", venues: [
        { name: "The Granary Happy Hub Pickleball", slug: "the-granary-happy-hub-pickleball-tp-hcm", numCourts: 9 },
      ] },
      { vi: "Huyện Hóc Môn", en: "Hoc Mon District", venues: [
        { name: "Khoẻ Pickleball", slug: "khoe-pickleball", hoursVi: "06:00-22:00", hoursEn: "06:00-22:00", price: "70.000đ–140.000đ" },
      ] },
      { vi: "Quận 6", en: "District 6", venues: [
        { name: "Sân PickleBall Vườn Lan", slug: "san-pickleball-vuon-lan-tp-hcm" },
      ] },
    ],
    },
  },
};
