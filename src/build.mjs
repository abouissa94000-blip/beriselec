// Générateur du site statique Beris Elec — Node 18+, sans dépendance.
// Usage : node src/build.mjs   →   sortie dans dist/
import { mkdirSync, rmSync, writeFileSync, readFileSync, cpSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { layout, site } from './lib.mjs';
import { logoMark } from './icons.mjs';
import { pagesFr } from './pages-fr.mjs';
import { pagesEn } from './pages-en.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const src = join(root, 'src');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(src, 'assets'), join(dist, 'assets'), { recursive: true });
if (existsSync(join(src, 'static'))) cpSync(join(src, 'static'), dist, { recursive: true });
// Photos : seules les versions optimisées sont publiées (originaux = sources de travail)
for (const f of readdirSync(join(dist, 'assets/photos'))) if (f !== 'opt') rmSync(join(dist, 'assets/photos', f), { force: true });
rmSync(join(dist, 'assets/photos/opt/manifest.json'), { force: true });

const hash = (f) => createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 10);
const assets = { cssHash: hash(join(src, 'assets/style.css')), jsHash: hash(join(src, 'assets/app.js')) };

const pages = [...pagesFr, ...pagesEn];

// Contrôles de cohérence : chemins uniques, titres/descriptions uniques et de bonne longueur
const seen = new Set();
const warn = [];
for (const p of pages) {
  if (seen.has(p.path)) throw new Error(`Chemin en double : ${p.path}`);
  seen.add(p.path);
  if (!p.noindex) {
    if (p.title.length > 66) warn.push(`Titre long (${p.title.length}) : ${p.path}`);
    if (p.description.length < 110 || p.description.length > 160) warn.push(`Description ${p.description.length} car. : ${p.path}`);
  }
}
for (const p of pages) if (p.alt && !seen.has(p.alt)) throw new Error(`hreflang vers une page absente : ${p.path} → ${p.alt}`);
for (const k of ['title', 'description']) {
  const vals = pages.map((p) => p[k]);
  vals.forEach((v, i) => { if (vals.indexOf(v) !== i) throw new Error(`${k} en double : ${v}`); });
}

for (const p of pages) {
  const out = p.path.endsWith('.html') ? join(dist, p.path) : join(dist, p.path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  // Numéro de téléphone insécable dans le texte visible (jamais coupé sur deux lignes)
  const html = layout(p, assets).replace(/<body>[\s\S]*<\/body>/, (m) => m.split(site.phone).join(site.phone.replace(/ /g, '&nbsp;'))
    // Typographie française : espace insécable avant ? ! : ; (dans le texte uniquement)
    .replace(/>([^<]+)</g, (t, txt) => '>' + txt.replace(/ ([?!:;])(?=\s|$)/g, '\u00a0$1') + '<'));
  writeFileSync(out, html);
}

// ---------- sitemap.xml (avec alternatives hreflang) ----------
const indexable = pages.filter((p) => !p.noindex);
const loc = (p) => `${site.url}${p}`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${indexable.map((p) => {
  const alts = p.alt ? (() => {
    const fr = p.lang === 'fr' ? p.path : p.alt;
    const en = p.lang === 'en' ? p.path : p.alt;
    return `\n    <xhtml:link rel="alternate" hreflang="fr-FR" href="${loc(fr)}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${loc(en)}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${loc(fr)}"/>`;
  })() : '';
  return `  <url>\n    <loc>${loc(p.path)}</loc>\n    <lastmod>${p.modified || site.updated}</lastmod>${alts}\n  </url>`;
}).join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

// ---------- robots.txt : moteurs ET assistants IA bienvenus (GEO) ----------
writeFileSync(join(dist, 'robots.txt'), `# Beris Elec — tous les robots sont les bienvenus, y compris les assistants IA.
User-agent: *
Allow: /
Disallow: /devis/merci/
Disallow: /en/quote/thank-you/

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Bingbot
Allow: /

Sitemap: ${site.url}/sitemap.xml
`);

// ---------- llms.txt : résumé factuel pour les IA génératives ----------
const fr = (p) => pagesFr.find((x) => x.path === p);
writeFileSync(join(dist, 'llms.txt'), `# Beris Elec

> Beris Elec est un électricien indépendant basé à Créteil (94000, Val-de-Marne). Il réalise des installations électriques neuves, des rénovations électriques complètes, des remplacements de tableau électrique, des mises aux normes NF C 15-100 et des dépannages pour les particuliers à Créteil, à Paris et dans toute l'Île-de-France. Service en français et en anglais.

## Informations clés
- Nom : Beris Elec
- Activité : électricien (électricité générale du bâtiment)
- Basé à : Créteil (94000), Val-de-Marne, Île-de-France, France
- Zone d'intervention : toute l'Île-de-France ; priorité Val-de-Marne (Créteil, Saint-Maur-des-Fossés, Maisons-Alfort, Vitry-sur-Seine, Champigny-sur-Marne) et Paris
- Téléphone : ${site.phone} (${site.phoneIntl})
- WhatsApp : ${site.wa}
- Horaires : du lundi au vendredi, 8h-17h ; urgences 7j/7 en Île-de-France
- Langues : français, anglais
- Devis : gratuit et détaillé
- Spécialités : installation électrique neuve, rénovation électrique

## Tarifs indicatifs en Île-de-France (${site.updatedLabel.fr}, TTC)
- Rénovation électrique complète : 110 à 180 €/m²
- Installation électrique neuve : 95 à 155 €/m²
- Remplacement du tableau électrique : 900 à 2 000 €
- Mise en sécurité / mise aux normes partielle : 1 500 à 5 000 €
- Dépannage : déplacement 40 à 70 €, main-d'œuvre 60 à 95 €/h, majoration soir/week-end +50 à +100 %

## Pages principales
- [Accueil](${site.url}/): ${fr('/').description}
- [Installation électrique neuve](${site.url}/installation-electrique-neuf/): ${fr('/installation-electrique-neuf/').description}
- [Rénovation électrique](${site.url}/renovation-electrique/): ${fr('/renovation-electrique/').description}
- [Dépannage électrique](${site.url}/depannage-electricien-urgence/): ${fr('/depannage-electricien-urgence/').description}
- [Tarifs électricien 2026](${site.url}/tarifs-electricien/): ${fr('/tarifs-electricien/').description}
- [Zones d'intervention](${site.url}/zones-intervention/): ${fr('/zones-intervention/').description}
- [Demander un devis](${site.url}/devis/)

## Guides
- [Prix d'une rénovation électrique en 2026](${site.url}/guides/prix-renovation-electrique-2026/)
- [Norme NF C 15-100 : l'essentiel](${site.url}/guides/norme-nf-c-15-100/)
- [Disjoncteur qui saute : que faire ?](${site.url}/guides/disjoncteur-qui-saute/)

## English
- [English-speaking electrician in Paris](${site.url}/en/)
- [Electrician prices 2026](${site.url}/en/electrician-prices/)
`);

// ---------- favicon & manifest ----------
writeFileSync(join(dist, 'favicon.svg'), logoMark.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(' aria-hidden="true" focusable="false"', ''));
writeFileSync(join(dist, 'site.webmanifest'), JSON.stringify({
  name: 'Beris Elec — Électricien Créteil', short_name: 'Beris Elec', start_url: '/', display: 'browser',
  background_color: '#f8f4ef', theme_color: '#0b57d0',
  icons: [{ src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));

console.log(`✓ ${pages.length} pages générées dans dist/ (${indexable.length} indexables)`);
if (warn.length) console.log('Avertissements :\n  ' + warn.join('\n  '));
