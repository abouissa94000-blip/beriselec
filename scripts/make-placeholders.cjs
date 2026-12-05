// Génère des photos provisoires (à remplacer par vos vraies photos, mêmes noms de fichiers).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const font = 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'src/assets/fonts/inter-latin.woff2')).toString('base64');
const list = [
  ['hero.jpg', 1200, 1500, 'Vous au travail devant un tableau électrique'],
  ['installation-neuve.jpg', 1600, 1067, 'Chantier neuf : gaines et boîtiers posés'],
  ['renovation.jpg', 1600, 1067, 'Logement en cours de rénovation électrique'],
  ['depannage.jpg', 1600, 1067, 'Intervention, outils de mesure'],
  ['tableau.jpg', 1600, 1067, 'Tableau électrique terminé et étiqueté'],
  ['intervention.jpg', 1600, 1067, 'Votre véhicule ou votre caisse à outils'],
  ['portrait.jpg', 1600, 1200, 'Votre portrait, en tenue de travail'],
  ['realisation-1.jpg', 1200, 1500, 'Réalisation : tableau électrique'],
  ['realisation-2.jpg', 1200, 1500, 'Réalisation : rénovation'],
  ['realisation-3.jpg', 1200, 1500, 'Réalisation : éclairage'],
];
const html = (w, h, file, label) => `<style>@font-face{font-family:I;src:url(${font})}*{margin:0}body{width:${w}px;height:${h}px;font-family:I,sans-serif;overflow:hidden}
.b{position:relative;width:100%;height:100%;background:#061b31;display:grid;place-items:center;overflow:hidden}
.b::before{content:"";position:absolute;inset:-20%;background:radial-gradient(closest-side at 70% 30%,rgba(127,113,230,.55),transparent 70%),radial-gradient(closest-side at 25% 80%,rgba(83,58,253,.6),transparent 75%),radial-gradient(closest-side at 85% 85%,rgba(115,137,255,.35),transparent 70%)}
.b::after{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:64px 64px}
.c{position:relative;z-index:1;text-align:center;color:#fff;padding:40px}
.i{width:96px;height:96px;margin:0 auto 28px;border-radius:24px;border:2px solid rgba(255,255,255,.35);display:grid;place-items:center}
.t{font-size:${Math.round(w / 26)}px;font-weight:600;letter-spacing:-.02em;max-width:${w * .7}px;margin:0 auto}
.f{margin-top:18px;font-size:${Math.round(w / 55)}px;color:#adbdd8}</style>
<div class="b"><div class="c"><div class="i"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></div>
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
