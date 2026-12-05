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

    /// Two US profiles, one VN profile, one profile with an empty countryCode.
    @MainActor
    private func makeCountryFilterStore() throws -> PlayerStore {
        let json = """
        {
          "schemaVersion": 1,
          "generatedAt": "2025-01-01T00:00:00Z",
          "players": [
            {
              "slug": "anna-leigh-waters",
              "name": "Anna Leigh Waters",
              "country": { "en": "United States", "vi": "Hoa Kỳ" },
              "countryCode": "us",
              "tourLabel": "PPA Tour",
              "hasVi": false,
              "titles": [],
              "bio": { "en": [], "vi": [] },
              "faq": { "en": [], "vi": [] }
            },
            {
              "slug": "ben-johns",
              "name": "Ben Johns",
              "country": { "en": "United States", "vi": "Hoa Kỳ" },
              "countryCode": "US",
              "tourLabel": "PPA Tour",
              "hasVi": false,
              "titles": [],
              "bio": { "en": [], "vi": [] },
              "faq": { "en": [], "vi": [] }
            },
            {
              "slug": "ly-hoang-nam",
              "name": "Lý Hoàng Nam",
              "country": { "en": "Vietnam", "vi": "Việt Nam" },
              "countryCode": "vn",
              "tourLabel": "PPA Tour",
              "hasVi": true,
              "titles": [],
              "bio": { "en": [], "vi": [] },
              "faq": { "en": [], "vi": [] }
            },
            {
              "slug": "no-country-player",
              "name": "No Country Player",
              "country": { "en": "", "vi": "" },
              "countryCode": "",
              "tourLabel": "PPA Tour",
              "hasVi": false,
              "titles": [],
              "bio": { "en": [], "vi": [] },
              "faq": { "en": [], "vi": [] }
            }
          ]
        }
        """

        let export = try PlayerStore.decode(Data(json.utf8))
        return PlayerStore(profiles: export.players)
    }

    @Test
    @MainActor
    func countriesListsOnlyCountriesWithProfiles() throws {
        let store = try makeCountryFilterStore()

        // Sorted by display name in the requested language, each code once.
        // The empty countryCode profile contributes no country.
        let english = store.countries(for: .en)
        #expect(english.map(\.code) == ["us", "vn"])
        #expect(!english.contains { $0.code.isEmpty })

        let vietnamese = store.countries(for: .vi)
        #expect(vietnamese.map(\.code) == ["us", "vn"])
        #expect(vietnamese.first { $0.code == "us" }?.name.vi == "Hoa Kỳ")
        #expect(vietnamese.first { $0.code == "vn" }?.name.vi == "Việt Nam")

        // "All" is a Menu row (the nil selection) in PlayersHubView, not a
        // store country, so it never appears here.
        #expect(!english.contains { $0.code == "all" })
    }

    @Test
    @MainActor
    func countryFilterCombinesWithSearch() throws {
        let store = try makeCountryFilterStore()

        // No filter means every profile, including the empty-countryCode one.
        #expect(store.filtered(query: "", countryCode: nil).count == 4)
        #expect(store.filtered(query: "", countryCode: "").count == 4)

        // Country codes match case-insensitively; the fixture mixes "us"/"US".
        let us = store.filtered(query: "", countryCode: "us")
        #expect(us.map(\.slug).sorted() == ["anna-leigh-waters", "ben-johns"])
        #expect(store.filtered(query: "", countryCode: "US").count == 2)

        // Search and country apply together.
        #expect(
            store.filtered(query: "anna", countryCode: "us").map(\.slug)
                == ["anna-leigh-waters"]
        )
        #expect(store.filtered(query: "anna", countryCode: "vn").isEmpty)
        #expect(
            store.filtered(query: "ly hoang nam", countryCode: "vn").map(\.slug)
                == ["ly-hoang-nam"]
        )

        // Unfiltered search is unchanged.
        #expect(store.search("anna").map(\.slug) == ["anna-leigh-waters"])

        // A profile with an empty countryCode only surfaces under "all".
        #expect(
            store.filtered(query: "no country", countryCode: nil).map(\.slug)
                == ["no-country-player"]
        )
        #expect(store.filtered(query: "no country", countryCode: "us").isEmpty)
        #expect(store.filtered(query: "", countryCode: "vn").count == 1)
    }
}
