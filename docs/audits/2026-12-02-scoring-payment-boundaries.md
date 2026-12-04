# Scoring/payment boundary review — 2 December 2026

Pinned source: 54c91c221c1453403c73858b14f0ec39d5f86f51. Scoped review, no application wording or code edits.

QuickTable score saving is separated into src/lib/quickTableScoreSave.ts with injected version lookup, commit and feedback interfaces. useQuickTableMutations supplies Supabase adapters, tracks pending state in finally, and propagates rejected saves. The helper requires an explicit success acknowledgement and distinguishes lookup failure, stale version, downstream lock and permission failure.

Payment claim response validation is isolated in src/lib/payment/claimState.ts. QRPaymentStep calls the transport and updates parent state only after confirmedPaymentClaim validates order identity, affirmative acknowledgement, persisted claim state and parseable timestamp. A transfer claim is not evidence of settlement.

Targeted current-source tests passed: src/lib/__tests__/quickTableScoreSave.test.ts and src/lib/payment/__tests__/claimState.test.ts — two files / 19 tests, zero failures. Test run used exact matching package/lock dependency cache. No new coupling defect was established by this scoped review, so no refactor was made.

T12 reviewed save/claim boundaries: CLOSED SCOPED. This does not close other page boundaries, payment settlement correctness, browser retry acceptance or authenticated staging journeys. T04/T05 remain independent.
