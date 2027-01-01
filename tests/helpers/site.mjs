// Shared test helpers: read the published files, serve them like Cloudflare Pages does, open them in Chrome.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const read = (file) => readFileSync(join(ROOT, file), 'utf8');

/** index.html (or another page) without its comments. */
export const readHtml = (file) => read(file).replace(/<!--[\s\S]*?-->/g, '');

/** Attributes of every <name> tag, in any attribute order. */
export const tags = (html, name) =>
  [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map(([tag]) =>
    Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((m) => [m[1].toLowerCase(), m[2] ?? m[3]])));

/** Every content value of the <meta> tags whose property/name is `key`. */
export const meta = (html, key) => tags(html, 'meta').filter((a) => (a.property ?? a.name) === key).map((a) => a.content);

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };

/** Serve the repo on a free port. `head` is added at the top of <head>, before any game code runs. */
export async function serve(head = '') {
  const server = createServer((req, res) => {
    const path = new URL(req.url, 'http://x').pathname;
    const file = join(ROOT, path === '/' ? 'index.html' : path);
    if (!file.startsWith(ROOT) || !existsSync(file) || !statSync(file).isFile()) return res.writeHead(404).end();
    const body = readFileSync(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(path === '/' ? body.toString().replace('<head>', () => `<head>${head}`) : body);
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  return { url: `http://127.0.0.1:${server.address().port}/`, close: () => { server.closeAllConnections(); server.close(); } };
}

/** Path of an installed Chrome/Chromium, or undefined. CHROME_PATH wins. */
export const chromePath = () =>
  [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));

/** Load `url` in a fresh headless profile with every other host blocked; returns the DOM after `ms` of page time. */
export async function dumpDom(url, ms = 4000) {
  const profile = mkdtempSync(join(tmpdir(), 'orbfall-chrome-'));
  try {
    return await new Promise((ok, fail) => {
      const chrome = spawn(chromePath(), ['--headless=new', '--disable-gpu', '--no-sandbox', '--no-first-run', '--window-size=390,844', `--user-data-dir=${profile}`,
        '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1', `--virtual-time-budget=${ms}`, '--dump-dom', url]);
      let out = '', err = '';
      const timer = setTimeout(() => { chrome.kill('SIGKILL'); fail(new Error(`Chrome gave no DOM in 60 s\n${err.slice(-2000)}`)); }, 60_000);
      chrome.stdout.on('data', (d) => (out += d));
      chrome.stderr.on('data', (d) => (err += d));
      chrome.on('error', fail);
      chrome.on('close', (code) => { clearTimeout(timer); code === 0 && out ? ok(out) : fail(new Error(`Chrome exit ${code}\n${err.slice(-2000)}`)); });
    });
  } finally {
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}
