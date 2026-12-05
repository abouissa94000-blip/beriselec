// Génère les images PNG (Open Graph, logo, favicons) à partir du HTML/SVG.
// Usage : node scripts/make-images.cjs  (Playwright requis)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const root = path.join(__dirname, '..');
const font = 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'src/assets/fonts/inter-latin.woff2')).toString('base64');
const mark = `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect width="48" height="48" rx="12" fill="#0071e3"/><text x="24" y="35" text-anchor="middle" font-family="J, sans-serif" font-weight="700" font-size="32" fill="#fff">b</text></svg>`;
const base = `<style>@font-face{font-family:J;src:url(${font});font-weight:200 800}*{margin:0;box-sizing:border-box}body{font-family:J,sans-serif}</style>`;

const og = `${base}<div style="width:1200px;height:630px;background:#fff;padding:72px 80px;position:relative;overflow:hidden;color:#1d1d1f;text-align:center">
<div style="display:flex;justify-content:center;align-items:center;gap:18px;font-size:52px;font-weight:700;letter-spacing:-0.05em;color:#fff"><span style="background:#0071e3;padding:10px 24px 14px;border-radius:18px">beriselec</span></div>
<div style="margin-top:64px;font-size:84px;font-weight:600;letter-spacing:-0.04em;line-height:1.04">Électricien.<br>Installation électrique.</div>
<div style="margin-top:28px;font-size:30px;font-weight:400;color:#6e6e73">Créteil · Paris · Île-de-France</div>
<div style="position:absolute;left:50%;transform:translateX(-50%);bottom:56px;background:#0071e3;color:#fff;font-size:32px;font-weight:600;padding:18px 34px;border-radius:800px">07 66 88 28 56</div>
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
  const icon = (s, pad) => `${base}<div style="width:${s}px;height:${s}px;padding:${pad}px;background:${pad ? '#0071e3' : 'transparent'}">${mark}</div>`;
  await shot(icon(512, 0), 512, 512, path.join(root, 'src/assets/img/logo.png'));
  await shot(icon(512, 0), 512, 512, path.join(root, 'src/static/icon-512.png'));
  await shot(icon(180, 0).replace('rx="15"', 'rx="0"'), 180, 180, path.join(root, 'src/static/apple-touch-icon.png'));
  await shot(icon(32, 0), 32, 32, path.join(root, 'src/static/favicon-32.png'));
  await b.close();
  console.log('images ok');
})();
