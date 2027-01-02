// Pets and foes are drawn from the one shared Dawn Glyph Lib; a beast as an emoji again, or a page without the lib, fails.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const root = new URL('..', import.meta.url), html = readFileSync(new URL('index.html', root), 'utf8');
const bundle = readFileSync(new URL(html.match(/src="\/(assets\/index-[^"]+\.js)"/)[1], root), 'utf8');
test('the page loads the shared lib before the game', () => assert.match(html, /<script src="https:\/\/dawnstudio\.app\/lib\/dawn-glyph\/v1\/dawn-glyph\.js\?v=[\d.]+"><\/script>/));
test('the game draws its beasts with the lib', () => assert.match(bundle, /DawnGlyph/));
test('no pet or foe row carries an emoji', () => {
  const pets = bundle.match(/id:\s*["'`]ember-drake["'`][^}]*/g);
  assert.ok(pets?.length, 'the pet table is in the bundle');
  assert.ok(!pets.some((p) => /emoji|\p{Extended_Pictographic}/u.test(p)));
  for (const foe of ['water-slime', 'abyss-dragon', 'rift-golem']) assert.ok(bundle.includes(foe), foe);
});
