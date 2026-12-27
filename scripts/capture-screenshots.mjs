import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const DIST_DIR = path.resolve('dist');
const OUT_DIR = path.resolve('screenshots');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      try {
        const reqPath = (req.url || '/').split('?')[0];
        let filePath = path.join(DIST_DIR, reqPath === '/' ? 'index.html' : reqPath);
        const stat = await fs.stat(filePath).catch(() => null);
        if (!stat || stat.isDirectory()) {
          filePath = path.join(DIST_DIR, 'index.html');
        }
        const ext = path.extname(filePath).toLowerCase();
        const data = await fs.readFile(filePath);
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      } catch (err) {
        res.writeHead(500);
        res.end(String(err));
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForJson(url, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch {
      // retry
    }
    await sleep(200);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }
  ready() {
    return new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    this.ws.close();
  }
}

async function captureSet(cdp, prefix, width, height, deviceScaleFactor = 1, mobile = false) {
  await cdp.send('Page.navigate', { url: 'about:blank' });
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor,
    mobile,
  });
  await cdp.send('Page.navigate', { url: globalThis.__BASE_URL__ });
  await sleep(1700);
  await cdp.send('Runtime.evaluate', {
    expression: 'window.scrollTo({ top: 0, left: 0, behavior: "instant" });',
  });
  await sleep(600);

  // Above-the-fold hero screenshot
  const heroShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
  await fs.writeFile(path.join(OUT_DIR, `${prefix}-hero.png`), Buffer.from(heroShot.data, 'base64'));

  // Scroll through page in steps to trigger ScrollTrigger and lazy-load all images
  const docHeight = await cdp.send('Runtime.evaluate', {
    expression: 'document.documentElement.scrollHeight',
    returnByValue: true,
  });
  const totalH = docHeight.result.value;

  const stops = [
    { name: 'marquee', selector: '[aria-label="Forge Fitness disciplines"]' },
    { name: 'about', selector: '#about' },
    { name: 'programs', selector: '#programs' },
    { name: 'membership', selector: '#membership' },
    { name: 'gallery', selector: '#gallery' },
    { name: 'trial', selector: '#trial' },
    { name: 'footer', selector: '#contact' },
  ];

  for (const stop of stops) {
    await cdp.send('Runtime.evaluate', {
      expression: `(() => { const el = document.querySelector('${stop.selector}'); if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' }); })()`,
    });
    await sleep(900);
    const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    await fs.writeFile(path.join(OUT_DIR, `${prefix}-${stop.name}.png`), Buffer.from(shot.data, 'base64'));
  }

  // Full page scroll back up and capture metadata diagnostics
  const diagnostics = await cdp.send('Runtime.evaluate', {
    expression: `(() => {
      const imgs = [...document.querySelectorAll('img')].map(i => ({
        alt: i.alt.slice(0, 40),
        complete: i.complete,
        naturalWidth: i.naturalWidth,
        naturalHeight: i.naturalHeight,
        src: i.currentSrc || i.src,
      }));
      const h1 = document.querySelector('h1');
      const h1Style = h1 ? getComputedStyle(h1) : null;
      const bodyStyle = getComputedStyle(document.body);
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        scrollHeight: document.documentElement.scrollHeight,
        h1Font: h1Style?.fontFamily,
        h1Size: h1Style?.fontSize,
        bodyFont: bodyStyle.fontFamily,
        brokenImages: imgs.filter(i => i.naturalWidth === 0),
        loadedImagesCount: imgs.filter(i => i.naturalWidth > 0).length,
      };
    })()`,
    returnByValue: true,
  });

  console.log(`\n=== ${prefix.toUpperCase()} (${width}x${height}, totalH=${totalH}px) ===`);
  console.log(JSON.stringify(diagnostics.result.value, null, 2));
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const { server, port } = await startStaticServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  globalThis.__BASE_URL__ = baseUrl;
  const userDataDir = path.resolve('.chrome-tmp-profile');
  await fs.mkdir(userDataDir, { recursive: true });

  const debugPort = 9333 + Math.floor(Math.random() * 500);
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    '--hide-scrollbars',
    baseUrl,
  ], { stdio: 'ignore' });

  try {
    const targets = await waitForJson(`http://127.0.0.1:${debugPort}/json/list`, 12000);
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
    await cdp.ready();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Page.navigate', { url: baseUrl });
    await sleep(1400);

    await captureSet(cdp, 'desktop', 1440, 900, 1, false);
    // Capture interactive demo WhatsApp preview modal on desktop
    await cdp.send('Runtime.evaluate', {
      expression: '(() => { document.querySelector("#membership")?.scrollIntoView({ behavior: "instant" }); const btn = document.querySelectorAll("#membership button")[1]; if (btn) btn.click(); })()',
    });
    await sleep(600);
    const modalShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    await fs.writeFile(path.join(OUT_DIR, 'desktop-modal.png'), Buffer.from(modalShot.data, 'base64'));
    await cdp.send('Runtime.evaluate', {
      expression: 'window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));',
    });
    await sleep(300);
    await captureSet(cdp, 'mobile', 390, 844, 2, true);
    // Capture mobile navigation drawer
    await cdp.send('Runtime.evaluate', {
      expression: 'window.scrollTo({ top: 0, behavior: "instant" }); document.querySelector(\'button[aria-label="Open navigation menu"]\')?.click();',
    });
    await sleep(500);
    const drawerShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    await fs.writeFile(path.join(OUT_DIR, 'mobile-drawer.png'), Buffer.from(drawerShot.data, 'base64'));

    cdp.close();
  } finally {
    chrome.kill('SIGTERM');
    server.close();
    await sleep(500);
    await fs.rm(userDataDir, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
