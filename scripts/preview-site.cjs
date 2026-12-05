// Copie dist/ vers preview/ en rendant tous les chemins relatifs (pour un aperçu hébergé hors domaine).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), src = path.join(root, 'dist'), out = path.join(root, 'preview');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });
const walk = (d) => fs.readdirSync(d).flatMap((f) => { const p = path.join(d, f); return fs.statSync(p).isDirectory() ? walk(p) : [p]; });
for (const file of walk(out)) {
  if (!/\.(html|css)$/.test(file)) continue;
  const depth = path.relative(out, path.dirname(file)).split(path.sep).filter(Boolean).length;
  const up = depth ? '../'.repeat(depth) : './';
  const fix = (u) => {
    const [p, hash = ''] = u.split('#');
    let r = p.replace(/^\//, '');
    if (r === '' || r.endsWith('/')) r += 'index.html';
    return up + r + (hash ? '#' + hash : '');
  };
  let s = fs.readFileSync(file, 'utf8');
  s = s.replace(/(href|src|action)="(\/(?!\/)[^"]*)"/g, (m, a, u) => `${a}="${fix(u)}"`);
  s = s.replace(/srcset="([^"]+)"/g, (m, v) => `srcset="${v.split(', ').map((c) => { const [u, d] = c.split(' '); return (u.startsWith('/') ? fix(u) : u) + (d ? ' ' + d : ''); }).join(', ')}"`);
  s = s.replace(/url\("(\/assets\/[^"]+)"\)/g, (m, u) => `url("${fix(u)}")`);
  fs.writeFileSync(file, s);
}
console.log('preview/ prêt');
