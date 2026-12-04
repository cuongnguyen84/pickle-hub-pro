import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import { TheLineLayout } from "@/components/layout/TheLineLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { searchPlayers } from "@/content/players/player-search";
import {
  PLAYER_INDEX,
  PLAYERS_HUB_COPY,
  getPlayerProfile,
  playerCountryPath,
  playerProfilePath,
} from "@/content/players/players";

const LINKED_COUNTRY_CODES = new Set(["us", "vn", "au", "jp", "ca"]);

/**
 * Pro player profiles hub (SEO expansion round 2, 2026-12-01).
 * Lists all ten live profiles; the Vietnamese hub lists only the
 * profiles that have a real Vietnamese version (hasVi).
 */
export default function ProPlayersHub({ lang = "en" }: { lang?: "en" | "vi" }) {
  const c = PLAYERS_HUB_COPY;
  const [query, setQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [chipsReady, setChipsReady] = useState(false);
  useEffect(() => {
    setChipsReady(true);
  }, []);
  const visibleIndex = lang === "vi" ? PLAYER_INDEX.filter((entry) => entry.hasVi) : PLAYER_INDEX;
  const countryLabel = (code: string) => {
    const country = c.countryNames[code as keyof typeof c.countryNames];
    return country?.[lang] ?? code.toUpperCase();
  };
  const countryCounts = new Map<string, number>();
  visibleIndex.forEach((entry) => {
    if (!entry.countryCode) return;
    countryCounts.set(entry.countryCode, (countryCounts.get(entry.countryCode) ?? 0) + 1);
  });
  const countryChips = Array.from(countryCounts, ([code, count]) => ({
    code,
    count,
    label: countryLabel(code),
  })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, lang));
  const countryFilteredIndex =
    selectedCountry === null
      ? visibleIndex
      : visibleIndex.filter((entry) => entry.countryCode === selectedCountry);
  const filteredPlayers = searchPlayers(countryFilteredIndex, query, lang);
  const hasQuery = query.length > 0;
  const showNoResults =
    filteredPlayers.length === 0 && (hasQuery || selectedCountry !== null);
  const noResultsName = hasQuery
    ? query
    : selectedCountry !== null
      ? countryLabel(selectedCountry)
      : "";

  return (
    <TheLineLayout title={c.meta[lang].title} description={c.meta[lang].description}>
      <div className="tl-shell py-10">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">{c.h1[lang]}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{c.intro[lang]}</p>

        <div className="relative mt-6 max-w-md">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={c.searchPlaceholder[lang]}
            aria-label={c.searchPlaceholder[lang]}
            className="pl-10 pr-10"
          />
          {hasQuery && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
              aria-label={c.clearSearch[lang]}
              onClick={() => setQuery("")}
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Button
            type="button"
            variant={selectedCountry === null ? "default" : "outline"}
            size="sm"
            className="shrink-0 rounded-full"
            aria-pressed={selectedCountry === null}
            onClick={() => setSelectedCountry(null)}
          >
            {c.allCountries[lang]}
          </Button>
          {chipsReady ? (
            <div
              className="flex min-w-0 flex-1 flex-nowrap gap-2 overflow-x-auto scrollbar-hide"
              role="region"
              tabIndex={0}
              aria-label={c.countryFilterLabel[lang]}
            >
              {countryChips.map(({ code, count, label }) =>
                LINKED_COUNTRY_CODES.has(code) ? (
                  <Button key={code} asChild variant="outline" size="sm" className="rounded-full">
                    <Link to={playerCountryPath(code, lang)}>
                      {label} ({count})
                    </Link>
                  </Button>
                ) : (
                  <Button
                    key={code}
                    type="button"
                    variant={selectedCountry === code ? "default" : "outline"}
                    size="sm"
                    className="rounded-full"
                    aria-pressed={selectedCountry === code}
                    onClick={() => setSelectedCountry(selectedCountry === code ? null : code)}
                  >
                    {label} ({count})
                  </Button>
                ),
              )}
            </div>
          ) : (
            <div className="flex min-w-0 flex-1 flex-nowrap gap-2 overflow-hidden" aria-hidden="true">
              <span className="h-9 w-24 shrink-0 animate-pulse rounded-full bg-muted" />
              <span className="h-9 w-28 shrink-0 animate-pulse rounded-full bg-muted" />
              <span className="h-9 w-20 shrink-0 animate-pulse rounded-full bg-muted" />
              <span className="h-9 w-32 shrink-0 animate-pulse rounded-full bg-muted" />
            </div>
          )}
        </div>

        {showNoResults ? (
          <div className="mt-8 rounded-lg border border-dashed p-8 text-center">
            <p role="status" className="text-muted-foreground">
              {c.noResults[lang].replace("{name}", () => noResultsName)}
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-4"
              onClick={() => {
                setQuery("");
                setSelectedCountry(null);
              }}
            >
              {c.clearSearch[lang]}
            </Button>
          </div>
        ) : (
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
        )}
      </div>
    </TheLineLayout>
  );
}
