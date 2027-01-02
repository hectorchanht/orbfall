// Pets and foes are the pixel creatures of JadeFall, registered in the shared Dawn Glyph Lib as this game's look (art "own").
// A beast as an emoji again, or a team slot without its creature, fails.
// The sheets are drawn in a worker, which page time does not wait for: this reads the slots, not the pixels.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromePath, dumpDom, read, readHtml, serve } from './helpers/site.mjs';

const bundle = read(readHtml('index.html').match(/src="\/(assets\/index-[^"]+\.js)"/)[1]);
const TEAM = ['ember-drake', 'tide-serpent', 'forest-guardian', 'dawn-knight', 'night-reaper', 'sun-phoenix'];
const save = { version: 3, teamIds: TEAM, owned: Object.fromEntries(TEAM.map((id) => [id, 1])), clears: 9, bestMoves: 12, stones: 777, firstFloors: [0, 1], lastLogin: null, totalRolls: 3, rainbows: 0, introSeen: true, firstPullDone: true, unlocks: [] };

test('every pet and foe of the game is in the bundle', () => {
  for (const beast of [...TEAM, '水史萊姆', '深淵魔龍']) assert.ok(bundle.includes(`"${beast}"`) || bundle.includes(`\`${beast}\``), beast);
});

test('no emoji is drawn where the team stands', { skip: !chromePath() && !process.env.CI && 'no Chrome found' }, async () => {
  const site = await serve(`<script>localStorage.setItem('jadefall:save:v3', ${JSON.stringify(JSON.stringify(save))});
    const t = setInterval(() => { const b = document.querySelector('button[aria-label="組隊"]'); if (b) { clearInterval(t); b.click(); } }, 200);</script>`);
  try {
    const body = (await dumpDom(site.url, 6000)).replace(/<script[\s\S]*?<\/script>/g, '').split('<body')[1];
    for (const name of ['熾焰龍', '潮汐海蛇', '森之守護者', '黎明騎士', '夜幕收割者', '日輪鳳凰']) assert.ok(body.includes(`data-sprite="${name}"`), `${name} stands on the team screen as a pixel creature`);
    assert.deepEqual([...new Set(body.match(/\p{Extended_Pictographic}/gu) ?? [])], []);
  } finally { site.close(); }
});
