# ORBFALL

**[繁體中文](README.md) | [English](README.en.md)**

**JadeFall series (玉降系列)** — Orbfall is the series flagship; every Dawn game is one entry in the JadeFall series (series name first, game name after: `JadeFall 系列旗艦 — 連珠 Orbfall`). Shared canon, core monsters/elements, art bible and pixel-fx live at series level, not in this repo.

Live site files for https://orbfall.dawnstudio.app/ — this repo is the deploy source.

**Pipeline:** Cloudflare Pages is git-connected to this repo; every push to `main` auto-deploys. The game is built from `hectorchanht/jadefall` `main`; the commit is in `source.json`. To ship a new build, in a clean checkout of jadefall:

    npm run export:orbfall -- <checkout of this repo>

then run `node --test tests/*.test.mjs` here and push when green. Everything that differs from JadeFall (names, addresses, analytics id, cache name) is in jadefall's `scripts/orbfall.mjs`: change it there, never by hand here. The export keeps this build and the one it replaces; git history has the older ones.

Do NOT direct-upload this project (pages-deploy-dir.py is rejected on git-connected projects).

**Analytics:** the live host sends the anonymous fleet events through `dawn-analytics.js` (shared module, byte for byte, no cookies). The start line is part of the export; `tests/analytics.test.mjs` fails without it.
