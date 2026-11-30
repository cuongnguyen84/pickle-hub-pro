/**
 * Shared copy for the round robin generator landing page
 * (/tools/round-robin, EN only - no VI twin exists, same intentional
 * absence pattern as /tools/create-by-chat on the VI side).
 *
 * Single source for the React page (src/pages/RoundRobin.tsx) and the
 * bot SSR renderer (functions/_lib/render/tools.ts), same pattern as
 * hub-copy.ts and create-by-chat-copy.ts: the JSON-LD, the SSR body and
 * the human page cannot drift apart. Facts are the round-2 verified
 * Quick Tables facts (SEO expansion package B, 2026-11-29): 2-200
 * players per event, group round robin up to 48 players with suggested
 * groups of 2, 3, 4, 6 or 8 groups of 3 to 6 players, snake seeding,
 * standings by wins then point differential, at most one match per
 * player per round with best-effort ordering against three matches in
 * a row, NO Excel/CSV export (import of a player list by file works
 * through the chat creator only), NO print feature for brackets, and
 * rotating partners is a format the guide explains - NOT a mode of the
 * generator. A free account has a default limit of 3 tournaments in
 * total across the tournament creation tools.
 *
 * Inline links inside paragraph strings use a light [text](/path)
 * marker; both renderers convert it to an anchor. Paths are internal
 * and trusted.
 */

export const ROUND_ROBIN_PATH = "/tools/round-robin";

export interface RoundRobinCopy {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  tagline: string;
  lead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  definitionHeading: string;
  definition: string[];
  stepsHeading: string;
  steps: string[];
  stepsNote: string;
  formatsHeading: string;
  formats: { heading: string; paras: string[] }[];
  builtForHeading: string;
  builtFor: string[];
  examplesHeading: string;
  examplesIntro: string;
  examplesHeaders: string[];
  examplesRows: string[][];
  examplesNotes: string[];
  faqHeading: string;
  faq: [string, string][];
  exploreHeading: string;
  explore: [string, string][];
  backLabel: string;
}

export const ROUND_ROBIN_COPY: RoundRobinCopy = {
  metaTitle: "Free Pickleball Round Robin Generator | ThePickleHub",
  metaDescription:
    "Free pickleball round robin generator: group play with snake seeding, live standings and point differential, one shareable link. No download.",
  kicker: "◆ Free · No download · Quick Tables engine",
  h1: "Pickleball Round Robin Generator",
  tagline: "Snake-seeded groups, live standings and one shareable link",
  lead: "Free pickleball round robin generator. Build group round robins with snake seeding, follow live standings with point differential, and share one link with every player. Viewing is free for everyone; a free account is only needed to create and manage your event.",
  ctaPrimary: "Open Quick Tables",
  ctaSecondary: "Create the whole tournament by chat",
  definitionHeading: "What is a pickleball round robin generator?",
  definition: [
    "A pickleball round robin generator is a tool that builds a round robin schedule for a pickleball event, a format where every player or team in a group plays every other player or team in that group once. The Quick Tables round robin generator on ThePickleHub takes a list of 2 to 200 players or teams, splits the list into balanced groups, pairs every matchup inside each group, orders the matches across your courts, and updates live standings with point differential as you enter scores.",
    "A hand-drawn schedule or a spreadsheet stays static: every change means editing the file and sending a new version to every player. A generated round robin on ThePickleHub lives at one shareable link, so players check the match order and the standings on their phones while the event is running. Club social sessions, weekend tournament organizers and internal company or school events are the most common users of a group round robin, because the format guarantees every player several matches instead of a single elimination game.",
  ],
  stepsHeading: "How to generate a round robin schedule",
  steps: [
    "Enter your players or teams. Quick Tables takes 2 to 200 players in one event.",
    "Add a DUPR score or a skill rating next to a name if you want the groups seeded.",
    "Pick a group size. The tool suggests balanced groups of 3 to 6 players for club play.",
    "Set your court count so the match order fits your venue.",
    "Generate the schedule, share the one link, and enter scores live as matches finish.",
  ],
  stepsNote:
    "Quick Tables schedules at most one match per player in each round. The match order is optimized on a best-effort basis so that no player has to play three matches in a row, although back-to-back matches can still happen when the court count is tight.",
  formatsHeading: "Three round robin formats",
  formats: [
    {
      heading: "Fixed teams",
      paras: [
        "In a fixed teams round robin, doubles pairs stay together for the whole event and every team plays every other team in its group once. Quick Tables runs fixed teams group round robins with live standings, and the standings use point differential as the tiebreaker when teams finish level on wins. When you add a DUPR score or a skill rating for each team, Quick Tables seeds the groups with a snake draft, so the strongest teams are spread across the groups instead of landing in one group.",
      ],
    },
    {
      heading: "Singles",
      paras: [
        "In a singles round robin, individual players play every other player in their group once. Singles round robins on ThePickleHub run on the same Quick Tables engine as fixed teams, with the same group sizes of 3 to 6 players, the same snake seeding from a DUPR score or a skill rating, and the same live standings with point differential. A singles group round robin suits club ladder nights and internal ranking sessions where every player needs the same number of matches.",
      ],
    },
    {
      heading: "Rotating partners",
      paras: [
        "Rotating partners is a round robin format where players change partners every round and collect points as individuals instead of as a fixed pair. Social club sessions like rotating partners because every round pairs a player with a new partner and against new opponents, so a whole group mixes in one evening. Organizers usually run rotating partners for a fixed number of rounds and rank the individual players by their total points at the end. [ThePickleHub's guide to running a round robin](/blog/pickleball-round-robin-generator-guide) explains the rotating partners format and the other common formats in detail. To be clear about the tool itself: Quick Tables runs fixed-team doubles and singles round robins - rotating partners is a format explained in the guide, not a mode of this generator.",
      ],
    },
  ],
  builtForHeading: "Built for club round robins, not just a draw",
  builtFor: [
    "Group round robins with point differential. Quick Tables scores group play with live standings and point differential, the group format clubs in Vietnam and across Asia use every week. Most standalone round robin generators stop at a fixed draw and never track a point differential table.",
    "Snake seeding from real ratings. Quick Tables seeds groups with a snake draft from DUPR scores or skill ratings and keeps known teammates out of the same group, so every group is balanced instead of one group collecting all the strong players.",
    "A path from a schedule to a full tournament. A Quick Tables round robin already carries live scoring on a public event page, and an organizer with a long player list can [create the whole tournament by chat](/tools/create-by-chat) instead of typing every name into a form. Standalone generators end at a printable draw.",
    "One platform for the whole event. ThePickleHub keeps tournament results, the tournament calendar and court listings on the same platform as the generator, so a club round robin connects to the wider season instead of living in a separate file.",
  ],
  examplesHeading: "Round robin examples: 8, 12, 16 and 24 players",
  examplesIntro:
    "The matches in one group follow the formula n x (n - 1) / 2, where n is the number of players or teams in the group. The grouped columns below use the group sizes Quick Tables suggests for club play.",
  examplesHeaders: ["Players", "One group (matches)", "Suggested groups", "Grouped matches", "Rounds per group", "Byes", "Estimated time"],
  examplesRows: [
    ["8", "28", "2 groups of 4", "12", "3", "0", "Formula only, see the method below"],
    ["12", "66", "2 groups of 6", "30", "5", "0", "Formula only, see the method below"],
    ["16", "120", "4 groups of 4", "24", "3", "0", "Formula only, see the method below"],
    ["24", "276", "4 groups of 6", "60", "5", "0", "Formula only, see the method below"],
  ],
  examplesNotes: [
    "Two more options from the same suggestion set: 12 players also work as 3 groups of 4 with 18 grouped matches, and 24 players also work as 6 groups of 4 with 36 grouped matches.",
    "How to estimate court time: estimated time = grouped matches divided by the number of courts in use, multiplied by the minutes you allow for one match. A group of 6 on 2 courts, for example, runs 15 matches, so the court time is 15 divided by 2, multiplied by your minutes per match. ThePickleHub does not fix one match length for every club, because a game to 11 points runs shorter than a game to 15 or 21 points.",
    "Odd group sizes create byes: in a group of 5 or 7 players, one player sits out each round while the rest of the group plays, and the bye rotates so every player sits out the same number of rounds.",
    "Group round robins in Quick Tables run up to 48 players with the suggested group set of 2, 3, 4, 6 or 8 groups of 3 to 6 players. Above 48 players, Quick Tables switches the event to a large playoff format instead of group round robin.",
  ],
  faqHeading: "Frequently asked questions",
  faq: [
    [
      "Is the round robin generator free?",
      "Yes. The Quick Tables round robin generator on ThePickleHub is free, with no trial period and no subscription. Creating an event needs a free account, and a free account has a default limit of 3 tournaments in total across ThePickleHub's tournament creation tools.",
    ],
    [
      "Do I need an account?",
      "No account is needed to view a public event: anyone with the link can open the schedule and the live standings. A free ThePickleHub account is only needed to create and manage your own event.",
    ],
    [
      "Can I print the schedule?",
      "Quick Tables has no built-in print feature for brackets, so a paper copy means printing the event page from your browser. The normal way to share a round robin is the live link, because the printed page cannot update when scores come in.",
    ],
    [
      "Can I export the schedule to Excel or CSV?",
      "No. Quick Tables does not export the schedule or the standings to Excel or CSV. The way to share a round robin is its live link: anyone with the link sees the schedule and the standings update as scores come in. (Bringing players in works the other way: you can import a player list from an Excel or CSV file through the chat tournament creator.)",
    ],
    [
      "How many players can a round robin have?",
      "A Quick Tables event takes 2 to 200 players. Group round robins run up to 48 players with the suggested groups of 3 to 6 players, and above 48 players the tool switches the event to a large playoff format.",
    ],
    [
      "How are ties broken in the standings?",
      "The live standings in Quick Tables use point differential as the tiebreaker: when players or teams finish level on wins, the player or team with the better point differential ranks higher.",
    ],
  ],
  exploreHeading: "Keep exploring formats",
  explore: [
    ["Run a knockout instead: the double elimination bracket generator", "/tools/doubles-elimination"],
    ["Run a team event: the MLP team match generator", "/tools/team-match"],
    ["Run a custom format: the flex tournament builder", "/tools/flex-tournament"],
    ["Have a long player list? You can create the whole tournament by chat", "/tools/create-by-chat"],
  ],
  backLabel: "← All Tournament Tools",
};
