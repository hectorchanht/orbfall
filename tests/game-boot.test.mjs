// Starts the built game in headless Chrome with a given save and reads what the player sees.
// Needs Chrome or Chromium (set CHROME_PATH if it is elsewhere). Without one: skipped locally, red in CI.
// A `todo` test is a known, filed bug: it reports without failing the run.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromePath, dumpDom, serve } from './helpers/site.mjs';

const skip = !chromePath() && !process.env.CI && 'no Chrome found';

const TEAM = ['ember-drake', 'tide-serpent', 'forest-guardian', 'dawn-knight', 'night-reaper', 'sun-phoenix'];
const v1 = { version: 1, teamIds: TEAM, owned: Object.fromEntries(TEAM.map((id) => [id, 1])), clears: 9, bestMoves: 12 };
const v2 = { ...v1, version: 2, stones: 777, firstFloors: [0, 1], lastLogin: null, totalRolls: 3, rainbows: 0 };
const v3 = { ...v2, version: 3, introSeen: true, firstPullDone: true, unlocks: [] };

/** Start the game with `storage` in localStorage; returns the screen it opened on. */
async function play(storage = {}) {
  const site = await serve(`<script>
    addEventListener('error', (e) => document.documentElement.setAttribute('data-test-error', e.message));
    addEventListener('unhandledrejection', (e) => document.documentElement.setAttribute('data-test-error', String(e.reason)));
    for (const [k, v] of Object.entries(${JSON.stringify(storage)})) localStorage.setItem(k, v);
  </script>`);
  try {
    const dom = await dumpDom(site.url);
    assert.equal(dom.match(/<html[^>]*data-test-error="([^"]*)"/)?.[1], undefined, 'the page threw an error');
    return {
      intro: /<section class="intro\b/.test(dom),
      home: /<section class="home\b/.test(dom),
      stones: Number(dom.match(/data-stones-chip[^>]*aria-label="\D*(\d+)"/)?.[1]),
      floors: dom.match(/class="dc-count[^"]*">([^<]*)</)?.[1],
    };
  } finally {
    site.close();
  }
}

/** The home screen with the saved floors; stones may be higher because of the daily login gift. */
function assertProgress(screen, floors, stones) {
  assert.ok(screen.home, 'a returning player opens on the home screen');
  assert.equal(screen.floors, floors);
  assert.ok(screen.stones >= stones, `stones: ${screen.stones}, saved: ${stones}`);
}

test('a new player gets the intro', { skip }, async () => assert.ok((await play()).intro));

test('a current save opens with its progress', { skip }, async () => assertProgress(await play({ 'jadefall:save:v3': JSON.stringify(v3) }), '2/5', 777));

test('a v2 save is upgraded with its progress', { skip }, async () => assertProgress(await play({ 'jadefall:save:v2': JSON.stringify(v2) }), '2/5', 777));

test('a v1 save is upgraded: a past clear opens all five floors', { skip }, async () => assertProgress(await play({ 'jadefall:save:v1': JSON.stringify(v1) }), '5/5', 1));

test('broken stored data starts a new game, not a blank page', { skip }, async () => {
  assert.ok((await play({ 'jadefall:save:v3': '{"version":3,', 'jadefall:battle:v1': '{', 'jadefall:admin:v1': '{' })).intro);
});

test('a save from before 2026-12-07 opens with its progress', { skip, todo: 'bug: 2026-12-29-old-saves-ignored-after-key-rename.md' }, async () => {
  assertProgress(await play({ 'orbfall:save:v3': JSON.stringify(v3) }), '2/5', 777);
});
