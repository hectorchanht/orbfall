---
created: 2026-12-29
title: README publish steps cannot be followed from the README alone
severity: medium
source: .planning/audits/drift-2026-12-29.md
---

## Problem

It names `~/workspace/game-sites/gh-push-dist.py` and `~/workspace/venvs/deploy/bin/python`. Neither exists on this Mac; an agent-board README describes the rebuild and push step as VM work, but this README does not name a machine. It also never names the source repo (`hectorchanht/jadefall`), the edits an export must keep, the `_routes.json` allowlist, or the test command.

Evidence: `README.md:9-11`, `README.en.md:9-11`; `ls` of both paths fails; `agent-board/tools/dawn-analytics-sync/README.md:14-15`

## Suggested fix

State the machine, the source repo and branch, the kept edits, `node dawn-publish.mjs sync .`, and `node --test tests/*.test.mjs`. Update both languages.

## Done 2027-01-02

Jadefall has an orbfall build target (`scripts/orbfall.mjs`, jadefall 6c272bd); this build is its first export, from jadefall `main`.
