/**
 * Logic thuần cho "tạo giải chia bảng bằng chat".
 *
 * AI (edge function quick-table-chat) chỉ trả về bản vá nháp. Mọi quyết định
 * — hỏi câu nào tiếp theo, chia mấy bảng hợp lệ, ghép đôi, chia bảng — nằm ở
 * đây để luồng hội thoại luôn ổn định và mọi con số do code tính.
 */
import { distributePlayersToGroups, suggestGroupConfigs } from "@/lib/quick-table-utils";
import { MAX_SERIES, maxSeries, rankSeriesSizes, resolveSeriesSizes, seriesLine, seriesName, seriesPlan, slot, type SeriesSlot, type SeriesStyle } from "@/lib/quick-table-series";

export const MAX_CHAT_ENTRIES = 48; // trên 48 → large_playoff, chat không hỗ trợ

export interface Entry {
  p1: string;
  p2?: string;
  team?: string;
  seed?: number;
  /** Bảng gán sẵn từ danh sách dán theo tiêu đề "Bảng A/Bảng B" (0 = A). Chỉ là hạt giống
   * cho previewAssignments; người dùng đổi số bảng khác đi thì hạt giống hết hiệu lực. */
  group?: number;
}

export type RosterMode = "now" | "later" | "registration";

export interface Draft {
  is_doubles?: boolean;
  player_count?: number;
  group_count?: number;
  name?: string;
  /** "players" khi câu đếm người/VĐV; "teams" khi đếm đội/cặp. */
  count_unit?: "players" | "teams";
  /** Giải đôi: N người/VĐV chưa chốt là người hay đội — chưa ghi thành số đội. */
  headcount_pending?: number;
  /** Tên đọc từ ảnh hoặc còn chữ dẫn thừa — hỏi lại trước khi lưu. */
  name_needs_confirm?: boolean;
  /** Tên lấy từ ảnh hoặc PDF. */
  name_from_image?: boolean;
  entries?: Entry[];
  roster_mode?: RosterMode;
  courts?: number[];
  /** gán cứng từng bảng vào một sân: index 0 = bảng A; null = không gán (xếp tự do) */
  group_courts?: (number | null)[];
  start_time?: string;
  default_sets?: 1 | 3 | 5;
  /** số nhánh playoff sau vòng bảng (Series A/B/C), 1 = chỉ top 2 */
  series?: number;
  series_style?: SeriesStyle;
  /** cỡ từng nhánh do người dùng đặt (vd [16, 14, 14]); có thì thay cho luật mặc định */
  series_sizes?: number[];
  /** đúng N đội/VĐV mỗi bảng vào vòng knockout — không lấy thêm hạng 3 */
  advance_per_group?: number;
  /** giải đôi + danh sách toàn tên lẻ: đã chọn cách ghép */
  pairing_done?: boolean;
  /** đã qua bước "thêm tuỳ chọn" */
  options_done?: boolean;
  /** đã trả lời (hoặc bỏ qua) câu số sân / giờ bắt đầu */
  courts_done?: boolean;
  time_done?: boolean;
}

export type Slot =
  | "format"
  | "count"
  | "too_many"
  | "pairing"
  | "mismatch"
  | "groups"
  | "series"
  | "roster"
  | "paste"
  | "name"
  | "courts"
  | "start_time"
  | "options"
  | "confirm";

export function entryCount(d: Draft): number {
  return d.entries?.length ? d.entries.length : d.player_count ?? 0;
}

export function needsPairing(d: Draft): boolean {
  return !!d.is_doubles && !d.pairing_done && !!d.entries?.length && d.entries.every((e) => !e.p2);
}

export interface GroupOption {
  groupCount: number;
  sizes: number[];
  recommended: boolean;
  playoffSize: number;
  wildcards: number;
}

/** 1 bảng vòng tròn khi số người nằm trong một bảng (3–8, và cả 2 người chỉ đánh với nhau). */
function oneGroup(n: number): GroupOption | null {
  if (n < 2 || n > MAX_GROUP) return null;
  return { groupCount: 1, sizes: [n], recommended: n < 6, playoffSize: 0, wildcards: 0 };
}

/** Cách chia bảng hợp lệ. 3–8 người luôn có 1 bảng vòng tròn, kể cả khi còn cách chia nhiều bảng. */
export function groupOptions(n: number): GroupOption[] {
  if (n < 2) return [];
  const one = oneGroup(n);
  const suggestions = n < 6 ? [] : suggestGroupConfigs(n);
  const multi = suggestions.map((s) => ({
    groupCount: s.groupCount,
    sizes: [...s.playersPerGroup].sort((a, b) => b - a),
    recommended: s.isRecommended,
    playoffSize: s.totalPlayoffSpots,
    wildcards: s.wildcardNeeded,
  }));
  return one ? [one, ...multi] : multi;
}

export const MIN_GROUP = 3;
export const MAX_GROUP = 8;
export const MAX_GROUPS = 16;

/**
 * Số bảng tuỳ ý (vd 44 đội → 11 bảng × 4): chia đều, bảng 3–8 đội.
 * Playoff 1 nhánh tính theo cùng luật Series A (nhất + nhì + vé vớt hạng 3).
 */
export function customGroupOption(n: number, g: number): GroupOption | null {
  if (g === 1) return oneGroup(n);
  if (!Number.isInteger(g) || g < 2 || g > MAX_GROUPS) return null;
  const sizes = Array.from({ length: g }, (_, i) => Math.floor(n / g) + (i < n % g ? 1 : 0));
  if (sizes[g - 1] < MIN_GROUP || sizes[0] > MAX_GROUP) return null;
  const a = seriesPlan(sizes, 1)![0];
  return { groupCount: g, sizes, recommended: false, playoffSize: a.bracket, wildcards: a.size - 2 * g };
}

/** Cách chia đã chọn: theo gợi ý chuẩn, không có thì theo số bảng tuỳ ý. */
export function findGroupOption(n: number, g: number | undefined): GroupOption | null {
  if (g == null) return null;
  return groupOptions(n).find((o) => o.groupCount === g) ?? customGroupOption(n, g);
}

/** Gợi ý chuẩn + một cách "bảng 4 đội" (giải đông hay muốn bảng nhỏ cho nhanh). */
export function groupChoices(n: number): GroupOption[] {
  const base = groupOptions(n);
  const four = customGroupOption(n, Math.round(n / 4));
  return four && n >= 12 && !base.some((o) => o.groupCount === four.groupCount) ? [...base, four] : base;
}

const sizeRange = (o: GroupOption) =>
  o.sizes[0] === o.sizes[o.sizes.length - 1] ? `${o.sizes[0]}` : `${o.sizes[o.sizes.length - 1]}–${o.sizes[0]}`;
/** Vòng tròn bảng S đội → mỗi đội đánh S−1 trận vòng bảng. */
const groupGames = (o: GroupOption) =>
  o.sizes[0] === o.sizes[o.sizes.length - 1] ? `${o.sizes[0] - 1}` : `${o.sizes[o.sizes.length - 1] - 1}–${o.sizes[0] - 1}`;
const splitLabel = (o: GroupOption, lang: "vi" | "en") =>
  o.groupCount === 1
    ? (lang === "vi" ? `1 bảng vòng tròn ${o.sizes[0]}` : `1 round-robin group of ${o.sizes[0]}`)
    : (lang === "vi" ? `${o.groupCount} bảng × ${sizeRange(o)}` : `${o.groupCount} groups × ${sizeRange(o)}`);

/**
 * Câu gợi ý cách chia cụ thể khi bước tiếp theo là chia bảng — dán xong danh
 * sách 18 đội mà chỉ nghe "Đã nhận 18 đội" thì người dùng bỏ đi (log 30/10).
 */
export function groupSuggestion(d: Draft, lang: "vi" | "en"): string | null {
  const n = entryCount(d);
  const options = groupChoices(n);
  const o = options.find((x) => x.recommended) ?? options[0];
  if (!o) return null;
  const vi = lang === "vi";
  const u = d.is_doubles === false ? (vi ? "người" : "player") : (vi ? "đội" : "team");
  return vi
    ? `Mình gợi ý ${splitLabel(o, lang)} ${u} (khuyên dùng) — vòng bảng mỗi ${u} đánh ${groupGames(o)} trận. Chọn bên dưới hoặc nói số bảng.`
    : `I suggest ${splitLabel(o, lang)} (recommended) — each ${u} plays ${groupGames(o)} group matches. Pick below or say a number of groups.`;
}

/** "mỗi người được chơi ít nhất 2 trận" / "at least 2 matches per team" → 2. */
export function minMatchesAsked(text: string): number | null {
  const t = fold(text);
  const m = t.match(/(?:it nhat|toi thieu)\s+(\d{1,2})\s*tran\b/) ?? t.match(/\b(?:at least|min(?:imum)?(?: of)?)\s+(\d{1,2})\s*(?:matches|match|games|game)\b/);
  const k = m ? Number(m[1]) : 0;
  return k >= 1 ? k : null;
}

/**
 * Cách chia để mỗi đội đánh ít nhất `min` trận vòng bảng (bảng S đội → S−1 trận).
 * Đang chọn mà đã đủ thì giữ; không thì cách khuyên dùng nếu đủ, rồi cách
 * nhiều bảng nhất (bảng nhỏ nhất, xong nhanh nhất) còn đủ; cuối cùng 1 bảng.
 */
export function splitForMinMatches(n: number, min: number, current?: number): GroupOption | null {
  const meets = (o: GroupOption | null): o is GroupOption => !!o && o.sizes[o.sizes.length - 1] - 1 >= min;
  const cur = findGroupOption(n, current);
  if (meets(cur)) return cur;
  const multi = Array.from({ length: MAX_GROUPS - 1 }, (_, i) => findGroupOption(n, i + 2)).filter(meets);
  const one = findGroupOption(n, 1);
  return multi.find((o) => o.recommended) ?? multi[multi.length - 1] ?? (meets(one) ? one : null);
}

/** Trả lời "ít nhất N trận" bằng con số thật của cách chia đang có. */
export function minMatchesLine(d: Draft, min: number, lang: "vi" | "en"): string | null {
  const n = entryCount(d);
  if (n < 2) return null;
  const vi = lang === "vi";
  const u = d.is_doubles === false ? (vi ? "người" : "player") : (vi ? "đội" : "team");
  const o = findGroupOption(n, d.group_count);
  if (!o || o.sizes[o.sizes.length - 1] - 1 < min) {
    return vi
      ? `Với ${n} ${u} không chia được để mỗi ${u} đánh ít nhất ${min} trận vòng bảng (bảng tối đa ${MAX_GROUP} ${u}, tức ${MAX_GROUP - 1} trận)`
      : `With ${n} ${u}s there is no split where every ${u} plays at least ${min} group matches (groups hold up to ${MAX_GROUP}, i.e. ${MAX_GROUP - 1} matches)`;
  }
  return vi
    ? `Để mỗi ${u} đánh ít nhất ${min} trận: ${splitLabel(o, lang)} ${u} — vòng bảng mỗi ${u} đánh ${groupGames(o)} trận, chưa tính vòng loại trực tiếp`
    : `For at least ${min} matches each: ${splitLabel(o, lang)} — each ${u} plays ${groupGames(o)} group matches, before any knockout`;
}

/** Cỡ các bảng của cách chia đã chọn (để tính nhánh trước khi có danh sách). */
export function groupSizes(d: Draft): number[] {
  const es = d.entries ?? [];
  const g = d.group_count ?? 0;
  if (g >= 2 && es.length && es.every((e) => e.group != null)) {
    const counts = Array.from({ length: g }, () => 0);
    let ok = true;
    for (const e of es) {
      if (e.group! < 0 || e.group! >= g) { ok = false; break; }
      counts[e.group!]++;
    }
    if (ok && counts.every((c) => c > 0)) return counts;
  }
  return findGroupOption(entryCount(d), d.group_count)?.sizes ?? [];
}

/** Số nhánh tối đa với cách chia bảng đã chọn (1 nếu chưa chọn / không chia được). */
export function seriesCap(d: Draft): number {
  const o = findGroupOption(entryCount(d), d.group_count);
  return o && o.groupCount >= 2 ? maxSeries(o.sizes) : 1;
}

/** Cỡ nhánh tuỳ chỉnh còn hợp lệ với số đội hiện tại (đổi danh sách có thể làm nó sai). */
export function customSeries(d: Draft): number[] | null {
  return d.series_sizes ? resolveSeriesSizes(d.series_sizes, entryCount(d)) : null;
}

/** Các nhánh sẽ tạo: tuỳ chỉnh nếu có, không thì theo luật mặc định; null = 1 nhánh mặc định. */
export function draftSeriesPlan(d: Draft): SeriesSlot[] | null {
  const custom = customSeries(d);
  if (custom) return custom.map(slot);
  const k = Math.min(d.series ?? 1, seriesCap(d));
  return k > 1 ? seriesPlan(groupSizes(d), k) : null;
}

/**
 * Giải đôi mà người dùng đếm "N người / N VĐV / N vận động viên" — N chưa phải số đội.
 * Ca 14/11/2026: "32 vận động viên" bị hiểu thành 32 đội, rồi tạo giải trống.
 */
export function pendingDoublesHeadcount(d: Draft): number | null {
  if (d.is_doubles !== true || d.entries?.length) return null;
  if (d.headcount_pending && d.headcount_pending >= 2) return d.headcount_pending;
  if (d.count_unit === "players" && d.player_count && d.player_count >= 2 && d.player_count <= 500) return d.player_count;
  return null;
}

export function nextSlot(d: Draft): Slot {
  if (d.is_doubles === undefined) return "format";
  if (pendingDoublesHeadcount(d)) return "count";
  if (!d.entries?.length && !d.player_count) return "count";
  if (entryCount(d) > MAX_CHAT_ENTRIES) return "too_many";
  if (entryCount(d) < 2) return "count";
  if (needsPairing(d)) return "pairing";
  if (d.entries?.length && d.player_count != null && d.player_count !== d.entries.length) return "mismatch";
  if (!findGroupOption(entryCount(d), d.group_count)) return "groups";
  const cap = seriesCap(d);
  if (cap > 1 && !customSeries(d) && (d.series == null || d.series > cap)) return "series";
  if (!d.entries?.length) {
    if (!d.roster_mode) return "roster";
    if (d.roster_mode === "now") return "paste";
  }
  if (!d.name?.trim() || d.name_needs_confirm) return "name";
  if (!d.courts_done && !d.courts?.length) return "courts";
  // giờ chỉ có nghĩa khi có sân (lịch tự xếp theo sân + giờ)
  if (d.courts?.length && !d.time_done && !d.start_time) return "start_time";
  if (d.entries?.length && !d.options_done) return "options";
  return "confirm";
}

const clean = (s: unknown): string =>
  typeof s === "string" ? s.replace(/\s+/g, " ").trim().slice(0, 60) : "";

function sanitizeEntries(raw: unknown): Entry[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const out: Entry[] = [];
  for (const r of raw.slice(0, 200)) {
    const e = (r ?? {}) as Record<string, unknown>;
    const p1 = clean(e.p1);
    if (!p1) continue;
    const p2 = clean(e.p2);
    const team = clean(e.team);
    const seed = Number(e.seed);
    const group = Number(e.group);
    out.push({
      p1,
      ...(p2 ? { p2 } : {}),
      ...(team ? { team } : {}),
      ...(Number.isInteger(seed) && seed > 0 ? { seed } : {}),
      ...(Number.isInteger(group) && group >= 0 && group < MAX_GROUPS ? { group } : {}),
    });
  }
  return out;
}

const groupLetter = (i: number) => String.fromCharCode(65 + i);

/** Chuẩn hoá mảng gán sân theo bảng: tối đa MAX_GROUPS phần tử, sân 1–99, còn lại null. */
export function sanitizeGroupCourts(raw: unknown): (number | null)[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const out = raw.slice(0, MAX_GROUPS).map((v) => {
    const n = Number(v);
    return Number.isInteger(n) && n >= 1 && n < 100 ? n : null;
  });
  return out.some((c) => c != null) ? out : undefined;
}

/** "Bảng A → sân 1 · Bảng B → sân 2" — dùng cho câu xác nhận và màn tổng kết. */
export function groupCourtsLine(d: Draft, lang: "vi" | "en"): string | null {
  const pins = (d.group_courts ?? [])
    .map((court, i) => (court != null ? { court, i } : null))
    .filter((x): x is { court: number; i: number } => x != null);
  if (!pins.length) return null;
  return pins
    .map(({ court, i }) => lang === "vi" ? `Bảng ${groupLetter(i)} → sân ${court}` : `Group ${groupLetter(i)} → court ${court}`)
    .join(" · ");
}

/**
 * Câu trả lời BẮT BUỘC có khi AI không đáp ứng được (intent unsupported /
 * off_topic) mà model lại trả reply rỗng — ca 01:51 ngày 22/10/2026: người
 * dùng xin gán sân theo bảng, AI im lặng, hội thoại đứt. Nhắc lại yêu cầu
 * (unmet), nói rõ chưa hỗ trợ, gợi ý cách gần nhất, và flow vẫn đi tiếp vì
 * client sẽ hỏi câu kế tiếp như thường.
 */
/**
 * Thể thức hệ thống CHƯA hỗ trợ mà người dùng gọi đích danh. Luật Cường chốt
 * 21:35 24/10: phải nói thẳng chưa hỗ trợ + gợi ý thay thế gần nhất, tuyệt đối
 * không lặng lẽ ánh xạ sang thể thức khác. Trả null khi không khớp thể thức nào.
 */
export function unsupportedFormatNote(text: string, lang: "vi" | "en"): string | null {
  const t = fold(text);
  if (!t) return null;
  if (/(double elimination|double-elimination|double elim|loai kep|loai truc tiep kep|nhanh thang nhanh thua|losers? bracket)/.test(t)) {
    return lang === "vi"
      ? "Loại kép (double elimination) chưa được hỗ trợ. Gần nhất: vòng bảng vòng tròn rồi playoff loại trực tiếp — mình làm vậy nhé"
      : "Double elimination isn't supported yet. Closest: round-robin groups, then a single-elimination playoff — I'll set that up";
  }
  // Ca 06/11: dán 5 bảng + lộ trình Phase 1 vòng tròn → Phase 2 crossover → Phase 3 play-in.
  // "play in" trơn ("play in 4 groups") và "vòng giao lưu" không tính; "đấu chéo" thường là xếp cặp playoff (đã có).
  if (/(cross ?-?over|play-in|playin|vong play ?in|play in (round|stage|game|match|bracket|phase)|vong giao(?! luu)|(phase|giai doan|stage) ?(3|iii|three|ba)\b)/.test(t)) {
    return lang === "vi"
      ? "Vòng crossover / play-in chưa được hỗ trợ. Gần nhất: vòng bảng vòng tròn rồi playoff loại trực tiếp — mình làm vậy nhé"
      : "Multi-phase crossover / play-in stages aren't supported yet. Closest: round-robin groups, then a single-elimination playoff — I'll set that up";
  }
  const divs = divisionsAsked(text, lang);
  if (divs) return divisionNote(divs, lang);
  // DreamBreaker là của giải đồng đội MLP; xin trong giải thường (ca log 116,
  // 10/11/2026) phải gọi đích danh là chưa hỗ trợ, không lặng lẽ bỏ qua.
  if (/dream ?breaker/.test(t)) {
    return lang === "vi"
      ? "DreamBreaker chỉ có ở giải đồng đội MLP — giải thường chưa có. Hòa điểm trên bảng xếp hạng được phân định bằng hiệu số và đối đầu trực tiếp"
      : "A DreamBreaker only exists in MLP team matches — regular tournaments don't have one. Tied standings are settled by point differential and head-to-head results";
  }
  // Gán sẵn đội vào bảng cụ thể theo câu mô tả ("cho X vào bảng A"): luồng dán theo tiêu đề
  // "Bảng A/Bảng B" thì làm được tại chỗ, còn gán theo câu chữ thì chưa — nói thẳng + chỉ cách dán,
  // không lặng lẽ chia ngẫu nhiên (ca báo cáo 21:30 15/11/2026).
  if (/(gan|cho|xep|dat|dua|them|assign|put|place|move|add)\b[^.\n]{0,80}?\b(vao|to|into)\s+(bang|group|pool)\s*[a-z0-9]/.test(t)) {
    return lang === "vi"
      ? "Mình chưa gán sẵn đội vào từng bảng theo câu mô tả được. Cách làm được ngay: dán danh sách theo tiêu đề \"Bảng A\", \"Bảng B\" (mỗi đội một dòng dưới tiêu đề) — mình giữ đúng các bảng đó khi tạo giải"
      : "I can't pre-assign teams to specific groups from a description yet. What works now: paste the list under \"Group A\", \"Group B\" headings (one team per line) and I'll keep those exact groups when creating the tournament";
  }
  // Tranh hạng 3: bảng đấu thường chưa có (chỉ đồng đội MLP loại trực tiếp mới có).
  if (/(battle for (3rd|third)|3rd[ -]?place match|third[ -]?place match|tranh hang (3|ba)\b)/.test(t)) {
    return lang === "vi"
      ? "Trận tranh hạng 3 chưa có ở thể thức này. Gần nhất: vòng bảng vòng tròn rồi playoff loại trực tiếp tới chung kết — mình làm vậy nhé"
      : "A 3rd-place match isn't available in this format yet. Closest: round-robin groups, then a single-elimination playoff to the final — I'll set that up";
  }
  return null;
}

// Ca Anora Reunion 09/11: "2 hạng beginner + intermediate" trong một giải. Luật giữ nguyên:
// một giải = một hạng → tạo từng hạng một giải, xong giải đầu thì đề nghị tạo tiếp giải sau.
const LEVEL = "((?:low|high)[ -](?:novice|beginner|intermediate|advanced)|novice|beginner|intermediate|advanced|pro|open|nghiệp dư|trung bình|nâng cao|[2-5]\\.[05])";
const LEVEL_ONE = new RegExp(`${LEVEL}(?![a-z0-9])`, "g");
const LEVEL_LIST = new RegExp(`(?<![a-z0-9.])${LEVEL}s?(?:(?:\\s*[,&+/]\\s*|\\s+)(?:và |and |vs )?${LEVEL})+`);
const DIV_COUNT = /(?<!lay |top )\b(\d|hai|ba|nhieu|two|three|multiple) (different |separate |distinct )?(hang|trinh|levels?|divisions?|categor\w*)\b(?! (dau|nhat|cuoi|cao))/;

/**
 * Người dùng muốn nhiều hạng/trình/division trong MỘT giải → nhãn các hạng theo thứ tự đã nói,
 * hoặc null. "Mỗi hạng một vòng loại" / "2 hạng vào vòng loại" là chuyện playoff, không tính.
 */
export function divisionsAsked(text: string, lang: "vi" | "en"): string[] | null {
  const t = fold(text);
  // Ca log 117 (11/11/2026): "Trình A" + 8 tên, "TRÌNH B" + 8 tên — tiêu đề trơn, không số đếm.
  const heads = divisionLists(text);
  if (heads) return heads.map((l) => l.label);
  if (wantsRankSeries(text)) return null;
  if (/nam (va )?nu rieng|rieng nam (va )?nu|separate men/.test(t)) return lang === "vi" ? ["Nam", "Nữ"] : ["Men's", "Women's"];
  // Khớp trên chữ thường còn dấu để giữ nguyên nhãn người dùng gõ ("Trung bình", không thành "Trung binh").
  const list = text.toLocaleLowerCase("vi").match(LEVEL_LIST)?.[0].match(LEVEL_ONE);
  if (list) return list.map((l) => l[0].toLocaleUpperCase("vi") + l.slice(1));
  // Ca log 116 (10/11/2026): các hạng liệt kê từng dòng kèm số đội ở đầu dòng
  // ("6 Novice Mens", "6 Low Intermediate Mens", "6 Mixed Doubles Open
  // Category") — LEVEL_LIST không bắt được vì giữa các mức trình còn số đếm,
  // tên giới và dấu xuống dòng. Nhãn giữ nguyên chữ người dùng, chỉ làm sạch ký
  // tự đặc biệt vì divisionBase ghép nhãn vào RegExp.
  const CAT_SIGNAL = /(men'?s?\b|women'?s?\b|mixed|novice|beginner|intermediate|advanced|\bopen\b|categor\w+|division|\bhang\b|\btrinh\b|doi nam|doi nu)/;
  const catLabel = (x: string) => x.replace(/[^\p{L}\p{N} .'’-]/gu, " ").replace(/\s+/g, " ").trim();
  const capFirst = (l: string) => (l ? l[0].toLocaleUpperCase("vi") + l.slice(1) : l);
  const segments = text.split(/[\n/;]+/).map((x) => x.trim()).filter(Boolean);
  const counted = segments
    .map((seg) => seg.match(/^(\d+)\s+(.+)$/))
    .filter((m): m is RegExpMatchArray => !!m && CAT_SIGNAL.test(fold(m[2])))
    .map((m) => catLabel(m[2]));
  if (counted.length >= 2) return counted.map(capFirst);
  // Không có số đầu dòng nhưng nói rõ "per category/division" + liệt kê từng dòng.
  if (/\bper (catego\w+|division|hang)\b/.test(t)) {
    const plain = segments.filter((seg) => seg.length <= 40 && CAT_SIGNAL.test(fold(seg))).map(catLabel);
    if (plain.length >= 2) return plain.map(capFirst);
  }
  const n = !/vong loai|nhanh|series|playoff|knockout/.test(t) && t.match(DIV_COUNT)?.[1];
  // Số viết bằng chữ cũng đếm đúng ("three categories" = 3 nhãn chung) để chuỗi
  // tạo nối tiếp biết còn bao nhiêu hạng; "nhiều" không rõ số thì tạm 2 nhãn.
  const WORD_N: Record<string, number> = { two: 2, three: 3, four: 4, five: 5, hai: 2, ba: 3, bon: 4, tu: 4, nam: 5 };
  const count = n ? (/\d/.test(n) ? +n : WORD_N[n] ?? 2) : 0;
  return n ? Array.from({ length: Math.max(2, count) }, (_, i) => (lang === "vi" ? `Hạng ${i + 1}` : `Division ${i + 1}`)) : null;
}

/** unmet của AI nói người dùng muốn nhiều hạng trong một giải (prompt dùng đúng câu "Muốn nhiều hạng trong một giải"). */
export const unmetWantsDivisions = (unmet: string | null | undefined): boolean =>
  !!unmet && /nhieu (hang|trinh)|(multiple|several) (divisions|levels)/.test(fold(unmet));

/**
 * Chip "mỗi thứ hạng bảng một vòng". Ẩn khi đang chia nhiều hạng/trình (chữ "hạng" dễ nhầm — ca Yamaha 11/11).
 * twoOnly: vòng nào cũng chỉ 2 đội (8 đội 2 bảng → bốn trận "chung kết") — phải báo trước khi chọn.
 */
export function rankSeriesOffer(d: Draft, divisions: boolean): { sizes: number[]; twoOnly: boolean } | null {
  const sizes = divisions ? null : rankSeriesSizes(groupSizes(d));
  return sizes && { sizes, twoOnly: sizes.every((n) => n === 2) };
}

export function divisionNote(labels: string[], lang: "vi" | "en"): string {
  return lang === "vi"
    ? `Mỗi hạng một giải riêng (${labels.join(", ")}). Làm ${labels[0]} trước, tạo xong mình mời tạo tiếp ${labels[1]} với thông tin chung`
    : `One tournament per division (${labels.join(", ")}). ${labels[0]} first, then I'll offer ${labels[1]} with the shared details`;
}

/** Tên chung: bỏ hậu tố hạng nếu giải trước đã có ("Anora Reunion — Beginner" → "Anora Reunion"). */
export function divisionBase(name: string, labels: string[]): string {
  // ponytail: nhãn chỉ từ divisionsAsked (chữ, số, ".", "+", "'") nên không cần escape
  return name.replace(new RegExp(`\\s*[—–:-]?\\s*\\(?(?:${labels.join("|")})\\)?\\s*$`, "i"), "").trim() || name;
}

/**
 * Nháp cho hạng tiếp theo: giữ thể thức, sân, giờ, số set; danh sách giữ nguyên khi dùng chung,
 * còn không thì xoá danh sách + cách chia bảng để hỏi lại (ghép cặp N đội / 2N tên đi như thường).
 */
export function nextDivisionDraft(d: Draft, name: string, sameRoster: boolean): Draft {
  if (sameRoster) return { ...d, name };
  return {
    ...d, name,
    entries: undefined, player_count: undefined, roster_mode: undefined, group_count: undefined, group_courts: undefined,
    series: undefined, series_sizes: undefined, advance_per_group: undefined, pairing_done: undefined,
  };
}

/**
 * Tin tổng kết cuối chuỗi nhiều hạng: liệt kê mọi giải đã tạo kèm link, theo đúng
 * mẫu tin xác nhận sau tạo giải (#1104) để người dùng không phải dán lại danh sách.
 */
export function chainSummaryText(items: { name: string; url: string }[], lang: "vi" | "en"): string {
  const lines = items.map((t, i) => `${i + 1}. "${t.name}" - ${t.url}`);
  return lang === "vi"
    ? `🎉 Xong cả ${items.length} hạng! Các giải đã tạo:\n${lines.join("\n")}\nMở từng link để xem bảng đấu và gửi cho người chơi.`
    : `🎉 All ${items.length} divisions are done! Tournaments created:\n${lines.join("\n")}\nOpen each link to view the draw and share it with your players.`;
}

export interface TeamList { label: string; names: string[] }
const TEAM_HEAD = /^\s*((?:team|đội|doi|nhóm|nhom|clb|bên|ben)\s+(?:[a-z]|\d{1,2}))\b\s*(?:\([^)]*\))?\s*[:：\-–]?\s*(.*)$/i;

/**
 * Ca 06/11: dán "Team A" + 22 tên, "Team B" + 22 tên → chat chỉ đáp "Đã nhận 44 người".
 * Trả ≥2 danh sách có nhãn (mỗi danh sách ≥3 tên), hoặc null. Không ghép cặp gì ở đây.
 */
export function teamLists(text: string, headRe: RegExp = TEAM_HEAD): TeamList[] | null {
  const lists: TeamList[] = [];
  for (const line of text.normalize("NFC").split(/\n/)) {
    const head = line.match(headRe);
    const rest = head ? head[2] : line;
    if (head) lists.push({ label: head[1].trim(), names: [] });
    const cur = lists[lists.length - 1];
    if (!cur) continue;
    for (const n of rest.split(head ? /[,;]/ : /[;]/)) {
      const name = n.replace(/^\s*\d+\s*[.)\-:]\s*/, "").trim();
      if (name) cur.names.push(name);
    }
  }
  // ≥3 tên: "Đội 1: Nam, Hùng" là một cặp đôi, không phải danh sách đội.
  const ok = lists.filter((l) => l.names.length >= 3);
  return ok.length >= 2 && ok.length === lists.length ? lists : null;
}

// Tiêu đề hạng/trình đứng đầu một danh sách tên: "Trình A", "TRÌNH B", "Hạng 1", "Division A", "Level 3.5".
const DIV_HEAD = /^\s*((?:trình|trinh|hạng|hang|division|div|level)\s+(?:[a-z]|\d(?:\.\d)?))(?![\p{L}\p{N}])\s*(?:\([^)]*\))?\s*[:：\-–]?\s*(.*)$/iu;

/**
 * Danh sách tên chia theo hạng/trình ("Trình A" + tên…, "Trình B" + tên…), hoặc null.
 * Nhãn chuẩn hoá "Trình A" dù người dùng gõ "TRÌNH B". Mỗi hạng một giải riêng — không gộp tên.
 */
export function divisionLists(text: string): TeamList[] | null {
  const lists = teamLists(text, DIV_HEAD) ?? categoryLists(text);
  return lists && lists.map((l) => {
    const parts = l.label.split(/\s+/);
    if (parts.length !== 2) return l;
    const [word, code] = parts;
    return { ...l, label: `${word[0].toLocaleUpperCase("vi")}${word.slice(1).toLocaleLowerCase("vi")} ${code.toLocaleUpperCase("vi")}` };
  });
}

// Tiêu đề hạng trơn đứng đầu một danh sách: "NOVICE", "LOW-INTERMEDIATE",
// "Novice Category" (ca log 141-148, 28/11/2026). Khác DIV_HEAD (bắt buộc có chữ
// hạng/trình/division + mã): ở đây dòng tiêu đề CHỈ gồm từ hạng/trình/giới, và nhãn
// giữ nguyên chữ người dùng (viết hoa toàn bộ thì chuyển Title Case cho dễ đọc).
const CAT_TOKENS = new Set(["low", "high", "novice", "beginner", "intermediate", "advanced", "open", "pro", "men", "mens", "man", "women", "womens", "woman", "male", "female", "mixed", "nam", "nu"]);
const CAT_LEVELS = new Set(["novice", "beginner", "intermediate", "advanced", "open", "pro"]);

function categoryHeading(line: string): string | null {
  const raw = line.replace(/[:：]\s*$/, "").trim();
  if (!raw || raw.length > 40) return null;
  const body = raw.replace(/\s+(category|categories|division|divisions)$/i, "");
  const tokens = fold(body).split(/[\s-]+/).filter(Boolean);
  if (!tokens.length || tokens.length > 4) return null;
  if (!tokens.every((t) => CAT_TOKENS.has(t))) return null;
  if (!tokens.some((t) => CAT_LEVELS.has(t) || t === "mixed") && tokens.length < 2) return null;
  if (body === body.toUpperCase()) {
    return body.toLowerCase().split(/(\s+|-)/).map((w) => (/^[a-z]/.test(w) ? w[0].toUpperCase() + w.slice(1) : w)).join("");
  }
  return body;
}

/**
 * Danh sách tên chia theo tiêu đề hạng trơn ("NOVICE" + đội…, "LOW-INTERMEDIATE" + đội…),
 * hoặc null. Điều kiện chặt như teamLists nhưng nới số tên tối thiểu mỗi hạng xuống 1
 * (hạng ít đội là thật: ca 28/11 hạng Novice chỉ có 1-2 đội): ≥2 hạng, tổng ≥4 tên,
 * và không có tên nào nằm trước tiêu đề đầu tiên.
 */
export function categoryLists(text: string): TeamList[] | null {
  const lists: TeamList[] = [];
  let before = 0;
  for (const line of text.normalize("NFC").split(/\n/)) {
    const head = categoryHeading(line);
    if (head) { lists.push({ label: head, names: [] }); continue; }
    const names = line.split(/[;]/).map((n) => n.replace(/^\s*\d+\s*[.)\-:]*\s*/, "").trim()).filter(Boolean);
    if (!lists.length) { before += names.length; continue; }
    lists[lists.length - 1].names.push(...names);
  }
  if (before > 0 || lists.length < 2) return null;
  const total = lists.reduce((a, l) => a + l.names.length, 0);
  return lists.every((l) => l.names.length >= 1) && total >= 4 ? lists : null;
}

/**
 * Nháp cho MỘT hạng từ danh sách đã dán: giữ thể thức/sân/giờ, bỏ số đội + cách chia của cả sự kiện,
 * chỉ lấy tên của hạng này ("Nam - Hùng" thành cặp, còn lại mỗi dòng một người → hỏi ghép cặp).
 */
export function divisionDraft(d: Draft, names: string[], name = d.name): Draft {
  const entries = parseSheet(names.map((n) => [n]));
  const doubles = d.is_doubles === undefined && entries.every((e) => e.p2);
  return applyPatch({ ...nextDivisionDraft(d, name ?? "", false), name }, { entries, ...(doubles ? { is_doubles: true } : {}) });
}

// Tiêu đề bảng: "Bảng A", "BẢNG B (6 đội)", "• Bảng 1", "1. Group A", "Pool 2".
const GROUP_WORD = /^(bảng|bang|group|pool)\s+([a-z]|\d{1,2})\b([\s\S]*)$/i;
const GROUP_COUNT_WORD = "đội|doi|teams?|players?|người|nguoi|vđv|vdv";
const GROUP_PAREN_COUNT = new RegExp(`^\\s*[\\(（]\\s*\\d{1,2}\\s*(?:${GROUP_COUNT_WORD})?\\s*[\\)）]`, "i");
const GROUP_DASH_COUNT = new RegExp(`^\\s*[-–—:：]\\s*\\d{1,2}\\s*(?:${GROUP_COUNT_WORD})\\b`, "i");
const GROUP_ONLY_COUNT = new RegExp(`^\\d{1,2}\\s*(?:${GROUP_COUNT_WORD})\\s*$`, "i");

/** Bỏ emoji, gạch đầu dòng, markdown và "1." đứng trước tiêu đề. */
function lineForGroup(line: string): string {
  return line.normalize("NFC").replace(/[\u200b-\u200d\ufeff]/g, "")
    .replace(/^(?:[\s\p{P}\p{S}\p{Extended_Pictographic}]+|\d+\s*[.)]\s+)+/u, "")
    .replace(/^\*+|\*+$/g, "")
    .trim();
}

function groupHeader(line: string): { code: string; vi: boolean; rest: string } | null {
  const m = lineForGroup(line).match(GROUP_WORD);
  if (!m) return null;
  let rest = (m[3] ?? "").replace(GROUP_PAREN_COUNT, "").replace(GROUP_DASH_COUNT, "").replace(/^[\s:：\-–—]+/, "");
  if (GROUP_ONLY_COUNT.test(rest)) rest = "";
  return { code: m[2], vi: /^(bảng|bang)/i.test(m[1]), rest };
}

/** Tên đội trong một dòng: ngăn bằng dấu phẩy, hoặc "1. A 2. B" trên cùng một dòng. "Nam - Hùng" vẫn là một đội. */
function namesFromChunk(chunk: string): string[] {
  const trimmed = chunk.trim();
  if (!trimmed) return [];
  const numbered = trimmed.split(/\s+(?=\d+\s*[.)]\s+)/);
  const parts = (numbered.length >= 2 ? numbered : [trimmed]).flatMap((p) => p.split(/[,;|]|\s+\/\s+/));
  return parts
    .map((n) => n.replace(/^\s*\d+\s*[.):/-]\s*/, "").replace(/\s+/g, " ").trim())
    .filter((n) => {
      const bare = n.replace(/^[（(]+|[）)]+$/g, "").trim();
      return n.length >= 2 && /\p{L}/u.test(n) && !GROUP_ONLY_COUNT.test(n) && !GROUP_ONLY_COUNT.test(bare);
    });
}

export interface GroupList extends TeamList { group: number }

/**
 * Danh sách đội chia sẵn theo bảng ("Bảng A" + đội…, "Bảng B (6 đội)" + đội…), hoặc null.
 * Khác hạng/trình (mỗi hạng một giải riêng): các bảng này thuộc CÙNG một giải.
 * Chỉ số bảng lấy theo chữ/số của tiêu đề (A = 0, 1 = 0); tiêu đề lộn xộn/trùng thì theo thứ tự dán.
 * "(N đội)" / "- N đội" là chú thích cỡ bảng, không phải một đội.
 */
export function groupLists(text: string): GroupList[] | null {
  const lists: { code: string; vi: boolean; names: string[] }[] = [];
  for (const raw of text.replace(/\r\n/g, "\n").replace(/\u2028|\u2029/g, "\n").split("\n")) {
    const head = groupHeader(raw);
    if (head) {
      lists.push({ code: head.code, vi: head.vi, names: namesFromChunk(head.rest) });
      continue;
    }
    const cur = lists[lists.length - 1];
    if (!cur) continue;
    cur.names.push(...namesFromChunk(lineForGroup(raw)));
  }
  if (lists.length < 2 || lists.some((l) => l.names.length < 3)) return null;
  const idx = lists.map((l) => (/^\d+$/.test(l.code) ? Number(l.code) - 1 : l.code.toLocaleUpperCase("vi").charCodeAt(0) - 65));
  const byCode = idx.every((v) => v >= 0 && v < lists.length) && new Set(idx).size === lists.length;
  const vi = lists.filter((l) => l.vi).length >= lists.filter((l) => !l.vi).length;
  return lists.map((l, i) => ({
    label: `${vi ? "Bảng" : "Group"} ${l.code.toLocaleUpperCase("vi")}`,
    names: l.names,
    group: byCode ? idx[i] : i,
  }));
}

/**
 * Nháp MỘT giải từ danh sách đã chia sẵn theo bảng: đội dưới tiêu đề nào giữ đúng bảng đó
 * (Entry.group), số bảng = số tiêu đề. Thể thức/sân/giờ của nháp hiện tại giữ nguyên.
 */
export function groupDraft(d: Draft, lists: GroupList[]): Draft {
  const entries: Entry[] = [];
  for (const l of lists) {
    for (const e of parseSheet(l.names.map((n) => [n]))) entries.push({ ...e, group: l.group });
  }
  const doubles = d.is_doubles === undefined && entries.length > 0 && entries.every((e) => e.p2);
  return applyPatch(d, { entries, group_count: lists.length, ...(doubles ? { is_doubles: true } : {}) });
}

/** Câu xác nhận khi nhận danh sách chia sẵn: "2 bảng × 6 đội, đúng không ạ?". Cỡ lệch thì liệt kê. */
export function groupNote(lists: GroupList[], lang: "vi" | "en"): string {
  const sizes = lists.map((l) => l.names.length);
  const same = sizes.every((n) => n === sizes[0]);
  if (lang === "vi") {
    return same
      ? `${lists.length} bảng × ${sizes[0]} đội, đúng không ạ?`
      : `${lists.length} bảng (${sizes.join(", ")} đội), đúng không ạ?`;
  }
  const g = lists.length === 1 ? "group" : "groups";
  const u = sizes[0] === 1 ? "team" : "teams";
  return same
    ? `${lists.length} ${g} × ${sizes[0]} ${u}, right?`
    : `${lists.length} ${g} (${sizes.join(", ")} ${u}), right?`;
}

/** Ghép đôi theo lựa chọn người dùng: trong từng đội (theo thứ tự) hoặc chéo (người thứ i đội A + người thứ i đội B). */
export function pairTeamLists(lists: TeamList[], mode: "within" | "across"): Entry[] {
  if (mode === "across") return lists[0].names.map((p1, i) => ({ p1, p2: lists[1].names[i] }));
  return lists.flatMap((l) => pairEntries(l.names.map((p1) => ({ p1, team: l.label })), "sequential"));
}

/**
 * Ca 13:16 03/11 "vòng tròn đổi partner" 10 người; anh chốt 06/11: đó là giải
 * định dạng MLP — tạo bằng Team Match (/tools/team-match), không phải chia bảng.
 * "đổi cặp" trơn có thể là lệnh sửa danh sách ("đổi cặp 3 thành…") nên chỉ khớp khi kèm ý xoay vòng.
 */
const TEAM_MATCH_ASK = /(\bmlp\b|major league pickleball|team ?match|dong doi mlp|giai dong doi|doi khang|rotat\w* partners?|partners? rotat\w*|partner swap|swap(ping)? partners|switch(ing)? partners|americano|mexicano|doi partner|xoay (vong )?partner|xoay (vong )?cap|doi dong doi|doi cap (lien tuc|moi tran|moi luot|moi van|sau moi|xoay vong)|(vong tron|round robin) doi cap|doi cap$)/;
export const wantsTeamMatch = (text: string): boolean => TEAM_MATCH_ASK.test(fold(text));

export type TmFormat = "round_robin" | "single_elimination" | "rr_playoff";
/** Nháp giải đồng đội MLP trong chat — chỉ các trường tối thiểu, còn lại theo mặc định của TeamMatchSetup. */
export interface TmDraft { team_count?: number; roster?: number; format?: TmFormat; name?: string }
export type TmSlot = "teams" | "roster" | "format" | "name" | "confirm";

const pow2 = (n: number) => n > 0 && (n & (n - 1)) === 0;
/** Loại trực tiếp cần 4, 8, 16… đội (cùng luật TeamMatchSetup). */
export const tmKnockoutOk = (teams?: number): boolean => !!teams && teams >= 4 && pow2(teams);

export function nextTmSlot(d: TmDraft): TmSlot {
  if (!d.team_count) return "teams";
  if (!d.roster) return "roster";
  if (!d.format) return "format";
  if (!d.name) return "name";
  return "confirm";
}

export const tmDefaultName = (lang: "vi" | "en") => (lang === "vi" ? "Giải đồng đội MLP" : "MLP team match");

/** Gộp + kiểm khoảng (khớp RPC create_team_match_atomic). Loại trực tiếp sai số đội → hỏi lại thể thức. */
export function mergeTm(d: TmDraft, p: TmDraft): TmDraft {
  const n = { ...d, ...Object.fromEntries(Object.entries(p).filter(([, v]) => v != null)) } as TmDraft;
  if (n.team_count != null && !(n.team_count >= 2 && n.team_count <= 128)) delete n.team_count;
  if (n.roster != null && !(n.roster >= 2 && n.roster <= 20)) delete n.roster;
  if (n.format && !["round_robin", "rr_playoff", "single_elimination"].includes(n.format)) delete n.format;
  if (n.format === "single_elimination" && !tmKnockoutOk(n.team_count)) delete n.format;
  return n;
}

/** Áp câu gõ tự do vào nháp MLP — tại chỗ, không gọi AI. */
export function tmAnswer(d: TmDraft, text: string, lang: "vi" | "en"): TmDraft {
  const t = fold(text);
  const p: TmDraft = {};
  const teams = t.match(/(\d+) ?(doi|teams?|clb|franchises?)\b/);
  if (teams) p.team_count = +teams[1];
  const roster = t.match(/(?:moi doi|per team|each team|roster|team of|teams of) ?(\d+)|(\d+) ?(?:nguoi|vdv|players?) ?(?:moi doi|\/ ?doi|mot doi|per team|each|a team)/);
  if (roster) p.roster = +(roster[1] ?? roster[2]);
  if (/playoff|(vong tron|round robin).*(loai truc tiep|knockout|ban ket|chung ket|semi)/.test(t)) p.format = "rr_playoff";
  else if (/loai truc tiep|single elim|knockout/.test(t)) p.format = "single_elimination";
  else if (/vong tron|round robin/.test(t)) p.format = "round_robin";
  const named = text.match(/(?:tên giải|tên là|đặt tên|name(?:d)?|called)\s*(?:là|:|is)?\s*["“]?([^"”\n,]{3,150})/i);
  if (named) p.name = named[1].trim().replace(/["”.]+$/, "");
  const slot = nextTmSlot(d);
  const bare = t.match(/^(\d+)( nguoi| doi| teams?| players?)?$/);
  if (bare && slot === "teams") p.team_count = +bare[1];
  if (bare && slot === "roster") p.roster = +bare[1];
  let n = mergeTm(d, p);
  if (/tu quyet|ban chon|chon giup|mac dinh|tuy ban|you (choose|pick|decide)|default|whatever|up to you/.test(t)) {
    n = mergeTm({ team_count: 4, roster: 4, format: "round_robin", name: tmDefaultName(lang) }, n);
  } else if (slot === "name" && !Object.keys(p).length && text.trim().length >= 3) {
    n = { ...n, name: text.trim().slice(0, 150) };
  }
  return n;
}

/** Số đội vào playoff mặc định = luỹ thừa của 2 lớn nhất ≤ số đội (option đầu của TeamMatchSetup). */
export function tmPlayoffCount(teams: number): number {
  let p = 2;
  while (p * 2 <= teams) p *= 2;
  return p;
}

export function fallbackReply(intent: string, unmet: string | null, lang: "vi" | "en", request = ""): string {
  const vi = lang === "vi";
  if (intent === "unsupported") {
    // unmet là tóm tắt của mô hình, có thể mất từ khoá — soi cả câu người dùng.
    const fmt = unsupportedFormatNote(`${unmet ?? ""}\n${request}`, lang);
    if (fmt) return `${fmt}.`;
    return vi
      ? `Mình chưa hỗ trợ${unmet ? `: ${unmet}` : " yêu cầu này"}. Cứ tạo giải — thiết lập nâng cao chỉnh ở trang giải sau. Mình tiếp tục nhé.`
      : `I can't do that yet${unmet ? `: ${unmet}` : ""}. Create the tournament — advanced settings are on its page later. Let's continue.`;
  }
  if (intent === "off_topic") {
    return vi
      ? "Mình chỉ giúp tạo giải chia bảng. Tiếp tục nhé."
      : "I only help create group-stage tournaments. Let's continue.";
  }
  return vi ? "Mình chưa rõ ý — tiếp tục với bản nháp nhé." : "I didn't get that — continuing with the draft.";
}

// Chỉ chữ dẫn có nhãn. "la"/"called"/"named" trơn là từ đầu của tên thật
// ("La Gi Open", "Called Shot Cup") — không gọt.
const NAME_FILLER = [
  /^(?:tên\s+(?:giải\s+)?)?là\s+/iu,
  /^(?:giải\s+)?đấu\s+là\s+/iu,
  /^ten\s+giai\s+la\s+/i,
  /^giai\s+dau\s+la\s+/i,
  /^(?:tournament\s+name\s+is|name\s+is)\s+/i,
];

/**
 * Bỏ chữ dẫn thừa OCR/vision để lại ở đầu tên giải ("đấu là …", "là …",
 * "Giải đấu là …"). Ca 14/11/2026: ảnh danh sách cặp ra tên
 * "đấu là Vườn Phe Pickleball Mini game tháng 11".
 */
export function cleanTournamentName(raw: string): { name: string; lowConfidence: boolean } {
  let name = raw.replace(/\s+/g, " ").trim().replace(/^["“«]+|["”»]+$/g, "").trim();
  let low = false;
  for (let i = 0; i < 4; i++) {
    let next = name;
    for (const re of NAME_FILLER) next = next.replace(re, "");
    next = next.replace(/\s+/g, " ").trim();
    if (next.length < 2 || next === name) break;
    low = true;
    name = next;
  }
  name = name.replace(/[,.:;]+$/g, "").trim();
  if (name.length < 2) return { name: "", lowConfidence: false };
  return { name: name.slice(0, 80), lowConfidence: low };
}

/** Giải đôi + số đếm theo người: chuyển thành câu hỏi, không ghi N đội. */
export function clarifyDoublesCount(d: Draft): Draft {
  if (d.is_doubles === false && d.headcount_pending && !d.player_count) {
    return { ...d, player_count: d.headcount_pending, headcount_pending: undefined };
  }
  if (d.entries?.length) {
    return d.headcount_pending ? { ...d, headcount_pending: undefined } : d;
  }
  if (d.is_doubles === true && d.count_unit === "players" && !d.headcount_pending && d.player_count && d.player_count >= 2 && d.player_count <= 500) {
    return { ...d, headcount_pending: d.player_count, player_count: undefined };
  }
  if (d.is_doubles === true && d.headcount_pending && d.player_count && d.count_unit !== "teams") {
    return { ...d, player_count: undefined };
  }
  return d;
}

/** Hỏi N là người hay đội, và nếu là người thì N/2 đội + mời dán cặp. Số lẻ: thừa 1. */
export function headcountAsk(n: number, lang: "vi" | "en"): string {
  const teams = Math.floor(n / 2);
  const odd = n % 2 === 1;
  const vi = lang === "vi";
  if (!odd && teams < 2) {
    return vi
      ? `${n} là số vận động viên hay số đội? ${n} người đánh đôi chỉ thành ${teams} đội — cần ít nhất 2 đội. Thêm người, hoặc nếu ${n} là số đội thì chọn “${n} đội”.`
      : `Is ${n} players or teams? ${n} players in doubles is only ${teams} team — at least 2 teams are needed. Add players, or pick “${n} teams” if you meant teams.`;
  }
  if (odd) {
    const pair = teams >= 2
      ? (vi
        ? `${teams} đội nếu bỏ 1 người, hoặc thêm 1 người thành ${teams + 1} đội. `
        : `${teams} teams if you drop 1 player, or add 1 player to make ${teams + 1} teams. `)
      : (vi ? "Thêm người cho đủ ít nhất 2 đội. " : "Add a player so there are at least 2 teams. ");
    return vi
      ? `${n} là số vận động viên hay số đội? ${n} người là số lẻ nên không chia hết thành đội đôi (thừa 1). ${pair}Nếu ${n} là số đội thì chọn “${n} đội”. Dán danh sách cặp (mỗi dòng “Nam - Hùng”) để khỏi tạo giải trống rồi làm lại.`
      : `Is ${n} players or teams? ${n} players is odd, so it isn't a whole set of doubles teams (1 left over). ${pair}If you meant ${n} teams, pick “${n} teams”. Paste the pairs (one “Nam - Hung” per line) so we don't create an empty tournament and start over.`;
  }
  return vi
    ? `${n} là số vận động viên hay số đội? ${n} người đánh đôi = ${teams} đội. Dán danh sách cặp (mỗi dòng “Nam - Hùng”) để khỏi tạo giải trống rồi làm lại.`
    : `Is ${n} players or teams? ${n} players in doubles is ${teams} teams. Paste the pairs (one “Nam - Hung” per line) so we don't create an empty tournament and start over.`;
}

export function headcountChoices(n: number, lang: "vi" | "en"): { label: string; teams: number; fromPlayers: boolean }[] {
  const teams = Math.floor(n / 2);
  const odd = n % 2 === 1;
  const vi = lang === "vi";
  const out: { label: string; teams: number; fromPlayers: boolean }[] = [];
  if (teams >= 2) {
    out.push({
      teams,
      fromPlayers: true,
      label: vi
        ? (odd ? `${teams} đội (bỏ 1 người)` : `${teams} đội (${n} người)`)
        : (odd ? `${teams} teams (drop 1 player)` : `${teams} teams (${n} players)`),
    });
  }
  out.push({ teams: n, fromPlayers: false, label: vi ? `${n} đội` : `${n} teams` });
  return out;
}

export function headcountResolvedNote(teams: number, people: number, lang: "vi" | "en"): string {
  return lang === "vi"
    ? `Tính ${teams} đội từ ${people} người. Có danh sách thì dán từng cặp “Nam - Hùng” — khỏi tạo giải trống rồi làm lại.`
    : `Using ${teams} teams from ${people} players. Paste each pair as “Nam - Hung” if you have the list — so we don't create an empty tournament and start over.`;
}

export function nameConfirmAsk(name: string, fromImage: boolean, lang: "vi" | "en"): string {
  if (lang === "en") {
    return fromImage
      ? `I read “${name}” as the tournament name from the image. Is that right? If not, type the correct name.`
      : `I'm not sure about the name “${name}”. Is that the tournament? If not, type the correct name.`;
  }
  return fromImage
    ? `Mình đọc được tên giải “${name}” từ ảnh. Đúng không? Sai thì gõ tên đúng.`
    : `Mình chưa chắc tên giải: “${name}”. Đúng không? Sai thì gõ tên đúng.`;
}

const AFFIRM_NAME = /^(?:okay|okey|dung roi|dung ten do|dung vay|chinh xac|dong y|yeah|yep|yes|vang|duoc|chuan|right|correct|dung|ok|uh|u)(?:\s*[,，].*)?$/;

/** "đúng" / "ok" khi đang hỏi lại tên — không phải một tên giải mới. */
export function affirmsDraftName(text: string): boolean {
  return AFFIRM_NAME.test(fold(text));
}

/**
 * Tên gõ lại khi đang hỏi xác nhận: giữ nguyên (chỉ cắt đầu/cuối), không gọt chữ dẫn.
 * null khi là lời đồng ý, câu hỏi, hoặc danh sách.
 */
export function typedTournamentName(text: string): string | null {
  const trimmed = text.trim();
  if (trimmed.length < 2 || affirmsDraftName(trimmed)) return null;
  if (messageNeedsModel(trimmed) || looksLikeNameList(trimmed)) return null;
  return trimmed.slice(0, 80);
}

/** "16" khi đang hỏi người-hay-đội: đó là số đội. */
export function bareTeamCount(text: string): number | null {
  const m = fold(text).match(/^(\d{1,3})$/);
  if (!m) return null;
  const n = Number(m[1]);
  return n >= 2 && n <= 500 ? n : null;
}

/**
 * Câu trả lời ở bước tên: tên đã nói rõ, hoặc cả câu là tên.
 * null khi câu còn số liệu khác / là câu hỏi / là danh sách — để luồng cũ xử lý.
 */
export function nameAnswer(text: string): { name: string; needsConfirm: boolean } | null {
  const trimmed = text.trim();
  if (trimmed.length < 2 || affirmsDraftName(trimmed)) return null;
  if (messageNeedsModel(trimmed) || looksLikeNameList(trimmed)) return null;
  const facts = readUserFacts(trimmed);
  if (facts.player_count || facts.group_count || facts.courts || facts.headcount_pending || facts.is_doubles != null) return null;
  if (facts.name) return { name: facts.name, needsConfirm: !!facts.name_needs_confirm };
  const cleaned = cleanTournamentName(trimmed);
  if (cleaned.name.length < 2 || cleaned.name.length > 80) return null;
  return { name: cleaned.name, needsConfirm: cleaned.lowConfidence };
}

/**
 * Áp bản vá từ AI vào nháp. Không tin AI: mọi trường đều được kiểm kiểu/khoảng.
 * Khi AI gửi danh sách mà không kèm số lượng → số lượng theo danh sách
 * (người dùng vừa sửa danh sách thì không hỏi lại "lệch số").
 */
export function applyPatch(d: Draft, patch: unknown): Draft {
  const p = (patch ?? {}) as Record<string, unknown>;
  const next: Draft = { ...d };
  if (typeof p.is_doubles === "boolean") {
    if (p.is_doubles !== d.is_doubles) next.pairing_done = false;
    next.is_doubles = p.is_doubles;
  }
  const entries = sanitizeEntries(p.entries);
  if (entries && entries.length) {
    next.entries = entries;
    next.roster_mode = "now";
    next.pairing_done = entries.some((e) => e.p2) || !!d.pairing_done;
  }
  const count = Number(p.player_count);
  if (Number.isInteger(count) && count >= 1 && count <= 500) next.player_count = count;
  else if (entries && entries.length) next.player_count = entries.length;
  if (p.count_unit === "players" || p.count_unit === "teams") {
    next.count_unit = p.count_unit;
    if (p.count_unit === "teams") next.headcount_pending = undefined;
  }
  const pendingN = Number(p.headcount_pending);
  if (Number.isInteger(pendingN) && pendingN >= 2 && pendingN <= 500) next.headcount_pending = pendingN;
  const groups = Number(p.group_count);
  const askedGroups = Number.isInteger(groups) && groups >= 1 && groups <= MAX_GROUPS;
  if (askedGroups) next.group_count = groups;
  if (typeof p.name === "string" && p.name_verbatim === true) {
    const typed = p.name.trim().slice(0, 80);
    if (typed.length >= 2) {
      next.name = typed;
      delete next.name_needs_confirm;
      delete next.name_from_image;
    }
  } else if (typeof p.name === "string") {
    const named = cleanTournamentName(p.name);
    if (named.name) {
      next.name = named.name;
      const fromImage = p.name_from_image === true;
      const low = named.lowConfidence || fromImage || p.name_needs_confirm === true;
      const accept = p.name_needs_confirm === false && !fromImage && !named.lowConfidence;
      if (accept || !low) {
        delete next.name_needs_confirm;
        delete next.name_from_image;
      } else {
        next.name_needs_confirm = true;
        if (fromImage) next.name_from_image = true;
        else delete next.name_from_image;
      }
    }
  }
  if (typeof p.name !== "string" && p.name_needs_confirm === false) {
    delete next.name_needs_confirm;
    delete next.name_from_image;
  }
  if (p.roster_mode === "later" || p.roster_mode === "registration") {
    if (!next.entries?.length) next.roster_mode = p.roster_mode;
  }
  if (Array.isArray(p.courts)) {
    const courts = [...new Set(p.courts.map(Number).filter((c) => Number.isInteger(c) && c > 0 && c < 100))];
    if (courts.length) { next.courts = courts; next.courts_done = true; }
  }
  const pins = sanitizeGroupCourts(p.group_courts);
  if (pins) {
    next.group_courts = pins;
    // Sân được gán cho bảng cũng là sân của giải: gộp vào danh sách sân để
    // bước hỏi sân coi như đã trả lời và RPC nhận đủ sân khi tạo giải.
    const pinned = pins.filter((c): c is number => c != null);
    next.courts = [...new Set([...(next.courts ?? []), ...pinned])].sort((a, b) => a - b);
    next.courts_done = true;
  }
  if (typeof p.start_time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(p.start_time)) {
    next.start_time = p.start_time;
    next.time_done = true;
  }
  if (p.time_done === true) next.time_done = true;
  // Số bảng không chia được thì không ghi vào nháp — nếu không câu sau sẽ nói
  // "Đã chia" và "Không chia được" cùng lúc, rồi nhắc lại thì "chưa đổi".
  if (askedGroups) {
    const n = entryCount(next);
    if (n >= 2 && !findGroupOption(n, next.group_count)) {
      next.group_count = d.group_count && findGroupOption(n, d.group_count) ? d.group_count : undefined;
    } else if (next.group_count !== d.group_count && !entries?.some((e) => e.group != null) && next.entries?.some((e) => e.group != null)) {
      // Đổi số bảng bằng lời ("chia 4 bảng") thì bỏ gán dán từ trước. Danh sách
      // mới kèm group (groupDraft) thì giữ đúng bảng người dùng đã chia.
      next.entries = next.entries.map((e) => {
        if (e.group == null) return e;
        const { group: _drop, ...rest } = e;
        return rest;
      });
    }
  }
  if (p.default_sets === 1 || p.default_sets === 3 || p.default_sets === 5) next.default_sets = p.default_sets;
  if (p.series === 1 || p.series === 2 || p.series === 3) {
    next.series = p.series;
    next.series_sizes = undefined;
    if (p.advance_per_group == null) next.advance_per_group = undefined;
  }
  if (Array.isArray(p.series_sizes) && p.series_sizes.length) {
    const sizes = resolveSeriesSizes(p.series_sizes, entryCount(next));
    if (sizes) { next.series_sizes = sizes; next.series = sizes.length; }
  }
  if (p.series_style === "series" || p.series_style === "medal") next.series_style = p.series_style;
  if (p.series_mode === "by_rank") {
    const sizes = rankSeriesSizes(groupSizes(next));
    if (sizes) {
      next.series_sizes = sizes;
      next.series = sizes.length;
      next.advance_per_group = undefined;
      if (sizes.length > MAX_SERIES) next.series_style = "series";
    }
  }
  const adv = Number(p.advance_per_group);
  if (p.advance_per_group === null) next.advance_per_group = undefined;
  else if (Number.isInteger(adv) && adv >= 1 && adv <= 8) next.advance_per_group = adv;
  return clarifyDoublesCount(lockAdvance(next));
}

export type PairingMode = "sequential" | "random" | "each_line";

/** Giải đôi mà danh sách toàn tên lẻ: ghép 1+2, 3+4… / ngẫu nhiên / mỗi dòng là 1 đội. */
export function pairEntries(entries: Entry[], mode: PairingMode, rand: () => number = Math.random): Entry[] {
  if (mode === "each_line") return entries;
  // Mọi entry đều có bảng gán sẵn → ghép đôi TRONG từng bảng, cặp giữ đúng bảng đó.
  if (entries.length && entries.every((e) => e.group != null)) {
    const byGroup = new Map<number, Entry[]>();
    for (const e of entries) {
      const arr = byGroup.get(e.group!) ?? [];
      arr.push(e);
      byGroup.set(e.group!, arr);
    }
    return [...byGroup.entries()]
      .sort((a, b) => a[0] - b[0])
      .flatMap(([g, arr]) => pairEntries(arr.map((e) => ({ ...e, group: undefined })), mode, rand).map((e) => ({ ...e, group: g })));
  }
  const list = [...entries];
  if (mode === "random") {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
  }
  const out: Entry[] = [];
  for (let i = 0; i + 1 < list.length; i += 2) {
    const a = list[i];
    const b = list[i + 1];
    out.push({ p1: a.p1, p2: b.p1, ...(a.team && a.team === b.team ? { team: a.team } : {}) });
  }
  return out;
}

const entryKey = (e: Entry) =>
  [e.p1, e.p2 ?? ""].map((s) => s.toLocaleLowerCase("vi").trim()).sort().join("|");

/** Chỉ số các dòng trùng (lần xuất hiện thứ 2 trở đi). */
export function duplicateIndexes(entries: Entry[]): Set<number> {
  const seen = new Set<string>();
  const dup = new Set<number>();
  entries.forEach((e, i) => {
    const k = entryKey(e);
    if (seen.has(k)) dup.add(i);
    else seen.add(k);
  });
  return dup;
}

export function entryLabel(e: Entry): string {
  return e.p2 ? `${e.p1} & ${e.p2}` : e.p1;
}

/** Payload cho setupRosterAtomic — cùng hình dạng QuickTableSetup.tsx gửi. */
export function buildRoster(d: Draft) {
  return (d.entries ?? []).map((e) => ({
    name: entryLabel(e),
    player1_name: e.p1,
    player2_name: e.p2,
    team: e.team,
    seed: e.seed,
  }));
}

/** Chia bảng xem trước; mảng trả về đưa thẳng vào setupRosterAtomic để bảng thấy = bảng tạo. */
export function previewAssignments(d: Draft): number[] {
  const k = d.group_count ?? 1;
  const entries = d.entries ?? [];
  // Có đội gán sẵn bảng (dán theo tiêu đề "Bảng A/Bảng B") → giữ đúng các đội đó;
  // đội chưa gán thì lấp vào bảng đang ít đội nhất cho cân. Không còn gán sẵn nào hợp lệ
  // (vd người dùng đã đổi số bảng) thì quay lại chia như cũ.
  const preset = entries.map((e) => (e.group != null && e.group >= 0 && e.group < k ? e.group : null));
  if (preset.some((g) => g !== null)) {
    const sizes = Array.from({ length: k }, () => 0);
    const out = Array.from({ length: entries.length }, () => -1);
    preset.forEach((g, i) => { if (g !== null) { out[i] = g; sizes[g]++; } });
    for (let i = 0; i < out.length; i++) {
      if (out[i] >= 0) continue;
      let best = 0;
      for (let g = 1; g < k; g++) if (sizes[g] < sizes[best]) best = g;
      out[i] = best;
      sizes[best]++;
    }
    return out;
  }
  const roster = buildRoster(d);
  const buckets = distributePlayersToGroups(
    roster.map((p, i) => ({ id: String(i), name: p.name, team: p.team, seed: p.seed })),
    k,
  );
  const out = Array(roster.length).fill(0);
  buckets.forEach((bucket, g) => bucket.forEach((p) => { out[Number(p.id)] = g; }));
  return out;
}

export function defaultName(d: Draft, lang: "vi" | "en", now = new Date()): string {
  const date = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}`;
  if (lang === "en") return `${d.is_doubles === false ? "Singles" : "Doubles"} ${date}`;
  return `Giải ${d.is_doubles === false ? "đơn" : "đôi"} ${date}`;
}

// ---------- đọc bảng tính tại chỗ (không qua AI) ----------

const HEADER_TEAM = /^(tên\s*)?(đội|team|cặp|cap|doi)(\s*name)?$/i;
const HEADER_PLAYER = /(vđv|vdv|vận động viên|van dong vien|player|họ\s*(và\s*)?tên|ho\s*ten|^tên|^ten|^name|người chơi|nguoi choi|thành viên|member|athlete)/i;
const HEADER_CLUB = /^(clb|club|câu lạc bộ|cau lac bo|đơn vị|don vi)$/i;
const HEADER_ANY = /^(stt|tt|#|no\.?|số|sdt|sđt|phone|điện thoại|dien thoai|email|ghi chú|note|trạng thái|status|tiền|lệ phí|phí|ck|dupr|trình|level|giới tính|gender)/i;
const PAIR_SPLIT = /\s+(?:-|–|&|\/|\+|và|and)\s+|\s*[&/+]\s*/i;

/** Ô có phải tên người/đội không: có chữ, không phải số / SĐT / tiền / ngày / trạng thái. */
function isNameCell(s: string): boolean {
  if (!/\p{L}/u.test(s)) return false;
  if (s.split(/\s+/).length > 5 || /https?:|@/.test(s)) return false;
  if (/^(đã|chưa|da|chua)\s*(ck|chuyển|chuyen|đóng|dong|tt)/i.test(s)) return false;
  // nhãn đánh số ("Team 01", "Đội 5") không phải tên người
  if (/^(team|đội|doi|cặp|cap|nhóm|nhom|pair)\s*#?\d+$/i.test(s)) return false;
  // "Nam" là tên phổ biến nên không coi là giới tính
  if (/^(nữ|male|female|x|ok|có|không|yes|no)$/i.test(s)) return false;
  return !/^[\d\s.,:/+()kđ₫vndVND-]+$/.test(s);
}

const splitPair = (s: string): Entry => {
  const parts = s.split(PAIR_SPLIT).map(clean).filter(Boolean);
  return parts.length === 2 ? { p1: parts[0], p2: parts[1] } : { p1: clean(s) };
};

/**
 * Bảng tính (mỗi hàng = mảng ô) → danh sách đội/VĐV.
 * Có dòng tiêu đề thì theo tên cột (Đội / VĐV 1 / VĐV 2 / CLB); không có thì lấy
 * 1–2 ô tên đầu tiên mỗi hàng. Ô "Nam - Hùng" được tách thành cặp.
 * Trả [] nếu không nhận ra danh sách → để AI đọc.
 * doubles: không có tiêu đề thì chỉ nhận hai tên đứng cạnh nhau (hai ô liền, hoặc "Nam - Hùng").
 * Không đòi cột tên đội.
 */
export function parseSheet(rows: string[][], opts?: { doubles?: boolean }): Entry[] {
  const grid = rows.map((r) => r.map((c) => String(c ?? "").replace(/\s+/g, " ").trim())).filter((r) => r.some(Boolean));
  if (!grid.length) return [];
  const headerLabel = (c: string) => c.length <= 40 && c.split(/\s+/).length <= 4
    && (HEADER_TEAM.test(c) || HEADER_PLAYER.test(c) || HEADER_CLUB.test(c) || HEADER_ANY.test(c));
  const headerAt = grid.slice(0, 5).findIndex((r) => {
    const cells = r.filter(Boolean);
    return cells.length > 0 && cells.every(headerLabel)
      && cells.some((c) => headerLabel(c) && (HEADER_TEAM.test(c) || HEADER_PLAYER.test(c)));
  });
  const out: Entry[] = [];
  if (headerAt >= 0) {
    const h = grid[headerAt];
    const team = h.findIndex((c) => HEADER_TEAM.test(c));
    const players = h.map((c, i) => (HEADER_PLAYER.test(c) && !HEADER_TEAM.test(c) ? i : -1)).filter((i) => i >= 0);
    const club = h.findIndex((c) => HEADER_CLUB.test(c));
    for (const r of grid.slice(headerAt + 1)) {
      const ps = players.map((i) => r[i] ?? "").filter(isNameCell);
      const clubName = club >= 0 && r[club] ? clean(r[club]) : "";
      let e: Entry | null = null;
      if (ps.length >= 2) e = { p1: clean(ps[0]), p2: clean(ps[1]) };
      else if (ps.length === 1) e = splitPair(ps[0]);
      else if (team >= 0 && isNameCell(r[team] ?? "")) e = splitPair(r[team]);
      if (e?.p1) out.push(clubName ? { ...e, team: clubName } : e);
    }
    return out;
  }
  const doubles = opts?.doubles === true;
  for (const r of grid) {
    const inline = r.map((cell) => splitPair(cell)).find((e) => e.p2 && isNameCell(e.p1) && isNameCell(e.p2));
    if (inline?.p2) { out.push(inline); continue; }
    let paired = false;
    for (let i = 0; i < r.length - 1; i++) {
      const a = r[i] ?? "";
      const b = r[i + 1] ?? "";
      if (isNameCell(a) && isNameCell(b)) {
        out.push({ p1: clean(a), p2: clean(b) });
        paired = true;
        break;
      }
    }
    if (paired || doubles) continue;
    const names = r.filter(isNameCell);
    if (names.length) out.push({ p1: clean(names[0]) });
  }
  return out;
}

export interface GoogleSheetRef {
  id: string;
  gid?: string;
  published: boolean;
}

/** Link Google Sheet trong tin nhắn. Chỉ nhận id, không nhận URL tuỳ ý. */
export function googleSheetRef(text: string): GoogleSheetRef | null {
  const m = text.match(/https?:\/\/docs\.google\.com\/spreadsheets\/d\/(e\/)?([a-zA-Z0-9_-]{10,})/i);
  if (!m) return null;
  const gid = text.match(/[#?&]gid=(\d+)/)?.[1];
  return { id: m[2], published: !!m[1], ...(gid ? { gid } : {}) };
}

/** Ít nhất hai dòng có tên. Bảng toàn số, trạng thái CK, hay một dòng tiêu đề thì không phải danh sách. */
export function looksLikeNameList(text: string): boolean {
  const lines = text.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const named = lines.filter((line) => isNameCell(line) || line.split(/[\t,;|]/).some((cell) => isNameCell(cell.trim())));
  return named.length >= 2;
}

/** Gộp danh sách mới vào danh sách đang có. Trùng tên thì bỏ. Dừng ở trần chat. */
export function mergeRoster(existing: Entry[] | undefined, incoming: Entry[]): Entry[] {
  const key = (e: Entry) => [e.p1, e.p2 ?? ""].map((s) => s.trim().toLocaleLowerCase("vi")).join("\0");
  const seen = new Set((existing ?? []).map(key));
  const out = [...(existing ?? [])];
  for (const e of incoming) {
    if (!e.p1?.trim()) continue;
    const k = key(e);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(e);
    if (out.length >= MAX_CHAT_ENTRIES) break;
  }
  return out;
}

/**
 * AI hay tự điền mặc định cho trường người dùng chưa hề nhắc (vd "8 sân" →
 * start_time 08:00, đọc file → series 1). Chỉ giữ các trường tuỳ chọn khi
 * đúng bước đang hỏi hoặc tin nhắn có nhắc tới.
 */
/** "nhất vào A, nhì vào B" — không phải "nhất nhì cùng vào A". */
export function wantsRankSeries(text: string): boolean {
  const t = text.toLocaleLowerCase("vi");
  if (/mỗi hạng|moi hang|từng hạng|tung hang|mỗi thứ hạng|each place|each rank|one series per|per place/.test(t)) return true;
  const toA = /nhất\s*(?:bảng\s*)?(?:vào|sang|→|->)\s*(?:series\s*)?a\b/.test(t) && /nhì\s*(?:bảng\s*)?(?:vào|sang|→|->)/.test(t);
  const toEn = /1st\s*(?:place\s*)?(?:to|into)\s*(?:series\s*)?a\b/.test(t) && /2nd\s*(?:place\s*)?(?:to|into)/.test(t);
  return toA || toEn;
}

export function trustPatch(patch: unknown, text: string, slot: Slot): Record<string, unknown> {
  const p = { ...((patch ?? {}) as Record<string, unknown>) };
  const t = text.toLocaleLowerCase("vi");
  const said = (re: RegExp) => re.test(t);
  const byRank = wantsRankSeries(text);
  if (slot !== "start_time" && !said(/\d\s*(h|g|giờ|gio|:\d)|\b(am|pm)\b|sáng|chiều|tối|trưa|morning|evening|o'?clock/)) delete p.start_time;
  if (slot !== "courts" && !said(/sân|san\b|court/)) delete p.courts;
  // Gán sân theo bảng chỉ tin khi câu có nhắc cả sân lẫn bảng — tránh model
  // tự bịa (cùng triết lý với courts ở trên).
  if (!said(/sân|san\b|court/) || !said(/bảng|bang\b|group/)) delete p.group_courts;
  if (slot !== "series" && !said(/nhánh|nhanh|series|vàng|bạc|đồng|gold|silver|bronze|top\s*\d|bracket|vòng trong|vòng loại|knockout|playoff/) && !byRank) {
    delete p.series; delete p.series_style; delete p.series_sizes; delete p.series_mode;
  }
  if (byRank) {
    p.series_mode = "by_rank";
    delete p.series;
    delete p.series_sizes;
  }
  if (!said(/set|bo\d|best of|ván|van\b/)) delete p.default_sets;
  return p;
}

/** Trả lời bước số sân/giờ không cần AI: "8", "8 sân", "4 courts" / "7h", "19:30", "7h30". */
export function localSlotPatch(text: string, slot: Slot): Partial<Draft> | null {
  const t = text.toLocaleLowerCase("vi").trim();
  if (slot === "courts") {
    const m = t.match(/^(\d{1,2})\s*(sân|san|courts?)?$/);
    const n = m ? Number(m[1]) : 0;
    return n >= 1 && n <= 50 ? { courts: Array.from({ length: n }, (_, i) => i + 1), courts_done: true } : null;
  }
  if (slot === "start_time") {
    if (/^(bây giờ|bay gio|now)$/.test(t)) {
      const now = new Date();
      return { start_time: `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`, time_done: true };
    }
    if (/^(để sau|de sau|later|skip|bỏ qua|bo qua|chưa biết|chua biet)$/.test(t)) return { time_done: true };
    const m = t.match(/^(\d{1,2})\s*(?:h|g|giờ|:)?\s*(\d{2})?$/);
    if (!m) return null;
    const h = Number(m[1]);
    const mm = Number(m[2] ?? 0);
    if (h > 23 || mm > 59) return null;
    return { start_time: `${String(h).padStart(2, "0")}:${String(mm).padStart(2, "0")}`, time_done: true };
  }
  return null;
}

/**
 * Số liệu do code tính, gửi kèm cho AI để nó TRẢ LỜI câu hỏi ("11 bảng thì lấy
 * thế nào vào vòng trong?") bằng con số thật thay vì tự bịa.
 */
export function chatFacts(d: Draft, lang: "vi" | "en"): string {
  const n = entryCount(d);
  if (n < 2) return "";
  const u = d.is_doubles === false ? (lang === "en" ? "players" : "người") : (lang === "en" ? "teams" : "đội");
  const style = d.series_style ?? "series";
  const range = sizeRange;
  const describe = (o: GroupOption) => {
    if (o.groupCount < 2) return `1 bảng vòng tròn ${n} ${u}, mỗi ${u} đánh ${n - 1} trận, không có vòng loại trực tiếp.`;
    const a = seriesPlan(o.sizes, 1)![0];
    const wc = a.size - 2 * o.groupCount;
    const lines = [
      `${o.groupCount} bảng × ${range(o)} ${u}: vòng loại trực tiếp lấy nhất và nhì ${o.groupCount} bảng = ${2 * o.groupCount}` +
        (wc > 0 ? ` + ${wc} ${u} hạng 3 = ${a.size}` : "") +
        ` → ${a.bracket} suất${a.byes ? ` (${a.byes} ${u} xếp cao được nghỉ vòng đầu)` : ""}; ${n - a.size} ${u} dừng ở vòng bảng. Vòng bảng mỗi ${u} đánh ${groupGames(o)} trận.`,
    ];
    for (let k = 2; k <= MAX_SERIES; k++) {
      const plan = seriesPlan(o.sizes, k);
      if (plan) {
        lines.push(`  ${k} vòng loại mặc định: ${plan.map((sl, i) => seriesLine(seriesName(style, i, "vi"), sl, "vi", u)).join("; ")}.`);
        continue;
      }
      // Luật mặc định không ra k vòng (vd bảng 4 đội không có hạng 5) → gợi ý cỡ tuỳ chỉnh.
      let top = 1;
      while (top * 2 <= n / 2) top *= 2;
      const alt = resolveSeriesSizes([top, ...Array(k - 1).fill(0)], n);
      lines.push(`  ${k} vòng loại theo luật mặc định: KHÔNG chia được.` +
        (alt ? ` Muốn ${k} vòng loại thì đặt cỡ tuỳ chỉnh, ví dụ ${alt.map(slot).map((sl, i) => seriesLine(seriesName(style, i, "vi"), sl, "vi", u)).join("; ")}.` : ""));
    }
    return lines.join("\n");
  };
  const options = groupChoices(n);
  const chosen = findGroupOption(n, d.group_count);
  if (chosen && !options.some((o) => o.groupCount === chosen.groupCount)) options.push(chosen);
  const plan = draftSeriesPlan(d);
  return [
    `Số ${u}: ${n}.`,
    `Vòng bảng đánh vòng tròn: bảng S ${u} thì mỗi ${u} đánh đúng S−1 trận vòng bảng.`,
    `Chia bảng: ${MIN_GROUP}–${MAX_GROUP} ${u} thì được đúng 1 bảng vòng tròn. Hoặc 2–${MAX_GROUPS} bảng, mỗi bảng ${MIN_GROUP}–${MAX_GROUP} ${u}. Một số cách:`,
    ...options.map(describe),
    chosen ? `Đang chọn: ${chosen.groupCount} bảng × ${range(chosen)}.` : "Chưa chọn cách chia bảng.",
    d.advance_per_group && d.group_count
      ? `ĐÃ CHỐT: đúng ${d.advance_per_group} mỗi bảng = ${d.advance_per_group * d.group_count} vào vòng loại trực tiếp. KHÔNG lấy thêm hạng 3.`
      : "",
    plan ? `Vòng loại đang chọn: ${plan.map((sl, i) => seriesLine(seriesName(style, i, "vi"), sl, "vi", u)).join("; ")}.` : "",
    chosen ? `Mỗi hạng một vòng loại: ${(() => {
      const ranks = rankSeriesSizes(chosen.sizes);
      return ranks ? ranks.map((n, i) => seriesLine(seriesName("series", i, "vi"), slot(n), "vi", u)).join("; ") + "." : "không tách được (một hạng cần ít nhất 2 đội).";
    })()}` : "",
    `Xếp hạng chia vòng loại: mọi đội nhất bảng (khác bảng so tỉ lệ thắng → hiệu số TB/trận → điểm ghi TB/trận), rồi mọi đội nhì, rồi hạng 3. Mặc định nhất + nhì vào vòng đầu. "Mỗi hạng một vòng loại": nhất → Vòng loại 1, nhì → 2, ba → 3. Hạng chỉ 1 đội thì không đi tiếp. Vòng không chẵn 2/4/8/16/32 thì đội xếp cao được nghỉ vòng đầu.`,
  ].filter(Boolean).join("\n");
}

const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("vi").replace(/đ/g, "d").replace(/\s+/g, " ").trim();

/** "top N mỗi bảng" = đúng N × số bảng, không kéo thêm hạng 3 cho đủ cây. */
export function lockAdvance(d: Draft): Draft {
  const n = d.advance_per_group;
  const g = d.group_count;
  if (!n || !g) return d;
  const qual = n * g;
  const total = entryCount(d);
  if (qual < 2 || (total > 0 && qual > total)) {
    return { ...d, advance_per_group: undefined };
  }
  if (d.series === 1 && d.series_sizes?.length === 1 && d.series_sizes[0] === qual) return d;
  return { ...d, series: 1, series_sizes: [qual] };
}

/** Số liệu người dùng đã nói trong câu, không cần mô hình. */
/** "Không chia bảng", "đánh vòng tròn 1 bảng", "just round robin, no groups":
 * người dùng đòi THỂ THỨC vòng tròn một bảng, không phải điền số bảng thường.
 * Một bảng trong sản phẩm này luôn là vòng tròn (xem playoffSummary). */
export function wantsSingleGroupRoundRobin(text: string): boolean {
  const folded = fold(text)
    .replace(/\bvongtron\b/g, "vong tron")
    .replace(/\broundrobin\b/g, "round robin");
  if (/\bkhong chia bang\b/.test(folded)) return true;
  const rr = /\bvong tron\b/.test(folded) || /\bround[ -]robin\b/.test(folded);
  if (!rr) return false;
  return (
    /\b(1|mot)\s+bang\b/.test(folded) ||
    /\bbang duy nhat\b/.test(folded) ||
    /\bchi (danh )?vong tron\b/.test(folded) ||
    /\b(single|one) group\b/.test(folded) ||
    /\bno groups?\b/.test(folded) ||
    /\b(just|only) round[ -]robin\b/.test(folded)
  );
}

/** Người dùng đòi kiểm chứng trạng thái hiện tại (số bảng, mỗi bảng mấy đội, bản chia hiện tại ra sao). */
export function wantsStateCheck(text: string): boolean {
  const t = fold(text);
  if (!t) return false;
  if (/(kiem tra|kiem chung|check lai|xem lai|cho toi biet|noi cho toi|bao lai ket qua)/.test(t)) return true;
  if (/(moi bang|bang co may|may doi moi bang|so doi moi bang)/.test(t)) return true;
  if (/\b(check|verify|confirm|tell me|show me)\b/.test(t) && /(group|draw|bang|team|doi|list|danh sach)/.test(t)) return true;
  if (/(each group|per group|every group|what it shows|what does it show)/.test(t)) return true;
  return false;
}

/** Tóm tắt bản chia bảng THẬT hiện tại để trả lời yêu cầu kiểm chứng — không suy đoán. */
export function drawStateSummary(d: Draft, lang: "vi" | "en"): string | null {
  const n = entryCount(d);
  if (n < 2) return null;
  const vi = lang === "vi";
  const u = d.is_doubles === false ? (vi ? "người" : "players") : (vi ? "đội" : "teams");
  const sizes = groupSizes(d);
  if (d.group_count && sizes.length === d.group_count && sizes.length > 0) {
    const per = sizes.map((sz, i) => (vi ? `bảng ${i + 1}: ${sz}` : `Group ${i + 1}: ${sz}`)).join(", ");
    return vi ? `Hiện tại: ${n} ${u}, ${d.group_count} bảng — ${per}` : `Current draw: ${n} ${u} in ${d.group_count} groups — ${per}`;
  }
  return vi ? `Hiện tại: ${n} ${u}, chưa chia bảng` : `Current draw: ${n} ${u}, groups not drawn yet`;
}

export function readUserFacts(text: string): Partial<Draft> {
  const folded = fold(text)
    .replace(/\bvongtron\b/g, "vong tron")
    .replace(/\broundrobin\b/g, "round robin")
    .replace(/\bbangh\b/g, "bang")
    .replace(/\bsann\b/g, "san");
  const out: Partial<Draft> = {};
  // "đổi chỗ / đổi tên" cũng gấp thành "doi" — không được hiểu thành đánh đôi.
  const spoken = folded.replace(/\bdoi (cho|ten)\b/g, " ").replace(/\bten cap\b/g, " ").replace(/\bcap mau\b/g, " ").replace(/\bmoi (doi|cap)\b/g, " ");
  const singles = /\b(don|singles)\b/.test(spoken);
  const doubles = /\b(doi|doubles|cap)\b/.test(spoken);
  if (singles && !doubles) out.is_doubles = false;
  else if (doubles) out.is_doubles = true;

  const advancePhrase = /(?:top|lay|chon)\s*(\d{1,2})\s*(?:van dong vien|nguoi choi|nguoi|doi|vdv|players|people|teams)?\s*(?:moi|per)\s*(?:bang|group)\b/;
  const count = folded.match(/\b(\d{1,3})\s*(van dong vien|nguoi choi|vdv|nguoi|players|people|athletes|doi|cap|pairs|teams)\b/);
  if (count) {
    const n = Number(count[1]);
    const unit = count[2];
    const advHit = folded.match(advancePhrase);
    const insideAdvance = !!advHit && advHit[0].includes(count[0]);
    if (!insideAdvance && n >= 2 && n <= 500) {
      out.player_count = n;
      out.count_unit = /^(van dong vien|nguoi choi|vdv|nguoi|players|people|athletes)$/.test(unit) ? "players" : "teams";
    }
  }

  const grid = folded.match(/\b(\d{1,2})\s*[x×]\s*(\d{1,2})\b/);
  // "2 bảng" / "chia 4 bảng". "top 2 mỗi bảng" không khớp vì có chữ giữa số và "bảng".
  const groups = folded.match(/(?:chia\s+)?(\d{1,2})\s+(?:bang|groups?)\b/);
  if (grid && Number(grid[2]) >= MIN_GROUP && Number(grid[2]) <= MAX_GROUP) out.group_count = Number(grid[1]);
  else if (groups) {
    const g = Number(groups[1]);
    if (g >= 1 && g <= MAX_GROUPS) out.group_count = g;
  }
  // "3 bảng, mỗi bảng 6 người" = 18 người, không phải 6 người chia 3 bảng.
  const each = folded.match(/\b(\d{1,2})\s*(?:van dong vien|nguoi|doi|vdv)\s*(?:moi|per)\s*bang\b/);
  const grouped = folded.match(/\b(\d{1,2})\s*bang\b/);
  if (each && grouped) {
    const size = Number(each[1]);
    const g = Number(grouped[1]);
    if (size >= MIN_GROUP && size <= MAX_GROUP && g >= 1 && g <= MAX_GROUPS) {
      out.player_count = size * g;
      out.group_count = g;
      // "3 bảng, mỗi bảng 6 người" là cỡ bảng đã nói rõ, không phải câu hỏi người-hay-đội.
      delete out.count_unit;
    }
  }

  // Thể thức vòng tròn một bảng nói bằng lời ("không chia bảng") cũng là 1 bảng.
  if (wantsSingleGroupRoundRobin(text)) out.group_count = 1;

  // "lấy 4 đội vào trực tiếp", "top 2 vào bán kết", "take 4 into the knockout":
  // số đội đi tiếp mỗi bảng nói thẳng, không cần chữ "mỗi bảng".
  const advDirect = folded.match(/(?:top|lay|chon|take)\s*(\d{1,2})\s*(?:doi|nguoi|vdv|teams?|players?)?\s*(?:vao|di|into)?\s*(?:vong\s*)?(?:the\s+)?(?:truc tiep|ban ket|chung ket|playoff|knockout)/);
  if (advDirect) {
    const n = Number(advDirect[1]);
    if (n >= 1 && n <= 8) out.advance_per_group = n;
  }

  const labeled = text.match(/(?:tên giải|ten giai|tên là|ten la|gọi là|goi la|name is)\s*(?:là|is)?\s*[:：]?\s*([^,\n]+)/i);
  const lead = text.match(/^(?:giải|giai)\s+([^,\n]+)/i);
  const rawName = (labeled?.[1] ?? lead?.[1] ?? "")
    .split(/\s+(?=\d+\s*(?:người|nguoi|đôi|doi|đơn|don|vđv|vdv|vận động viên|van dong vien|cặp|cap)\b)|\s+(?=đánh\b|danh\b|chia\b|vòng\b|vong\b)/i)[0]
    .replace(/\s+(đôi|doi|đơn|don|doubles|singles|playoff)\s*$/i, "")
    .replace(/^["“]|["”]$/g, "")
    .replace(/[,.:;]+$/g, "")
    .trim();
  const cleanedName = cleanTournamentName(rawName);
  if (cleanedName.name.length >= 2 && cleanedName.name.length <= 80) {
    out.name = cleanedName.name;
    // Chữ dẫn vừa bị gọt ("đấu là", "là", "la") — hỏi lại, kể cả khi câu có "tên giải".
    if (cleanedName.lowConfidence) out.name_needs_confirm = true;
  }

  // Gán sân theo bảng: "Group A plays in court 1, Group B plays in court 2"
  // / "bảng A sân 1, bảng B sân 2" / "sân 1 cho bảng A". Bắt TỪNG cặp —
  // ca thật 01:51 22/10/2026 từng bị hiểu thành unsupported + reply rỗng.
  const pins: (number | null)[] = [];
  let pinFound = false;
  const pinPair = (letter: string, court: number) => {
    const idx = letter.charCodeAt(0) - 97;
    if (idx < 0 || idx >= MAX_GROUPS || !(court >= 1 && court < 100)) return;
    while (pins.length <= idx) pins.push(null);
    pins[idx] = court;
    pinFound = true;
  };
  for (const m of folded.matchAll(/(?:group|bang)\s*([a-z])\b[^,;.]{0,40}?(?:court|san)\s*(\d{1,2})\b/g)) pinPair(m[1], Number(m[2]));
  for (const m of folded.matchAll(/(?:court|san)\s*(\d{1,2})\b[^,;.]{0,25}?(?:cho|for)\s*(?:group|bang)\s*([a-z])\b/g)) pinPair(m[2], Number(m[1]));
  if (pinFound) out.group_courts = pins;

  const courts = folded.match(/\b(\d{1,2})\s*(?:san|courts?)\b/);
  if (courts) {
    const n = Number(courts[1]);
    if (n >= 1 && n <= 50) {
      out.courts = Array.from({ length: n }, (_, i) => i + 1);
      out.courts_done = true;
    }
  }

  const hm = text.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/);
  const spokenTime = folded.match(/\b(\d{1,2})\s*h\s*(\d{1,2})?\s*(toi|sang|chieu|trua|pm|am)?\b/);
  if (hm) out.start_time = `${hm[1].padStart(2, "0")}:${hm[2]}`;
  else if (spokenTime) {
    let h = Number(spokenTime[1]);
    const mi = Number(spokenTime[2] ?? 0);
    const part = spokenTime[3];
    if ((part === "toi" || part === "pm" || part === "chieu") && h < 12) h += 12;
    if (h <= 23 && mi <= 59) {
      out.start_time = `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`;
      out.time_done = true;
    }
  }
  // Đã nói số sân mà không nói giờ thì không hỏi giờ — giờ không bắt buộc.
  if (out.courts?.length && !out.start_time) out.time_done = true;

  // "mỗi bảng lấy 2 đội vào vòng loại" và "lấy 2 mỗi bảng" đều là một vòng
  // loại, đúng N đội mỗi bảng. "Nhiều vòng" thì không chốt một vòng.
  const adv =
    folded.match(/(?:moi|per)\s+(?:bang|group)\s+(?:lay|chon|take|advance)\s+(\d{1,2})/) ||
    folded.match(/(?:top|lay|chon|advance)\s+(\d{1,2})\s*(?:nguoi|doi|vdv|teams?|players?)?\s*(?:moi|per)\s+(?:bang|group)\b/);
  const manyBrackets = /nhieu vong|nhieu nhanh|multiple bracket|several bracket/.test(folded);
  if (adv && !manyBrackets) out.advance_per_group = Number(adv[1]);
  else if (!manyBrackets && /top\s*2\b|nhat nhi moi bang|1st and 2nd/.test(folded)) out.advance_per_group = 2;
  if (out.advance_per_group && !manyBrackets) out.series = 1;
  return out;
}

/**
 * "ok làm lại đi", "sửa lại", "redo", "start over": nhắc lại cấu hình đang có
 * và hỏi muốn sửa gì. Không tính câu đã kèm danh sách hoặc số bảng/đội mới.
 */
export function wantsRedo(text: string): boolean {
  if (!text.trim() || looksLikeNameList(text) || groupLists(text)) return false;
  const t = fold(text);
  if (!/\b(lam lai|sua lai|redo|start over)\b/.test(t)) return false;
  const facts = readUserFacts(text);
  if (facts.group_count || facts.player_count || facts.is_doubles != null || facts.advance_per_group || facts.name || facts.courts) return false;
  return t.split(" ").length <= 10;
}

/** "dùng tên mẫu" / "chưa có tên" → Đội 1… hoặc Người 1…, sửa được sau. */
export function placeholderEntries(text: string, d: Draft): Entry[] | null {
  const f = fold(text);
  const sample = /ten mau|ten cap mau|dung mau|sample name|placeholder/.test(f);
  const noNames = /chua co ten/.test(f) && !/nhap sau|de sau/.test(f);
  if (!sample && !noNames) return null;
  const n = Math.min(entryCount(d), MAX_CHAT_ENTRIES);
  if (n < 2) return null;
  const singles = d.is_doubles === false;
  return Array.from({ length: n }, (_, i) => ({ p1: singles ? `Người ${i + 1}` : `Đội ${i + 1}` }));
}

function findEntry(entries: Entry[], query: string): number {
  const q = fold(query).replace(/^(doi|vdv|cap)\s+/, "");
  if (q.length < 1) return -1;
  const exact = entries.findIndex((e) => fold(e.p1) === q || (e.p2 && fold(e.p2) === q) || fold(entryLabel(e)) === q);
  if (exact >= 0) return exact;
  return entries.findIndex((e) => fold(e.p1).includes(q) || (e.p2 && fold(e.p2).includes(q)) || fold(entryLabel(e)).includes(q));
}

const structuralEdit = (text: string) =>
  /doi cho|swap |doi ten|rename |chia\s+\d+\s*bang|\d+\s*[x×]\s*\d+/.test(fold(text));

/** Câu hỏi hoặc danh sách dán thì vẫn cần mô hình. Số liệu và lệnh sửa thì không. */
export function messageNeedsModel(text: string): boolean {
  if (looksLikeNameList(text)) return true;
  // "ít nhất N trận" do code tính (applySpokenEdit + factualAck), không cần mô hình.
  if (minMatchesAsked(text) != null) return false;
  const folded = fold(text);
  return /[?]/.test(text) || /the nao|bao nhieu|tai sao|lam sao|\bhow\b|\bwhat\b|\bwhy\b/.test(folded);
}

/**
 * Đổi chỗ / đổi tên / chia bảng trên đúng danh sách đang có.
 * Trả null khi câu không chứa lệnh hay số liệu.
 */
export function applySpokenEdit(draft: Draft, text: string): Draft | null {
  const teams = pendingDoublesHeadcount(draft) != null ? bareTeamCount(text) : null;
  if (teams != null) {
    return clarifyDoublesCount(lockAdvance({
      ...draft,
      player_count: teams,
      count_unit: "teams",
      headcount_pending: undefined,
    }));
  }
  const facts = readUserFacts(text);
  let next: Draft = { ...draft, ...(draft.entries ? { entries: draft.entries.map((e) => ({ ...e })) } : {}) };
  let touched = false;
  if (Object.keys(facts).length) {
    next = applyPatch(next, facts);
    touched = true;
  }
  // "Mỗi bảng một sân" / "each group its own court": gán lần lượt các sân đã
  // biết cho từng bảng. Chưa biết sân hoặc chưa biết số bảng thì thôi — model
  // hoặc câu hỏi sân của flow sẽ lo tiếp.
  if (!next.group_courts && /moi bang (mot|1) san|each group .*own court|one court per group/.test(fold(text))) {
    const g = next.group_count ?? 0;
    const cs = next.courts ?? [];
    if (g >= 2 && cs.length >= g) {
      next = { ...next, group_courts: cs.slice(0, g) };
      touched = true;
    }
  }
  // "mỗi đội ít nhất N trận": chọn cách chia đủ N (số bảng nói thẳng thì giữ).
  const min = minMatchesAsked(text);
  if (min != null && facts.group_count == null && entryCount(next) >= 2) {
    const o = splitForMinMatches(entryCount(next), min, next.group_count);
    if (o && o.groupCount !== next.group_count) next = applyPatch(next, { group_count: o.groupCount });
    touched = true;
  }
  const placeholders = placeholderEntries(text, next);
  if (placeholders) {
    next = {
      ...next,
      entries: placeholders,
      player_count: placeholders.length,
      roster_mode: "now",
      pairing_done: true,
    };
    touched = true;
  }
  const entries = next.entries ? next.entries.map((e) => ({ ...e })) : undefined;
  let rosterTouched = false;
  if (entries) {
    for (const m of text.matchAll(/(?:đổi chỗ|doi cho|swap)\s+(.+?)\s+(?:với|voi|và|va|and|with)\s+([^,\n]+)/gi)) {
      const i = findEntry(entries, m[1]);
      const j = findEntry(entries, m[2]);
      if (i >= 0 && j >= 0 && i !== j) {
        [entries[i], entries[j]] = [entries[j], entries[i]];
        rosterTouched = true;
      }
    }
    for (const m of text.matchAll(/(?:đổi tên|doi ten|rename)\s+(.+?)\s+(?:thành|thanh|to)\s+([^,\n]+)/gi)) {
      const i = findEntry(entries, m[1]);
      const name = m[2].trim().replace(/\s+/g, " ").slice(0, 60);
      if (i >= 0 && name) {
        const target = fold(m[1]);
        const e = entries[i];
        if (e.p2 && fold(e.p2).includes(target) && !fold(e.p1).includes(target)) entries[i] = { ...e, p2: name };
        else entries[i] = { ...e, p1: name };
        rosterTouched = true;
      }
    }
    if (rosterTouched) next = { ...next, entries, player_count: entries.length };
  }
  touched = touched || rosterTouched;
  if (!touched) return null;
  return clarifyDoublesCount(lockAdvance(next));
}

/** Danh sách mô hình bịa (không có trong câu, không phải lệnh sửa) thì bỏ. */
export function dropInventedRoster(patch: Record<string, unknown>, text: string, before: Entry[] | undefined): Record<string, unknown> {
  const p = { ...patch };
  const facts = readUserFacts(text);
  if (facts.advance_per_group && facts.group_count == null) delete p.group_count;
  if (typeof p.player_count === "number" && facts.player_count == null && !looksLikeNameList(text)) delete p.player_count;
  if (!Array.isArray(p.entries)) return p;
  const entries = p.entries as Entry[];
  if (looksLikeNameList(text)) return p;
  if (structuralEdit(text)) {
    delete p.entries;
    return p;
  }
  const known = new Set((before ?? []).map((e) => fold(entryLabel(e))));
  const folded = fold(text);
  const invented = entries.filter((e) => !known.has(fold(entryLabel(e))) && !folded.includes(fold(e.p1)));
  if (!(before?.length) && invented.length === entries.length) delete p.entries;
  return p;
}

/**
 * Chỗ xếp dùng khi tạo giải. Danh sách vừa dán theo tiêu đề bảng thì giữ đúng
 * bảng đó, kể cả khi trước đó đang chia số bảng khác (ca 04/12: dán 2 bảng
 * mà keepOrAssign vẫn chia đều theo 4 bảng cũ).
 */
export function assignmentsFor(d: Draft, prev: number[], prevGroups: number): number[] {
  const g = d.group_count ?? 0;
  const preset = g > 0 && (d.entries ?? []).some((e) => e.group != null && e.group >= 0 && e.group < g);
  if (preset) return previewAssignments(d);
  return keepOrAssign(prev, d.entries?.length ?? 0, prevGroups, g) ?? previewAssignments(d);
}

/** Giữ chỗ đã xếp khi chỉ đổi chỗ/đổi tên. Đổi số bảng thì chia lại theo thứ tự hiện tại, không xáo. */
export function keepOrAssign(prev: number[], count: number, prevGroups: number, nextGroups: number): number[] | null {
  if (!count || !nextGroups) return [];
  if (prev.length === count && prevGroups === nextGroups && prev.every((g) => g >= 0 && g < nextGroups)) return prev;
  if (prev.length === count && prevGroups > 0 && prevGroups !== nextGroups) {
    return Array.from({ length: count }, (_, i) => i % nextGroups);
  }
  return null;
}

export function playoffSummary(d: Draft, lang: "vi" | "en"): string | null {
  const g = d.group_count ?? 0;
  const vi = lang === "vi";
  if (g < 2) {
    if (g !== 1) return null;
    // Một bảng vẫn được đánh vòng loại trực tiếp: lấy 2 hoặc 4 đội đầu bảng,
    // cặp đấu theo hạt giống cao gặp thấp (1–4, 2–3 / chung kết 1–2).
    const adv = d.advance_per_group;
    const u = d.is_doubles === false ? (vi ? "người" : "players") : (vi ? "đội" : "teams");
    if (adv === 4) {
      return vi
        ? `Vòng loại trực tiếp: lấy 4 ${u} đầu bảng — Bán kết: ${u} 1 gặp ${u} 4, ${u} 2 gặp ${u} 3`
        : `Knockout: top 4 ${u} advance — Semifinals: seed 1 vs seed 4, seed 2 vs seed 3`;
    }
    if (adv === 2) {
      return vi
        ? `Vòng loại trực tiếp: lấy 2 ${u} đầu bảng — Chung kết: ${u} 1 gặp ${u} 2`
        : `Knockout: top 2 ${u} advance — Final: seed 1 vs seed 2`;
    }
    if (adv) {
      return vi
        ? `Vòng loại trực tiếp: lấy ${adv} ${u} đầu bảng`
        : `Knockout: top ${adv} ${u} advance`;
    }
    return vi ? "Một bảng vòng tròn" : "One round-robin group";
  }
  const adv = d.advance_per_group;
  if (adv) {
    const n = adv * g;
    return vi
      ? `Vòng loại trực tiếp: đúng ${adv} mỗi bảng (${n}), không lấy thêm hạng 3`
      : `Playoff: exactly ${adv} from each group (${n}), no extra 3rd places`;
  }
  const plan = draftSeriesPlan(d);
  if (!plan) return vi ? "Vòng loại trực tiếp: nhất và nhì mỗi bảng" : "Playoff: 1st and 2nd from each group";
  const u = d.is_doubles === false ? (vi ? "người" : "players") : (vi ? "đội" : "teams");
  return plan.map((sl, i) => seriesLine(seriesName(d.series_style ?? "series", i, lang), sl, lang, u)).join(" · ");
}

/** Nhắc lại thể thức, số đội, số bảng và vòng loại — khi người dùng nói làm lại / sửa lại. */
export function configRecap(d: Draft, lang: "vi" | "en"): string {
  const vi = lang === "vi";
  const n = entryCount(d);
  const singles = d.is_doubles === false;
  const format = d.is_doubles == null
    ? (vi ? "chưa chọn đơn hay đôi" : "singles or doubles not set")
    : singles ? (vi ? "đánh đơn" : "singles") : (vi ? "đánh đôi" : "doubles");
  const u = singles ? (vi ? "người" : n === 1 ? "player" : "players") : (vi ? "đội" : n === 1 ? "team" : "teams");
  const teams = n ? `${n} ${u}` : (vi ? "chưa có danh sách" : "no roster yet");
  const groups = d.group_count
    ? (vi ? `${d.group_count} bảng` : `${d.group_count} group${d.group_count === 1 ? "" : "s"}`)
    : (vi ? "chưa chia bảng" : "groups not set");
  const ko = playoffSummary(d, lang) ?? (vi ? "chưa chọn vòng loại" : "knockout not set");
  return vi
    ? `Hiện tại: ${format}, ${teams}, ${groups}. ${ko}. Bạn muốn sửa phần nào?`
    : `Current setup: ${format}, ${teams}, ${groups}. ${ko}. What should I change?`;
}

/** Tóm tắt ghi vào quick_table_chat_log.action khi tạo giải từ chat. Không kèm tên đội. */
export function chatCreateLog(d: Draft, table: { id: string; share_id: string }, lang: "vi" | "en", rosterOk = true) {
  return {
    lang,
    summary: {
      type: "create_tournament" as const,
      format: "round_robin" as const,
      is_doubles: d.is_doubles !== false,
      team_count: entryCount(d),
      group_count: d.group_count ?? null,
      group_sizes: groupSizes(d),
      preset_groups: (d.entries ?? []).some((e) => e.group != null),
      advance_per_group: d.advance_per_group ?? null,
      series: d.series ?? null,
      knockout: playoffSummary(d, lang),
      roster_ok: rosterOk,
      table_id: table.id,
      share_id: table.share_id,
    },
  };
}

const UNCHANGED_VI = "Bản nháp chưa đổi.";
const UNCHANGED_EN = "The draft did not change.";

/** Câu trả lời chỉ nói điều bản nháp thực sự đổi. */
export function factualAck(before: Draft, after: Draft, lang: "vi" | "en", request = ""): string {
  if (request && wantsRedo(request)) return configRecap(before, lang);
  const vi = lang === "vi";
  const u = after.is_doubles === false || needsPairing(after) ? (vi ? "người" : "players") : (vi ? "đội" : "teams");
  const bits: string[] = [];
  const fmtNote = request ? unsupportedFormatNote(request, lang) : null;
  if (fmtNote) bits.push(fmtNote);
  const asked = request ? readUserFacts(request) : {};
  const knownField = entryCount(after) >= 2;
  const askedGroupsOk = !!asked.group_count && knownField && !!findGroupOption(entryCount(after), asked.group_count);
  const rrSingle = !!request && wantsSingleGroupRoundRobin(request);
  const min = request ? minMatchesAsked(request) : null;
  const minLine = min != null ? minMatchesLine(after, min, lang) : null;
  if (minLine) {
    bits.push(minLine);
  } else if (asked.group_count && knownField && !askedGroupsOk) {
    bits.push(vi
      ? `Không chia được ${asked.group_count} bảng (mỗi bảng 3–8 ${u}).`
      : `Can't make ${asked.group_count} groups (3–8 ${u} each).`);
  } else if (rrSingle && after.group_count === 1 && knownField && findGroupOption(entryCount(after), 1)) {
    // Đòi thể thức thì câu trả lời phải gọi tên thể thức + hệ quả, không đáp cụt số bảng.
    bits.push(vi
      ? `Đã chia 1 bảng đấu vòng tròn: các ${u} gặp nhau vòng tròn, xếp hạng theo điểm`
      : `Split into 1 round-robin group: every ${u} plays each other, ranked by points`);
  } else if (after.group_count && after.group_count !== before.group_count && findGroupOption(entryCount(after), after.group_count)) {
    bits.push(vi ? `Đã chia ${after.group_count} bảng.` : `Split into ${after.group_count} groups.`);
    // Nguyên tắc chung: luôn gọi tên thể thức đã chọn — 1 bảng là vòng tròn, không loại trực tiếp.
    if (after.group_count === 1) {
      const ps = playoffSummary(after, lang);
      if (ps) bits.push(ps);
    }
  }
  if (after.name && after.name !== before.name) bits.push(vi ? `Tên giải: ${after.name}.` : `Name: ${after.name}.`);
  if (after.advance_per_group && after.advance_per_group !== before.advance_per_group) {
    const ps = playoffSummary(after, lang) ?? "";
    // Bit chia bảng đã gọi tên thể thức thì không lặp lại câu thể thức thuần;
    // câu cặp đấu vòng loại là nội dung khác, vẫn phải nêu.
    const plainFormatLine = ps === (vi ? "Một bảng vòng tròn" : "One round-robin group");
    if (ps && !(plainFormatLine && bits.join(" ").includes(vi ? "vòng tròn" : "round-robin"))) bits.push(ps);
  }
  const prev = before.entries ?? [];
  const next = after.entries ?? [];
  const added = next.filter((e) => !prev.some((p) => fold(entryLabel(p)) === fold(entryLabel(e))));
  const listed = looksLikeNameList(request) || (added.length > 0 && added.every((e) => fold(request).includes(fold(e.p1))));
  const samples = /ten mau|ten cap mau|dung mau|chua co ten|sample name/.test(fold(request));
  // Dán lại đúng danh sách đã có: idempotent — không cộng trùng, không lặp câu
  // "đã nhận", mà đáp bằng trạng thái hiện tại (ca log 50–52 ngày 24/10).
  const dupList = prev.length >= 2 && next.length === prev.length && added.length === 0
    && looksLikeNameList(request) && prev.every((e) => fold(request).includes(fold(e.p1)));
  if (dupList) {
    bits.push(vi
      ? `Danh sách giống hệt danh sách đã nhận — ${prev.length} ${u} đã có, không cộng trùng`
      : `That's the same list as before — ${prev.length} ${u} already in, nothing was added twice`);
  }
  if (added.length && samples) {
    const shown = added.slice(0, 6).map(entryLabel).join(", ");
    const more = added.length > 6 ? (vi ? ` và ${added.length - 6} nữa` : ` and ${added.length - 6} more`) : "";
    bits.push(vi ? `Đã tạo ${added.length} tên mẫu: ${shown}${more}.` : `Added ${added.length} placeholder names: ${shown}${more}.`);
  } else if (added.length && listed) {
    const shown = added.slice(0, 6).map(entryLabel).join(", ");
    const more = added.length > 6 ? (vi ? ` và ${added.length - 6} nữa` : ` and ${added.length - 6} more`) : "";
    // Có thể thức chưa hỗ trợ thì không nói "đã nhận" như thể đã làm theo lộ trình đó.
    if (fmtNote) bits.push(vi ? `Giữ ${added.length} ${u} trong nháp: ${shown}${more}.` : `Kept ${added.length} ${u} in the draft: ${shown}${more}.`);
    else bits.push(vi ? `Đã nhận ${added.length} ${u}: ${shown}${more}.` : `Got ${added.length} ${u}: ${shown}${more}.`);
  } else if (!next.length && after.player_count && after.player_count !== before.player_count && !pendingDoublesHeadcount(after)) {
    bits.push(`${after.player_count} ${u}.`);
  }
  const askedPeople = pendingDoublesHeadcount(after);
  if (askedPeople && askedPeople !== pendingDoublesHeadcount(before)) bits.push(headcountAsk(askedPeople, lang));
  if (prev.length && next.length === prev.length) {
    const moved: string[] = [];
    for (let i = 0; i < next.length; i++) {
      if (entryLabel(prev[i]) !== entryLabel(next[i]) && prev.some((e) => entryLabel(e) === entryLabel(next[i]))) {
        moved.push(entryLabel(next[i]));
      }
    }
    const renamed = next.filter((e, i) => prev[i] && fold(entryLabel(prev[i])) !== fold(entryLabel(e)) && !prev.some((p) => fold(entryLabel(p)) === fold(entryLabel(e))));
    if (moved.length >= 2 && renamed.length === 0) {
      bits.push(vi ? `Đã đổi chỗ ${moved.slice(0, 2).join(" và ")}.` : `Swapped ${moved.slice(0, 2).join(" and ")}.`);
    }
    for (const e of renamed) {
      bits.push(vi ? `Đã đổi tên thành ${entryLabel(e)}.` : `Renamed to ${entryLabel(e)}.`);
    }
  }
  if (after.courts?.join() !== before.courts?.join() && after.courts?.length) {
    bits.push(vi ? `${after.courts.length} sân, đánh song song.` : `${after.courts.length} courts, playing at the same time.`);
  }
  if ((after.group_courts ?? []).join() !== (before.group_courts ?? []).join()) {
    const line = groupCourtsLine(after, lang);
    if (line) bits.push(line);
  }
  if (after.start_time && after.start_time !== before.start_time) bits.push(after.start_time);
  // Đòi kiểm chứng thì phải trả lời bằng trạng thái thật, kể cả khi nháp không đổi.
  if (request && wantsStateCheck(request)) {
    const state = drawStateSummary(after, lang);
    if (state && !bits.includes(state)) bits.push(state);
  }
  const sentences = bits
    .map((s) => s.trim().replace(/^[.\s]+|[.\s]+$/g, ""))
    .filter(Boolean);
  return sentences.length ? `${sentences.join(". ")}.` : (vi ? UNCHANGED_VI : UNCHANGED_EN);
}

const stripClaims = (reply: string) =>
  reply
    .replace(/(?:đã|da)\s+(?:nhận|nhan|chia|đổi|doi|xếp|xep|ghép|ghep|cập nhật|cap nhat)\s+[^.!\n]*/gi, "")
    .replace(/\b(?:i(?:'ve| have)?\s+)?(?:added|received|split|renamed|updated|entered|registered|moved|swapped)\b[^.!?\n]*/gi, "")
    .replace(/\s+/g, " ")
    .trim();

export function replyFromDraft(before: Draft, after: Draft, llmReply: string, lang: "vi" | "en", request = ""): string {
  const fact = factualAck(before, after, lang, request);
  // Câu "đã nhận N người, mình sẽ hỏi cách ghép cặp" của model nuốt mất câu hỏi người-hay-đội.
  if (pendingDoublesHeadcount(after)) return fact;
  const unchanged = fact === (lang === "vi" ? UNCHANGED_VI : UNCHANGED_EN);
  const cleaned = stripClaims(llmReply).replace(/^[.\s]+|[.\s]+$/g, "").trim();
  if (unchanged) return cleaned || fact;
  if (request && messageNeedsModel(request) && cleaned) return `${fact} ${cleaned}`;
  return fact;
}
