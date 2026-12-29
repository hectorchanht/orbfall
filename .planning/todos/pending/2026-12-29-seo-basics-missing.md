---
created: 2026-12-29
title: The public page lacks the standard SEO basics
severity: medium
source: .planning/audits/drift-2026-12-29.md
---

## Problem

No canonical link, no structured data, and an empty `#app` before JS runs. `/sitemap.xml` answers 404. The source page already has a canonical link and a static first-paint shell, and the source has a sitemap, but these are not in this build.

Evidence: `index.html:3-36`; live `/sitemap.xml` 404 (checked 2026-12-29); `jadefall` `index.html`, `public/sitemap.xml`

## Suggested fix

Bring these over with Orbfall URLs, and add `/sitemap.xml` to `_routes.json`.
