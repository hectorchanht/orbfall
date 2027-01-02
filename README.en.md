# ORBFALL

**[繁體中文](README.md) | [English](README.en.md)**

**JadeFall series (玉降系列)** — Orbfall is the series flagship; every Dawn game is one entry in the JadeFall series (series name first, game name after: `JadeFall 系列旗艦 — 連珠 Orbfall`). Shared canon, core monsters/elements, art bible and pixel-fx live at series level, not in this repo.

Live site files for https://orbfall.dawnstudio.app/ — this repo is the deploy source.

**Pipeline (since 2026-11-30, G1):** Cloudflare Pages is git-connected to this repo; every push to `main` auto-deploys. To ship a new build: export the artifact, write the files into the local dist mirror, then push with

    ~/workspace/venvs/deploy/bin/python ~/workspace/game-sites/gh-push-dist.py orbfall <dist-dir> "<message>"

Do NOT direct-upload this project (pages-deploy-dir.py is rejected on git-connected projects).
Baseline commit = byte-identical snapshot of the live site on 2026-11-30.

**Analytics:** the live host sends the anonymous fleet events through `dawn-analytics.js` (shared module, byte for byte, no cookies). The start line sits at the end of `index.html`; a fresh export drops it, and `tests/analytics.test.mjs` fails until it is back.
