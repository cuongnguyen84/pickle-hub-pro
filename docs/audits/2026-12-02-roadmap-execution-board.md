# Roadmap execution board — 2 December 2026

Owner for implementation/review: current Codex session. Physical-device operator, key custodian and real buyer/seller participation are external dependencies, not completed work. This board does not configure background execution. No new score or completion percentage is assigned.

| Task | Workstream | Status | Closure requirement |
|---|---|---|---|
| T01 | Grant integration | CLOSED: merged + hosted grants/ledger verified | Verified service SELECT on all three tables; anon/authenticated denied; atomic ledger recorded |
| T02 | Schema upgrade | IN PROGRESS | 86 missing staging versions: reviewed rehearsal, containment, ledger/catalog parity |
| T03 | Staging containment | IN PROGRESS | Disable scheduler safely; isolate outbound triggers/providers; verify Pages bindings/SHA/noindex |
| T04 | Persisted journeys | WAIT T02/T03 | SW1–SW5 non-skipped UI, retry/negative and independent DB assertions |
| T05 | Atomicity | LOCAL SQL + RACES PASS; broader acceptance OPEN | Current-source races and score/bracket/OTP/payment invariant inventory |
| T06 | Dependencies / CodeQL | PR1191 MERGED; production verification OPEN | Post-merge build and deployed version read-back |
| T07 | DUPR | OPEN: key custody dependency | Encryption reader/writer parity, recovery, rotation/revocation, plaintext audit |
| T08 | Token lifecycle | OPEN | Review default-off drafts; SQL/races, sandbox delivery, rollout/read-back |
| T09 | Accessibility | PARTIAL; authenticated tasks wait T04 | Both themes, keyboard/focus/names and documented incomplete nodes |
| T10 | UI/UX journeys | WAIT T04 for full acceptance | Mobile/desktop task observations and loading/error/empty/retry evidence |
| T11 | Analytics | OPEN | GA4/DB same-window reconciliation, dedupe, classification provenance, PII audit |
| T12 | Boundaries | CLOSED SCOPED: score-save / payment-claim | Review scoring/payment coupling; scoped changes and regression only where demonstrated |
| T13 | Restore | IN PROGRESS | Actual backup recovery, integrity, measured RTO/RPO; synthetic drill separate |
| T14 | Release controls | OPEN | Strict quality/smoke and admin enforcement verified; corrected drift run passed; alert delivery and other deployment parity still open |
| T15 | Field performance | OPEN: field data dependency | Numeric VN-mobile LCP/INP/CLS p75 with window/sample/attribution |
| T16 | Bundle | BUILD/BUDGET PASS; route/field acceptance OPEN | Current route budgets and representative before/after |
| T17 | SEO | OPEN | Current URL dispositions, VI/EN links, 28-day GSC; /san alert investigation |
| T18 | Native device | WAIT physical device/operator | Signed build/device/OS/date; auth/push/offline/payment/locale/a11y/draft evidence |
| T19 | Retention | WAIT T11 + real 30-day cohort | Verified exclusion provenance and DB-reconciled repeat outcomes |
| T20 | Commerce | WAIT real buyer/seller participation | 5 usability participants; 20 buyers/2 sellers, paid-delivered thresholds and repeat |

## Execution order

T02/T03 → T04 → T09/T10 and authenticated reconciliation. T06/T12/T14/T16 and read-only T11/T17 proceed independently. T13 backup rehearsal proceeds only on confirmed isolated targets; production-backup acceptance stays separate. T18/T19/T20 cannot be certified from synthetic or simulator results.

## Evidence produced

- PR1191 merged at 54c91c221c1453403c73858b14f0ec39d5f86f51 after required checks passed.
- SQL rerun: 62 files / 1,877 assertions, zero failures/skips.
- Staging full ledger: 361 versus pinned main 447, 86 missing, zero staging-only.
- Staging cron on / two active jobs / one direct outbound-trigger indicator: not contained.
- Synthetic restore result: see 2026-12-02-synthetic-restore-drill.json. This does not close T13.

## Restore execution update

Synthetic backup restore PASS (scoped aggregate checks). Full result and failed-attempt history: 2026-12-02-synthetic-restore-drill.json. No production RTO/RPO or key/storage recovery acceptance is claimed.

## Final local recovery verification

T13 synthetic recovery subtask: CLOSED LOCAL. Final restored database passes 62 SQL files / 1,877 assertions with no skips or failures. Earlier aggregate-only PASS was insufficient and superseded after ACL and Vault checks. See restore-rehearsal-runbook and restored-sql-tests reports. OPS-1 real-backup RTO/RPO remains OPEN.

Release controls fresh API read and merge-commit workflow results are retained in 2026-12-02-release-controls.json; unavailable permissions or absent workflows are not PASS.

## Production grant integration and release verification

T01 CLOSED: applied the exact reviewed three-service-SELECT migration and its ledger entry atomically to production, then independently read back all three service grants and browser denials. Production ledger count is now 447. See 2026-12-02-service-grant-rollout.json.

Deploy guard rerun 46856780297 attempt 2 completed successfully after the correction. Quality, Security and smoke push workflows also passed for merge commit 54c91c22. This establishes scoped migration integration and enforced checks, not complete schema equivalence, provider alert delivery, or all production journeys.

T02 review inventory now covers all 86 missing versions against the pinned source; conservative scheduling/network/secret/destructive/authorization flags are in 2026-12-02-staging-upgrade-review.json. Flags are triage, not a safe-to-apply verdict.

## Current-source build

Build at 54c91c221c1453403c73858b14f0ec39d5f86f51 passed using an exactly matching package/lock dependency cache. Initial first-paint gzip 230.2/280 KB; code gzip 2006.2/2015 KB, only 8.8 KB headroom; blog aggregate 925.2 KB is reported separately and not enforced as a total. No optimization or before/after improvement is claimed. T16 remains open for representative route/video acceptance and artifact review. See 2026-12-02-bundle-budget.json.

## Next dependency gates

1. T02/T03: review all missing staging SQL bodies and backup/recovery path, scheduler/trigger containment and Pages pairing before any hosted migration/fixtures. Keyword inventory alone does not authorize applying all 86 migrations.
2. T04: implement and execute all SW1–SW5 against isolated, schema-current staging with independent DB assertions.
3. T07/T08/T11/T12/T17: current-source security/lifecycle/boundary reviews and read-only production/analytics/SEO evidence can proceed independently.
4. T13 real-backup, T15 numeric field evidence, T18 physical device, T19 valid 30-day cohort and T20 real buyer/seller pilot retain external/data dependencies.

Task split and the local recovery subtask are complete. The overall roadmap remains incomplete and has not been rescored. No background agents or automatic completion jobs were configured by this execution.

## Product and boundary evidence

Fresh read-only product snapshot succeeded for the previous 30 full Vietnam calendar days. QuickTable: 32 tables / 21 creators / 6 scored / 1 completed; two creators had prior tables. This is not intent classification or 30-day retention. Social Events had no new registration sample in the window; all 27 legacy publication timestamps remain unknown. Current reports are under 2026-12-02-product-evidence/. T11 remains open for GA4 delivery/dedupe/PII reconciliation.

T12 scoped save/claim module review and 19/19 targeted tests passed; no demonstrated defect justified a refactor. See scoring-payment-boundaries report. Authenticated UI/payment settlement acceptance remains separate.

## Catalog inventory gate

Fresh public-catalog comparison was executed read-only against production and staging. Production ledger equality does not establish catalog equality. Raw production catalog difference count: 2,822; staging: 3,388. These are object-level inventory differences, not vulnerability counts. Triage ignoring ACL grantor identity is recorded separately; structural, owner, policy, grant-option and effective-role behavior still need review. Do not fix these wholesale from counts. See public-catalog-comparison and catalog-grantor-triage reports. T02/DB-1 remains OPEN.

## Final restored-race and device checks

Current-source race harnesses ran on the isolated restored keyed database: 272 capacity/stock/pending-limit/scoring/rollback assertions and 15 synchronized IndexNow final-slot races passed. Transport was a strict fixed-container psql wrapper; no TCP destination or DB_URL override was allowed. This does not close untested payment settlement or authenticated staging invariants. See 2026-12-02-restored-races.json.

Physical-device inventory returned nine known devices, all disconnected. No physical scenario was executed. The staging root request failed with a transport URLError; it is not evidence that staging itself is down or isolated. See 2026-12-02-device-staging-inventory.json.
