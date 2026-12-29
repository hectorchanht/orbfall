// Ruling (Hector 2026-11-30, 系列總名定案; commit b40757c): the series name comes first, the game name after.
// index.html and manifest.webmanifest are build output from another repo, so a fresh export can undo this.
// If this fails, fix the text (here and in the source repo), not the test. Run: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const NAME = 'JadeFall 系列旗艦 — 連珠 Orbfall';

const html = read('index.html').replace(/<!--[\s\S]*?-->/g, '');
const manifest = JSON.parse(read('manifest.webmanifest'));

/** Every content value of the <meta> tags whose property/name is `key`, in any attribute order. */
const meta = (key) =>
  [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map(([tag]) => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((m) => [m[1].toLowerCase(), m[2] ?? m[3]])))
    .filter((a) => (a.property ?? a.name) === key)
    .map((a) => a.content);

test('page title is the series name, then the game name', () => {
  const titles = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map((m) => m[1].trim());
  assert.deepEqual(titles, [NAME]);
});

for (const key of ['og:title', 'twitter:title']) {
  test(`${key} is the series name, then the game name`, () => assert.deepEqual(meta(key), [NAME]));
}

test('manifest name is the series name, then the game name', () => assert.equal(manifest.name, NAME));

test('manifest description opens with the series label', () => assert.match(manifest.description, /^JadeFall 系列/));

for (const [file, label] of [['README.md', '**JadeFall 系列'], ['README.en.md', '**JadeFall series']]) {
  test(`${file} opens with the series label and states the naming rule`, () => {
    // First paragraph after the heading and the language switch line.
    const intro = read(file).split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !p.startsWith('#') && !p.includes('](README'));
    assert.ok(intro?.startsWith(label), `first paragraph must start with "${label}", got: ${intro?.slice(0, 80)}`);
    assert.ok(intro.includes(NAME), `first paragraph must quote "${NAME}"`);
  });
}
