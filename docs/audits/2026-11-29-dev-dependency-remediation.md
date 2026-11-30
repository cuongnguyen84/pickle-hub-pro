# Build/development dependency remediation — 29 November 2026

Base: origin/main 33821c29. Before: npm audit reported 23 advisories (2 high,
19 moderate, 2 low), with zero production-only advisories. After compatible
updates: 8 moderate, zero high/critical/low; production-only recheck required in CI.

Vite 7.3.8 satisfies React SWC, Vitest and PWA plugin peer ranges. It avoids
jumping to Vite 8, outside the current PWA peer range. Explicit build targets
preserve the prior es2020/Chrome87/Edge88/Firefox78/Safari14 browser floor.
Updated fast-xml-parser and compatible lockfile transitive packages; a scoped
Typography override selects the patched selector parser within major 6.

Local checks: lint zero errors (36 pre-existing warnings), TypeScript build
check passed; 352 unit files passed / 5 skipped, 5,537 tests passed / 69 skipped.
Build and PWA service-worker generation passed. Strict bundle budgets passed:
INITIAL 229.8/280 KB gz, CODE 1,942.1/1,965 KB gz; blog chunks stay lazy and
individually capped. No budget threshold increased.

Eight moderate dev/build advisories remain in the Vitest mocker family and
Workbox glob/minimatch chain. This patch does not force incompatible majors or
claim a completely clean development tree. Existing skips are not acceptance
of staging/provider/device journeys. Required CI must pass before merge.
