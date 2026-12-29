---
created: 2026-12-29
title: Two different theme colours
severity: low
source: .planning/audits/drift-2026-12-29.md
---

## Problem

The page says `#171208` (brown) and the manifest says `#0b0e1a` (blue-black), so the browser tab and the installed app can show different bar colours. The source has the same mismatch.

Evidence: `index.html:6`, `manifest.webmanifest:9`

## Suggested fix

Pick one value in `jadefall` and use it in both files.
