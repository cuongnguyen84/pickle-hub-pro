// Loads and queries players exported from src/content/players/players.ts, the source of truth.
// This file must be listed in the XcodeGen target's sources.

import Foundation
import Observation

enum PlayerDataError: Error, Sendable, LocalizedError {
    case unsupportedSchemaVersion(Int)
    case emptyData

    nonisolated var errorDescription: String? {
        switch self {
        case .unsupportedSchemaVersion(let version):
            return "Unsupported player schema version \(version). Expected version 1."
        case .emptyData:
            return "Player data is empty."
        }
    }
}

@MainActor
@Observable
final class PlayerStore {
    enum LoadState: Equatable, Sendable {
        case notLoaded
        case loading
        case loaded
        case failed(String)
    }

    private(set) var profiles: [PlayerProfile] = []
    private(set) var loadState: LoadState = .notLoaded
    var language: PlayerLanguage = .en

    nonisolated static func decode(_ data: Data) throws -> PlayersExport {
        guard !data.isEmpty else {
            throw PlayerDataError.emptyData
        }

        let export = try JSONDecoder().decode(PlayersExport.self, from: data)

        guard export.schemaVersion == 1 else {
            throw PlayerDataError.unsupportedSchemaVersion(export.schemaVersion)
        }

        guard !export.players.isEmpty else {
            throw PlayerDataError.emptyData
        }

        return export
    }

    func loadIfNeeded() async {
        guard loadState != .loaded, loadState != .loading else {
            return
        }

        loadState = .loading

        guard let url = Bundle.main.url(
            forResource: "players",
            withExtension: "json"
        ) else {
            loadState = .failed("The bundled players.json file is missing.")
            return
        }

        do {
            // Detached work keeps synchronous file reads and decoding off MainActor.
            let export = try await Task.detached(priority: .utility) {
                try PlayerStore.decode(Data(contentsOf: url))
            }.value

            // A refresh may have supplied newer data during the bundle read.
            guard profiles.isEmpty else {
                return
            }

            profiles = export.players
            loadState = .loaded
        } catch {
            if profiles.isEmpty {
                loadState = .failed(
                    "Could not load bundled players.json: \(error.localizedDescription)"
                )
            }
        }
    }

    func refresh() async {
        do {
            guard let url = URL(
                string: "https://www.thepicklehub.net/data/players.json"
            ) else {
                throw URLError(.badURL)
            }

            let (data, response) = try await URLSession.shared.data(from: url)

            guard let httpResponse = response as? HTTPURLResponse,
                  (200..<300).contains(httpResponse.statusCode) else {
                throw URLError(.badServerResponse)
            }

            let export = try await Task.detached(priority: .utility) {
                try PlayerStore.decode(data)
            }.value

            profiles = export.players
            loadState = .loaded
        } catch {
            if profiles.isEmpty {
                loadState = .failed(
                    "Could not refresh players: \(error.localizedDescription)"
                )
            }
        }
    }

    nonisolated static func fold(_ s: String) -> String {
        // Foundation's diacritic folding leaves Vietnamese đ and Đ unchanged.
        let folded = s
            .replacingOccurrences(of: "\u{0111}", with: "d")
            .replacingOccurrences(of: "\u{0110}", with: "D")
            .folding(
                options: [.diacriticInsensitive, .caseInsensitive],
                locale: Locale(identifier: "en_US_POSIX")
            )
            .lowercased()

        // Splitting and joining trims edges and collapses whitespace runs.
        return folded
            .split(whereSeparator: { $0.isWhitespace })
            .joined(separator: " ")
    }

    func search(_ query: String) -> [PlayerProfile] {
        let tokens = Self.fold(query)
            .split(separator: " ")
            .map(String.init)

        guard !tokens.isEmpty else {
            return profiles
        }

        return profiles.filter { profile in
            let haystack = Self.fold(
                [profile.name, profile.nameVi ?? "", profile.slug]
                    .joined(separator: " ")
            )

            return tokens.allSatisfy { haystack.contains($0) }
        }
    }

    func byCountry(_ code: String) -> [PlayerProfile] {
        profiles.filter {
            $0.countryCode.caseInsensitiveCompare(code) == .orderedSame
        }
    }

    func byTour(_ label: String) -> [PlayerProfile] {
        profiles.filter { $0.tourLabel == label }
    }

    var ranked: [PlayerProfile] {
        profiles.enumerated()
            .sorted { lhs, rhs in
                switch (lhs.element.wprRank, rhs.element.wprRank) {
                case let (left?, right?):
                    return left == right
                        ? lhs.offset < rhs.offset
                        : left < right
                case (_?, nil):
                    return true
                case (nil, _?):
                    return false
                case (nil, nil):
                    return lhs.offset < rhs.offset
                }
            }
            .map { $0.element }
    }

    func player(slug: String) -> PlayerProfile? {
        profiles.first { $0.slug == slug }
    }

    var cards: [PlayerCard] {
        profiles.map(PlayerCard.init)
    }

    func related(
        to profile: PlayerProfile,
        limit: Int = 4
    ) -> [PlayerProfile] {
        guard limit > 0 else {
            return []
        }

        // No TS related field: same tour first, then same country, excluding self
        // and duplicates, with export order preserved within each group.
        let others = profiles.filter { $0.slug != profile.slug }

        let sameTour = others.filter {
            $0.tourLabel == profile.tourLabel
        }

        let sameCountry = others.filter {
            $0.tourLabel != profile.tourLabel
                && $0.countryCode.caseInsensitiveCompare(profile.countryCode)
                    == .orderedSame
        }

        var seenSlugs = Set<String>()
        let unique = (sameTour + sameCountry).filter {
            seenSlugs.insert($0.slug).inserted
        }

        return Array(unique.prefix(limit))
    }
}
