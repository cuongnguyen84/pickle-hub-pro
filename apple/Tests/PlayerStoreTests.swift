import Foundation
import Testing
@testable import ThePickleHub

/// Covers bundled players.json decoding, diacritic folding, and search and related-player behavior.
struct PlayerStoreTests {
    @Test
    func foldStripsVietnameseDiacritics() {
        #expect(PlayerStore.fold("Lý Hoàng Nam") == "ly hoang nam")
        #expect(PlayerStore.fold("Đỗ Minh Quân") == "do minh quan")
        #expect(PlayerStore.fold("Anna Leigh Waters") == "anna leigh waters")
        #expect(PlayerStore.fold("") == "")
    }

    @Test
    func decodeParsesEnvelopeAndRejectsWrongSchema() throws {
        let json = """
        {
          "schemaVersion": 1,
          "generatedAt": "2025-01-01T00:00:00Z",
          "players": [
            {
              "slug": "test-player",
              "name": "Test Player",
              "country": {
                "en": "United States",
                "vi": "Hoa Kỳ"
              },
              "countryCode": "US",
              "tourLabel": "PPA Tour",
              "hasVi": false,
              "titles": [],
              "bio": {
                "en": [],
                "vi": []
              },
              "faq": {
                "en": [],
                "vi": []
              }
            }
          ]
        }
        """

        let export = try PlayerStore.decode(Data(json.utf8))
        #expect(export.players.count == 1)
        #expect(export.players.first?.slug == "test-player")

        let wrongSchemaJSON = json.replacingOccurrences(
            of: "\"schemaVersion\": 1",
            with: "\"schemaVersion\": 99"
        )

        do {
            _ = try PlayerStore.decode(Data(wrongSchemaJSON.utf8))
            Issue.record("Expected decoding to reject schema version 99.")
        } catch let error as PlayerDataError {
            if case .unsupportedSchemaVersion(99) = error {
                // Expected error.
            } else {
                Issue.record("Received an unexpected PlayerDataError: \(error)")
            }
        } catch {
            Issue.record("Received an unexpected error: \(error)")
        }
    }

    @Test
    @MainActor
    func bundledDataLoadsAndSearches() async throws {
        let store = PlayerStore()
        await store.loadIfNeeded()

        #expect(store.loadState == .loaded)
        #expect(store.profiles.count >= 30)

        let waters = try #require(store.player(slug: "anna-leigh-waters"))
        #expect(store.search("ly hoang nam").contains { $0.slug == "ly-hoang-nam" })
        #expect(store.search("").count == store.profiles.count)

        let related = store.related(to: waters)
        #expect(!related.contains { $0.slug == waters.slug })
        #expect(!related.isEmpty)
    }
}