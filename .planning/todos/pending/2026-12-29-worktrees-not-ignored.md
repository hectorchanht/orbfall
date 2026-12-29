---
created: 2026-12-29
title: No .gitignore, so agent worktrees show as untracked and inflate scans
severity: low
source: .planning/audits/drift-2026-12-29.md
---

## Problem

`.claude/` is untracked in the main checkout. `git add -A` there could stage the worktrees. The dup sweep also scans them: it reported 5 clones / 124 lines, all copies of this repo itself. A clean export of the same commit reports 0 / 0.

Evidence: no `.gitignore` at the root; `git status` shows `?? .claude/`; sweep output in the audit

## Suggested fix

Add a `.gitignore` with `.claude/worktrees/`. The sweep passes `--no-gitignore`, so it also needs that path in its own ignore list (agent-board repo).
