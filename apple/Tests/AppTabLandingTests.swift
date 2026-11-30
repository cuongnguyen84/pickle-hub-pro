import Foundation
import Testing
@testable import ThePickleHub

/// Landing-tab rules for the tab shell: signed-in members land on the Feed,
/// guests on Home (the web routes signed-in users to /feed); an explicit
/// -startTab launch argument wins; auth flips move the user, refreshes do
/// not.
struct AppTabLandingTests {
    typealias Tab = AppTabView.Tab

    @Test func defaultTabFollowsSignInState() {
        #expect(AppTabView.defaultTab(sessionSignedIn: true) == .feed)
        #expect(AppTabView.defaultTab(sessionSignedIn: false) == .home)
    }

    @Test func launchArgumentWinsOverSessionDefault() {
        #expect(AppTabView.initialTab(sessionSignedIn: true, launchArgument: .live) == .live)
        #expect(AppTabView.initialTab(sessionSignedIn: false, launchArgument: .tools) == .tools)
        #expect(AppTabView.initialTab(sessionSignedIn: true, launchArgument: nil) == .feed)
        #expect(AppTabView.initialTab(sessionSignedIn: false, launchArgument: nil) == .home)
    }

    @Test func shopGateRemapIsPreserved() {
        // Gate off: Shop and More fall back to Home; other tabs pass through.
        #expect(AppTabView.remappedLaunchTab(.shop, shopEnabled: false) == .home)
        #expect(AppTabView.remappedLaunchTab(.more, shopEnabled: false) == .home)
        #expect(AppTabView.remappedLaunchTab(.social, shopEnabled: false) == .social)
        // Gate on: the displaced Social and Tools live under More.
        #expect(AppTabView.remappedLaunchTab(.social, shopEnabled: true) == .more)
        #expect(AppTabView.remappedLaunchTab(.tools, shopEnabled: true) == .more)
        #expect(AppTabView.remappedLaunchTab(.shop, shopEnabled: true) == .shop)
        #expect(AppTabView.remappedLaunchTab(.feed, shopEnabled: true) == .feed)
    }

    @Test func authFlipsMoveToTheLandingTab() {
        #expect(AppTabView.tabAfterAuthChange(wasSignedIn: false, isSignedIn: true, current: .tools) == .feed)
        #expect(AppTabView.tabAfterAuthChange(wasSignedIn: true, isSignedIn: false, current: .feed) == .home)
    }

    @Test func noFlipKeepsTheCurrentTab() {
        #expect(AppTabView.tabAfterAuthChange(wasSignedIn: true, isSignedIn: true, current: .live) == .live)
        #expect(AppTabView.tabAfterAuthChange(wasSignedIn: false, isSignedIn: false, current: .tools) == .tools)
    }
}
