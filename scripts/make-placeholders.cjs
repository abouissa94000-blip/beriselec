// Génère des photos provisoires (à remplacer par vos vraies photos, mêmes noms de fichiers).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const font = 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'src/assets/fonts/inter-latin.woff2')).toString('base64');
const list = [
  ['hero.jpg', 1920, 960, 'Vous au travail devant un tableau électrique'],
  ['installation-neuve.jpg', 1600, 1067, 'Chantier neuf : gaines et boîtiers posés'],
  ['renovation.jpg', 1600, 1067, 'Logement en cours de rénovation électrique'],
  ['depannage.jpg', 1600, 1067, 'Intervention, outils de mesure'],
  ['intervention.jpg', 1600, 1067, 'Votre véhicule ou votre caisse à outils'],
  ['portrait.jpg', 1600, 1200, 'Votre portrait, en tenue de travail'],
];
const html = (w, h, file, label) => `<style>@font-face{font-family:I;src:url(${font})}*{margin:0}body{width:${w}px;height:${h}px;font-family:I,sans-serif;overflow:hidden}
.b{position:relative;width:100%;height:100%;background:linear-gradient(160deg,#fbfbfd,#e8e8ed);display:grid;place-items:center;overflow:hidden}
.c{position:relative;z-index:1;text-align:center;color:#1d1d1f;padding:40px}
.i{width:96px;height:96px;margin:0 auto 28px;border-radius:24px;background:#fff;display:grid;place-items:center}
.t{font-size:${Math.round(w / 26)}px;font-weight:600;letter-spacing:-.02em;max-width:${w * .7}px;margin:0 auto}
.f{margin-top:18px;font-size:${Math.round(w / 55)}px;color:#6e6e73}</style>
<div class="b"><div class="c"><div class="i"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#0071e3" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></div>
<div class="t">${label}</div><div class="f">Photo à remplacer · ${file}</div></div></div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const [file, w, h, label] of list) {
    const out = path.join(root, 'src/assets/photos', file);
    if (fs.existsSync(out) && !process.argv.includes('--force')) continue; // ne jamais écraser une vraie photo
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(html(w, h, file, label)); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: out, type: 'jpeg', quality: 78 });
  }
  await b.close(); console.log('photos provisoires ok');
})();
