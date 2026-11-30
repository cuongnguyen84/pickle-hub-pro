import Foundation
import Observation

/// Pure version comparison and banner visibility rules for the in-app
/// update notice. Kept separate from storage and networking so the rules
/// are unit testable, following the ReviewPromptPolicy pattern.
enum AppUpdatePolicy {
    /// Compares two dotted version strings numerically, component by
    /// component. Missing trailing components count as 0, so "2.4" and
    /// "2.4.0" compare equal; components are compared as numbers, so
    /// "2.10" is newer than "2.9". Non-numeric components count as 0.
    static func compare(_ lhs: String, _ rhs: String) -> ComparisonResult {
        let a = components(of: lhs)
        let b = components(of: rhs)
        for index in 0..<max(a.count, b.count) {
            let x = index < a.count ? a[index] : 0
            let y = index < b.count ? b[index] : 0
            if x != y { return x < y ? .orderedAscending : .orderedDescending }
        }
        return .orderedSame
    }

    static func isNewer(storeVersion: String, than currentVersion: String) -> Bool {
        compare(storeVersion, currentVersion) == .orderedDescending
    }

    /// The banner shows only when the store sells a version newer than the
    /// running build and the user has not already dismissed that version.
    static func shouldShow(storeVersion: String?, currentVersion: String, dismissedVersion: String?) -> Bool {
        guard let storeVersion, isNewer(storeVersion: storeVersion, than: currentVersion) else {
            return false
        }
        return dismissedVersion != storeVersion
    }

    private static func components(of version: String) -> [Int] {
        version.split(separator: ".").map { Int($0) ?? 0 }
    }
}

/// The slice of the iTunes lookup payload the update check needs. Sendable
/// so the decoded value can cross from the fetch into the main-actor store.
struct StoreVersionInfo: Decodable, Sendable {
    let version: String
    let storeURL: URL

    private struct Response: Decodable {
        struct Result: Decodable {
            let version: String
            let trackViewUrl: String?
        }
        let results: [Result]
    }

    /// Decodes a lookup response body; nil when the payload has no result.
    static func decode(from data: Data) -> StoreVersionInfo? {
        guard let response = try? JSONDecoder().decode(Response.self, from: data),
              let first = response.results.first else { return nil }
        let url = first.trackViewUrl.flatMap(URL.init(string:)) ?? AppStoreLookup.fallbackStoreURL
        return StoreVersionInfo(version: first.version, storeURL: url)
    }
}

enum AppStoreLookup {
    /// The app's own App Store identity (id 6759968026, VN storefront).
    static let lookupURL = URL(string: "https://itunes.apple.com/lookup?id=6759968026&country=vn")!
    static let fallbackStoreURL = URL(string: "https://apps.apple.com/vn/app/thepicklehub-tournaments/id6759968026")!

    /// Fetches the version currently sold on the App Store. Every failure
    /// (offline, non-200, malformed payload) returns nil: the update check
    /// is best-effort and must never surface an error to the user.
    static func fetchStoreVersion(session: URLSession = .shared) async -> StoreVersionInfo? {
        do {
            let (data, response) = try await session.data(from: lookupURL)
            guard let http = response as? HTTPURLResponse, http.statusCode == 200 else { return nil }
            return StoreVersionInfo.decode(from: data)
        } catch {
            return nil
        }
    }
}

/// Update-notice store: runs the store-version check and remembers which
/// version the user dismissed. Main-actor confined like ReviewPromptStore;
/// the network fetch itself runs off-actor and only the decoded,
/// Sendable result crosses back.
@MainActor
@Observable
final class AppUpdateStore {
    static let shared = AppUpdateStore()

    private let defaults: UserDefaults
    private let dismissedKey = "appUpdate.dismissedVersion"
    private let currentVersion: String
    @ObservationIgnored private var isChecking = false

    /// The store version the banner offers, when one is newer than the
    /// running build and not dismissed. Nil hides the banner.
    private(set) var availableVersion: String?
    private(set) var storeURL: URL = AppStoreLookup.fallbackStoreURL

    init(defaults: UserDefaults = .standard, currentVersion: String? = nil) {
        self.defaults = defaults
        self.currentVersion = currentVersion
            ?? Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String
            ?? "0"
    }

    var dismissedVersion: String? {
        defaults.string(forKey: dismissedKey)
    }

    /// Best-effort check, run at launch and on every return to the
    /// foreground. Silent on failure; never blocks app startup.
    func checkForUpdate() async {
        guard !isChecking else { return }
        isChecking = true
        defer { isChecking = false }
        guard let info = await AppStoreLookup.fetchStoreVersion() else { return }
        if AppUpdatePolicy.shouldShow(storeVersion: info.version,
                                      currentVersion: currentVersion,
                                      dismissedVersion: dismissedVersion) {
            availableVersion = info.version
            storeURL = info.storeURL
        } else {
            availableVersion = nil
        }
    }

    /// Testable core of the check: applies a fetched store version to the
    /// banner state without any networking.
    func applyStoreVersion(_ info: StoreVersionInfo?) {
        guard let info else { return }
        if AppUpdatePolicy.shouldShow(storeVersion: info.version,
                                      currentVersion: currentVersion,
                                      dismissedVersion: dismissedVersion) {
            availableVersion = info.version
            storeURL = info.storeURL
        } else {
            availableVersion = nil
        }
    }

    /// Hides the banner for the offered version; a newer store version
    /// shows it again.
    func dismiss() {
        if let availableVersion {
            defaults.set(availableVersion, forKey: dismissedKey)
        }
        availableVersion = nil
    }
}
