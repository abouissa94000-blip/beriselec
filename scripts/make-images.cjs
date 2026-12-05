// Génère les images PNG (Open Graph, logo, favicons) à partir du HTML/SVG.
// Usage : node scripts/make-images.cjs  (Playwright requis)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const root = path.join(__dirname, '..');
const font = 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'src/assets/fonts/jakarta-latin.woff2')).toString('base64');
const mark = `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="15" fill="#0b57d0"/><path d="M27.2 7.5 13.5 27.6h9.3L20.5 40.5 35 19.9h-9.6l1.8-12.4Z" fill="#ffc82c"/></svg>`;
const base = `<style>@font-face{font-family:J;src:url(${font});font-weight:200 800}*{margin:0;box-sizing:border-box}body{font-family:J,sans-serif}</style>`;

const og = `${base}<div style="width:1200px;height:630px;background:#f8f4ef;padding:72px 80px;position:relative;overflow:hidden;color:#2b2a29">
<div style="position:absolute;right:-120px;top:-120px;width:520px;height:520px;border-radius:50%;background:#ffc82c"></div>
<div style="position:absolute;right:90px;bottom:-160px;width:380px;height:380px;border-radius:50%;background:#0e1b4d"></div>
<div style="display:flex;align-items:center;gap:18px;font-size:46px;font-weight:800;letter-spacing:-0.04em"><div style="width:72px;height:72px">${mark}</div><span>beris<span style="color:#0b57d0">elec</span></span></div>
<div style="margin-top:70px;font-size:76px;font-weight:800;letter-spacing:-0.035em;line-height:1.04;max-width:760px">Électricien à Créteil &amp; en Île-de-France</div>
<div style="margin-top:28px;font-size:30px;font-weight:600;color:#44423f">Installation neuve · Rénovation · Dépannage</div>
<div style="position:absolute;left:80px;bottom:64px;background:#0b57d0;color:#fff;font-size:32px;font-weight:800;padding:18px 34px;border-radius:800px">07 66 88 28 56</div>
</div>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const shot = async (html, w, h, out) => {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(html, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: out, clip: { x: 0, y: 0, width: w, height: h }, omitBackground: true });
  };
  await shot(og, 1200, 630, path.join(root, 'src/assets/img/og-beriselec.png'));
  const icon = (s, pad) => `${base}<div style="width:${s}px;height:${s}px;padding:${pad}px;background:${pad ? '#0b57d0' : 'transparent'}">${mark}</div>`;
  await shot(icon(512, 0), 512, 512, path.join(root, 'src/assets/img/logo.png'));
  await shot(icon(512, 0), 512, 512, path.join(root, 'src/static/icon-512.png'));
  await shot(icon(180, 0).replace('rx="15"', 'rx="0"'), 180, 180, path.join(root, 'src/static/apple-touch-icon.png'));
  await shot(icon(32, 0), 32, 32, path.join(root, 'src/static/favicon-32.png'));
  await b.close();
  console.log('images ok');
})();
