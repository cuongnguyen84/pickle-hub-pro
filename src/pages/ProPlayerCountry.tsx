import { Link } from "react-router-dom";
import { TheLineLayout } from "@/components/layout/TheLineLayout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  PLAYER_INDEX,
  PLAYERS_COUNTRY_PAGES,
  PLAYERS_HUB_COPY,
  getPlayerProfile,
  playerCountryPath,
  playerProfilePath,
} from "@/content/players/players";

const BACK_TO_HUB_COPY = {
  en: "View all players",
  vi: "Xem tất cả vận động viên",
} as const;

export default function ProPlayerCountry({
  code,
  lang = "en",
}: {
  code: (typeof PLAYERS_COUNTRY_PAGES)[keyof typeof PLAYERS_COUNTRY_PAGES]["code"];
  lang?: "en" | "vi";
}) {
  const c = PLAYERS_HUB_COPY;
  const page = Object.values(PLAYERS_COUNTRY_PAGES).find(
    (entry) => entry.code === code,
  );

  if (!page) {
    throw new Error(`Missing player country page for code "${code}".`);
  }
  const hubPath = lang === "vi" ? "/vi/van-dong-vien" : "/players";
  const countryName =
    c.countryNames[code as keyof typeof c.countryNames]?.[lang] ?? code.toUpperCase();
  const filteredPlayers = PLAYER_INDEX.filter(
    (entry) => entry.countryCode === code && (lang !== "vi" || entry.hasVi),
  );

  return (
    <TheLineLayout title={page.meta[lang].title} description={page.meta[lang].description} alternatePaths={{ en: playerCountryPath(code, "en"), vi: playerCountryPath(code, "vi") }}>
      <div className="tl-shell py-10">
        <nav
          aria-label={lang === "vi" ? "Đường dẫn điều hướng" : "Breadcrumb"}
          className="mb-4 text-sm text-muted-foreground"
        >
          <Link to={hubPath} className="underline underline-offset-4 hover:text-foreground">
            {c.h1[lang]}
          </Link>
          {" / "}
          <span aria-current="page">{countryName}</span>
        </nav>

        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          {page.h1[lang]}
        </h1>
        {page.intro[lang].map((paragraph) => (
          <p key={paragraph} className="mt-3 max-w-2xl text-muted-foreground">
            {paragraph}
          </p>
        ))}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPlayers.map((entry) => {
            const displayName = lang === "vi" && entry.nameVi ? entry.nameVi : entry.name;
            if (entry.status === "live") {
              const profile = getPlayerProfile(entry.slug);
              return (
                <Link key={entry.slug} to={playerProfilePath(entry.slug, lang)} className="group">
                  <Card className="h-full overflow-hidden transition-shadow group-hover:shadow-md">
                    {profile?.heroImage768 && profile.heroAlt ? (
                      <img
                        src={profile.heroImage768}
                        alt={profile.heroAlt[lang]}
                        className="aspect-[3/2] w-full object-cover"
                        loading="lazy"
                      />
                    ) : null}
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-semibold leading-snug">{displayName}</div>
                        <Badge className="bg-emerald-500 text-emerald-950 hover:bg-emerald-500">
                          {c.liveBadge[lang]}
                        </Badge>
                      </div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        {profile ? `${profile.tourLabel} · ${c.viewProfile[lang]}` : c.viewProfile[lang]}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            }
            return (
              <Card key={entry.slug} className="h-full opacity-80">
                <CardContent className="flex h-full flex-col justify-between gap-6 p-4">
                  <div className="font-semibold leading-snug">{displayName}</div>
                  <Badge variant="outline" className="w-fit">
                    {c.comingSoon[lang]}
                  </Badge>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          <Link to={hubPath} className="underline underline-offset-4 hover:text-foreground">
            {BACK_TO_HUB_COPY[lang]}
          </Link>
        </p>
      </div>
    </TheLineLayout>
  );
}
