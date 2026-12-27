import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const DIST_DIR = path.resolve('dist');
const PHASE = process.argv[2] || 'baseline';
const OUT_DIR = path.resolve('responsive-audit', PHASE);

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

const VIEWPORTS = [
  // Portrait phones & phablets
  { name: '320x568-port', width: 320, height: 568, mobile: true, dpr: 2, shot: true },
  { name: '360x800-port', width: 360, height: 800, mobile: true, dpr: 2, shot: true },
  { name: '375x667-port', width: 375, height: 667, mobile: true, dpr: 2, shot: true },
  { name: '390x844-port', width: 390, height: 844, mobile: true, dpr: 2, shot: true },
  { name: '393x852-port', width: 393, height: 852, mobile: true, dpr: 2, shot: false },
  { name: '412x915-port', width: 412, height: 915, mobile: true, dpr: 2, shot: false },
  { name: '430x932-port', width: 430, height: 932, mobile: true, dpr: 2, shot: true },
  { name: '480x854-port', width: 480, height: 854, mobile: true, dpr: 2, shot: true },
  // Landscape phones
  { name: '667x375-land', width: 667, height: 375, mobile: true, dpr: 2, shot: true },
  { name: '844x390-land', width: 844, height: 390, mobile: true, dpr: 2, shot: true },
  { name: '932x430-land', width: 932, height: 430, mobile: true, dpr: 2, shot: false },
  // Tablets & laptops/desktop
  { name: '768x1024-port', width: 768, height: 1024, mobile: true, dpr: 1, shot: true },
  { name: '1024x768-land', width: 1024, height: 768, mobile: false, dpr: 1, shot: true },
  { name: '1280x720-land', width: 1280, height: 720, mobile: false, dpr: 1, shot: true },
  { name: '1440x900-land', width: 1440, height: 900, mobile: false, dpr: 1, shot: true },
];

// Full section captures for key responsive sizes
const SECTION_SHOT_VIEWPORTS = new Set([
  '320x568-port',
  '390x844-port',
  '768x1024-port',
  '1024x768-land',
  '1280x720-land',
  '1440x900-land',
]);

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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForJson(url, timeoutMs = 12000) {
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

async function auditViewport(cdp, baseUrl, vp) {
  await cdp.send('Page.navigate', { url: 'about:blank' });
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: vp.width,
    height: vp.height,
    deviceScaleFactor: vp.dpr,
    mobile: vp.mobile,
  });
  await cdp.send('Page.navigate', { url: baseUrl });
  await sleep(1100);
  await cdp.send('Runtime.evaluate', {
    expression: 'window.scrollTo({ top: 0, left: 0, behavior: "instant" });',
  });
  await sleep(300);

  if (vp.shot) {
    const heroShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    await fs.writeFile(
      path.join(OUT_DIR, `${vp.name}-hero.png`),
      Buffer.from(heroShot.data, 'base64')
    );
  }

  // Trigger scroll across sections for lazy images + ScrollTrigger animations
  const sections = ['#about', '#programs', '#membership', '#gallery', '#trial', '#contact'];
  for (const sel of sections) {
    await cdp.send('Runtime.evaluate', {
      expression: `(() => { const el = document.querySelector('${sel}'); if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' }); })()`,
    });
    await sleep(450);
    if (SECTION_SHOT_VIEWPORTS.has(vp.name)) {
      const s = await cdp.send('Page.captureScreenshot', { format: 'png' });
      const tag = sel.slice(1);
      await fs.writeFile(
        path.join(OUT_DIR, `${vp.name}-${tag}.png`),
        Buffer.from(s.data, 'base64')
      );
    }
  }

  // Scroll back to top for hero-above-fold checks
  await cdp.send('Runtime.evaluate', {
    expression: 'window.scrollTo({ top: 0, left: 0, behavior: "instant" });',
  });
  await sleep(250);

  const report = await cdp.send('Runtime.evaluate', {
    expression: `(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const docSW = document.documentElement.scrollWidth;
      const bodySW = document.body.scrollWidth;

      // Detect elements extending past viewport right/left edge (ignore transformed marquee/swiper slides inside clipped containers)
      const offenders = [];
      const isClippedByAncestor = (el) => {
        let p = el.parentElement;
        while (p && p !== document.body && p !== document.documentElement) {
          const cs = getComputedStyle(p);
          if (['hidden', 'clip', 'scroll', 'auto'].includes(cs.overflowX)) return true;
          p = p.parentElement;
        }
        return false;
      };
      for (const el of document.querySelectorAll('body *')) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        if (isClippedByAncestor(el)) continue;
        if (rect.right > vw + 1 || rect.left < -1) {
          offenders.push({
            tag: el.tagName.toLowerCase(),
            cls: String(el.className || '').slice(0, 60),
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            text: (el.textContent || '').trim().slice(0, 30),
          });
        }
      }

      // Hero visibility checks
      const h1 = document.querySelector('h1');
      const h1Rect = h1?.getBoundingClientRect();
      const h1Style = h1 ? getComputedStyle(h1) : null;
      const primaryCta = document.querySelector('#home a[href="#trial"]');
      const secondaryCta = document.querySelector('#home a[href="#membership"]');
      const pRect = primaryCta?.getBoundingClientRect();
      const sRect = secondaryCta?.getBoundingClientRect();
      const strip = document.querySelector('.hero-strip');
      const stripRect = strip?.getBoundingClientRect();

      // Small touch targets on mobile/tablet
      const smallTargets = [];
      if (vw <= 1024) {
        const isVisible = (el) => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.opacity !== '0' && cs.pointerEvents !== 'none';
        };
        for (const el of document.querySelectorAll('a, button, input, select, textarea')) {
          if (!isVisible(el)) continue;
          // Exclude screen-reader skip link
          if (el.classList.contains('sr-only')) continue;
          const r = el.getBoundingClientRect();
          if (r.height < 43.5 || r.width < 43.5) {
            smallTargets.push({
              tag: el.tagName.toLowerCase(),
              label: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 28),
              w: Math.round(r.width),
              h: Math.round(r.height),
            });
          }
        }
      }

      // Input font sizes (< 16px triggers iOS zoom)
      const smallInputs = [...document.querySelectorAll('input, select, textarea')]
        .map(el => ({
          id: el.id || el.name,
          fontSize: parseFloat(getComputedStyle(el).fontSize),
          h: Math.round(el.getBoundingClientRect().height),
        }))
        .filter(i => i.fontSize < 16);

      // Clipped or overflowing h1/h2 check
      const tightHeadings = [...document.querySelectorAll('h1, h2')].map(h => {
        const r = h.getBoundingClientRect();
        return {
          text: h.textContent?.trim().slice(0, 28),
          fontSize: getComputedStyle(h).fontSize,
          lineHeight: getComputedStyle(h).lineHeight,
          w: Math.round(r.width),
          sw: h.scrollWidth,
          overflows: h.scrollWidth > Math.ceil(r.width) + 2,
        };
      }).filter(h => h.overflows);

      // Stretched / distorted visible images
      const distortedImgs = [...document.querySelectorAll('img')]
        .filter(i => i.naturalWidth > 0 && i.getBoundingClientRect().width > 0)
        .map(i => {
          const r = i.getBoundingClientRect();
          const fit = getComputedStyle(i).objectFit;
          const natRatio = i.naturalWidth / i.naturalHeight;
          const renRatio = r.width / r.height;
          return {
            alt: i.alt.slice(0, 26),
            fit,
            natRatio: +natRatio.toFixed(2),
            renRatio: +renRatio.toFixed(2),
            distort: fit === 'fill' ? +(Math.max(natRatio/renRatio, renRatio/natRatio)).toFixed(2) : 1,
          };
        })
        .filter(i => i.distort > 1.1);

      return {
        name: '${vp.name}',
        vw, vh,
        docSW, bodySW,
        hasOverflow: docSW > vw || bodySW > vw || offenders.length > 0,
        offenders: offenders.slice(0, 6),
        h1Size: h1Style?.fontSize,
        h1Bottom: h1Rect ? Math.round(h1Rect.bottom) : null,
        primaryCtaVisible: pRect ? pRect.bottom <= vh : false,
        secondaryCtaVisible: sRect ? sRect.bottom <= vh : false,
        stripVisible: stripRect ? stripRect.bottom <= vh + 2 : false,
        smallTargetsCount: smallTargets.length,
        smallTargets: smallTargets.slice(0, 8),
        smallInputs,
        tightHeadings,
        distortedImgs,
      };
    })()`,
    returnByValue: true,
  });

  return report.result.value;
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const { server, port } = await startStaticServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const userDataDir = path.resolve(`.chrome-audit-${PHASE}`);
  await fs.mkdir(userDataDir, { recursive: true });

  const debugPort = 9400 + Math.floor(Math.random() * 400);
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

  const results = [];
  try {
    const targets = await waitForJson(`http://127.0.0.1:${debugPort}/json/list`, 12000);
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
    await cdp.ready();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    for (const vp of VIEWPORTS) {
      const r = await auditViewport(cdp, baseUrl, vp);
      results.push(r);
      console.log(
        `${r.name.padEnd(15)} sw=${r.docSW}/${r.vw} ovf=${r.hasOverflow} h1=${r.h1Size} pCTA=${r.primaryCtaVisible} sCTA=${r.secondaryCtaVisible} strip=${r.stripVisible} smallT=${r.smallTargetsCount} smallIn=${r.smallInputs.length} tightH=${r.tightHeadings.length}`
      );
      if (r.offenders.length) console.log('  offenders:', JSON.stringify(r.offenders));
      if (r.smallTargets.length) console.log('  smallTargets:', JSON.stringify(r.smallTargets));
      if (r.smallInputs.length) console.log('  smallInputs:', JSON.stringify(r.smallInputs));
      if (r.tightHeadings.length) console.log('  tightHeadings:', JSON.stringify(r.tightHeadings));
    }

    await fs.writeFile(path.join(OUT_DIR, 'report.json'), JSON.stringify(results, null, 2));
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
