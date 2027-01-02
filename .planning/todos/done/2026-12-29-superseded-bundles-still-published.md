---
created: 2026-12-29
title: Four old bundle files are still published
severity: low
source: .planning/audits/drift-2026-12-29.md
---

## Problem

Two JS and two CSS files from earlier releases (446,186 bytes) are referenced by no page, and `/assets/*` publishes them. Each release adds another pair.

Evidence: `assets/index-CroCHFtk.js`, `assets/index-C48vVCcC.js`, `assets/index-vDHxQ8RY.css`, `assets/index-BiEiIi9J.css`; `index.html:32-33`; `_routes.json:9`

## Suggested fix

Set a keep rule, for example current plus previous, and apply it at publish time. Git history keeps the rest. Fix the old-save todo first: the oldest bundle documents the old format.

## Done 2027-01-02

Jadefall has an orbfall build target (`scripts/orbfall.mjs`, jadefall 6c272bd); this build is its first export, from jadefall `main`.
