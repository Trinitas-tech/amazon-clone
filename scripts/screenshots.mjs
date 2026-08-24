import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = 'http://localhost:5173';
const OUT = 'docs/screenshots';
const PORT = 9333;
mkdirSync(OUT, { recursive: true });

const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
  `--remote-debugging-port=${PORT}`, '--user-data-dir=' + process.env.TEMP + '\\amazoom-shots',
  '--window-size=1440,900', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 30; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); break; } catch { await sleep(300); }
}
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

await send('Page.enable');
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });

const setViewport = (w, h, mobile = false) =>
  send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });

const go = async (url, wait = 1500) => {
  await send('Page.navigate', { url: BASE + url });
  await sleep(wait);
};

const shot = async (name, fullPage = false) => {
  const params = { format: 'png' };
  if (fullPage) {
    const { cssContentSize } = await send('Page.getLayoutMetrics');
    params.captureBeyondViewport = true;
    params.clip = { x: 0, y: 0, width: cssContentSize.width, height: Math.min(cssContentSize.height, 4000), scale: 1 };
  }
  const { data } = await send('Page.captureScreenshot', params);
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(data, 'base64'));
  console.log('✓', name);
};

// Pré-remplit le panier et les favoris via localStorage
const seed = `
  localStorage.setItem('amazoom-cart', JSON.stringify([
    { id: 1, title: 'Casque sans fil SoundMax Pro à réduction de bruit', price: 199.99, image: '/src/assets/products/p1.png', quantity: 1 },
    { id: 13, title: 'Baskets de running AeroRun légères et respirantes', price: 79.95, image: '/src/assets/products/p13.png', quantity: 2 },
    { id: 18, title: 'Guide complet JavaScript moderne & React - 3e édition', price: 39, image: '/src/assets/products/p18.png', quantity: 1 },
  ]));
  localStorage.setItem('amazoom-favorites', JSON.stringify([1, 9, 22]));
  localStorage.setItem('amazoom-theme', JSON.stringify('light'));
`;

// ===== Desktop =====
await setViewport(1440, 900);
await go('/');
await send('Runtime.evaluate', { expression: seed });
await go('/', 2000);
await shot('accueil');
await go('/?cat=electronique&sort=price-asc#produits', 2000);
await shot('filtres');
await go('/product/1', 2000);
await shot('produit');
await go('/cart', 1500);
await shot('panier');
await go('/favorites', 1500);
await shot('favoris');
await go('/login', 1200);
await shot('connexion');
await go('/register', 1200);
await shot('inscription');
await go('/page-inexistante', 1200);
await shot('404');

// Mode sombre
await send('Runtime.evaluate', { expression: `localStorage.setItem('amazoom-theme', JSON.stringify('dark'))` });
await go('/', 2000);
await shot('mode-sombre');
await send('Runtime.evaluate', { expression: `localStorage.setItem('amazoom-theme', JSON.stringify('light'))` });

// ===== Mobile =====
await setViewport(390, 844, true);
await go('/', 2000);
await shot('mobile-accueil');
await go('/cart', 1500);
await shot('mobile-panier');
await go('/product/4', 2000);
await shot('mobile-produit');

ws.close();
chrome.kill();
console.log('Terminé');
