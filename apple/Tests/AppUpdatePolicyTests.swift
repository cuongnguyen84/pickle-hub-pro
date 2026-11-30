import Foundation
import Testing
@testable import ThePickleHub

/// In-app update notice: pure version comparison and per-version dismissal
/// rules, plus the UserDefaults-backed store behavior around them.
struct AppUpdatePolicyTests {
    @Test func equalVersionsAreNotNewer() {
        #expect(AppUpdatePolicy.compare("2.4.0", "2.4.0") == .orderedSame)
        #expect(!AppUpdatePolicy.isNewer(storeVersion: "2.4.0", than: "2.4.0"))
    }

    @Test func missingTrailingComponentsCountAsZero() {
        #expect(AppUpdatePolicy.compare("2.4", "2.4.0") == .orderedSame)
        #expect(AppUpdatePolicy.compare("2.4.0", "2.4") == .orderedSame)
        #expect(!AppUpdatePolicy.isNewer(storeVersion: "2.4", than: "2.4.0"))
        #expect(AppUpdatePolicy.isNewer(storeVersion: "2.4.1", than: "2.4"))
    }

    @Test func componentsCompareNumericallyNotLexically() {
        #expect(AppUpdatePolicy.isNewer(storeVersion: "2.10.0", than: "2.9.0"))
        #expect(!AppUpdatePolicy.isNewer(storeVersion: "2.9.0", than: "2.10.0"))
        #expect(AppUpdatePolicy.isNewer(storeVersion: "3.0", than: "2.99.99"))
    }

    @Test func olderStoreVersionIsNotNewer() {
        #expect(AppUpdatePolicy.compare("2.3.9", "2.4.0") == .orderedAscending)
        #expect(!AppUpdatePolicy.isNewer(storeVersion: "2.3.9", than: "2.4.0"))
    }

    @Test func shouldShowNeedsNewerUndismissedVersion() {
        #expect(AppUpdatePolicy.shouldShow(storeVersion: "2.5.0", currentVersion: "2.4.0", dismissedVersion: nil))
        #expect(!AppUpdatePolicy.shouldShow(storeVersion: "2.4.0", currentVersion: "2.4.0", dismissedVersion: nil))
        #expect(!AppUpdatePolicy.shouldShow(storeVersion: nil, currentVersion: "2.4.0", dismissedVersion: nil))
        // Dismissed for this exact version: stays hidden.
        #expect(!AppUpdatePolicy.shouldShow(storeVersion: "2.5.0", currentVersion: "2.4.0", dismissedVersion: "2.5.0"))
        // Dismissed an older version: the newer one shows again.
        #expect(AppUpdatePolicy.shouldShow(storeVersion: "2.6.0", currentVersion: "2.4.0", dismissedVersion: "2.5.0"))
    }

    @Test func lookupPayloadDecodesVersionAndStoreURL() {
        let json = #"{"resultCount":1,"results":[{"version":"2.5.0","trackViewUrl":"https://apps.apple.com/vn/app/thepicklehub-tournaments/id6759968026"}]}"#
        let info = StoreVersionInfo.decode(from: Data(json.utf8))
        #expect(info?.version == "2.5.0")
        #expect(info?.storeURL.absoluteString.contains("id6759968026") == true)
        #expect(StoreVersionInfo.decode(from: Data(#"{"resultCount":0,"results":[]}"#.utf8)) == nil)
        #expect(StoreVersionInfo.decode(from: Data("not json".utf8)) == nil)
    }

    @MainActor
    @Test func storeShowsThenDismissesPerVersion() {
        let defaults = UserDefaults(suiteName: "AppUpdateTests-\(UUID().uuidString)")!
        let store = AppUpdateStore(defaults: defaults, currentVersion: "2.4.0")
        let offer = StoreVersionInfo(version: "2.5.0", storeURL: AppStoreLookup.fallbackStoreURL)
        store.applyStoreVersion(offer)
        #expect(store.availableVersion == "2.5.0")
        store.dismiss()
        #expect(store.availableVersion == nil)
        #expect(store.dismissedVersion == "2.5.0")
        // The same version stays hidden for a fresh store over the same defaults.
        let reloaded = AppUpdateStore(defaults: defaults, currentVersion: "2.4.0")
        reloaded.applyStoreVersion(offer)
        #expect(reloaded.availableVersion == nil)
        // A newer version shows again.
        reloaded.applyStoreVersion(StoreVersionInfo(version: "2.6.0", storeURL: AppStoreLookup.fallbackStoreURL))
        #expect(reloaded.availableVersion == "2.6.0")
        // An equal or older store version never shows.
        let upToDate = AppUpdateStore(defaults: defaults, currentVersion: "2.6.0")
        upToDate.applyStoreVersion(StoreVersionInfo(version: "2.6.0", storeURL: AppStoreLookup.fallbackStoreURL))
        #expect(upToDate.availableVersion == nil)
    }
}
