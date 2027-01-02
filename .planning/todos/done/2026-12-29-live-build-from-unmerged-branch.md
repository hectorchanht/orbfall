---
created: 2026-12-29
title: The live build comes from a source branch that was never merged
severity: medium
source: .planning/audits/drift-2026-12-29.md
---

## Problem

Commit `7f9c536` records source `a11452c`. That commit is only on `origin/orbfall-icon-law`, not on `jadefall` main; `git cherry` also reports it as missing. Main differs from it by 42 files (+2634/-331, icons included). A build from main is therefore a much larger change than a routine release, and nothing in this repo says which one is intended.

Evidence: `git log 7f9c536`; in `jadefall`: `git branch -r --contains a11452c`, `git diff --stat a11452c origin/main -- src index.html public package.json`

## Suggested fix

Decide whether Orbfall ships from `jadefall` main or its own branch, merge or tag accordingly, and store the source commit in a file here.

## Done 2027-01-02

Jadefall has an orbfall build target (`scripts/orbfall.mjs`, jadefall 6c272bd); this build is its first export, from jadefall `main`.
