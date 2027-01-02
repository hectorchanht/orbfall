---
created: 2026-12-29
title: A fresh export undoes edits made only in this repo
severity: high
source: .planning/audits/drift-2026-12-29.md
---

## Problem

This repo holds build output plus hand edits that the source does not have. The source `sw.js` has no `res.ok` check at all and uses cache name `jadefall-v4` (here `orbfall-v4`). The source title, og/twitter tags and manifest name say `玉降 JADEFALL`, with `jadefall.dawnstudio.app` URLs. Only the series name has a test here; the `sw.js` fix and the og URLs do not. The previous audit gives the source cache name as `jadefall-v1`; `origin/main` has had `jadefall-v4` since 2026-12-27.

Evidence: `sw.js:2,17`, `index.html:9-23`, `manifest.webmanifest:2-4`; `jadefall` origin/main `public/sw.js`, `index.html`, `public/manifest.webmanifest`; `.planning/audits/coverage-2026-12-28.md:56-58`

## Suggested fix

Give the source build an Orbfall target that writes these values, and move the `sw.js` fix there. Until then, add tests here for the `sw.js` check and the og URLs.

## Done 2027-01-02

Jadefall has an orbfall build target (`scripts/orbfall.mjs`, jadefall 6c272bd); this build is its first export, from jadefall `main`.
