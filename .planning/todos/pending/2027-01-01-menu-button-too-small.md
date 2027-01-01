---
created: 2027-01-01
title: The menu button is 30 px high
severity: medium
source: .planning/audits/supercell-2027-01-01.md
---

## Problem

On the play screen at 390x844 the menu button's touch area is 57x30 px. The fleet minimum is 44 px.

## Suggested fix

In the source repo `jadefall`, give it the same 44 px height as the lock button beside it, then export again.
