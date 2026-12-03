import { describe, expect, it } from "vitest";
import { renderNews } from "../news";
import type { SupabaseClient } from "../../supabase";

const SITE = "https://www.thepicklehub.net";

/** Vietnam calendar day (UTC+7) for a Date, as YYYY-MM-DD. */
function vnDayKey(d: Date): string {
  return new Date(d.getTime() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** An ISO timestamp at noon Vietnam time on the given Vietnam day key. */
function vnNoon(dayKey: string): string {
  const [y, m, d] = dayKey.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 5, 0, 0)).toISOString();
}

const todayKey = vnDayKey(new Date());
const olderKey = vnDayKey(new Date(Date.now() - 3 * 24 * 60 * 60 * 1000));

function newsRow(slug: string, title: string, dayKey: string, language: "en" | "vi") {
  return {
    id: `id-${slug}`,
    title,
    summary: `Summary for ${title}.`,
    slug,
    language,
    published_at: vnNoon(dayKey),
  };
}

/**
 * Minimal chainable stub: every builder method returns the chain and the
 * terminal .limit() resolves with the rows registered for that table.
 * renderNews only ever awaits at .limit(), which is all this needs.
 */
function stubClient(tables: Record<string, unknown[]>) {
  const makeChain = (rows: unknown[]) => {
    const chain: Record<string, unknown> = {};
    const self = () => chain;
    Object.assign(chain, {
      select: self,
      eq: self,
      neq: self,
      or: self,
      order: self,
      limit: (n: number) => Promise.resolve({ data: rows.slice(0, n), error: null }),
    });
    return chain;
  };
  return {
    from: (table: string) => makeChain(tables[table] ?? []),
  } as unknown as SupabaseClient;
}

describe("renderNews hub (SEO cluster 4 refresh)", () => {
  it("EN hub carries the new title, H1, static layer and day-grouped latest list", async () => {
    const client = stubClient({
      news_items: [
        newsRow("today-story", "Today Story", todayKey, "en"),
        newsRow("older-story", "Older Story", olderKey, "en"),
      ],
    });
    const res = await renderNews(client, SITE, "/news", "en");
    const html = await res.text();

    expect(html).toContain("<title>Pickleball News Today - PPA Tour, MLP Asia | ThePickleHub</title>");
    expect(html).toContain("<h1>Pickleball News Today - PPA Tour, MLP Asia and Vietnam</h1>");
    expect(html.match(/<h1>/g)).toHaveLength(1);
    expect(html).toContain("ThePickleHub covers pickleball news from the PPA Tour, MLP Asia");
    expect(html).toContain("<h2>What ThePickleHub covers</h2>");
    expect(html).toContain("<h3>MLP Asia news</h3>");
    expect(html).toContain("<h2>Today's pickleball news</h2>");
    expect(html).toContain("<h3>More pickleball news by day</h3>");
    expect(html).toContain("<h2>Browse pickleball news by topic</h2>");
    expect(html).toContain("<h2>Follow the tournaments, players and rankings</h2>");
    expect(html).toContain(`href="${SITE}/players"`);
    expect(html).toContain(`href="${SITE}/rankings"`);
    expect(html).toContain(`href="${SITE}/live"`);
    expect(html).toContain(`href="${SITE}/tournaments"`);
    expect(html).toContain(`href="${SITE}/news/today-story"`);
    expect(html).toContain(`href="${SITE}/news/older-story"`);
    // House rule: hyphens only in the new static copy.
    expect(html).not.toContain("Vietnam &amp; Asia | ThePickleHub");
  });

  it("EN hub groups items across Vietnam midnight and orders day labels newest first", async () => {
    // Keep both days in the past so neither uses a special today label.
    const beforeMidnight = {
      id: "id-before-vn-midnight",
      title: "Before Vietnam Midnight",
      summary: "Published just before midnight in Vietnam.",
      slug: "before-vn-midnight",
      language: "en",
      published_at: `${olderKey}T16:59:59Z`,
    };
    const afterMidnight = {
      id: "id-after-vn-midnight",
      title: "After Vietnam Midnight",
      summary: "Published just after midnight in Vietnam.",
      slug: "after-vn-midnight",
      language: "en",
      published_at: `${olderKey}T17:00:01Z`,
    };

    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const formatDayLabel = (dayKey: string): string => {
      const [year, month, day] = dayKey.split("-").map(Number);
      return `${monthNames[month - 1]} ${day}, ${year}`;
    };
    const earlierDayKey = vnDayKey(new Date(beforeMidnight.published_at));
    const laterDayKey = vnDayKey(new Date(afterMidnight.published_at));
    const earlierDayLabel = formatDayLabel(earlierDayKey);
    const laterDayLabel = formatDayLabel(laterDayKey);

    const client = stubClient({
      // Deliberately supply the earlier day first: the renderer must sort groups.
      news_items: [beforeMidnight, afterMidnight],
    });
    const res = await renderNews(client, SITE, "/news", "en");
    const html = await res.text();

    expect(html).toContain(`href="${SITE}/news/before-vn-midnight"`);
    expect(html).toContain(`href="${SITE}/news/after-vn-midnight"`);
    expect(html).toContain(earlierDayLabel);
    expect(html).toContain(laterDayLabel);
    expect(html.indexOf(laterDayLabel)).toBeLessThan(html.indexOf(earlierDayLabel));
  });

  it("EN hub still renders an item with a null publication date", async () => {
    const client = stubClient({
      news_items: [
        {
          id: "id-undated-story",
          title: "Undated Story",
          summary: "A story without a publication date.",
          slug: "undated-story",
          language: "en",
          published_at: null,
        },
      ],
    });
    const res = await renderNews(client, SITE, "/news", "en");
    const html = await res.text();

    expect(html).toContain(`href="${SITE}/news/undated-story"`);
  });

  it("VI hub adds the today layer with today's results, schedule and live links", async () => {
    const client = stubClient({
      news_items: [
        newsRow("ket-qua-hom-nay", "Kết quả hôm nay", todayKey, "vi"),
        newsRow("tin-cu", "Tin cũ", olderKey, "vi"),
      ],
      tournaments: [
        { id: "t1", name: "Giải Đang Diễn Ra", slug: "giai-dang-dien-ra", status: "ongoing", start_date: todayKey, end_date: todayKey },
      ],
      public_livestreams: [
        { id: "ls1", title: "Trận đang phát", status: "live" },
      ],
    });
    const res = await renderNews(client, SITE, "/vi/news", "vi");
    const html = await res.text();

    expect(html).toContain("<title>Tin tức pickleball hôm nay: kết quả, lịch thi đấu mới nhất</title>");
    expect(html).toContain("<h1>Tin tức pickleball hôm nay</h1>");
    expect(html.match(/<h1>/g)).toHaveLength(1);
    expect(html).toContain("<h2>Pickleball hôm nay</h2>");
    expect(html).toContain("<h3>Kết quả pickleball hôm nay</h3>");
    expect(html).toContain(`href="${SITE}/vi/news/ket-qua-hom-nay"`);
    expect(html).toContain("<h3>Lịch thi đấu pickleball hôm nay</h3>");
    expect(html).toContain(`href="${SITE}/tournament/giai-dang-dien-ra"`);
    expect(html).toContain("<h3>Trực tiếp pickleball hôm nay</h3>");
    expect(html).toContain(`href="${SITE}/live/ls1"`);
    expect(html).toContain(`<a href="${SITE}/vi/live">Xem trực tiếp pickleball hôm nay</a>`);
    expect(html).toContain("<h2>ThePickleHub đưa tin những gì</h2>");
    expect(html).toContain("<h2>Tin mới nhất theo ngày</h2>");
    expect(html).toContain("<h2>Xem tin theo chủ đề</h2>");
    expect(html).toContain(`href="${SITE}/vi/van-dong-vien"`);
    expect(html).toContain(`href="${SITE}/vi/rankings"`);
    expect(html).toContain(`href="${SITE}/vi/tournaments"`);

    const resultsHeading = "<h3>Kết quả pickleball hôm nay</h3>";
    const scheduleHeading = "<h3>Lịch thi đấu pickleball hôm nay</h3>";
    const resultsStart = html.indexOf(resultsHeading);
    const scheduleStart = html.indexOf(scheduleHeading, resultsStart + resultsHeading.length);

    expect(resultsStart).toBeGreaterThanOrEqual(0);
    expect(scheduleStart).toBeGreaterThan(resultsStart);

    const todayResultsHtml = html.slice(resultsStart + resultsHeading.length, scheduleStart);

    expect(todayResultsHtml).toContain(`href="${SITE}/vi/news/ket-qua-hom-nay"`);
    expect(todayResultsHtml).not.toContain("tin-cu");
    expect(html).toContain(`href="${SITE}/vi/news/tin-cu"`);
  });

  it("VI hub still renders the full static layer when today has no items", async () => {
    const client = stubClient({
      news_items: [newsRow("tin-cu", "Tin cũ", olderKey, "vi")],
      tournaments: [],
      public_livestreams: [],
    });
    const res = await renderNews(client, SITE, "/vi/news", "vi");
    const html = await res.text();

    expect(html).toContain("<h2>Pickleball hôm nay</h2>");
    expect(html).toContain(`<a href="${SITE}/vi/live">Xem trực tiếp pickleball hôm nay</a>`);
    expect(html).toContain(`href="${SITE}/vi/news/tin-cu"`);
    expect(html.match(/<h1>/g)).toHaveLength(1);
  });
});
