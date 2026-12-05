# Tracker organic cụm /san — hàng tuần

> Checklist docs/seo-followup-2026-08.md mục 6. KHÔNG SLO nào canh organic — file này LÀ
> monitoring. Cron tuần (thứ 2) chạy:
> `python3 scripts/seo/gsc_report.py --page-contains /san/`
> (GSC lag ~3 ngày nên cửa sổ là 7 ngày kết thúc 3 ngày trước). Cảnh báo nếu clicks
> giảm >20% WoW — đó là hình dạng sự cố "noindex/link nhầm" mà panel 02/08 mô tả.
> Mốc so sánh quan trọng: PR #533 (fix VI links + title byte) deploy 03/08 — hiệu ứng
> đọc được từ ~tuần 31/08.

| Tuần (end) | Clicks | Impr | Pos | WoW clicks | Ghi chú |
|---|---|---|---|---|---|
| 2026-07-31 | 93 | 7543 | 7.8 | +4.5% | Baseline TRƯỚC PR #533 (chạy tay 03/08) |
| 2026-09-10 | 100 | 7144 | 8.0 | -23.1% | Đọc 13/09, kỳ 04–10/09; tuần trước 130 clicks/7792 impressions. Đã cảnh báo Telegram receipt 3991. Chưa quy nguyên nhân cho PR #533 hoặc noindex; cần kiểm tra riêng. |
| 2026-09-20 | 102 | 7558 | 7.7 | +13.3% | Đọc 23/09 (daily-growth), kỳ 14–20/09; tuần trước 90 clicks/7088 impr. Hồi lại sau cú -23% kỳ 04–10/09 → không có dấu hiệu sự cố noindex. Top page: /vi/san/hnmu-pickleball-ha-noi 4 click. |
| 2026-09-25 | 133 | 7117 | 7.5 | +56.5% | Đọc 28/09 (daily-growth), kỳ 19–25/09; tuần trước 85 clicks/7423 impr. Tăng mạnh, không cảnh báo (ngưỡng -20%). Top page: /vi/san/the-pyar-pickleball-club 5 click. |
| 2026-10-18 | 138 | 8785 | 7.6 | +24.3% | Đọc 21/10 (SEO-SAN-W39 trễ), kỳ 12–18/10; tuần trước 111 clicks/8370 impr. Không cảnh báo. Top page: /vi/san/san-pickleball-tao-dan-tp-hcm 5 click. Kỳ 28/09–11/10 không đọc bù. |
| 2026-10-27 | 199 | 9674 | 7.6 | +43.2% | Đọc 30/10 (SEO-SAN-W39), kỳ 21–27/10; không cảnh báo (ngưỡng -20%). |
| 2026-11-01 | 167 | 9121 | 7.6 | -7.7% | Đọc 04/11 (SEO-SAN-W39), kỳ 26/10–01/11; tuần trước 181 clicks. Không cảnh báo (ngưỡng -20%). Top page: /vi/san/aiko-pickleball-phu-do 5 click. |
| 2026-11-08 | 163 | 8091 | 7.9 | -2.4% | Đọc 11/11 (SEO-SAN-W39), kỳ 02–08/11; tuần trước 167 clicks/9121 impr (impr -11.3%). Không cảnh báo (ngưỡng -20%). Top page: /vi/san/san-pickleball-ngo-161-nguyen-xien-ha-noi 7 click. |
| 2026-11-15 | 134 | 8214 | 7.5 | -17.8% | Đọc 18/11 (SEO-SAN-W39), kỳ 09–15/11; tuần trước 163 clicks/8091 impr (impr +1.5%). Không cảnh báo (ngưỡng -20%), nhưng giảm 2 tuần liên tiếp, theo dõi kỳ sau. Top page: /san/tsa-newton 5 click. |
| 2026-11-22 | 143 | 8506 | 7.7 | +6.7% | Đọc 25/11 (SEO-SAN-W39), kỳ 16–22/11; tuần trước 134 clicks/8214 impr (impr +3.6%). Không cảnh báo (ngưỡng -20%); hồi lại sau 2 tuần giảm. Top page: /vi/san/new-sport 6 click. |
| 2026-12-02 | 117 | 8934 | 8.3 | -14.6% | Đọc 05/12 trên Mac mini (SEO-SAN-W39 trễ 3 ngày, cloud thiếu GOOGLE_SA_JSON), kỳ 26/11–02/12; tuần trước 137 clicks/8874 impr (impr +0.7%). Không cảnh báo (ngưỡng -20%). Top page: /vi/san/khu-vuc/ha-noi 4 click. Kỳ 23–29/11 không ghi riêng. |
