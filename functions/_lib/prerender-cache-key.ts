// v190 - 2026-12-03: player country pages - new indexed landing pages for the United States and Vietnam (EN /players/country/united-states + /players/country/vietnam, VI /vi/van-dong-vien/quoc-gia/hoa-ky + /vi/van-dong-vien/quoc-gia/viet-nam) with bilingual intros and profile grids; hub chips for us/vn now link to these pages; bump so the new routes and hub SSR re-render instead of serving the v189 shell.
// v189 - 2026-12-03: player-profiles round 9 - 10 new bilingual profiles (Jade Kawamoto, Jackie Kawamoto, Nicolas Acevedo, Luc Pham, Genie Bouchard, Isabella Dunlap, Joey Wild, Cailyn Campbell, Julian Arnold, Will Howells), all with solo heroes; hub now lists 90 profiles in both languages; bump so hub and profile SSR re-render instead of serving the v188 shell.
// v188 - 2026-12-03: PPA WPR snapshot fetched-at 2026-11-30 merged over main.
// Main's pr:v187 shell still rendered the 2026-11-25 table. Men's and women's
// top 25 names match the 2026-11-30 snapshot; Vietnam-flag highlight ranks
// differ on tied points. Cached v187 HTML would keep the older table.
// v187 - 2026-12-03: player-profiles round 8 - 10 new bilingual profiles (Rika Fujiwara, Thomas Yu, Kenta Miyoshi, Daniel Moore, Matt Wright, Kiora Kunimoto, Callie Smith, Lucy Kovalova, Dekel Bar, Pablo Tellez), all with solo heroes; hub now lists 80 profiles in both languages; bump so hub and profile SSR re-render instead of serving the v186 shell.
// v186 - 2026-12-03: player-profiles round 7 - 10 new bilingual profiles (Layne Sleeth, Milan Rane, Truong Vinh Hien, Yufei Long, Andie Dikosavljevic, Yuta Funemizu, Roos van Reek, Grayson Goldin, Ho Tam, Lingwei Kong), all with solo heroes; hub now lists 70 profiles in both languages; bump so hub and profile SSR re-render instead of serving the v185 shell.
// v185 - 2026-12-03: player-profiles round 6 - 10 new bilingual profiles (Meghan Dizon, Len Yang, Brooke Buckner, Augustus Ge, Riley Newman, Ting Chieh Wei, Judit Castillo, Armaan Bhatia, Eunggwon Kim, Danni-Elle Townsend), all with solo heroes; hub now lists 60 profiles in both languages; bump so hub and profile SSR re-render instead of serving the v184 shell.
// v184 - 2026-12-02: player-profiles round 5 - 10 new bilingual profiles (Sofia Sewing, Roscoe Bellamy, Chao Yi Wang, Sahra Dennehy, CJ Klinger, Noe Khlif, Dylan Frazier, Lacy Schneemann, Jessie Irvine, Jaume Martinez Vich), all with solo heroes; hub now lists 50 profiles in both languages; bump so hub and profile SSR re-render instead of serving the v183 shell.
// v183 - 2026-12-02: selective EN news indexing trial - full-length EN news articles published from 2026-12-01 with at least 300 words lose noindex and gain a bilingual hreflang cluster mirrored in sitemap-news - bump prerender cache key so news SSR re-renders with new meta instead of the v182 shell
// v182 - 2026-12-02: player-profiles round 4 - 10 new bilingual profiles (Jack Sock, Andrei Daescu, Parris Todd, Rachel Rohrabacher, Lea Jansen, Tina Pisnik, Tyra Black, Kate Fahey, Eric Oncins, Mari Humberg), all with solo heroes; hub now lists 40 profiles in both languages; bump so hub and profile SSR re-render instead of serving the v181 shell.
// v181 - 2026-12-02: player-profiles round 3 - 10 new bilingual profiles (Jorja Johnson, Collin Johns, Christian Alshon, Tyson McGuffin, Kaitlyn Christian, Connor Garnett, Trinh Linh Giang, Sophia Phuong Anh, Sophia Nhi Huynh, Do Minh Quan), all with solo heroes; hub now lists 30 profiles in both languages; bump so hub and profile SSR re-render instead of serving the v180 shell.
// v180 - 2026-12-02: Round-robin VI landing at /vi/tools/round-robin with bilingual copy, canonical URLs, hreflang and localized navigation.
// v179 (2026-12-01): player-profiles round 2 - 10 new bilingual profiles (Parenteau, JW Johnson, Jack Wong, Alix Truong, Jonathan Truong, Patriquin, Navratil, Goins, Shimabukuro, Dan Linh Huong), VI backfilled for the 5 round-1 EN-only profiles, Phuc Huynh hero added; hub now lists 20 profiles in both languages; bump so hub and profile SSR re-render instead of serving the v178 shell.
// v177 (2026-12-01): DUPR ratings (public dupr.com rankings values, read 2026-12-01) added to the Waters profile SSR facts; bump so the profile re-renders instead of serving the v176-cached shell.
// v172 (2026-11-30): static copy layer for the Hanoi and Ho Chi Minh City venue hubs (SEO package D) - new meta, district overview, featured courts and FAQ on /san/khu-vuc/ha-noi and /san/khu-vuc/tp-hcm (EN + VI); cached v171 HTML has only the dynamic hub shell.
// v171 (2026-11-30): new /tools/round-robin landing (SEO package B) + round robin links on the /tools hub, Quick Tables page and the round robin guide post; cached v170 HTML has no route entry for the new page.
// v168 (2026-11-30): Vietnam pickleball tournament calendar 2026 blog refresh - December dates (National Games Dec 5-9, APP Asia HCMC Open, VTV Cup, MLP Asia Finals), Vietnam Masters closed Nov 29; cached v167 HTML still shows the September calendar.
// v167 (2026-11-29): National Games athlete count corrected to the official 98 athletes / 11 delegations in the medal-debut and Sophia Phuong Anh blog posts; cached v166 HTML still says more than 100.
// v166 (2026-11-29): /tools EN micro-fix - HowTo steps 2/3/5 corrected to per-format capacity, best-effort no-three-in-a-row scheduling and browser printing; format card kickers corrected to 2-200 players / 40-128 teams.
// v165 (2026-11-29): /tools EN hub refresh - new bracket generator copy (definition, round robin, single and double elimination sections), 8-question FAQ, corrected doubles elimination range (40-128 teams) and scheduling claims; cached v164 HTML still carries the superseded copy.
// v164 (2026-11-27): National Games pickleball dates corrected to Dec 5-9, 2026 in three blog posts (medal-debut, Sophia Phuong Anh, Ly Hoang Nam); cached v163 HTML still shows the superseded Dec 3 start.
// v163 (2026-11-25): PPA WPR snapshot fetched-at 2026-11-25. Women #25 is
// Kiora Kunimoto (Layne Sleeth drops to #26); cached v162 HTML would keep
// the 2026-11-17 table.
// v162 /feed EN lists English posts, drops quick-table semifinal copies, and the footer no longer says realtime or 30 days.
// v161 feed SSR interleaves finished match results onto /feed.
// v160 invalidates cached bot/human heads containing unguarded analytics tags.
// v159 added the AI-chat landing pages and tools hub; retain those routes.
export function prerenderCacheKey(pathname: string, human = false): string {
  return `pr:v190:${human ? "human:" : ""}${pathname}`;
}
