---
created: 2026-12-29
title: No gate starts the game, and one ruled feature has no guard
severity: medium
source: .planning/audits/drift-2026-12-29.md
---

## Problem

CI checks the allowlist, HTTP status and the series name. A bundle that throws on load passes. The game focus lock depends on one script tag in `index.html` that no test here checks, and `.planning/rulings.md` lists only the series name.

Evidence: `.github/workflows/dawn-publish.yml:21-30`, `.github/workflows/rulings.yml:16`, `index.html:37-38`, `.planning/rulings.md:5`; `.planning/audits/coverage-2026-12-28.md:54`

## Suggested fix

Add one browser smoke test (starts without errors, focus lock loaded, old save loads) and list the focus lock in `rulings.md`.
