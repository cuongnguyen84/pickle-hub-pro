# Weekly product evidence — 2026-12-02

Read-only aggregate snapshot from Supabase Management API. No production writes.
No row-level IDs or personal data are included.

## QuickTable
Cohort: 2026-11-01 17:00:00+00 ≤ created_at < 2026-12-01 17:00:00+00; stage observed at 2026-12-02 10:41:56.344561+00.
Cross-query reconciliation: matches. Baseline observed at 2026-12-02 10:41:57.310522+00.

| Current observable stage | Tables | Creators with non-null creator ID |
|---|---:|---:|
| created_no_roster | 12 | 10 |
| roster_no_matches | 1 | 1 |
| matches_no_scores | 13 | 8 |
| scored | 5 | 4 |
| completed | 1 | 1 |
| **Exclusive stage total** | **32** | — |

Baseline aggregates: 32 tables; 6 with ≥1 non-null score pair (18.8%); 6 with a completed match; 37 completed matches; 1 currently completed; 0 archived; 21 creators.
Diagnostics: 0 team-registration table-stage associations; 0 tables with matches/no roster; 0 completed tables with no score pair.
Prior-table creator signal: 2/21 current-window creators had a table before the cohort (9.5%). This is exploratory, not a 30-day retention rate.

Interpretation limit: stored state does not reveal intent. Do not label a table as trial, abandoned, or a real event from this aggregate.

## Social Events
Cohort: 2026-11-01 17:00:00+00 ≤ registered_at/end_at < 2026-12-01 17:00:00+00; observed at 2026-12-02 10:41:57.2226+00.
Registration rows by source: `{}` (rows, not started journeys).
Past-scheduled-end events in published/completed status: 0; marked completed: 0; with a completed scored match: 0; completed + scored: 0.
All-time counts at observation: 27 Social Events and 107 registration rows.

## Server-observed publication and score writes
Observation window: 2026-11-01 17:00:00+00 ≤ transition timestamp < 2026-12-01 17:00:00+00; read at 2026-12-02 10:41:57.348132+00.
Observed Social Event publications: 0; rows with unknown publication timestamp: 27.
QuickTable qualifying score-write receipts in window: 3; all retained receipts: 6.
Publication timestamps and score receipts start after their respective rollouts, with no historical backfill. A legacy republish or score correction can produce observed evidence. These are not first-ever activation, intent, user funnel delivery or retention. Receipt rows disappear when their tournament is deleted.
Other tables above are current-state aggregates, not timestamped transition history. GA4 journeys, GSC, field CWV, native device tests, and Shop cohorts are not queried by this workflow.
