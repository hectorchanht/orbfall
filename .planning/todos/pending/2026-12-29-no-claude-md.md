---
created: 2026-12-29
title: There is no CLAUDE.md
severity: low
source: .planning/audits/drift-2026-12-29.md
---

## Problem

An agent gets no warning that this is build output, that `main` deploys to production on push, or that game fixes belong in `jadefall`. These facts are spread over the README, workflow comments and commit messages.

Evidence: no `CLAUDE.md` or `AGENTS.md` at the root; `README.md:9`; `tests/series-name.test.mjs:2-3`

## Suggested fix

Add a short CLAUDE.md with those three facts, the check commands and a link to `rulings.md`.
