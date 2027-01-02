---
created: 2026-12-29
title: Progress saved before 2026-12-07 is ignored
severity: high
source: .planning/audits/drift-2026-12-29.md
---

## Problem

The first bundle used `orbfall:save:v1..v3`, `orbfall:muted`, `orbfall:theme`, `orbfall:admin:v1`. Current code reads only `jadefall:*`; the live bundle has 0 `orbfall:` strings. Found in the 2026-12-28 audit, never filed as a todo, still true.

Evidence: `assets/index-CroCHFtk.js` (old keys), `assets/index-B3q_uz7s.js` (new keys only); source `jadefall` `src/lib/save.ts:87-89`; `.planning/audits/coverage-2026-12-28.md:28-35`

## Suggested fix

In `jadefall`, read the old keys when no new save exists, decide the rule for players who have both, test with an `orbfall:save:v3` fixture, then ship a build here.

## 2027-01-02

The oldest bundles, which document the old format, left the tree with this export; read them in git at 72612b4:assets/. The fix belongs in jadefall `src/lib/save.ts`.
