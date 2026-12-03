import { Link } from "react-router-dom";

/**
 * Top-level ranking-type switcher shown on /rankings, /rankings/ppa-tour
 * and /rankings/dupr. These are real pathnames, so this is a <nav> of
 * links with aria-current — NOT role="tablist" (no in-page panels, no
 * arrow-key model). Proposal rankings-dupr-wpr-tabs §4a; label copy from
 * ui-ux round 1 (blocker #2: bare "DUPR"/"WPR" are ambiguous to casual
 * Vietnamese players). Third tab (2026-12-03): the DUPR world top-25
 * page was orphaned - no hub link - so the hub now links to it here.
 */

interface RankingsTabsProps {
  active: "dupr" | "wpr" | "dupr-world";
  language: "vi" | "en";
}

export function RankingsTabs({ active, language }: RankingsTabsProps) {
  const vi = language === "vi";
  const tabs = [
    {
      key: "dupr" as const,
      to: vi ? "/vi/rankings" : "/rankings",
      title: "DUPR",
      caption: vi ? "RATING CÁ NHÂN" : "PLAYER RATING",
    },
    {
      key: "wpr" as const,
      to: vi ? "/vi/rankings/ppa-tour" : "/rankings/ppa-tour",
      title: "WPR",
      caption: vi ? "NHÀ NGHỀ PPA TOUR" : "PPA TOUR PROS",
    },
    {
      key: "dupr-world" as const,
      to: vi ? "/vi/rankings/dupr" : "/rankings/dupr",
      title: "DUPR",
      caption: vi ? "TOP 25 THẾ GIỚI" : "WORLD TOP 25",
    },
  ];

  return (
    // Class names are rankings-scoped on purpose: bare .tl-tabs/.tl-tab already
    // belong to the Tournaments/QuickTables tab bar (the-line.css ~:3682) and
    // colliding with them restyled those pages (ui-ux verify B3).
    <nav className="tl-rank-tabs" aria-label={vi ? "Loại bảng xếp hạng" : "Ranking type"}>
      {tabs.map((t) => (
        <Link
          key={t.key}
          to={t.to}
          className={`tl-rank-tab ${active === t.key ? "active" : ""}`}
          aria-current={active === t.key ? "page" : undefined}
        >
          <span className="tl-rank-tab-title">{t.title}</span>
          <span className="tl-rank-tab-caption">{t.caption}</span>
        </Link>
      ))}
    </nav>
  );
}
