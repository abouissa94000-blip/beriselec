// Crée un aperçu autonome (CSS + police intégrés) d'une page, pour la visualiser sans serveur.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const [page = '/', out = 'apercu-accueil.html'] = process.argv.slice(2);
let html = fs.readFileSync(path.join(root, 'dist', page, page.endsWith('.html') ? '' : 'index.html'), 'utf8');
let css = fs.readFileSync(path.join(root, 'dist/assets/style.css'), 'utf8');
for (const f of ['jakarta-latin', 'jakarta-latin-ext']) {
  const b64 = fs.readFileSync(path.join(root, `dist/assets/fonts/${f}.woff2`)).toString('base64');
  css = css.replace(`url("/assets/fonts/${f}.woff2")`, `url(data:font/woff2;base64,${b64})`);
}
html = html.replace(/<link rel="stylesheet"[^>]*>/, `<style>${css}</style>`)
  .replace(/<link rel="preload"[^>]*>/, '')
  .replace(/<script src="\/assets\/app.js[^"]*" defer><\/script>/, `<script>${fs.readFileSync(path.join(root, 'dist/assets/app.js'), 'utf8')}</script>`);
fs.writeFileSync(path.join(root, out), html);
console.log('aperçu :', out);
