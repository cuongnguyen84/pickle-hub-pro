import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CalendarDays, MapPin, Trophy } from "lucide-react";
import { TheLineLayout } from "@/components/layout/TheLineLayout";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import {
  getPlayerProfile,
  playerProfilePath,
  type PlayerProfile as PlayerProfileData,
} from "@/content/players/players";

/**
 * Pro player profile - trial template (SEO expansion round 2, 2026-12-01).
 * One full profile (Anna Leigh Waters) ships in the trial; other slugs in
 * PLAYER_INDEX render a coming-soon state until their data is verified.
 * Latest news uses the trial slug/title token match against news_items.
 * (PlayerProfile.tsx is the community user profile - different surface.)
 */

type Lang = "en" | "vi";

const LABELS: Record<
  Lang,
  {
    overview: string;
    titles: string;
    latestNews: string;
    faq: string;
    wprRank: string;
    wprPoints: string;
    duprSingles: string;
    duprDoubles: string;
    asOf: string;
    tripleCrowns: string;
    turnedPro: string;
    nextEvent: string;
    born: string;
    height: string;
    plays: string;
    resides: string;
    country: string;
    tour: string;
    rankingsLink: string;
    noNews: string;
    comingSoonTitle: string;
    comingSoonBody: string;
    backToHub: string;
    cm: string;
  }
> = {
  en: {
    overview: "Overview",
    titles: "Titles",
    latestNews: "Latest news",
    faq: "FAQ",
    wprRank: "WPR rank",
    wprPoints: "WPR points",
    duprSingles: "DUPR singles",
    duprDoubles: "DUPR doubles",
    asOf: "as of",
    tripleCrowns: "Career triple crowns",
    turnedPro: "Turned pro",
    nextEvent: "Next event",
    born: "Born",
    height: "Height",
    plays: "Plays",
    resides: "Resides",
    country: "Country",
    tour: "Tour",
    rankingsLink: "See the full PPA Tour rankings",
    noNews: "No stories yet.",
    comingSoonTitle: "Profile coming soon",
    comingSoonBody: "This profile is being prepared and verified. Check back soon.",
    backToHub: "All player profiles",
    cm: "cm",
  },
  vi: {
    overview: "Tổng quan",
    titles: "Danh hiệu",
    latestNews: "Tin mới nhất",
    faq: "Hỏi đáp",
    wprRank: "Hạng WPR",
    wprPoints: "Điểm WPR",
    duprSingles: "DUPR đơn",
    duprDoubles: "DUPR đôi",
    asOf: "tính đến",
    tripleCrowns: "Cú ăn ba sự nghiệp",
    turnedPro: "Chuyển chuyên nghiệp",
    nextEvent: "Sự kiện tiếp theo",
    born: "Sinh",
    height: "Chiều cao",
    plays: "Tay thuận",
    resides: "Nơi ở",
    country: "Quốc gia",
    tour: "Hệ thống",
    rankingsLink: "Xem bảng xếp hạng PPA Tour đầy đủ",
    noNews: "Chưa có bài viết nào.",
    comingSoonTitle: "Hồ sơ sắp ra mắt",
    comingSoonBody: "Hồ sơ này đang được chuẩn bị và kiểm chứng. Mời bạn quay lại sau.",
    backToHub: "Tất cả hồ sơ vận động viên",
    cm: "cm",
  },
};

interface NewsCard {
  slug: string;
  title: string;
  image_url: string | null;
  published_at: string;
}

function usePlayerNews(profile: PlayerProfileData | undefined, lang: Lang) {
  const [items, setItems] = useState<NewsCard[]>([]);
  const slugToken = profile?.newsSlugToken;
  const titleToken = profile?.newsTitleToken;
  useEffect(() => {
    // Xingchi review (2026-12-01): clear stale results on profile/lang
    // change, surface query errors as an empty list, and depend on the
    // primitive match tokens instead of the profile object identity.
    setItems([]);
    if (!slugToken || !titleToken) return;
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("news_items")
        .select("slug, title, image_url, published_at")
        .eq("language", lang)
        .or(`slug.ilike.%${slugToken}%,title.ilike.%${titleToken}%`)
        .order("published_at", { ascending: false })
        .limit(6);
      if (cancelled) return;
      setItems(error || !data ? [] : (data as NewsCard[]));
    })();
    return () => {
      cancelled = true;
    };
  }, [slugToken, titleToken, lang]);
  return items;
}

function StatCell({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="px-4 py-3">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300/80">
        {label}
      </div>
      <div className="mt-0.5 text-2xl font-extrabold leading-none text-white">{value}</div>
      {sub ? <div className="mt-1 text-[11px] text-slate-300/80">{sub}</div> : null}
    </div>
  );
}

export default function ProPlayerProfile({ lang = "en" }: { lang?: Lang }) {
  const { slug = "" } = useParams();
  const profile = getPlayerProfile(slug);
  const t = LABELS[lang];
  const news = usePlayerNews(profile, lang);

  if (!profile || (lang === "vi" && !profile.hasVi)) {
    return (
      <TheLineLayout title={t.comingSoonTitle} description={t.comingSoonBody} noindex>
        <div className="tl-shell py-16 text-center">
          <h1 className="text-3xl font-bold">{t.comingSoonTitle}</h1>
          <p className="mt-3 text-muted-foreground">{t.comingSoonBody}</p>
          <p className="mt-6">
            <Link to={lang === "vi" ? "/vi/van-dong-vien" : "/players"} className="underline">
              {t.backToHub}
            </Link>
          </p>
        </div>
      </TheLineLayout>
    );
  }

  const facts: [string, string][] = [];
  if (profile.country[lang]) {
    facts.push([t.country, profile.country[lang]]);
  }

  if (profile.born) {
    facts.push([t.born, profile.born[lang]]);
  }
  if (profile.heightCm !== undefined) {
    facts.push([t.height, `${profile.heightCm} ${t.cm}`]);
  }
  if (profile.plays) {
    facts.push([t.plays, profile.plays[lang]]);
  }
  if (profile.residence) {
    facts.push([t.resides, profile.residence[lang]]);
  }

  facts.push([t.tour, profile.tourLabel]);

  return (
    <TheLineLayout title={profile.meta[lang].title} description={profile.meta[lang].description}>
      <FAQSchema items={profile.faq[lang].map((f) => ({ question: f.q, answer: f.a }))} />

      {/* Hero - dark gradient, stat strip, achievement + next-event badges */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">
        <div
          className={`tl-shell grid items-center gap-8 py-10${profile.heroImage && profile.heroImage768 && profile.heroAlt ? " md:grid-cols-[1fr_auto]" : ""} md:py-14`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-emerald-500 text-emerald-950 hover:bg-emerald-500">
                {profile.tourLabel}
              </Badge>
              {profile.wprRank !== undefined ? (
                <Badge variant="outline" className="border-white/30 text-white">
                  {t.wprRank} #{profile.wprRank}
                </Badge>
              ) : null}
              {profile.residence ? (
                <span className="inline-flex items-center gap-1 text-sm text-slate-300">
                  <MapPin className="h-4 w-4" /> {profile.residence[lang]}
                </span>
              ) : null}
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              {profile.name}
            </h1>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.tripleCrowns !== undefined ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm text-amber-300">
                  <Trophy className="h-4 w-4" /> {profile.tripleCrowns} {t.tripleCrowns.toLowerCase()}
                </span>
              ) : null}
              {profile.nextEvent ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm text-slate-100">
                  <CalendarDays className="h-4 w-4" /> {t.nextEvent}: {profile.nextEvent.name} -{" "}
                  {profile.nextEvent.dates[lang]}
                </span>
              ) : null}
            </div>
            {(() => {
              const cells = [
                profile.wprRank !== undefined ? (
                  <StatCell key="wpr-rank" label={t.wprRank} value={`#${profile.wprRank}`} />
                ) : null,
                profile.wprPoints !== undefined && profile.wprAsOf !== undefined ? (
                  <StatCell
                    key="wpr-points"
                    label={t.wprPoints}
                    value={profile.wprPoints}
                    sub={`${t.asOf} ${profile.wprAsOf[lang]}`}
                  />
                ) : null,
                profile.tripleCrowns !== undefined ? (
                  <StatCell
                    key="triple-crowns"
                    label={t.tripleCrowns}
                    value={String(profile.tripleCrowns)}
                  />
                ) : null,
                profile.turnedPro !== undefined ? (
                  <StatCell
                    key="turned-pro"
                    label={t.turnedPro}
                    value={String(profile.turnedPro)}
                  />
                ) : null,
                ...(profile.extraStats?.map((stat, index) => (
                  <StatCell
                    key={`extra-stat-${index}`}
                    label={stat.label[lang]}
                    value={stat.value[lang]}
                    sub={stat.sub?.[lang]}
                  />
                )) ?? []),
                profile.dupr?.singles !== undefined ? (
                  <StatCell key="dupr-singles" label={t.duprSingles} value={profile.dupr.singles} />
                ) : null,
                profile.dupr?.doubles !== undefined ? (
                  <StatCell key="dupr-doubles" label={t.duprDoubles} value={profile.dupr.doubles} />
                ) : null,
              ].filter((cell) => cell !== null);

              return cells.length > 0 ? (
                <div className="mt-8 grid max-w-2xl grid-cols-2 divide-x divide-white/10 rounded-2xl bg-white/5 ring-1 ring-white/10 backdrop-blur md:grid-cols-3">
                  {cells}
                </div>
              ) : null;
            })()}
            {profile.dupr ? (
              <p className="mt-3 text-xs text-slate-400">{profile.dupr.note[lang]}</p>
            ) : null}
          </div>
          {profile.heroImage && profile.heroImage768 && profile.heroAlt ? (
            <img
              src={profile.heroImage}
              srcSet={`${profile.heroImage768} 768w, ${profile.heroImage} 1536w`}
              sizes="(max-width: 768px) 100vw, 420px"
              alt={profile.heroAlt[lang]}
              className="mx-auto w-full max-w-md rounded-2xl object-cover shadow-2xl ring-1 ring-white/20 md:w-[420px]"
              loading="eager"
            />
          ) : null}
        </div>
      </section>

      <div className="tl-shell py-8">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">{t.overview}</TabsTrigger>
            <TabsTrigger value="titles">{t.titles}</TabsTrigger>
            <TabsTrigger value="news">{t.latestNews}</TabsTrigger>
            <TabsTrigger value="faq">{t.faq}</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid gap-6 md:grid-cols-[1fr_360px]">
              <div className="space-y-4 text-base leading-relaxed">
                {profile.bio[lang].map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                <p>
                  <Link
                    to={lang === "vi" ? "/vi/rankings/ppa-tour" : "/rankings/ppa-tour"}
                    className="font-medium underline"
                  >
                    {t.rankingsLink}
                  </Link>
                </p>
              </div>
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableBody>
                      {facts.map(([label, value]) => (
                        <TableRow key={label}>
                          <TableCell className="font-medium text-muted-foreground">
                            {label}
                          </TableCell>
                          <TableCell className="text-right font-medium">{value}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="titles" className="mt-6">
            <ol className="relative ml-2 space-y-8 border-l border-border pl-8">
              {profile.titles.map((item, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-emerald-500 bg-background" />
                  <div className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
                    {item.year}
                  </div>
                  <div className="mt-0.5 text-lg font-semibold">{item.title[lang]}</div>
                  <p className="mt-1 text-muted-foreground">{item.detail[lang]}</p>
                </li>
              ))}
            </ol>
          </TabsContent>

          <TabsContent value="news" className="mt-6">
            {news.length === 0 ? (
              <p className="text-muted-foreground">{t.noNews}</p>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {news.map((item) => (
                  <Link
                    key={item.slug}
                    to={lang === "vi" ? `/vi/news/${item.slug}` : `/news/${item.slug}`}
                    className="group"
                  >
                    <Card className="h-full overflow-hidden transition-shadow group-hover:shadow-md">
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt=""
                          className="aspect-[16/9] w-full object-cover"
                          loading="lazy"
                        />
                      ) : null}
                      <CardContent className="p-4">
                        <div className="text-xs text-muted-foreground">
                          {new Date(item.published_at).toLocaleDateString(
                            lang === "vi" ? "vi-VN" : "en-US",
                            { year: "numeric", month: "short", day: "numeric" },
                          )}
                        </div>
                        <div className="mt-1 font-semibold leading-snug">{item.title}</div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="faq" className="mt-6">
            <div className="space-y-2">
              {profile.faq[lang].map((f, i) => (
                <div key={i}>
                  <h3 className="font-semibold">{f.q}</h3>
                  <p className="mt-1 text-muted-foreground">{f.a}</p>
                  {i < profile.faq[lang].length - 1 ? <Separator className="mt-4" /> : null}
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <p className="mt-10 text-sm text-muted-foreground">
          <Link to={lang === "vi" ? "/vi/van-dong-vien" : "/players"} className="underline">
            {t.backToHub}
          </Link>
          {" · "}
          <Link
            to={playerProfilePath(profile.slug, lang === "vi" ? "en" : "vi")}
            className="underline"
          >
            {lang === "vi" ? "English version" : "Bản tiếng Việt"}
          </Link>
        </p>
      </div>
    </TheLineLayout>
  );
}
