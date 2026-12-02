import Foundation
import Observation
import Supabase

struct PlayerNewsItem: Identifiable, Hashable, Sendable {
    let id: String
    let title: String
    let publishedDate: Date
    let imageURL: URL?
    let slug: String
    let summary: String
    let source: String?
    let language: String
    let aiTranslated: Bool

    var feedNews: FeedNews {
        FeedNews(
            slug: slug,
            title: title,
            summary: summary,
            imageURL: imageURL?.absoluteString,
            source: source,
            sourceURL: nil,
            language: language,
            aiTranslated: aiTranslated
        )
    }
}

protocol PlayerNewsProviding: Sendable {
    func latestNews(
        for profile: PlayerProfile,
        language: PlayerLanguage,
        limit: Int
    ) async throws -> [PlayerNewsItem]
}

@MainActor
@Observable
final class PlayerNewsViewModel {
    private(set) var items: [PlayerNewsItem] = []
    private(set) var isLoading: Bool = false
    private(set) var loadFailed: Bool = false

    private let provider: any PlayerNewsProviding

    @ObservationIgnored
    private var loadGeneration: UInt64 = 0

    init(
        provider: any PlayerNewsProviding = SupabasePlayerNewsProvider()
    ) {
        self.provider = provider
    }

    func load(
        profile: PlayerProfile,
        language: PlayerLanguage
    ) async {
        loadGeneration &+= 1
        let requestGeneration = loadGeneration

        isLoading = true
        loadFailed = false

        defer {
            if loadGeneration == requestGeneration {
                isLoading = false
            }
        }

        do {
            try Task.checkCancellation()

            let result = try await provider.latestNews(
                for: profile,
                language: language,
                limit: 5
            )

            try Task.checkCancellation()

            guard loadGeneration == requestGeneration else {
                return
            }

            items = result
        } catch is CancellationError {
            return
        } catch {
            guard loadGeneration == requestGeneration,
                  !Task.isCancelled else {
                return
            }

            loadFailed = true
            items = []
        }
    }
}

struct SupabasePlayerNewsProvider: PlayerNewsProviding {
    private var client: SupabaseClient {
        SupabaseManager.shared.client
    }

    func latestNews(
        for profile: PlayerProfile,
        language: PlayerLanguage,
        limit: Int
    ) async throws -> [PlayerNewsItem] {
        guard limit > 0 else {
            return []
        }

        try Task.checkCancellation()

        let dateFormatter = ISO8601DateFormatter()
        dateFormatter.formatOptions = [.withInternetDateTime]

        let cutoffDate = Date().addingTimeInterval(-180 * 24 * 60 * 60)
        let cutoff = dateFormatter.string(from: cutoffDate)

        let rows: [PlayerNewsRow] = try await client
            .from("news_items")
            .select(
                "id, title, summary, source, image_url, language, slug, published_at, ai_translated"
            )
            .eq("status", value: "published")
            .eq("language", value: language.rawValue)
            .gte("published_at", value: cutoff)
            .order("published_at", ascending: false)
            .limit(300)
            .execute()
            .value

        try Task.checkCancellation()

        let token = profile.slug
        var foldedNames = [PlayerStore.fold(profile.name)]

        if language == .vi, let nameVi = profile.nameVi {
            foldedNames.append(PlayerStore.fold(nameVi))
        }

        foldedNames.removeAll { $0.isEmpty }

        let fractionalDateFormatter = ISO8601DateFormatter()
        fractionalDateFormatter.formatOptions = [
            .withInternetDateTime,
            .withFractionalSeconds
        ]

        var items: [PlayerNewsItem] = []
        items.reserveCapacity(min(limit, rows.count))

        for row in rows {
            let matchesSlug = !token.isEmpty && row.slug.contains(token)
            let foldedTitle = PlayerStore.fold(row.title)
            let matchesName = foldedNames.contains {
                foldedTitle.contains($0)
            }

            guard matchesSlug || matchesName else {
                continue
            }

            guard let publishedAt = row.publishedAt,
                  let publishedDate = fractionalDateFormatter.date(
                    from: publishedAt
                  ) ?? dateFormatter.date(from: publishedAt) else {
                continue
            }

            items.append(
                PlayerNewsItem(
                    id: row.id,
                    title: row.title,
                    publishedDate: publishedDate,
                    imageURL: row.imageURL.flatMap { URL(string: $0) },
                    slug: row.slug,
                    summary: row.summary ?? "",
                    source: row.source,
                    language: row.language,
                    aiTranslated: row.aiTranslated ?? false
                )
            )

            if items.count == limit {
                break
            }
        }

        return items
    }
}

private struct PlayerNewsRow: Decodable, Sendable {
    let id: String
    let title: String
    let summary: String?
    let source: String?
    let imageURL: String?
    let language: String
    let slug: String
    let publishedAt: String?
    let aiTranslated: Bool?

    enum CodingKeys: String, CodingKey {
        case id
        case title
        case summary
        case source
        case imageURL = "image_url"
        case language
        case slug
        case publishedAt = "published_at"
        case aiTranslated = "ai_translated"
    }
}

/// Fixed sample content for previews and tests, without networking.
struct StubPlayerNewsProvider: PlayerNewsProviding {
    func latestNews(
        for profile: PlayerProfile,
        language: PlayerLanguage,
        limit: Int
    ) async throws -> [PlayerNewsItem] {
        guard limit > 0 else {
            return []
        }

        try Task.checkCancellation()

        let samples = [
            PlayerNewsItem(
                id: "\(profile.slug)-sample-1",
                title: LocalizedText(
                    en: "Tournament highlights",
                    vi: "Điểm nhấn giải đấu"
                ).value(for: language),
                publishedDate: Date(
                    timeIntervalSince1970: 1_735_776_000
                ),
                imageURL: nil,
                slug: "\(profile.slug)-tournament-highlights",
                summary: LocalizedText(
                    en: "Sample coverage of standout moments from the tournament.",
                    vi: "Nội dung mẫu về những khoảnh khắc nổi bật tại giải đấu."
                ).value(for: language),
                source: nil,
                language: language.rawValue,
                aiTranslated: false
            ),
            PlayerNewsItem(
                id: "\(profile.slug)-sample-2",
                title: LocalizedText(
                    en: "Training and preparation",
                    vi: "Tập luyện và chuẩn bị"
                ).value(for: language),
                publishedDate: Date(
                    timeIntervalSince1970: 1_735_689_600
                ),
                imageURL: nil,
                slug: "\(profile.slug)-training-and-preparation",
                summary: LocalizedText(
                    en: "Sample coverage of training and preparation for upcoming competition.",
                    vi: "Nội dung mẫu về quá trình tập luyện và chuẩn bị cho các giải đấu sắp tới."
                ).value(for: language),
                source: nil,
                language: language.rawValue,
                aiTranslated: false
            )
        ]

        return Array(samples.prefix(limit))
    }
}