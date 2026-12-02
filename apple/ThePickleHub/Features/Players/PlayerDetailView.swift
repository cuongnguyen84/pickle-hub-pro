import SwiftUI
import Foundation

nonisolated func playerInitials(from name: String) -> String {
    let words = name.split(whereSeparator: { $0.isWhitespace })
    guard let firstWord = words.first else {
        return ""
    }

    let firstInitial = String(firstWord.prefix(1))
    guard words.count > 1, let lastWord = words.last else {
        return firstInitial.uppercased()
    }

    return (firstInitial + String(lastWord.prefix(1))).uppercased()
}

enum PlayerDetailTab: Int, CaseIterable {
    case overview
    case titles
    case news
    case faq

    func title(language: PlayerLanguage) -> String {
        switch self {
        case .overview:
            return String(localized: "players.tab.overview", defaultValue: "Tổng quan")
        case .titles:
            return String(localized: "players.tab.titles", defaultValue: "Danh hiệu")
        case .news:
            return String(localized: "players.tab.news", defaultValue: "Tin mới")
        case .faq:
            return String(localized: "players.tab.faq", defaultValue: "Câu hỏi thường gặp")
        }
    }
}

struct PlayerDetailView: View {
    let profile: PlayerProfile
    let language: PlayerLanguage
    let newsViewModel: PlayerNewsViewModel
    let related: [PlayerProfile]

    @State private var selectedTab: PlayerDetailTab = .overview

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 24) {
                PlayerHeroHeader(profile: profile, language: language)

                VStack(alignment: .leading, spacing: 24) {
                    PlayerStatsStrip(profile: profile, language: language)
                    PlayerInfoTable(profile: profile, language: language)

                    Picker(
                        String(localized: "players.sections", defaultValue: "Nội dung hồ sơ"),
                        selection: $selectedTab
                    ) {
                        ForEach(PlayerDetailTab.allCases, id: \.self) { tab in
                            Text(tab.title(language: language)).tag(tab)
                        }
                    }
                    .pickerStyle(.segmented)

                    tabContent

                    PlayerRelatedRow(players: related, language: language)
                }
                .padding(.horizontal, 16)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.bottom, 24)
        }
        .background(TLColor.bg)
        .navigationTitle(profile.displayName(for: language))
        .navigationBarTitleDisplayMode(.inline)
        .task(id: profile.slug + ":" + language.rawValue) {
            await newsViewModel.load(profile: profile, language: language)
        }
    }

    @ViewBuilder
    private var tabContent: some View {
        switch selectedTab {
        case .overview:
            PlayerOverviewTab(profile: profile, language: language)
        case .titles:
            PlayerTimelineTab(profile: profile, language: language)
        case .news:
            PlayerNewsTab(viewModel: newsViewModel, language: language)
        case .faq:
            PlayerFAQTab(profile: profile, language: language)
        }
    }
}

struct PlayerHeroHeader: View {
    let profile: PlayerProfile
    let language: PlayerLanguage

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Rectangle()
                .fill(TLColor.surface2)
                .aspectRatio(3.0 / 2.0, contentMode: .fit)
                .overlay {
                    AsyncImage(url: profile.heroURL(forCard: false)) { phase in
                        switch phase {
                        case .empty, .failure(_):
                            heroPlaceholder
                        case .success(let image):
                            image
                                .resizable()
                                .scaledToFill()
                        @unknown default:
                            heroPlaceholder
                        }
                    }
                }
                .clipShape(RoundedRectangle(cornerRadius: 16))
                .accessibilityElement(children: .ignore)
                .accessibilityLabel(
                    Text(
                        profile.heroAlt?.value(for: language)
                            ?? profile.displayName(for: language)
                    )
                )
                .accessibilityAddTraits(.isImage)

            Text(profile.displayName(for: language))
                .font(TLFont.sans(28, .bold))
                .foregroundStyle(TLColor.fg)
                .accessibilityAddTraits(.isHeader)

            Text(
                profile.country.value(for: language)
                    + " · "
                    + profile.tourLabel
            )
            .font(TLFont.sans(15, .regular))
            .foregroundStyle(TLColor.fg2)
        }
    }

    private var heroPlaceholder: some View {
        VStack(spacing: 8) {
            Image(systemName: "person.fill")
                .font(TLFont.sans(44, .regular))

            Text(playerInitials(from: profile.displayName(for: language)))
                .font(TLFont.sans(24, .semibold))
        }
        .foregroundStyle(TLColor.fg3)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
    }

    private func playerInitials(from name: String) -> String {
        let parts = name.split(whereSeparator: { $0.isWhitespace })

        guard let first = parts.first?.first else {
            return ""
        }

        guard parts.count > 1, let last = parts.last?.first else {
            return String(first).uppercased()
        }

        return "\(first)\(last)".uppercased()
    }
}

struct PlayerStatsStrip: View {
    let profile: PlayerProfile
    let language: PlayerLanguage

    private var statBlocks: [(label: String, value: String, caption: String?)] {
        var blocks: [(label: String, value: String, caption: String?)] = []

        if let rank = profile.wprRank {
            let pointsLabel = String(
                localized: "players.stat.points",
                defaultValue: "điểm"
            )
            let points = profile.wprPoints.map {
                " · \($0) \(pointsLabel)"
            } ?? ""

            blocks.append((
                label: String(
                    localized: "players.stat.wpr",
                    defaultValue: "Hạng WPR"
                ),
                value: "#\(rank)" + points,
                caption: profile.wprAsOf?.value(for: language)
            ))
        }

        if let singles = profile.dupr?.singles {
            blocks.append((
                label: String(
                    localized: "players.stat.duprSingles",
                    defaultValue: "DUPR đơn"
                ),
                value: singles,
                caption: profile.dupr?.note.value(for: language)
            ))
        }

        if let doubles = profile.dupr?.doubles {
            blocks.append((
                label: String(
                    localized: "players.stat.duprDoubles",
                    defaultValue: "DUPR đôi"
                ),
                value: doubles,
                caption: profile.dupr?.note.value(for: language)
            ))
        }

        for stat in profile.extraStats ?? [] {
            blocks.append((
                label: stat.label.value(for: language),
                value: stat.value.value(for: language),
                caption: stat.sub?.value(for: language)
            ))
        }

        return blocks
    }

    var body: some View {
        let blocks = statBlocks

        VStack(alignment: .leading, spacing: 16) {
            if blocks.isEmpty {
                EmptyView()
            } else {
                VStack(alignment: .leading, spacing: 12) {
                    ForEach(blocks.indices, id: \.self) { index in
                        let block = blocks[index]

                        HStack {
                            VStack(alignment: .leading, spacing: 4) {
                                Text(block.label)
                                    .font(TLFont.sans(12, .regular))
                                    .foregroundStyle(TLColor.fg3)

                                Text(block.value)
                                    .font(TLFont.sans(17, .semibold))
                                    .foregroundStyle(TLColor.fg)
                            }

                            Spacer()

                            if let caption = block.caption {
                                Text(caption)
                                    .font(TLFont.sans(12, .regular))
                                    .foregroundStyle(TLColor.fg3)
                                    .multilineTextAlignment(.trailing)
                            }
                        }

                        if index < blocks.count - 1 {
                            Divider()
                        }
                    }
                }
                .padding(16)
                .background(TLColor.surface)
                .clipShape(RoundedRectangle(cornerRadius: 16))
            }

            if let nextEvent = profile.nextEvent {
                VStack(alignment: .leading, spacing: 4) {
                    Text(
                        String(
                            localized: "players.nextEvent",
                            defaultValue: "Sự kiện tiếp theo"
                        )
                    )
                    .font(TLFont.sans(12, .regular))
                    .foregroundStyle(TLColor.accentText)

                    Text(nextEvent.name)
                        .font(TLFont.sans(17, .semibold))
                        .foregroundStyle(TLColor.fg)

                    Text(nextEvent.dates.value(for: language))
                        .font(TLFont.sans(14, .regular))
                        .foregroundStyle(TLColor.fg2)

                    Text(nextEvent.location.value(for: language))
                        .font(TLFont.sans(14, .regular))
                        .foregroundStyle(TLColor.fg2)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(16)
                .background(TLColor.surface)
                .clipShape(RoundedRectangle(cornerRadius: 16))
            }
        }
    }
}

struct PlayerInfoTable: View {
    let profile: PlayerProfile
    let language: PlayerLanguage

    private var rows: [(label: String, value: String)] {
        var result: [(label: String, value: String)] = []
        var bornValue: String?

        if let born = profile.born {
            bornValue = born.value(for: language)
        } else if let birthDateISO = profile.birthDateISO {
            let parser = DateFormatter()
            parser.locale = Locale(identifier: "en_US_POSIX")
            parser.dateFormat = "yyyy-MM-dd"
            parser.isLenient = false

            if let date = parser.date(from: birthDateISO) {
                let formatter = DateFormatter()
                formatter.locale = Locale(
                    identifier: language == .vi ? "vi_VN" : "en_US"
                )
                formatter.dateStyle = .medium
                formatter.timeStyle = .none
                bornValue = formatter.string(from: date)
            }
        }

        if let bornValue {
            result.append((
                label: String(
                    localized: "players.info.born",
                    defaultValue: "Ngày sinh"
                ),
                value: bornValue
            ))
        }

        if let heightCm = profile.heightCm {
            result.append((
                label: String(
                    localized: "players.info.height",
                    defaultValue: "Chiều cao"
                ),
                value: "\(heightCm) cm"
            ))
        }

        if let plays = profile.plays {
            result.append((
                label: String(
                    localized: "players.info.plays",
                    defaultValue: "Tay thuận"
                ),
                value: plays.value(for: language)
            ))
        }

        if let residence = profile.residence {
            result.append((
                label: String(
                    localized: "players.info.residence",
                    defaultValue: "Nơi cư trú"
                ),
                value: residence.value(for: language)
            ))
        }

        if let year = profile.turnedPro {
            result.append((
                label: String(
                    localized: "players.info.turnedPro",
                    defaultValue: "Chuyển chuyên nghiệp"
                ),
                value: String(year)
            ))
        }

        return result
    }

    var body: some View {
        let items = rows

        if items.isEmpty {
            EmptyView()
        } else {
            VStack(spacing: 0) {
                ForEach(items.indices, id: \.self) { index in
                    HStack {
                        Text(items[index].label)
                            .font(TLFont.sans(14, .regular))
                            .foregroundStyle(TLColor.fg3)

                        Spacer()

                        Text(items[index].value)
                            .font(TLFont.sans(14, .semibold))
                            .foregroundStyle(TLColor.fg)
                            .multilineTextAlignment(.trailing)
                    }
                    .padding(.vertical, 10)

                    if index < items.count - 1 {
                        Divider()
                            .overlay(TLColor.border)
                    }
                }
            }
            .padding(.horizontal, 16)
            .background(TLColor.surface)
            .clipShape(RoundedRectangle(cornerRadius: 16))
        }
    }
}

nonisolated func formatPlayerNewsDate(_ date: Date, language: PlayerLanguage) -> String {
    let formatter = DateFormatter()
    formatter.locale = Locale(identifier: language == .vi ? "vi_VN" : "en_US")
    formatter.dateStyle = .medium
    formatter.timeStyle = .none
    return formatter.string(from: date)
}

nonisolated func playerRelatedInitials(from name: String) -> String {
    let initials = name
        .split(whereSeparator: { $0.isWhitespace })
        .prefix(2)
        .compactMap(\.first)
        .map { String($0) }
        .joined()

    return initials.isEmpty ? "?" : initials
}


struct PlayerOverviewTab: View {
    let profile: PlayerProfile
    let language: PlayerLanguage

    var body: some View {
        let paragraphs = profile.bio.paragraphs(for: language, hasVi: profile.hasVi)

        VStack(alignment: .leading, spacing: 12) {
            if paragraphs.isEmpty {
                Text(String(localized: "players.bioEmpty", defaultValue: "Chưa có tiểu sử."))
                    .font(TLFont.sans(16, .regular))
                    .foregroundStyle(TLColor.fg2)
            } else {
                ForEach(paragraphs.indices, id: \.self) { index in
                    Text(paragraphs[index])
                        .font(TLFont.sans(16, .regular))
                        .foregroundStyle(TLColor.fg)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}


struct PlayerTimelineTab: View {
    let profile: PlayerProfile
    let language: PlayerLanguage

    var body: some View {
        let titles = profile.titles.sorted { $0.year > $1.year }

        VStack(alignment: .leading, spacing: 16) {
            if titles.isEmpty {
                Text(String(localized: "players.titlesEmpty", defaultValue: "Chưa có danh hiệu."))
                    .font(TLFont.sans(15, .regular))
                    .foregroundStyle(TLColor.fg2)
            } else {
                ForEach(titles.indices, id: \.self) { index in
                    let title = titles[index]

                    HStack(alignment: .top, spacing: 14) {
                        Text(String(title.year))
                            .font(TLFont.sans(13, .semibold))
                            .foregroundStyle(TLColor.accentText)
                            .frame(minWidth: 42, alignment: .leading)

                        VStack(alignment: .leading, spacing: 5) {
                            Text(title.title.value(for: language))
                                .font(TLFont.sans(16, .semibold))
                                .foregroundStyle(TLColor.fg)
                                .fixedSize(horizontal: false, vertical: true)

                            Text(title.detail.value(for: language))
                                .font(TLFont.sans(14, .regular))
                                .foregroundStyle(TLColor.fg2)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                    }
                    .accessibilityElement(children: .combine)
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}


struct PlayerNewsTab: View {
    let viewModel: PlayerNewsViewModel
    let language: PlayerLanguage

    @ViewBuilder
    var body: some View {
        let items = viewModel.items

        if viewModel.isLoading && items.isEmpty {
            ProgressView()
                .frame(maxWidth: .infinity, alignment: .leading)
        } else if viewModel.loadFailed && items.isEmpty {
            Text(String(localized: "players.newsError", defaultValue: "Không tải được tin mới."))
                .font(TLFont.sans(15, .regular))
                .foregroundStyle(TLColor.fg2)
                .frame(maxWidth: .infinity, alignment: .leading)
        } else if items.isEmpty {
            Text(String(localized: "players.newsEmpty", defaultValue: "Chưa có tin mới."))
                .font(TLFont.sans(15, .regular))
                .foregroundStyle(TLColor.fg2)
                .frame(maxWidth: .infinity, alignment: .leading)
        } else {
            VStack(spacing: 0) {
                ForEach(items.indices, id: \.self) { index in
                    let item = items[index]

                    if index > 0 {
                        Rectangle()
                            .fill(TLColor.border)
                            .frame(height: 1)
                    }

                    NavigationLink {
                        NewsDetailView(news: item.feedNews, publishedAt: item.publishedDate)
                    } label: {
                        HStack(alignment: .top, spacing: 12) {
                            AsyncImage(url: item.imageURL) { phase in
                                if let image = phase.image {
                                    image
                                        .resizable()
                                        .scaledToFill()
                                } else {
                                    Rectangle()
                                        .fill(TLColor.surface)
                                        .overlay {
                                            Image(systemName: "photo")
                                                .font(TLFont.sans(20, .regular))
                                                .foregroundStyle(TLColor.fg3)
                                        }
                                }
                            }
                            .frame(width: 64, height: 64)
                            .clipShape(RoundedRectangle(cornerRadius: 8))
                            .accessibilityHidden(true)

                            VStack(alignment: .leading, spacing: 6) {
                                Text(item.title)
                                    .font(TLFont.sans(15, .semibold))
                                    .foregroundStyle(TLColor.fg)
                                    .lineLimit(2)
                                    .multilineTextAlignment(.leading)

                                Text(formatPlayerNewsDate(item.publishedDate, language: language))
                                    .font(TLFont.sans(12, .regular))
                                    .foregroundStyle(TLColor.fg3)
                            }
                            .frame(maxWidth: .infinity, alignment: .leading)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(.vertical, 12)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
    }
}


struct PlayerFAQTab: View {
    let profile: PlayerProfile
    let language: PlayerLanguage

    @State private var openID: String?

    var body: some View {
        let faqs = language == .vi && profile.hasVi ? profile.faq.vi : profile.faq.en

        VStack(alignment: .leading, spacing: 0) {
            ForEach(faqs, id: \.q) { item in
                VStack(alignment: .leading, spacing: 0) {
                    Button {
                        openID = openID == item.q ? nil : item.q
                    } label: {
                        HStack(alignment: .center, spacing: 12) {
                            Text(item.q)
                                .font(TLFont.sans(15, .semibold))
                                .foregroundStyle(TLColor.fg)
                                .multilineTextAlignment(.leading)
                                .frame(maxWidth: .infinity, alignment: .leading)

                            Image(systemName: "chevron.down")
                                .font(TLFont.sans(12, .semibold))
                                .foregroundStyle(TLColor.fg3)
                                .rotationEffect(.degrees(openID == item.q ? 180 : 0))
                                .accessibilityHidden(true)
                        }
                        .padding(.vertical, 14)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)

                    if openID == item.q {
                        Text(item.a)
                            .font(TLFont.sans(14, .regular))
                            .foregroundStyle(TLColor.fg2)
                            .fixedSize(horizontal: false, vertical: true)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .padding(.bottom, 14)
                            .transition(.opacity)
                    }
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .animation(.easeInOut, value: openID)
    }
}


struct PlayerRelatedRow: View {
    let players: [PlayerProfile]
    let language: PlayerLanguage

    @ViewBuilder
    var body: some View {
        if !players.isEmpty {
            VStack(alignment: .leading, spacing: 12) {
                Text(String(localized: "players.related", defaultValue: "Vận động viên liên quan"))
                    .font(TLFont.sans(18, .semibold))
                    .foregroundStyle(TLColor.fg)
                    .accessibilityAddTraits(.isHeader)

                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(alignment: .top, spacing: 12) {
                        ForEach(players, id: \.slug) { profile in
                            NavigationLink(value: profile.slug) {
                                VStack(spacing: 8) {
                                    AsyncImage(url: profile.heroURL(forCard: true)) { phase in
                                        if let image = phase.image {
                                            image
                                                .resizable()
                                                .scaledToFill()
                                        } else {
                                            TLColor.surface
                                                .overlay {
                                                    Text(playerRelatedInitials(from: profile.displayName(for: language)))
                                                        .font(TLFont.sans(28, .bold))
                                                        .foregroundStyle(TLColor.accentText)
                                                        .lineLimit(1)
                                                        .minimumScaleFactor(0.5)
                                                        .padding(8)
                                                }
                                        }
                                    }
                                    .frame(width: 96, height: 96)
                                    .clipShape(RoundedRectangle(cornerRadius: 10))
                                    .accessibilityHidden(true)

                                    Text(profile.displayName(for: language))
                                        .font(TLFont.sans(13, .semibold))
                                        .foregroundStyle(TLColor.fg)
                                        .lineLimit(2)
                                        .multilineTextAlignment(.center)
                                        .frame(width: 96)
                                }
                                .frame(width: 96)
                                .contentShape(Rectangle())
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
    }
}