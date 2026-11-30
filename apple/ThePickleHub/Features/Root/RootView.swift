import SwiftUI

struct RootView: View {
    @Environment(SessionStore.self) private var session
    @Environment(\.scenePhase) private var scenePhase

    var body: some View {
        ZStack {
            TLColor.bg.ignoresSafeArea()

            switch session.state {
            case .unknown:
                ProgressView().tint(TLColor.accentText)
            case .signedOut, .signedIn:
                AppTabView(sessionSignedIn: session.state.isSignedIn)
            }
        }
        .overlay(alignment: .top) {
            if AppUpdateStore.shared.availableVersion != nil {
                AppUpdateBannerView(store: AppUpdateStore.shared)
                    .transition(.move(edge: .top).combined(with: .opacity))
            }
        }
        .animation(.easeInOut(duration: 0.25), value: AppUpdateStore.shared.availableVersion)
        .task { await session.bootstrap() }
        .task { await AppUpdateStore.shared.checkForUpdate() }
        .onChange(of: scenePhase) { _, phase in
            if phase == .active {
                Task { await AppUpdateStore.shared.checkForUpdate() }
            }
        }
    }
}
