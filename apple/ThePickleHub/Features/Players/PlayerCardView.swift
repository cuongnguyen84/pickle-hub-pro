import Foundation
import SwiftUI

struct PlayerCardView: View {
    let card: PlayerCard
    let language: PlayerLanguage

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            heroImage

            VStack(alignment: .leading, spacing: 6) {
                Text(verbatim: displayName)
                    .font(TLFont.sans(17, .semibold))
                    .foregroundStyle(TLColor.fg)
                    .lineLimit(2)

                HStack(alignment: .firstTextBaseline, spacing: 4) {
                    Text(verbatim: country)
                    Text(verbatim: "·")
                    Text(verbatim: card.tourLabel)
                }
                .font(TLFont.sans(15, .regular))
                .foregroundStyle(TLColor.fg2)
                .lineLimit(1)
            }
            .padding(12)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(TLColor.surface)
        .clipShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
        .contentShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
        .shadow(color: .black.opacity(0.08), radius: 6, x: 0, y: 2)
        .accessibilityElement(children: .combine)
        .accessibilityLabel(
            Text(verbatim: "\(displayName), \(country), \(card.tourLabel)")
        )
    }

    private var displayName: String {
        guard language == .vi,
              let nameVi = card.nameVi,
              !nameVi.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
        else {
            return card.name
        }

        return nameVi
    }

    private var country: String {
        card.country.value(for: language)
    }

    private var heroImageURL: URL? {
        guard let image = card.heroImage768 ?? card.heroImage else {
            return nil
        }

        return URL(string: image)
    }

    private var heroImage: some View {
        Rectangle()
            .fill(TLColor.fg3.opacity(0.12))
            .aspectRatio(3.0 / 2.0, contentMode: .fit)
            .overlay {
                AsyncImage(url: heroImageURL) { phase in
                    switch phase {
                    case .empty, .failure(_):
                        imagePlaceholder
                    case .success(let image):
                        image
                            .resizable()
                            .scaledToFill()
                    @unknown default:
                        imagePlaceholder
                    }
                }
            }
            .clipped()
            .accessibilityHidden(true)
    }

    private var imagePlaceholder: some View {
        VStack(spacing: 8) {
            Image(systemName: "person.fill")
                .font(TLFont.sans(34, .regular))

            Text(verbatim: Self.initials(for: displayName))
                .font(TLFont.sans(17, .semibold))
                .lineLimit(1)
        }
        .foregroundStyle(TLColor.fg3)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
    }

    private nonisolated static func initials(for name: String) -> String {
        let words = name.split(whereSeparator: \.isWhitespace)

        guard let first = words.first?.first else {
            return ""
        }

        if words.count > 1, let last = words.last?.first {
            return String([first, last]).uppercased()
        }

        return String(first).uppercased()
    }
}

#Preview {
    let profile = PlayerProfile(
        slug: "alex-nguyen",
        name: "Alex Nguyen",
        nameVi: "Alex Nguyễn",
        hasVi: true,
        country: LocalizedText(en: "United States", vi: "Hoa Kỳ"),
        countryCode: "vn",
        tourLabel: "PPA",
        wprRank: nil,
        wprPoints: nil,
        wprAsOf: nil,
        dupr: nil,
        extraStats: nil,
        turnedPro: nil,
        heightCm: nil,
        plays: nil,
        residence: nil,
        born: nil,
        birthDateISO: nil,
        tripleCrowns: nil,
        heroImage: nil,
        heroImage768: nil,
        heroAlt: nil,
        bio: PlayerBio(en: [], vi: []),
        titles: [],
        faq: PlayerFAQSet(en: [], vi: []),
        nextEvent: nil
    )

    PlayerCardView(
        card: PlayerCard(profile: profile),
        language: .vi
    )
    .padding(16)
    .frame(maxWidth: 440)
    .background(TLColor.bg)
}