import Foundation

/// A player inside a match's `participants` JSONB array.
struct FeedParticipant: Decodable, Identifiable, Equatable {
    let playerID: String
    let team: String          // "a" | "b"
    let position: Int?
    let username: String?
    let displayName: String?
    let avatarURL: String?
    let isGhost: Bool?
    let duprDoubles: Double?

    var id: String { playerID }

    var resolvedName: String {
        displayName?.nonEmpty ?? username?.nonEmpty ?? String(localized: "Người chơi ẩn")
    }

    enum CodingKeys: String, CodingKey {
        case playerID = "player_id"
        case team
        case position
        case username
        case displayName = "display_name"
        case avatarURL = "avatar_url"
        case isGhost = "is_ghost"
        case duprDoubles = "dupr_doubles"
    }
}

/// Raw row returned by the `get_feed_timeline` RPC — a discriminated union
/// across match / blog / video, keyed by `item_type`. Columns not relevant to
/// a given type come back NULL, hence the wide optionality.
struct FeedRow: Decodable {
    let itemType: String
    let itemID: UUID
    let publishedAt: String
    let rankedAt: String?
    let score: Double

    // match
    let slug: String?
    let format: String?
    let matchType: String?
    let verificationStatus: String?
    let venueName: String?
    let teamAScore: [Int]?
    let teamBScore: [Int]?
    let winningTeam: String?
    let participants: [FeedParticipant]?
    let kudosCount: Int?
    let commentCount: Int?
    let sourceProvider: String?
    let tournamentName: String?
    let tournamentEvent: String?
    let roundName: String?
    let notes: String?

    // blog / video
    let title: String?
    let excerpt: String?
    let coverImageURL: String?
    let category: String?
    let durationSeconds: Int?

    enum CodingKeys: String, CodingKey {
        case itemType = "item_type"
        case itemID = "item_id"
        case publishedAt = "published_at"
        case rankedAt = "ranked_at"
        case score
        case slug
        case format
        case matchType = "match_type"
        case verificationStatus = "verification_status"
        case venueName = "venue_name"
        case teamAScore = "team_a_score"
        case teamBScore = "team_b_score"
        case winningTeam = "winning_team"
        case participants
        case kudosCount = "kudos_count"
        case commentCount = "comment_count"
        case sourceProvider = "source_provider"
        case tournamentName = "tournament_name"
        case tournamentEvent = "tournament_event"
        case roundName = "round_name"
        case notes
        case title
        case excerpt
        case coverImageURL = "cover_image_url"
        case category
        case durationSeconds = "duration_seconds"
    }
}

// MARK: - View models (one per discriminated kind)

struct FeedMatch: Equatable {
    let slug: String?
    let format: String
    let matchType: String
    let verificationStatus: String
    let venueName: String?
    let teamAScore: [Int]
    let teamBScore: [Int]
    let winningTeam: String
    let participants: [FeedParticipant]
    let kudosCount: Int
    let commentCount: Int
    let sourceProvider: String
    let tournamentName: String?
    let tournamentEvent: String?
    let roundName: String?
    let notes: String?

    var isTournament: Bool { sourceProvider != "community" }

    /// Decodes the MLP team-matchup payload carried in `notes` (JSON). Returns
    /// nil for non-MLP matches — those have constant per-game lineups (= the
    /// team participants), so the generic score breakdown applies instead.
    /// Mirrors `parseNotes()` in web `FeedMlpMatchCard.tsx`.
    var mlpNotes: MlpMatchupNotes? {
        guard let notes, let data = notes.data(using: .utf8),
              let parsed = try? JSONDecoder().decode(MlpMatchupNotes.self, from: data),
              parsed.format == "mlp_team_matchup" else { return nil }
        return parsed
    }
}

/// MLP matchup payload encoded in `matches.notes`. Each "Ván" (game) is played
/// by a DIFFERENT pairing (WD / MD / MXD1 / MXD2 / DB), so the lineups live here
/// rather than in the flat `participants` array. Schema mirrors the web
/// `MlpMatchupNotes` interface.
struct MlpMatchupNotes: Decodable, Equatable {
    let format: String
    let teamA: Team
    let teamB: Team
    let games: [Game]

    struct Team: Decodable, Equatable {
        let name: String
        let logo: String?
        let matchupWins: Int

        enum CodingKeys: String, CodingKey {
            case name, logo
            case matchupWins = "matchup_wins"
        }
    }

    struct Game: Decodable, Equatable {
        let label: String
        let scoreA: Int
        let scoreB: Int
        let playersA: [String]
        let playersB: [String]
        let winner: String?    // "a" | "b" | null

        enum CodingKeys: String, CodingKey {
            case label, winner
            case scoreA = "score_a"
            case scoreB = "score_b"
            case playersA = "players_a"
            case playersB = "players_b"
        }
    }

    enum CodingKeys: String, CodingKey {
        case format, games
        case teamA = "team_a"
        case teamB = "team_b"
    }
}

struct FeedBlog: Equatable {
    let slug: String
    let title: String
    let excerpt: String?
    let coverImageURL: String?
    let category: String?
    /// Canonical EN slug for the engagement key (web #1140): the VI
    /// overlay stamps `alternate_en_slug` here so a VI card and its EN
    /// twin share ONE comment thread. Nil for RPC rows (the timeline
    /// carries no canonical), where the slug map in `BlogTargetId`
    /// applies instead.
    let canonicalSlug: String?
}

/// A `vi_blog_posts` row for the feed blog overlay (web
/// `useFeedBlogs`, PR #1126).
struct ViBlogRow: Decodable {
    let id: UUID
    let slug: String
    let alternateEnSlug: String?
    let title: String
    let excerpt: String?
    let coverImageURL: String?
    let category: String?
    let publishedAt: String?

    enum CodingKeys: String, CodingKey {
        case id, slug, title, excerpt, category
        case alternateEnSlug = "alternate_en_slug"
        case coverImageURL = "cover_image_url"
        case publishedAt = "published_at"
    }
}

struct FeedVideo: Equatable {
    let videoID: UUID
    let title: String
    let description: String?
    let thumbnailURL: String?
    let durationSeconds: Int?
    let isShort: Bool
}

struct FeedNews: Equatable {
    let slug: String
    let title: String
    let summary: String
    let imageURL: String?
    let source: String?
    // Kept optional for backward-compatible decoding of cached rows. New API
    // queries intentionally omit the internal origin URL.
    let sourceURL: String?
    let language: String     // "vi" | "en"
    let aiTranslated: Bool
}

/// Full published news row used by the native reader. Some legacy items are
/// briefs and intentionally have no `content_html`; the reader falls back to
/// their editorial summary.
struct NewsArticleDetail: Decodable, Equatable {
    let title: String
    let summary: String
    let source: String?
    let imageURL: String?
    let category: String?
    let contentHTML: String?
    let publishedAt: String
    let aiTranslated: Bool

    enum CodingKeys: String, CodingKey {
        case title, summary, source, category
        case imageURL = "image_url"
        case contentHTML = "content_html"
        case publishedAt = "published_at"
        case aiTranslated = "ai_translated"
    }
}

/// A `news_items` row. News is not part of `get_feed_timeline`; it is queried
/// separately and merged into the stream by score, mirroring the web Trending
/// feed (`src/hooks/social/useFeedNews.ts`).
struct FeedNewsRow: Decodable {
    let id: UUID
    let title: String
    let summary: String
    let source: String?
    let sourceURL: String?
    let imageURL: String?
    let language: String
    let slug: String?
    let publishedAt: String
    let aiTranslated: Bool

    enum CodingKeys: String, CodingKey {
        case id, title, summary, source, language, slug
        case sourceURL = "source_url"
        case imageURL = "image_url"
        case publishedAt = "published_at"
        case aiTranslated = "ai_translated"
    }
}

/// Admin-curated Instagram reel (feed_embeds). The card opens the reel on
/// instagram.com / in the IG app — nothing re-hosted (copyright/ToS safe).
struct FeedEmbed: Equatable {
    let url: URL
    let caption: String?
    let authorName: String?
    /// IG CDN poster frame; refreshed hourly by feed-embeds-sync because the
    /// CDN URLs carry expiring signatures.
    let thumbnailURL: URL?
}

struct FeedEmbedRow: Decodable {
    let id: UUID
    let url: String
    let caption: String?
    let authorName: String?
    let thumbnailURL: String?
    let publishedAt: String

    enum CodingKeys: String, CodingKey {
        case id, url, caption
        case authorName = "author_name"
        case thumbnailURL = "thumbnail_url"
        case publishedAt = "published_at"
    }
}

/// Live platform activity ("happenings"): live streams, open-registration
/// tournaments, upcoming social events. Built in the repository from three
/// small queries — mirrors web `useFeedHappenings.ts`.
struct FeedHappening: Equatable {
    enum Kind: Equatable { case live, tournament, event }
    let kind: Kind
    let title: String
    let meta: String
    let url: URL
}

/// System-generated card (feed_highlights, written by the feed-generate cron):
/// player milestones, weekly DUPR movers, pro tour digests, AI recaps.
struct FeedHighlight: Equatable {
    let kind: String          // milestone | leaderboard | protour | recap
    let title: String
    let body: String?
    let url: URL?

    var badge: String {
        switch kind {
        case "milestone":   return String(localized: "Cột mốc")
        case "leaderboard": return String(localized: "BXH tuần")
        case "protour":     return "Pro tour"
        case "recap":       return String(localized: "Tuần qua")
        default:            return "Tin"
        }
    }
}

struct FeedHighlightRow: Decodable {
    let id: UUID
    let kind: String
    let titleVi: String
    let bodyVi: String?
    let href: String?
    let publishedAt: String

    enum CodingKeys: String, CodingKey {
        case id, kind, href
        case titleVi = "title_vi"
        case bodyVi = "body_vi"
        case publishedAt = "published_at"
    }
}

/// Closed topic list for community photo posts — mirrors the web
/// `SOCIAL_POST_TOPICS` in `src/hooks/social/useSocialPosts.ts`. The raw
/// value is what `social_posts.topic` stores; the label is the VI register
/// the native feed uses everywhere (see FeedFormat).
enum SocialPostTopic: String, CaseIterable, Equatable {
    case findPartners = "tim-ban-danh"
    case technique = "hoi-ky-thuat"
    case paddleShowcase = "khoe-vot"
    case results = "ket-qua"
    case openPlay = "open-play"

    var label: String {
        switch self {
        case .findPartners: return "Tìm bạn đánh"
        case .technique: return "Hỏi kỹ thuật"
        case .paddleShowcase: return "Khoe vợt"
        case .results: return "Kết quả"
        case .openPlay: return "Open play"
        }
    }
}

/// A community photo post (`social_posts`, kind = 'post') as merged into
/// the native feed — the twin of the web `FeedSocialPostItem`.
struct FeedSocialPost: Equatable {
    let authorID: UUID
    let authorName: String
    /// Author username for the public-profile link on the author row
    /// (PlayerProfileView is username-keyed). Nil when the author has
    /// no username yet - the row then renders without a link.
    let authorUsername: String?
    /// Author avatar + verified flag (web #1128): resolved in the same
    /// batched profiles query as the display name.
    let authorAvatarURL: URL?
    let authorVerified: Bool
    let body: String?
    let imageURL: URL
    let topic: String?
    let status: String

    var isPending: Bool { status == "pending" }
    var topicLabel: String? { topic.flatMap(SocialPostTopic.init(rawValue:))?.label }
}

/// A `social_posts` row. Community posts are not part of
/// `get_feed_timeline`; the repository queries the table directly and the
/// view model merges the rows as an overlay, mirroring the web
/// `useSocialPosts` hook (kind = 'post', last 30 days, newest first).
struct FeedSocialPostRow: Decodable {
    let id: UUID
    let authorID: UUID
    let body: String?
    let imageURL: String
    let topic: String?
    let status: String
    let createdAt: String

    enum CodingKeys: String, CodingKey {
        case id, body, topic, status
        case authorID = "author_id"
        case imageURL = "image_url"
        case createdAt = "created_at"
    }
}

/// Keyset pagination cursor `(score DESC, item_id DESC)`.
struct FeedCursor: Equatable {
    let score: Double
    let itemID: UUID
}

/// Normalized, render-ready feed entry.
struct FeedItem: Identifiable, Equatable {
    let id: UUID
    let publishedAt: Date?
    let rankedAt: Date?
    let score: Double
    let kind: Kind

    enum Kind: Equatable {
        case match(FeedMatch)
        case blog(FeedBlog)
        case video(FeedVideo)
        case news(FeedNews)
        case embed(FeedEmbed)
        case happening(FeedHappening)
        case highlight(FeedHighlight)
        case socialPost(FeedSocialPost)
    }

    var cursor: FeedCursor { FeedCursor(score: score, itemID: id) }

    init?(row: FeedRow) {
        let date = FeedDate.parse(row.publishedAt)
        let rankedDate = row.rankedAt.flatMap(FeedDate.parse) ?? date
        switch row.itemType {
        case "match":
            let match = FeedMatch(
                slug: row.slug,
                format: row.format ?? "doubles",
                matchType: row.matchType ?? "rec",
                verificationStatus: row.verificationStatus ?? "pending",
                venueName: row.venueName,
                teamAScore: row.teamAScore ?? [],
                teamBScore: row.teamBScore ?? [],
                winningTeam: row.winningTeam ?? "a",
                participants: row.participants ?? [],
                kudosCount: row.kudosCount ?? 0,
                commentCount: row.commentCount ?? 0,
                sourceProvider: row.sourceProvider ?? "community",
                tournamentName: row.tournamentName,
                tournamentEvent: row.tournamentEvent,
                roundName: row.roundName,
                notes: row.notes
            )
            self.init(id: row.itemID, publishedAt: date, rankedAt: rankedDate, score: row.score, kind: .match(match))

        case "blog":
            guard let title = row.title?.nonEmpty, let slug = row.slug?.nonEmpty else { return nil }
            let blog = FeedBlog(
                slug: slug,
                title: title,
                excerpt: row.excerpt,
                coverImageURL: row.coverImageURL,
                category: row.category,
                canonicalSlug: nil
            )
            self.init(id: row.itemID, publishedAt: date, rankedAt: rankedDate, score: row.score, kind: .blog(blog))

        case "video":
            guard let title = row.title?.nonEmpty else { return nil }
            let video = FeedVideo(
                videoID: row.itemID,
                title: title,
                description: row.excerpt,
                thumbnailURL: row.coverImageURL,
                durationSeconds: row.durationSeconds,
                isShort: row.category == "short"
            )
            self.init(id: row.itemID, publishedAt: date, rankedAt: rankedDate, score: row.score, kind: .video(video))

        default:
            return nil
        }
    }

    /// Builds a blog item from the VI overlay row (web `useFeedBlogs`):
    /// ranked purely by publish time, score 0 - overlays never advance
    /// the RPC cursor. A published row without `published_at` cannot be
    /// ranked, so it is skipped, exactly as on the web.
    init?(viBlog row: ViBlogRow) {
        guard let published = row.publishedAt, let date = FeedDate.parse(published) else { return nil }
        let blog = FeedBlog(
            slug: row.slug,
            title: row.title,
            excerpt: row.excerpt,
            coverImageURL: row.coverImageURL,
            category: row.category,
            canonicalSlug: row.alternateEnSlug?.nonEmpty
        )
        self.init(id: row.id, publishedAt: date, rankedAt: date, score: 0, kind: .blog(blog))
    }

    /// Builds a news entry, computing the client-side score
    /// `recency_decay + 1.2` exactly as `useFeedNews.ts` does, so news
    /// interleaves with the RPC stream on the same scale.
    init?(news row: FeedNewsRow, now: Date) {
        guard let slug = row.slug?.nonEmpty else { return nil }
        let date = FeedDate.parse(row.publishedAt)
        let ageHours = max(0, now.timeIntervalSince(date ?? now) / 3600)
        let score = exp(-ageHours / 48.0) + 1.2
        let news = FeedNews(
            slug: slug,
            title: row.title,
            summary: row.summary,
            imageURL: row.imageURL,
            source: row.source,
            sourceURL: row.sourceURL,
            language: row.language,
            aiTranslated: row.aiTranslated
        )
        self.init(id: row.id, publishedAt: date, rankedAt: date, score: score, kind: .news(news))
    }

    /// IG reel overlay, score `recency_decay + 1.3` (mirrors `useFeedEmbeds.ts`).
    init?(embed row: FeedEmbedRow, now: Date) {
        guard let url = URL(string: row.url) else { return nil }
        let date = FeedDate.parse(row.publishedAt)
        let ageHours = max(0, now.timeIntervalSince(date ?? now) / 3600)
        let embed = FeedEmbed(
            url: url,
            caption: row.caption,
            authorName: row.authorName,
            thumbnailURL: row.thumbnailURL.flatMap(URL.init(string:))
        )
        self.init(id: row.id, publishedAt: date, rankedAt: date, score: exp(-ageHours / 48.0) + 1.3, kind: .embed(embed))
    }

    /// System highlight, score `recency_decay + 1.35` (mirrors `useFeedHighlights.ts`).
    init(highlight row: FeedHighlightRow, now: Date) {
        let date = FeedDate.parse(row.publishedAt)
        let ageHours = max(0, now.timeIntervalSince(date ?? now) / 3600)
        let highlight = FeedHighlight(
            kind: row.kind,
            title: row.titleVi,
            body: row.bodyVi,
            url: row.href.flatMap { URL(string: $0, relativeTo: WebRoutes.base) }
        )
        self.init(id: row.id, publishedAt: date, rankedAt: date, score: exp(-ageHours / 48.0) + 1.35, kind: .highlight(highlight))
    }

    /// Happening (live/tournament/event). Live gets bonus 10 ≈ pinned to the
    /// top while streaming; the rest use 1.5 (mirrors `useFeedHappenings.ts`).
    init(id: UUID, happening: FeedHappening, publishedAt: Date?, now: Date) {
        let bonus: Double = happening.kind == .live ? 10 : 1.5
        let ageHours = max(0, now.timeIntervalSince(publishedAt ?? now) / 3600)
        self.init(id: id, publishedAt: publishedAt, rankedAt: publishedAt, score: exp(-ageHours / 48.0) + bonus, kind: .happening(happening))
    }

    /// Community photo post overlay. Ordering is pure recency
    /// (`FeedRecency`), so no score is computed — the score field only
    /// drives the RPC keyset cursor, which overlay items never advance.
    init?(socialPost row: FeedSocialPostRow, authorName: String, authorAvatarURL: URL? = nil, authorVerified: Bool = false, authorUsername: String? = nil) {
        guard let url = URL(string: row.imageURL) else { return nil }
        let date = FeedDate.parse(row.createdAt)
        let post = FeedSocialPost(
            authorID: row.authorID,
            authorName: authorName,
            authorUsername: authorUsername,
            authorAvatarURL: authorAvatarURL,
            authorVerified: authorVerified,
            body: row.body,
            imageURL: url,
            topic: row.topic,
            status: row.status
        )
        self.init(id: row.id, publishedAt: date, rankedAt: date, score: 0, kind: .socialPost(post))
    }

    private init(id: UUID, publishedAt: Date?, rankedAt: Date?, score: Double, kind: Kind) {
        self.id = id
        self.publishedAt = publishedAt
        self.rankedAt = rankedAt
        self.score = score
        self.kind = kind
    }
}

extension String {
    var nonEmpty: String? {
        let trimmed = trimmingCharacters(in: .whitespacesAndNewlines)
        return trimmed.isEmpty ? nil : trimmed
    }
}
