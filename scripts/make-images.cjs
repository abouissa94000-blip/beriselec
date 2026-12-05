// Génère les images PNG (Open Graph, logo, favicons) à partir du HTML/SVG.
// Usage : node scripts/make-images.cjs  (Playwright requis)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const root = path.join(__dirname, '..');
const font = 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'src/assets/fonts/inter-latin.woff2')).toString('base64');
const mark = `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#533afd"/><path d="M27.2 8.5 14 27.2h9l-2.2 12.3L34.5 20.6h-9.3l2-12.1Z" fill="#fff"/></svg>`;
const base = `<style>@font-face{font-family:J;src:url(${font});font-weight:200 800}*{margin:0;box-sizing:border-box}body{font-family:J,sans-serif}</style>`;

const og = `${base}<div style="width:1200px;height:630px;background:#061b31;padding:72px 80px;position:relative;overflow:hidden;color:#fff">
<div style="position:absolute;right:-160px;top:-200px;width:760px;height:760px;border-radius:50%;background:radial-gradient(closest-side,rgba(127,113,230,.7),transparent 70%)"></div>
<div style="position:absolute;right:120px;bottom:-260px;width:620px;height:620px;border-radius:50%;background:radial-gradient(closest-side,rgba(83,58,253,.75),transparent 72%)"></div>
<div style="display:flex;align-items:center;gap:18px;font-size:46px;font-weight:600;letter-spacing:-0.03em"><div style="width:72px;height:72px">${mark}</div><span>beris<span style="color:#7389ff">elec</span></span></div>
<div style="margin-top:70px;font-size:76px;font-weight:500;letter-spacing:-0.035em;line-height:1.04;max-width:760px">Électricien à Créteil &amp; en Île-de-France</div>
<div style="margin-top:28px;font-size:30px;font-weight:400;color:#adbdd8">Installation neuve · Rénovation · Dépannage</div>
<div style="position:absolute;left:80px;bottom:64px;background:#533afd;color:#fff;font-size:32px;font-weight:600;padding:18px 34px;border-radius:800px">07 66 88 28 56</div>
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
  const icon = (s, pad) => `${base}<div style="width:${s}px;height:${s}px;padding:${pad}px;background:${pad ? '#533afd' : 'transparent'}">${mark}</div>`;
  await shot(icon(512, 0), 512, 512, path.join(root, 'src/assets/img/logo.png'));
  await shot(icon(512, 0), 512, 512, path.join(root, 'src/static/icon-512.png'));
  await shot(icon(180, 0).replace('rx="15"', 'rx="0"'), 180, 180, path.join(root, 'src/static/apple-touch-icon.png'));
  await shot(icon(32, 0), 32, 32, path.join(root, 'src/static/favicon-32.png'));
  await b.close();
  console.log('images ok');
})();
