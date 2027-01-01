---
created: 2027-01-01
title: Foes are announced in English on the Chinese page
severity: medium
source: .planning/audits/supercell-2027-01-01.md
---

## Problem

A foe's label reads "Focus fire on 水史萊姆 — long-press to inspect" when the page is in Chinese. Screen readers mix two languages. The string is fixed in the code, not in the language table.

## Suggested fix

Move "Focus fire on", "Clear focus target" and "long-press to inspect" into the language table of `jadefall` and add a test that the zh page has no English label.
