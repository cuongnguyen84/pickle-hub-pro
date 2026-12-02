import Foundation
import SwiftUI

struct PlayersHubView: View {
    @State private var store = PlayerStore()
    @State private var newsViewModel = PlayerNewsViewModel(
        provider: SupabasePlayerNewsProvider()
    )
    @State private var query = ""

    private let language = PlayerLanguage.current

    private let columns = [
        GridItem(.flexible(minimum: 0), spacing: 12, alignment: .top),
        GridItem(.flexible(minimum: 0), spacing: 12, alignment: .top)
    ]

    var body: some View {
        let results = store.search(query).map { PlayerCard(profile: $0) }

        GeometryReader { geometry in
            ScrollView {
                if store.profiles.isEmpty,
                   store.loadState == .notLoaded || store.loadState == .loading {
                    loadingContent
                        .frame(
                            maxWidth: .infinity,
                            minHeight: geometry.size.height
                        )
                } else if store.profiles.isEmpty,
                          case .failed(let message) = store.loadState {
                    failureContent(message: message)
                        .frame(
                            maxWidth: .infinity,
                            minHeight: geometry.size.height
                        )
                } else if results.isEmpty {
                    emptyContent
                        .frame(
                            maxWidth: .infinity,
                            minHeight: geometry.size.height
                        )
                } else {
                    LazyVGrid(columns: columns, spacing: 12) {
                        ForEach(results, id: \.slug) { card in
                            NavigationLink(value: card.slug) {
                                PlayerCardView(card: card, language: language)
                            }
                            .buttonStyle(.plain)
                            .accessibilityHint(
                                Text(
                                    String(
                                        localized: "players.card.accessibilityHint",
                                        defaultValue: "Mở thông tin vận động viên"
                                    )
                                )
                            )
                        }
                    }
                    .padding(16)
                }
            }
            .scrollBounceBehavior(.always, axes: .vertical)
            .refreshable {
                await store.refresh()
            }
        }
        .font(TLFont.sans(16, .regular))
        .foregroundStyle(TLColor.fg)
        .background(TLColor.bg.ignoresSafeArea())
        .tint(TLColor.accentText)
        .navigationTitle(
            String(
                localized: "players.title",
                defaultValue: "Vận động viên"
            )
        )
        .searchable(
            text: $query,
            prompt: String(
                localized: "players.searchPrompt",
                defaultValue: "Tìm vận động viên"
            )
        )
        .autocorrectionDisabled()
        .navigationDestination(for: String.self) { slug in
            if let profile = store.player(slug: slug) {
                PlayerDetailView(
                    profile: profile,
                    language: language,
                    newsViewModel: newsViewModel,
                    related: store.related(to: profile)
                )
            } else {
                Text(
                    String(
                        localized: "players.notFound",
                        defaultValue: "Không tìm thấy hồ sơ vận động viên."
                    )
                )
                .font(TLFont.sans(16, .regular))
                .foregroundStyle(TLColor.fg2)
                .multilineTextAlignment(.center)
                .padding(24)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .background(TLColor.bg.ignoresSafeArea())
            }
        }
        .task {
            await store.loadIfNeeded()
        }
    }

    private var loadingContent: some View {
        ProgressView(
            String(
                localized: "players.loading",
                defaultValue: "Đang tải vận động viên..."
            )
        )
        .font(TLFont.sans(15, .regular))
        .foregroundStyle(TLColor.fg2)
    }

    private func failureContent(message: String) -> some View {
        ContentUnavailableView {
            Label(
                String(
                    localized: "players.loadError.title",
                    defaultValue: "Không thể tải danh sách vận động viên"
                ),
                systemImage: "exclamationmark.triangle"
            )
            .font(TLFont.sans(20, .semibold))
            .foregroundStyle(TLColor.fg)
        } description: {
            Text(verbatim: message)
                .font(TLFont.sans(14, .regular))
                .foregroundStyle(TLColor.fg2)
        } actions: {
            Button(
                String(
                    localized: "players.retry",
                    defaultValue: "Thử lại"
                )
            ) {
                Task {
                    await store.loadIfNeeded()
                }
            }
            .font(TLFont.sans(15, .semibold))
            .buttonStyle(.borderedProminent)
        }
    }

    private var emptyContent: some View {
        let hasQuery = !query.trimmingCharacters(
            in: .whitespacesAndNewlines
        ).isEmpty

        return ContentUnavailableView {
            Label(
                hasQuery
                    ? String(
                        localized: "players.emptySearch.title",
                        defaultValue: "Không tìm thấy vận động viên"
                    )
                    : String(
                        localized: "players.emptyCollection.title",
                        defaultValue: "Chưa có vận động viên"
                    ),
                systemImage: hasQuery ? "magnifyingglass" : "person.2"
            )
            .font(TLFont.sans(20, .semibold))
            .foregroundStyle(TLColor.fg)
        } description: {
            Text(
                hasQuery
                    ? String(
                        localized: "players.emptySearch.hint",
                        defaultValue: "Thử tìm bằng tên, quốc gia hoặc hệ thống giải đấu khác."
                    )
                    : String(
                        localized: "players.emptyCollection.hint",
                        defaultValue: "Kéo xuống để tải lại danh sách vận động viên."
                    )
            )
            .font(TLFont.sans(14, .regular))
            .foregroundStyle(TLColor.fg2)
        }
    }
}