 
// Decodes the players.json export. Source of truth: players.ts via CONTRACT.md.
// This file must be listed in the XcodeGen target.

import Foundation

enum PlayerLanguage: String, Codable, Sendable, CaseIterable {
    case en
    case vi

    /// The app's effective content language, resolved the same way as
    /// SiteAssistant: English only when the bundle resolves to English,
    /// Vietnamese otherwise.
    static var current: PlayerLanguage {
        Bundle.main.preferredLocalizations.first?.hasPrefix("en") == true ? .en : .vi
    }
}

struct LocalizedText: Codable, Sendable, Equatable, Hashable {
    let en: String
    let vi: String

    func value(for language: PlayerLanguage) -> String {
        guard language == .vi,
              !vi.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
        else {
            return en
        }
        return vi
    }
}

struct PlayerDupr: Codable, Sendable, Equatable, Hashable {
    let singles: String?
    let doubles: String?
    let note: LocalizedText
}

struct PlayerExtraStat: Codable, Sendable, Equatable, Hashable {
    let label: LocalizedText
    let value: LocalizedText
    let sub: LocalizedText?
}

struct PlayerNextEvent: Codable, Sendable, Equatable, Hashable {
    let name: String
    let dates: LocalizedText
    let location: LocalizedText
}

struct PlayerTitle: Codable, Sendable, Equatable, Hashable {
    let year: Int
    let title: LocalizedText
    let detail: LocalizedText
}

struct PlayerFAQItem: Codable, Sendable, Equatable, Hashable {
    let q: String
    let a: String
}

struct PlayerFAQSet: Codable, Sendable, Equatable, Hashable {
    let en: [PlayerFAQItem]
    let vi: [PlayerFAQItem]
}

struct PlayerBio: Codable, Sendable, Equatable, Hashable {
    let en: [String]
    let vi: [String]

    func paragraphs(for language: PlayerLanguage, hasVi: Bool) -> [String] {
        guard language == .vi, hasVi else {
            return en
        }
        return vi.allSatisfy {
            $0.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
        } ? en : vi
    }
}

struct PlayerProfile: Codable, Sendable, Equatable, Hashable {
    let slug: String
    let name: String
    let nameVi: String?
    let hasVi: Bool
    let country: LocalizedText
    let countryCode: String
    let tourLabel: String
    let wprRank: Int?
    let wprPoints: String?
    let wprAsOf: LocalizedText?
    let dupr: PlayerDupr?
    let extraStats: [PlayerExtraStat]?
    let turnedPro: Int?
    let heightCm: Int?
    let plays: LocalizedText?
    let residence: LocalizedText?
    let born: LocalizedText?
    let birthDateISO: String?
    let tripleCrowns: Int?
    let heroImage: String?
    let heroImage768: String?
    let heroAlt: LocalizedText?
    let bio: PlayerBio
    let titles: [PlayerTitle]
    let faq: PlayerFAQSet
    let nextEvent: PlayerNextEvent?

    func displayName(for language: PlayerLanguage) -> String {
        guard language == .vi,
              let nameVi,
              !nameVi.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
        else {
            return name
        }
        return nameVi
    }

    func heroURL(forCard: Bool) -> URL? {
        let preferred = forCard ? heroImage768 : heroImage
        let fallback = forCard ? heroImage : heroImage768
        guard let image = preferred ?? fallback else {
            return nil
        }
        return URL(string: image)
    }
}

struct PlayerCard: Codable, Sendable, Equatable, Hashable {
    let slug: String
    let name: String
    let nameVi: String?
    let hasVi: Bool
    let country: LocalizedText
    let countryCode: String
    let tourLabel: String
    let wprRank: Int?
    let heroImage768: String?
    let heroImage: String?
    let heroAlt: LocalizedText?

    init(profile: PlayerProfile) {
        slug = profile.slug
        name = profile.name
        nameVi = profile.nameVi
        hasVi = profile.hasVi
        country = profile.country
        countryCode = profile.countryCode
        tourLabel = profile.tourLabel
        wprRank = profile.wprRank
        heroImage768 = profile.heroImage768
        heroImage = profile.heroImage
        heroAlt = profile.heroAlt
    }
}

struct PlayersExport: Codable, Sendable, Equatable, Hashable {
    let schemaVersion: Int
    let generatedAt: String
    let players: [PlayerProfile]
}