---
created: 2026-12-29
title: The service worker caches failed file requests
severity: high
source: .planning/audits/drift-2026-12-29.md
---

## Problem

Commit `0364ff5` added a `res.ok` check for page loads only. The asset branch still stores any response and serves it cache first, so one 404 on the bundle can leave a blank page. Same pitfall, half fixed.

Evidence: `sw.js:17` (checked) against `sw.js:20` (not checked); `.planning/audits/coverage-2026-12-28.md:37-42`

## Suggested fix

Add the `res.ok` check to the asset branch in both copies of `sw.js` and bump `CACHE`.

## Done 2027-01-02

Jadefall has an orbfall build target (`scripts/orbfall.mjs`, jadefall 6c272bd); this build is its first export, from jadefall `main`.
