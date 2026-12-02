import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/**
 * Returns the news_items row matching (slug, language).
 *
 * The Phase 1 migration enforces UNIQUE (language, slug), so this is a
 * .maybeSingle() lookup. Returns `null` when no row matches (404 path).
 */
export type NewsItemDetail = {
  id: string;
  title: string;
  summary: string;
  source: string | null;
  source_id: string | null;
  image_url: string | null;
  language: "en" | "vi";
  slug: string;
  category: string | null;
  importance: number;
  published_at: string;
  ai_translated: boolean;
  parent_news_id: string | null;
  content_html: string | null;
  updated_at: string;
};

export function useNewsItemBySlug(slug: string | undefined, language: "en" | "vi") {
  return useQuery({
    queryKey: ["news-item-by-slug", language, slug],
    enabled: !!slug,
    queryFn: async (): Promise<NewsItemDetail | null> => {
      const { data, error } = await supabase
        .from("news_items")
        .select(
          "id, title, summary, source, source_id, image_url, language, slug, category, importance, published_at, ai_translated, parent_news_id, content_html, updated_at"
        )
        .eq("language", language)
        .eq("slug", slug!)
        .eq("status", "published")
        .maybeSingle();
      if (error) throw error;
      return data as NewsItemDetail | null;
    },
  });
}

/**
 * Given an EN row id, find the VI sibling row, or vice versa.
 *
 * Callers need the sibling's published_at and content_html to judge the pair's
 * indexability. The EN half decides for both.
 */
export type SiblingRow = {
  slug: string;
  published_at: string;
  content_html: string | null;
};

export function useNewsItemSibling(
  currentId: string | undefined,
  currentLanguage: "en" | "vi",
  parentNewsId: string | null | undefined
) {
  return useQuery({
    queryKey: ["news-item-sibling", currentLanguage, currentId, parentNewsId],
    enabled: !!currentId,
    queryFn: async (): Promise<SiblingRow | null> => {
      if (currentLanguage === "en") {
        // I am the EN row, find the VI child
        const { data, error } = await supabase
          .from("news_items")
          .select("slug, published_at, content_html")
          .eq("parent_news_id", currentId!)
          .eq("language", "vi")
          .eq("status", "published")
          .maybeSingle();
        if (error) throw error;
        return data as SiblingRow | null;
      }
      // I am the VI row, find the EN parent
      if (!parentNewsId) return null;
      const { data, error } = await supabase
        .from("news_items")
        .select("slug, published_at, content_html")
        .eq("id", parentNewsId)
        .eq("language", "en")
        .eq("status", "published")
        .maybeSingle();
      if (error) throw error;
      return data as SiblingRow | null;
    },
  });
}
