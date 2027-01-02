# ORBFALL

**[繁體中文](README.md) | [English](README.en.md)**

**JadeFall 系列（玉降系列）** — Orbfall 是系列旗艦；每款 Dawn 遊戲都是 JadeFall 系列其中一作（系列名在前，遊戲名在後：`JadeFall 系列旗艦 — 連珠 Orbfall`）。共用的 canon、核心怪物／元素、art bible 及 pixel-fx 均存放於系列層級，不在本 repo。

https://orbfall.dawnstudio.app/ 的線上網站檔案 — 本 repo 即 deploy 來源。

**Pipeline（自 2026-11-30 起，G1）：** Cloudflare Pages 已透過 git 連接本 repo；每次 push 到 `main` 即自動 deploy。要發佈新 build：匯出 artifact，把檔案寫入本機 dist mirror，然後以下列指令 push

    ~/workspace/venvs/deploy/bin/python ~/workspace/game-sites/gh-push-dist.py orbfall <dist-dir> "<message>"

切勿直接上傳到此 project（git 連接的 project 會拒絕 pages-deploy-dir.py）。
Baseline commit = 2026-11-30 線上網站的 snapshot，逐 byte 相同。

**Analytics：** 線上網站經 `dawn-analytics.js`（共用 module，逐 byte 相同，不用 cookie）送出匿名 fleet event。啟動行位於 `index.html` 末段；重新匯出會將其移除，補回之前 `tests/analytics.test.mjs` 會 fail。
