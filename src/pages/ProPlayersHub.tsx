import { Link } from "react-router-dom";
import { TheLineLayout } from "@/components/layout/TheLineLayout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ANNA_LEIGH_WATERS,
  PLAYER_INDEX,
  PLAYERS_HUB_COPY,
  playerProfilePath,
} from "@/content/players/players";

/**
 * Pro player profiles hub - trial (SEO expansion round 2, 2026-12-01).
 * Lists the one live profile plus frames for the nine profiles that
 * follow once their data passes the fact gate.
 */
export default function ProPlayersHub({ lang = "en" }: { lang?: "en" | "vi" }) {
  const c = PLAYERS_HUB_COPY;
  return (
    <TheLineLayout title={c.meta[lang].title} description={c.meta[lang].description}>
      <div className="tl-shell py-10">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">{c.h1[lang]}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{c.intro[lang]}</p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PLAYER_INDEX.map((entry) => {
            const displayName = lang === "vi" && entry.nameVi ? entry.nameVi : entry.name;
            if (entry.status === "live") {
              return (
                <Link key={entry.slug} to={playerProfilePath(entry.slug, lang)} className="group">
                  <Card className="h-full overflow-hidden transition-shadow group-hover:shadow-md">
                    <img
                      src={ANNA_LEIGH_WATERS.heroImage768}
                      alt={ANNA_LEIGH_WATERS.heroAlt[lang]}
                      className="aspect-[3/2] w-full object-cover"
                      loading="lazy"
                    />
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-semibold leading-snug">{displayName}</div>
                        <Badge className="bg-emerald-500 text-emerald-950 hover:bg-emerald-500">
                          {c.liveBadge[lang]}
                        </Badge>
                      </div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        {ANNA_LEIGH_WATERS.tourLabel} · {c.viewProfile[lang]}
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
      </div>
    </TheLineLayout>
  );
}
