// The live site sends the anonymous fleet analytics; any other host sends nothing; the module is the shared one.
// A fresh export of index.html can drop the script: if this fails, put it back (here and in the source repo).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { read, readHtml, tags } from './helpers/site.mjs';

const html = readHtml('index.html');

/** Run the page's own start line on `hostname`; returns what DA.init was given. */
function started(hostname) {
  const calls = [];
  const DA = { init: (o) => calls.push(o) };
  const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).filter((s) => s.includes('DA.init'));
  assert.equal(inline.length, 1, 'one start line');
  vm.runInNewContext(inline[0], { DA, window: { DA }, location: { hostname } });
  return calls.map((c) => ({ ...c }));
}

test('the live site starts analytics as orbfall, after the module is loaded', () => {
  assert.deepEqual(started('orbfall.dawnstudio.app'), [{ game: 'orbfall', type: 'game', version: 'analytics-v1' }]);
  assert.ok(tags(html, 'script').some((a) => a.src === '/dawn-analytics.js'));
  assert.ok(html.indexOf('/dawn-analytics.js') < html.indexOf('DA.init'));
});

test('a preview or a local run sends nothing', () => {
  for (const host of ['localhost', '127.0.0.1', 'x.orbfall.pages.dev']) assert.deepEqual(started(host), [], host);
});

test('the module is the shared one, byte for byte (hectorchanht/dawn-analytics browser/dawn-analytics.js)', () => {
  assert.equal(createHash('sha256').update(read('dawn-analytics.js')).digest('hex'), '113fad894d565b8f87c2a83620e18cf37e06b60b4f723b34b859234fca16b0b4');
});
