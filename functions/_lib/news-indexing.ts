/**
 * Selective EN news indexing trial decided 2026-12-02: only articles published
 * on or after 2026-12-01T00:00:00.000Z with at least 300 words can be indexed.
 * render/news.ts and sitemap-news.xml.ts share this rule so the meta and the
 * sitemap can never disagree.
 */
export const EN_NEWS_INDEX_CUTOFF_ISO = "2026-12-01T00:00:00.000Z";
export const EN_NEWS_MIN_WORDS = 300;

export function newsWordCount(html: string | null | undefined): number {
  if (!html) return 0;

  const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return text ? text.split(" ").length : 0;
}

export function isIndexableEnNews(
  publishedAt: string | null | undefined,
  contentHtml: string | null | undefined,
): boolean {
  if (!publishedAt) return false;

  const publishedTime = Date.parse(publishedAt);
  return (
    Number.isFinite(publishedTime) &&
    publishedTime >= Date.parse(EN_NEWS_INDEX_CUTOFF_ISO) &&
    newsWordCount(contentHtml) >= EN_NEWS_MIN_WORDS
  );
}
