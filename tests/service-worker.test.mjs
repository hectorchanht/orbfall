// Runs the deployed sw.js against fake caches and a fake network. This copy differs from the source repo's
// public/sw.js, so the tests there do not cover it. A `todo` test is a known, filed bug: it reports without
// failing the run. Remove its `todo` when the bug is fixed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { read, readHtml, tags } from './helpers/site.mjs';

const ORIGIN = 'https://orbfall.dawnstudio.app';
const abs = (r) => new URL(typeof r === 'string' ? r : r.url, ORIGIN).href;

/** A response as the worker sees it; `redirected` is what Pages gives for /index.html (308 to /). */
const reply = (body, { status = 200, redirected = false } = {}) => ({ body, status, redirected, ok: status >= 200 && status < 300, clone() { return reply(body, { status, redirected }); } });

/** Start sw.js. `net.handler(path)` answers fetches; throw in it to be offline. */
function worker(handler, oldCaches = []) {
  const stores = new Map(oldCaches.map((k) => [k, new Map()]));
  const listeners = {};
  const net = { handler, calls: [] };
  const fetch = async (r) => { const path = new URL(abs(r)).pathname; net.calls.push(path); return net.handler(path); };
  const open = async (name) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const store = stores.get(name);
    return {
      put: async (r, res) => void store.set(abs(r), res),
      addAll: async (list) => {
        for (const r of list) { const res = await fetch(r); if (!res.ok) throw new TypeError(`addAll: ${r}`); store.set(abs(r), res); }
      },
    };
  };
  const match = async (r) => { for (const s of stores.values()) if (s.has(abs(r))) return s.get(abs(r)).clone(); };
  const caches = { open, match, keys: async () => [...stores.keys()], delete: async (k) => stores.delete(k) };
  const self = { addEventListener: (type, fn) => (listeners[type] = fn), skipWaiting: async () => {}, clients: { claim: async () => {} } };
  vm.runInNewContext(read('sw.js'), { self, caches, fetch, URL, location: new URL(ORIGIN) });
  const settle = () => new Promise((ok) => setImmediate(ok)); // cache writes are not awaited by the worker
  return {
    net, stores,
    async lifecycle(type) { let done; listeners[type]({ waitUntil: (p) => (done = p) }); await done; },
    /** The worker's answer, or undefined when it leaves the request to the browser. */
    async get(path, { mode = 'no-cors', method = 'GET' } = {}) {
      let answer;
      listeners.fetch({ request: { url: abs(path), mode, method }, respondWith: (p) => (answer = p) });
      const res = await answer;
      await settle();
      return res;
    },
  };
}

const online = (path) => reply(`live ${path}`, { redirected: path === '/index.html' });
const offline = () => { throw new TypeError('Failed to fetch'); };
const navigate = { mode: 'navigate' };

test('a page load goes to the network first, so a new release is seen', async () => {
  const sw = worker(online);
  await sw.lifecycle('install');
  sw.net.handler = () => reply('new release');
  assert.equal((await sw.get('/', navigate)).body, 'new release');
});

test('offline, a page load gets the last good page', async () => {
  const sw = worker(online);
  await sw.get('/', navigate);
  sw.net.handler = offline;
  assert.equal((await sw.get('/', navigate)).body, 'live /');
});

test('a failed page load never replaces the offline page (0364ff5)', async () => {
  const sw = worker(online);
  await sw.get('/', navigate);
  sw.net.handler = () => reply('not found', { status: 404 });
  assert.equal((await sw.get('/nope', navigate)).status, 404);
  sw.net.handler = offline;
  assert.equal((await sw.get('/', navigate)).body, 'live /');
});

test('a fetched file is served from the cache afterwards, offline included', async () => {
  const sw = worker(online);
  await sw.get('/assets/a.js');
  sw.net.handler = offline;
  assert.equal((await sw.get('/assets/a.js')).body, 'live /assets/a.js');
  assert.deepEqual(sw.net.calls, ['/assets/a.js']);
});

test('other sites and non-GET requests are left to the browser', async () => {
  const sw = worker(online);
  assert.equal(await sw.get('https://dawnstudio.app/lib/x.js'), undefined);
  assert.equal(await sw.get('/', { method: 'POST' }), undefined);
  assert.deepEqual(sw.net.calls, []);
});

test('a new worker deletes the caches of older versions and keeps its own', async () => {
  const sw = worker(online, ['orbfall-v0']);
  await sw.lifecycle('install');
  const own = [...sw.stores.keys()].filter((k) => k !== 'orbfall-v0');
  assert.equal(own.length, 1);
  await sw.lifecycle('activate');
  assert.deepEqual([...sw.stores.keys()], own);
});

test('a failed file request is not cached', { todo: 'bug: 2026-12-29-sw-caches-error-responses.md' }, async () => {
  const sw = worker(() => reply('not found', { status: 404 }));
  await sw.get('/assets/a.js');
  sw.net.handler = online;
  assert.equal((await sw.get('/assets/a.js')).status, 200);
});

test('offline after install alone, the page opens (a redirected response is refused by browsers)', { todo: 'bug: 2026-12-29-sw-offline-after-one-visit.md, cause A' }, async () => {
  const sw = worker(online);
  await sw.lifecycle('install');
  sw.net.handler = offline;
  assert.equal((await sw.get('/', navigate)).redirected, false);
});

test('offline after install alone, the game files are there', { todo: 'bug: 2026-12-29-sw-offline-after-one-visit.md, cause B' }, async () => {
  const sw = worker(online);
  await sw.lifecycle('install');
  sw.net.handler = offline;
  const html = readHtml('index.html');
  const files = [...tags(html, 'script').map((a) => a.src), ...tags(html, 'link').filter((a) => a.rel === 'stylesheet').map((a) => a.href)].filter((f) => f?.startsWith('/'));
  assert.ok(files.length >= 2);
  for (const f of files) await sw.get(f);
});
