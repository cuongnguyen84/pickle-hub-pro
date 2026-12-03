import SwiftUI

/// Primary tab shell. Shop takes the centre slot and moves
/// the displaced Social and Tools surfaces into a visible More tab. A build
/// without both Shop gates retains the existing five-tab navigation.
/// Rankings, Tournaments and Profile are reached from the Home toolbar,
/// like the web header — they are first-class, not behind a hamburger menu.
struct AppTabView: View {
    enum Tab: String, Hashable {
        case home, live, social, shop, feed, tools, more
    }

    @Environment(SessionStore.self) private var session
    @State private var selection: Tab

    /// RootView mounts this shell only once the session state has settled
    /// (bootstrap shows a spinner while `.unknown`), so the initial tab can
    /// be decided from the settled signed-in flag with no flicker: members
    /// land on the Feed, guests on Home - the same rule as the web, where
    /// signed-in users are routed to /feed.
    init(sessionSignedIn: Bool) {
        _selection = State(initialValue: Self.initialTab(sessionSignedIn: sessionSignedIn))
    }

    var body: some View {
        TabView(selection: $selection) {
            homeTab
                .tag(Tab.home)
                .tabItem { Label("Trang chủ", systemImage: "house.fill") }

            LiveView()
                .tag(Tab.live)
                .tabItem { Label("Trực tiếp", systemImage: "dot.radiowaves.up.forward") }

            if ShopFeatureGate.isEnabled {
                NavigationStack { ShopHomeView() }
                    .tag(Tab.shop)
                    .tabItem { Label(String(localized: "tab.shop", defaultValue: "Chợ", comment: "Tab bar: Shop"), systemImage: "storefront.fill") }
            } else {
                SocialHubView()
                    .tag(Tab.social)
                    .tabItem { Label("Social", systemImage: "calendar.badge.plus") }
            }

            NavigationStack { FeedView() }
                .tag(Tab.feed)
                .tabItem { Label("Bảng tin", systemImage: "newspaper.fill") }

            if ShopFeatureGate.isEnabled {
                moreTab
                    .tag(Tab.more)
                    .tabItem { Label(String(localized: "tab.more", defaultValue: "Thêm", comment: "Tab bar: More (not Add)"), systemImage: "ellipsis.circle.fill") }
            } else {
                ToolsView()
                    .tag(Tab.tools)
                    .tabItem { Label("Công cụ", systemImage: "wrench.adjustable.fill") }
            }
        }
        .tint(TLColor.accent)
        // Auth flips move the user to their landing tab: signing in lands
        // on the Feed, signing out returns to Home. Identity refreshes that
        // keep the same signed-in flag leave the current tab alone.
        .onChange(of: session.state) { oldState, newState in
            selection = Self.tabAfterAuthChange(wasSignedIn: oldState.isSignedIn,
                                                 isSignedIn: newState.isSignedIn,
                                                 current: selection)
        }
        // Trợ lý AI chung (site-assistant): nút nổi trên mọi tab, ngay trên thanh tab.
        .assistantLauncher(page: SiteAssistant.page(for: selection), tab: selection.rawValue, bottomPadding: 61) { route($0) }
        // Chip bấm từ trợ lý trong sheet deep-link: sheet đã đóng, tab bar nhận việc điều hướng.
        .onChange(of: AssistantContextStore.shared.pendingRoute) { _, dest in
            guard let dest else { return }
            AssistantContextStore.shared.pendingRoute = nil
            route(dest)
        }
    }

    private func route(_ dest: SiteAssistant.Destination) {
        switch dest {
        case .tab(let t): selection = t
        case .home(let r):
            selection = .home
            homePath.append(r)
        case .web(let url): openURL(url)
        }
    }

    @Environment(\.openURL) private var openURL

    /// Landing tab when no launch argument overrides it: signed-in members
    /// land on the Feed, guests on Home.
    nonisolated static func defaultTab(sessionSignedIn: Bool) -> Tab {
        sessionSignedIn ? .feed : .home
    }

    /// The tab to select when the shell first appears. An explicit
    /// `-startTab` launch argument wins over the session default.
    nonisolated static func initialTab(sessionSignedIn: Bool, launchArgument: Tab?) -> Tab {
        launchArgument ?? defaultTab(sessionSignedIn: sessionSignedIn)
    }

    static func initialTab(sessionSignedIn: Bool) -> Tab {
        initialTab(sessionSignedIn: sessionSignedIn, launchArgument: launchArgumentTab)
    }

    /// Tab after an auth-state change: a sign-in flip selects the Feed, a
    /// sign-out flip selects Home, anything else keeps the current tab.
    nonisolated static func tabAfterAuthChange(wasSignedIn: Bool, isSignedIn: Bool, current: Tab) -> Tab {
        guard wasSignedIn != isSignedIn else { return current }
        return defaultTab(sessionSignedIn: isSignedIn)
    }

    /// The `-startTab <tab>` launch argument (lands in the UserDefaults
    /// argument domain), remapped through the Shop gate; nil when absent.
    /// Foundation for deep links.
    private static var launchArgumentTab: Tab? {
        guard let requested = UserDefaults.standard.string(forKey: "startTab").flatMap(Tab.init) else {
            return nil
        }
        return remappedLaunchTab(requested, shopEnabled: ShopFeatureGate.isEnabled)
    }

    /// Shop-gate remap for a requested tab: Shop needs the gate on, and
    /// with the gate on the displaced Social and Tools live under More.
    nonisolated static func remappedLaunchTab(_ requested: Tab, shopEnabled: Bool) -> Tab {
        if requested == .shop && !shopEnabled { return .home }
        if shopEnabled && (requested == .social || requested == .tools) { return .more }
        if requested == .more && !shopEnabled { return .home }
        return requested
    }

    private var moreTab: some View {
        NavigationStack {
            List {
                Section("Cộng đồng") {
                    NavigationLink {
                        SocialHubView()
                    } label: {
                        Label("Social", systemImage: "calendar.badge.plus")
                    }
                }
                Section("Tiện ích") {
                    NavigationLink {
                        ToolsView()
                    } label: {
                        Label("Công cụ", systemImage: "wrench.adjustable.fill")
                    }
                }
            }
            .scrollContentBackground(.hidden)
            .background(TLColor.bg)
            .navigationTitle(String(localized: "tab.more", defaultValue: "Thêm", comment: "Tab bar: More (not Add)"))
        }
    }

    @State private var homePath = Self.launchHomePath
    @State private var unreadCount = 0
    @State private var avatarURL: String?
    @State private var dupr: ProfileRepository.DuprChip?
    @State private var duprLoaded = false

    private var homeTab: some View {
        NavigationStack(path: $homePath) {
            HomeView {
                homePath = NavigationPath()
                selection = .live
            }
                .navigationTitle("ThePickleHub")
                .navigationDestination(for: HomeRoute.self) { route in
                    switch route {
                    case .shop: ShopHomeView()
                    case .tournaments: TournamentsView()
                    case .rankings: RankingsView()
                    case .players: PlayersHubView()
                    case .notifications: AuthenticationRequiredView { NotificationsView() }
                    case .search: SearchView()
                    case .profile: AuthenticationRequiredView { ProfileView() }
                    }
                }
                // Single full-width principal bar. Using one toolbar zone (not
                // leading + principal + trailing) is what stops the three groups
                // overlapping on narrow iPhones — SwiftUI's `.principal` floats
                // centre and reserves no space for the side groups.
                .toolbar {
                    ToolbarItem(placement: .principal) { homeTopBar }
                }
                .task {
                    unreadCount = await NotificationRepository().unreadCount()
                    avatarURL = try? await ProfileRepository().currentUserProfile().avatarURL
                    dupr = await ProfileRepository().duprChip()
                    duprLoaded = true
                }
        }
    }

    /// Review hooks live in the launch-argument UserDefaults domain only. They
    /// make release screenshots and UI smoke deterministic without changing
    /// normal navigation or silently falling back to fixtures in production.
    private static var launchHomePath: NavigationPath {
        var path = NavigationPath()
        guard ShopFeatureGate.isEnabled else { return path }
        if UserDefaults.standard.bool(forKey: "startShop") || UserDefaults.standard.bool(forKey: "startShopSearch") {
            path.append(HomeRoute.shop)
        }
        if UserDefaults.standard.bool(forKey: "startShopSearch") { path.append(ShopRoute.search) }
        if UserDefaults.standard.bool(forKey: "startShopCategory") {
            path.append(HomeRoute.shop)
            path.append(ShopRoute.category(.paddles))
        }
        if UserDefaults.standard.bool(forKey: "startShopProduct") || UserDefaults.standard.bool(forKey: "startShopVariant") {
            path.append(HomeRoute.shop)
            path.append(ShopRoute.product(ShopFixtures.products[1].slug))
        }
        if UserDefaults.standard.bool(forKey: "startShopStore") {
            path.append(HomeRoute.shop)
            path.append(ShopRoute.store(ShopFixtures.gearSeller.slug))
        }
        return path
    }

    /// Full-width Home header: prominent lime "cup" (tournaments) on the left,
    /// compact DUPR chip in the middle, smaller search / bell / avatar on the
    /// right. All in one HStack so the layout is deterministic — no overlap.
    private var homeTopBar: some View {
        HStack(spacing: 10) {
            // Cup — the hero action. Solid lime capsule so it clearly outranks
            // the secondary icon actions around it.
            Button { homePath.append(HomeRoute.tournaments) } label: {
                Image(systemName: "trophy.fill")
                    .font(.system(size: 15, weight: .bold))
                    .foregroundStyle(TLColor.accentInk)
                    .frame(width: 36, height: 32)
                    .background(TLColor.accent, in: Capsule())
            }
            .accessibilityLabel("Giải đấu")

            secondaryIcon("chart.bar.fill", label: String(localized: "Bảng xếp hạng")) {
                homePath.append(HomeRoute.rankings)
            }

            secondaryIcon("person.2.fill", label: String(localized: "players.title", defaultValue: "Vận động viên")) {
                homePath.append(HomeRoute.players)
            }

            Spacer(minLength: 6)

            // N6: only the rated chip is tappable (DuprHeaderChip renders
            // unlinked as a static label) — the web /dupr hop was a dead end.
            DuprHeaderChip(state: duprState) {
                homePath.append(HomeRoute.profile)
            }
            .layoutPriority(-1)          // yields width first if the row gets tight

            Spacer(minLength: 6)

            secondaryIcon("magnifyingglass", label: "Tìm kiếm") {
                homePath.append(HomeRoute.search)
            }
            secondaryIcon("bell.fill", label: "Thông báo") {
                homePath.append(HomeRoute.notifications)
            }
            .overlay(alignment: .topTrailing) {
                if unreadCount > 0 {
                    Circle().fill(TLColor.live).frame(width: 7, height: 7).offset(x: -7, y: 7)
                }
            }
            .accessibilityValue(unreadCount > 0 ? "Có thông báo mới" : "")

            NavigationLink { AuthenticationRequiredView { ProfileView() } } label: { toolbarAvatar }
                .accessibilityLabel("Hồ sơ")
        }
        .frame(maxWidth: .infinity)
    }

    /// Secondary toolbar action — smaller, lower-emphasis than the cup.
    private func secondaryIcon(_ system: String, label: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: system)
                .font(.system(size: 15, weight: .medium))
                .foregroundStyle(TLColor.accentText)
                .frame(width: 44, height: 44)   // ≥44pt hit target; glyph stays 15pt
                .contentShape(Rectangle())
        }
        .accessibilityLabel(label)
    }

    private var duprState: DuprHeaderChip.State {
        guard duprLoaded else { return .loading }
        guard let dupr else { return .unlinked }
        return .rated(rating: dupr.rating, delta: dupr.delta)
    }

    /// User's own avatar in the toolbar; falls back to the SF Symbol until the
    /// profile loads (or if they have no picture). Lime ring keeps it on-brand.
    private var toolbarAvatar: some View {
        Group {
            if let s = avatarURL, let url = URL(string: s) {
                AsyncImage(url: url) { img in
                    img.resizable().scaledToFill()
                } placeholder: {
                    Image(systemName: "person.crop.circle").foregroundStyle(TLColor.accentText)
                }
                .frame(width: 26, height: 26)
                .clipShape(Circle())
                .overlay(Circle().stroke(TLColor.accent, lineWidth: 1.5))
            } else {
                Image(systemName: "person.crop.circle.fill").foregroundStyle(TLColor.accentText)
            }
        }
    }
}

extension SessionStore.State {
    var isSignedIn: Bool {
        switch self {
        case .signedIn: return true
        case .unknown, .signedOut: return false
        }
    }
}
