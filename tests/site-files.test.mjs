// A build export replaces index.html, the manifest and the assets together. These checks catch a half-copied
// export: a file the page needs that is missing, not published, or a page that points at another site.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, meta, read, readHtml, tags } from './helpers/site.mjs';

const SITE = `https://${JSON.parse(read('dawn-publish.json')).host}/`;
const html = readHtml('index.html');
const manifest = JSON.parse(read('manifest.webmanifest'));
const published = JSON.parse(read('_routes.json')).exclude;
const isPublished = (path) => published.some((r) => (r.endsWith('*') ? path.startsWith(r.slice(0, -1)) : path === r));
const local = (paths) => paths.filter((p) => p?.startsWith('/') && !p.startsWith('//'));
const precached = [...read('sw.js').match(/addAll\(\[([\s\S]*?)\]\)/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]).filter((p) => p !== '/' && p !== '/index.html');

const needs = {
  'index.html': local([...tags(html, 'script').map((a) => a.src), ...tags(html, 'link').map((a) => a.href)]),
  'manifest.webmanifest': manifest.icons.map((i) => i.src),
  'sw.js precache (one missing file stops the install)': precached,
  'og/twitter image': [...meta(html, 'og:image'), ...meta(html, 'twitter:image')].map((u) => new URL(u).pathname),
};

for (const [from, paths] of Object.entries(needs)) {
  test(`every file is present and published: ${from}`, () => {
    assert.ok(paths.length > 0);
    for (const p of paths) {
      assert.ok(existsSync(join(ROOT, p)), `${p} is missing`);
      assert.ok(isPublished(p), `${p} is not on the _routes.json allowlist, so it answers 404`);
    }
  });
}

test('canonical and social links name this site, not the source site', () => {
  assert.deepEqual(tags(html, 'link').filter((a) => a.rel === 'canonical').map((a) => a.href), [SITE]);
  assert.deepEqual(meta(html, 'og:url'), [SITE]);
  for (const key of ['og:image', 'twitter:image']) {
    const urls = meta(html, key);
    assert.equal(urls.length, 1, key);
    assert.ok(urls[0].startsWith(SITE), `${key}: ${urls[0]}`);
  }
});

test('the page loads the shared focus lock and language scripts', () => {
  const scripts = tags(html, 'script').map((a) => a.src);
  for (const lib of ['dawn-focus-lock', 'dawn-lang']) assert.ok(scripts.includes(`https://dawnstudio.app/lib/${lib}/v1/${lib}.js`), `${lib} is not loaded`);
});

test('manifest icons have the size they declare', () => {
  for (const { src, sizes } of manifest.icons) {
    const png = readFileSync(join(ROOT, src));
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, sizes, src);
  }
});
