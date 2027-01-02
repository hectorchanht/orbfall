---
created: 2026-12-29
title: The game does not open offline after one visit
severity: medium
source: .planning/audits/drift-2026-12-29.md
---

## Problem

The header calls this an offline shell, but it precaches `/index.html`, which the live site answers with a 308 redirect, and it does not precache the JS and CSS bundles.

Evidence: `sw.js:1`, `sw.js:4-8`; live `/index.html` answers 308 (checked 2026-12-29); `.planning/audits/coverage-2026-12-28.md:44-48`

## Suggested fix

Use `/` as the cached shell and precache the hashed bundles from the build. Test: one online visit, then offline.

## 2027-01-02

Cause A (the kept redirect of /index.html) is fixed in jadefall 46c5a39. Cause B is open.
