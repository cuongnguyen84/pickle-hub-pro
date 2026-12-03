/**
 * /rankings/dupr (+/vi twin) - DUPR world rankings landing page.
 *
 * Static snapshot of DUPR's public leaderboards (Open scope, top 25 per
 * format) from src/content/dupr-rankings.ts, read 2026-11-30. Deliberately
 * separate from /rankings, which is the live-RPC Vietnam board. SSR twin:
 * functions/_lib/render/dupr-rankings.ts - title/description strings must
 * stay byte-identical to the SSR strings (see the rankings byte-budget
 * test). Language switch is wired explicitly via alternatePaths.
 */

import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { TheLineLayout } from "@/components/layout/TheLineLayout";
import { RankingsTabs } from "@/components/rankings/RankingsTabs";
import { useI18n } from "@/i18n";
import {
  DUPR_FORMATS,
  DUPR_LAST_UPDATED,
  DUPR_RANKINGS,
  getAvailableFormats,
} from "@/content/dupr-rankings";

const DUPR_SOURCE_URL = "https://www.dupr.com/rankings";
import {
  playerProfilePath,
  playerProfileSlugForName,
} from "@/lib/player-link";

export default function DuprRankings() {
  const { language } = useI18n();
  const vi = language === "vi";

  const date = useMemo(() => {
    const snapshotDate = new Date(`${DUPR_LAST_UPDATED}T00:00:00Z`);
    return new Intl.DateTimeFormat(vi ? "vi-VN" : "en-GB", {
      day: vi ? "2-digit" : "numeric",
      month: vi ? "2-digit" : "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(snapshotDate);
  }, [vi]);

  const boards = useMemo(
    () =>
      getAvailableFormats("open").map((formatKey) => {
        const key = formatKey as keyof typeof DUPR_RANKINGS.open;
        const format = DUPR_FORMATS.find((entry) => entry.key === key)!;
        return { format, rows: DUPR_RANKINGS.open[key] };
      }),
    [],
  );

  const title = vi
    ? "Bảng xếp hạng DUPR: đơn và đôi"
    : "DUPR Rankings: Top Singles & Doubles Ratings";
  const description = vi
    ? "Bảng xếp hạng DUPR: các tay vợt có rating cao nhất thế giới ở đơn và đôi, nam và nữ, đọc từ bảng công khai của DUPR."
    : "DUPR rankings for the top-rated pickleball players in the world: singles and doubles ratings for men and women, read from the public DUPR boards.";

  return (
    <TheLineLayout
      title={title}
      description={description}
      active="rankings"
      alternatePaths={{
        en: "/rankings/dupr",
        vi: "/vi/rankings/dupr",
      }}
    >
      <main>
        <section style={{ padding: "40px 0 28px" }}>
          <div
            className="tl-mono"
            style={{
              color: "var(--tl-green)",
              fontSize: 12,
              marginBottom: 14,
            }}
          >
            {vi
              ? "DUPR - Hệ thống rating pickleball toàn cầu"
              : "DUPR - Dynamic Universal Pickleball Rating"}
          </div>

          <h1
            style={{
              color: "var(--tl-fg)",
              fontFamily: "Archivo, sans-serif",
              fontSize: "clamp(40px, 7vw, 76px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              margin: "0 0 18px",
            }}
          >
            {vi ? "Bảng xếp hạng DUPR" : "DUPR Rankings"}
          </h1>

          <p
            style={{
              color: "var(--tl-fg-2)",
              fontSize: 18,
              lineHeight: 1.6,
              margin: "0 0 20px",
              maxWidth: 780,
            }}
          >
            {vi
              ? "Các rating DUPR cao nhất của pickleball thế giới hiện nay: top 25 nam và nữ ở nội dung đơn và đôi, đọc từ bảng xếp hạng công khai của DUPR."
              : "The highest DUPR ratings in world pickleball right now: the top 25 men and women in singles and doubles, read from DUPR's public leaderboards."}
          </p>

          <div
            className="tl-mono"
            style={{
              alignItems: "center",
              color: "var(--tl-fg-2)",
              display: "flex",
              flexWrap: "wrap",
              fontSize: 12,
              gap: 10,
              marginBottom: 12,
            }}
          >
            <span
              style={{
                border: "1px solid var(--tl-line)",
                padding: "7px 10px",
              }}
            >
              {vi ? `Số liệu ngày ${date}` : `Snapshot ${date}`}
            </span>
            <a
              href={DUPR_SOURCE_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                border: "1px solid var(--tl-line)",
                color: "inherit",
                padding: "7px 10px",
                textDecoration: "none",
              }}
            >
              {vi
                ? "Bảng xếp hạng DUPR chính thức"
                : "Official DUPR leaderboards"}
            </a>
          </div>

          <p
            style={{
              color: "var(--tl-fg-2)",
              fontSize: 13,
              lineHeight: 1.6,
              margin: 0,
              maxWidth: 820,
            }}
          >
            {vi
              ? "Rating thay đổi sau mỗi trận được ghi nhận. Trang này là bản chụp có ghi ngày của các bảng công khai - bảng DUPR Việt Nam trực tiếp xem tại trang xếp hạng chính."
              : "Ratings move after every recorded match. This page is a dated snapshot of the public boards - for the live Vietnam DUPR board, see the main rankings page."}
          </p>
        </section>

        <RankingsTabs active="dupr-world" language={language} />

        <section
          aria-label={vi ? "Bảng xếp hạng DUPR Open" : "DUPR Open rankings"}
          style={{
            display: "grid",
            gap: 28,
            padding: "28px 0",
          }}
        >
          {boards.map(({ format, rows }) => (
            <section className="tl-panel" key={format.key}>
              <div
                className="tl-panel-head"
                style={{
                  alignItems: "center",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <h2 style={{ color: "var(--tl-fg)", margin: 0 }}>
                  {vi ? format.labelVi : format.labelEn}
                </h2>
                <span
                  className="tl-mono"
                  style={{
                    color: "var(--tl-fg-2)",
                    fontSize: 12,
                    whiteSpace: "nowrap",
                  }}
                >
                  {vi ? "Top 25 - Open" : "Top 25 - Open"}
                </span>
              </div>

              <div style={{ overflowX: "auto" }}>
                <table
                  className="tl-rank-table"
                  style={{ width: "100%" }}
                >
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">{vi ? "Vận động viên" : "Player"}</th>
                      <th scope="col">{vi ? "Tuổi" : "Age"}</th>
                      <th scope="col">DUPR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((player) => {
                      const profile = playerProfileSlugForName(player.name);
                      const effectiveLang =
                        vi && profile && !profile.hasVi ? "en" : language;

                      return (
                        <tr key={`${player.rank}-${player.name}`}>
                          <td className="tl-rank-num">{player.rank}</td>
                          <td className="tl-rank-name">
                            {profile ? (
                              <Link
                                to={playerProfilePath(
                                  profile.slug,
                                  effectiveLang,
                                )}
                                style={{
                                  color: "inherit",
                                  textDecoration: "none",
                                }}
                              >
                                {player.name}
                              </Link>
                            ) : (
                              player.name
                            )}
                          </td>
                          <td className="tl-rank-club">
                            {player.age === null ? "-" : player.age}
                          </td>
                          <td className="tl-rank-pts">
                            {player.rating === null ? "-" : player.rating.toFixed(3)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </section>

        <DuprExplainerPanel vi={vi} />

        <div
          className="tl-mono"
          style={{
            borderTop: "1px solid var(--tl-line)",
            color: "var(--tl-fg-2)",
            fontSize: 11,
            lineHeight: 1.7,
            marginTop: 28,
            padding: "18px 0 32px",
          }}
        >
          {vi ? (
            <>
              Nguồn: bảng xếp hạng công khai của DUPR (
              <a
                href={DUPR_SOURCE_URL}
                target="_blank"
                rel="noreferrer"
                style={{ color: "inherit" }}
              >
                dupr.com
              </a>
              ), đọc ngày {date}. ThePickleHub trích top 25 mỗi bảng làm tư liệu
              tham khảo. ThePickleHub không phải kênh chính thức hay đối tác của
              DUPR.
              <br />
              <Link to="/vi/rankings" style={{ color: "inherit" }}>
                Bảng xếp hạng DUPR Việt Nam
              </Link>
              {" · "}
              <Link to="/vi/rankings/ppa-tour" style={{ color: "inherit" }}>
                Bảng xếp hạng PPA Tour
              </Link>
              {" · "}
              <Link to="/vi/van-dong-vien" style={{ color: "inherit" }}>
                Hồ sơ vận động viên
              </Link>
            </>
          ) : (
            <>
              Source: DUPR public leaderboards (
              <a
                href={DUPR_SOURCE_URL}
                target="_blank"
                rel="noreferrer"
                style={{ color: "inherit" }}
              >
                dupr.com
              </a>
              ), read on {date}. ThePickleHub excerpts the top 25 per board for
              reference. ThePickleHub is not an official DUPR channel or
              partner.
              <br />
              <Link to="/rankings" style={{ color: "inherit" }}>
                Vietnam DUPR rankings
              </Link>
              {" · "}
              <Link to="/rankings/ppa-tour" style={{ color: "inherit" }}>
                PPA Tour rankings
              </Link>
              {" · "}
              <Link to="/players" style={{ color: "inherit" }}>
                Player profiles
              </Link>
            </>
          )}
        </div>
      </main>
    </TheLineLayout>
  );
}

function DuprExplainerPanel({ vi }: { vi: boolean }) {
  return (
    <div className="tl-panel" style={{ marginBottom: 32 }}>
      <div className="tl-panel-head">
        <h3>
          {vi ? "Cách hoạt động của rating DUPR" : "How DUPR ratings work"}
        </h3>
      </div>

      <div
        style={{
          display: "grid",
          gap: 24,
          padding: "20px 24px",
          fontSize: 15,
          lineHeight: 1.6,
          color: "var(--tl-fg-2)",
        }}
      >
        <div>
          <h4
            style={{
              margin: "0 0 8px",
              fontFamily: "Geist Mono",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            {vi ? "Rating DUPR là gì?" : "What is a DUPR rating?"}
          </h4>
          <p style={{ margin: 0 }}>
            {vi
              ? "DUPR (Dynamic Universal Pickleball Rating) là hệ thống rating toàn cầu cho người chơi pickleball ở mọi trình độ, từ người mới chơi đến các tay vợt chuyên nghiệp hàng đầu. Mỗi người chơi có hai rating, một cho nội dung đơn và một cho nội dung đôi, trên thang điểm từ 2.000 đến 8.000. Rating được tính từ kết quả các trận đấu được các giải đấu, câu lạc bộ và chính người chơi gửi về DUPR, vì vậy cùng một thang điểm có thể so sánh một người chơi câu lạc bộ tại Việt Nam với một tay vợt chuyên nghiệp tại Mỹ."
              : "DUPR (Dynamic Universal Pickleball Rating) is a global rating system for pickleball players of every level, from first-time players to the top professionals. Each player has two ratings, one for singles and one for doubles, on a scale from 2.000 to 8.000. Ratings are calculated from match results reported to DUPR by tournaments, clubs and the players themselves, so the same scale can compare a club player in Vietnam with a touring pro in the United States."}
          </p>
        </div>

        <div>
          <h4
            style={{
              margin: "0 0 8px",
              fontFamily: "Geist Mono",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            {vi
              ? "Rating DUPR được tính như thế nào?"
              : "How are DUPR ratings calculated?"}
          </h4>
          <p style={{ margin: 0 }}>
            {vi
              ? "DUPR cân nhắc đối thủ là ai, tỷ số trận đấu và mức độ gần đây của trận. Thắng một đối thủ có rating cao hơn sẽ giúp rating tăng nhiều hơn so với thắng đối thủ có rating thấp hơn, và một trận thua sát nút trước đối thủ mạnh hơn có thể khiến rating giảm ít hơn một trận thua đậm. Hệ thống cập nhật khi có kết quả mới, vì vậy các bảng trên trang này được dựng lại từ bảng xếp hạng công khai của DUPR mỗi tuần thay vì được xem là bảng xếp hạng cố định."
              : "DUPR weighs who you played, the score, and how recent the match is. Beating a higher-rated opponent moves a rating more than beating a lower-rated one, and a close loss to a stronger player can cost less than a heavy one. The system updates as new results come in, which is why the tables on this page are rebuilt from DUPR's public leaderboards every week rather than treated as fixed standings."}
          </p>
        </div>

        <div>
          <h4
            style={{
              margin: "0 0 8px",
              fontFamily: "Geist Mono",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            {vi
              ? "Rating DUPR và điểm PPA Tour khác nhau như thế nào?"
              : "DUPR ratings vs PPA Tour points: what is the difference?"}
          </h4>
          <p style={{ margin: 0 }}>
            {vi
              ? "Hai hệ thống đo hai điều khác nhau. Bảng xếp hạng PPA Tour là cuộc đua điểm: các tay vợt chuyên nghiệp kiếm điểm xếp hạng từ thành tích tại các giải PPA Tour trong 52 tuần gần nhất, và điểm số quyết định quyền tham dự cùng vị trí hạt giống. Rating DUPR là ước lượng sức mạnh thi đấu được xây dựng từ kết quả các trận đấu ở mọi cấp độ, và đi theo người chơi ở khắp mọi nơi. Rating DUPR và thứ hạng PPA của một tay vợt chuyên nghiệp thường biến động cùng chiều, nhưng chúng không phải là cùng một con số và không quy đổi được cho nhau."
              : "The two systems measure different things. PPA Tour rankings are a points race: professionals earn ranking points from their finishes at PPA Tour events over a rolling 52 weeks, and the points decide entry and seeding. A DUPR rating is an estimate of playing strength built from match results at any level, and it follows the player everywhere. A pro's DUPR rating and PPA ranking usually move together, but they are not the same number and neither converts into the other."}
          </p>
        </div>
      </div>
    </div>
  );
}
