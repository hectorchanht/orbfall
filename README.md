# ORBFALL

**[繁體中文](README.md) | [English](README.en.md)**

**JadeFall 系列（玉降系列）** — Orbfall 是系列旗艦；每款 Dawn 遊戲都是 JadeFall 系列其中一作（系列名在前，遊戲名在後：`JadeFall 系列旗艦 — 連珠 Orbfall`）。共用的 canon、核心怪物／元素、art bible 及 pixel-fx 均存放於系列層級，不在本 repo。

https://orbfall.dawnstudio.app/ 的線上網站檔案 — 本 repo 即 deploy 來源。

**Pipeline：** Cloudflare Pages 已透過 git 連接本 repo；每次 push 到 `main` 即自動 deploy。遊戲由 `hectorchanht/jadefall` 之 `main` build 出，commit 記於 `source.json`。發佈新 build，於乾淨之 jadefall checkout 執行：

    npm run export:orbfall -- <本 repo checkout>

再於本 repo 跑 `node --test tests/*.test.mjs`，全綠才 push。與 JadeFall 不同之處（名稱、網址、analytics id、cache 名）全在 jadefall `scripts/orbfall.mjs`：於該處改，勿在此手改。Export 只留本次及上一個 build，更舊者見 git history。

切勿 direct-upload 本 project（pages-deploy-dir.py 對 git-connected project 會被拒）。

**Analytics：** 線上網站經 `dawn-analytics.js`（共用 module，逐 byte 相同，不用 cookie）送出匿名 fleet event。啟動行屬 export 一部分；缺少時 `tests/analytics.test.mjs` 會 fail。
