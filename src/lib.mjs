import { ico, sm, photo } from './icons.mjs';

// ------------------------------------------------------------------
// Données de l'entreprise : UNE seule source de vérité (cohérence NAP
// = Nom / Adresse / Téléphone, indispensable pour le SEO local et le GEO).
// ------------------------------------------------------------------
export const site = {
  name: 'Beris Elec',
  url: 'https://beriselec.fr',
  phone: '07 66 88 28 56',
  phoneIntl: '+33766882856',
  wa: 'https://wa.me/33766882856',
  city: 'Créteil',
  postalCode: '94000',
  department: 'Val-de-Marne',
  region: 'Île-de-France',
  geo: { lat: 48.7904, lng: 2.4556 },
  updated: '2026-12-05',
  updatedLabel: { fr: 'décembre 2026', en: 'December 2026' },
};

// Formulaire de devis : envoyé par Web3Forms (web3forms.com) vers la boîte mail de l'entreprise.
// La clé d'accès est publique par conception (elle ne permet que d'envoyer un message).
export const FORM_ACTION = 'https://api.web3forms.com/submit';
const FORM_KEY = 'b287de48-c223-4111-88d7-fc5fb90f0aa4';
const ORIGIN = 'https://beriselec.fr';
export const formHidden = (lang) => lang === 'en'
  ? `<input type="hidden" name="access_key" value="${FORM_KEY}">
      <input type="hidden" name="subject" value="New quote request – beriselec.fr">
      <input type="hidden" name="from_name" value="beriselec.fr (EN)">
      <input type="hidden" name="redirect" value="${ORIGIN}/en/quote/thank-you/">
      <p class="hp"><label>Do not fill: <input type="checkbox" name="botcheck" tabindex="-1"></label></p>`
  : `<input type="hidden" name="access_key" value="${FORM_KEY}">
        <input type="hidden" name="subject" value="Nouvelle demande de devis – beriselec.fr">
        <input type="hidden" name="from_name" value="beriselec.fr">
        <input type="hidden" name="redirect" value="${ORIGIN}/devis/merci/">
        <p class="hp"><label>Ne pas remplir : <input type="checkbox" name="botcheck" tabindex="-1"></label></p>`;
export const LEGRAND_PDF = 'https://assets.legrand.com/general/ouidoo/pdf/legrand-guide-norme-nf-c-15-100.pdf';

export const telHref = `tel:${site.phoneIntl}`;
export const waHref = (lang) =>
  `${site.wa}?text=${encodeURIComponent(lang === 'en'
    ? 'Hello Beris Elec, I would like a quote for electrical work.'
    : 'Bonjour Beris Elec, je souhaite un devis pour des travaux électriques.')}`;

export const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const stripTags = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// ------------------------------------------------------------------
// Textes d'interface FR / EN
// ------------------------------------------------------------------
const ui = {
  fr: {
    skip: 'Aller au contenu',
    banner: `Urgence électrique ? <a href="${telHref}">${site.phone}</a>`,
    menu: 'Menu',
    nav: [
      ['/installation-electrique-neuf/', 'Installation'],
      ['/renovation-electrique/', 'Rénovation'],
      ['/depannage-electricien-urgence/', 'Dépannage'],
      ['/zones-intervention/', 'Zones'],
      ['/a-propos/', 'À propos'],
    ],
    call: 'Appeler',
    quote: 'Devis gratuit',
    quoteHref: '/devis/',
    langLabel: 'EN',
    langName: 'English version',
    home: 'Accueil',
    footerAbout: `Électricien indépendant à Créteil (94). Installation, rénovation et dépannage en Île-de-France.`,
    footerCols: [
      ['Services', [
        ['/installation-electrique-neuf/', 'Installation électrique neuve'],
        ['/renovation-electrique/', 'Rénovation électrique'],
        ['/depannage-electricien-urgence/', 'Dépannage électrique'],
        ['/devis/', 'Demander un devis'],
      ]],
      ['Électricien près de chez vous', [
        ['/electricien-creteil/', 'Électricien Créteil'],
        ['/electricien-paris/', 'Électricien Paris'],
        ['/electricien-saint-maur-des-fosses/', 'Électricien Saint-Maur-des-Fossés'],
        ['/electricien-vitry-sur-seine/', 'Électricien Vitry-sur-Seine'],
        ['/electricien-maisons-alfort/', 'Électricien Maisons-Alfort'],
        ['/electricien-champigny-sur-marne/', 'Électricien Champigny-sur-Marne'],
        ['/zones-intervention/', 'Toutes les zones'],
      ]],
      ['Guides', [
        ['/guides/norme-nf-c-15-100/', 'Norme NF C 15-100 : l\'essentiel'],
        [LEGRAND_PDF, 'Guide NF C 15-100 (PDF gratuit)'],
        ['/guides/disjoncteur-qui-saute/', 'Disjoncteur qui saute : que faire ?'],
        ['/a-propos/', 'À propos de Beris Elec'],
      ]],
    ],
    hours: 'Lun – ven : 8h – 17h<br>Urgences : 7j/7 en Île-de-France',
    legal: [['/mentions-legales/', 'Mentions légales'], ['/mentions-legales/#confidentialite', 'Confidentialité'], ['/sitemap.xml', 'Plan du site']],
    rights: 'Tous droits réservés.',
    mobile: ['Appeler', 'WhatsApp', 'Devis'],
    faqTitle: 'Questions fréquentes',
    updated: 'Mis à jour',
  },
  en: {
    skip: 'Skip to content',
    banner: `Electrical emergency? <a href="${telHref}">${site.phone}</a>`,
    menu: 'Menu',
    nav: [
      ['/en/new-electrical-installation/', 'New installation'],
      ['/en/electrical-rewiring/', 'Rewiring'],
      ['/en/emergency-electrician/', 'Emergency'],
    ],
    call: 'Call',
    quote: 'Free quote',
    quoteHref: '/en/quote/',
    langLabel: 'FR',
    langName: 'Version française',
    home: 'Home',
    footerAbout: 'Independent, English-speaking electrician in Créteil (94). Installation, rewiring and repairs across Île-de-France.',
    footerCols: [
      ['Services', [
        ['/en/new-electrical-installation/', 'New electrical installation'],
        ['/en/electrical-rewiring/', 'Electrical rewiring'],
        ['/en/emergency-electrician/', 'Emergency electrician'],
        ['/en/quote/', 'Get a free quote'],
      ]],
      ['Areas', [
        ['/en/#areas', 'Paris (all arrondissements)'],
        ['/en/#areas', 'Créteil & Val-de-Marne'],
        ['/en/#areas', 'Hauts-de-Seine, Seine-Saint-Denis'],
        ['/en/#areas', 'All of Île-de-France'],
      ]],
      ['Company', [
        ['/en/#about', 'About Beris Elec'],
        ['/', 'Site en français'],
      ]],
    ],
    hours: 'Mon – Fri: 8am – 5pm<br>Emergencies: 7 days a week',
    legal: [['/en/legal-notice/', 'Legal notice & privacy'], ['/sitemap.xml', 'Sitemap']],
    rights: 'All rights reserved.',
    mobile: ['Call', 'WhatsApp', 'Quote'],
    faqTitle: 'Frequently asked questions',
    updated: 'Updated',
  },
};
export const t = (lang) => ui[lang];

// ------------------------------------------------------------------
// Composants
// ------------------------------------------------------------------
export const btnCall = (lang, cls = 'btn-dark') =>
  `<a class="btn ${cls}" href="${telHref}">${sm.phone}<span>${lang === 'en' ? 'Call' : 'Appeler le'} ${site.phone}</span></a>`;
export const btnWa = (lang, cls = 'btn-light') =>
  `<a class="btn ${cls} btn-wa" href="${waHref(lang)}" rel="noopener" target="_blank">${sm.whatsapp}<span>WhatsApp</span></a>`;
export const btnQuote = (lang, cls = 'btn-primary', label) =>
  `<a class="btn ${cls}" href="${ui[lang].quoteHref}">${sm.doc}<span>${label || (lang === 'en' ? 'Get a free quote' : 'Demander un devis gratuit')}</span></a>`;

export const tile = (href, icon, title, desc) => href
  ? `<a class="tile" href="${href}">${ico[icon]}<span class="tile-body"><strong>${title}</strong><span>${desc}</span></span>${sm.chev}</a>`
  : `<div class="tile soon">${ico[icon]}<span class="tile-body"><strong>${title}</strong><span>${desc}</span></span></div>`;

export const card = (icon, title, body) =>
  `<div class="card">${icon ? ico[icon] : ''}<h3>${title}</h3>${body}</div>`;

export const steps = (items) =>
  `<ol class="steps">${items.map(([s, p]) => `<li><strong>${s}</strong><p>${p}</p></li>`).join('')}</ol>`;

export const checks = (items) => `<ul class="checks">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

export const priceTable = (caption, head, rows, note) => `
<div class="table-wrap"><table>
  ${caption ? `<caption>${caption}</caption>` : ''}
  <thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
  <tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td${i === 0 ? ' class="price"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody>
</table></div>${note ? `<p class="note">${note}</p>` : ''}`;

export const faqBlock = (lang, items, title) => `
<section class="section" aria-labelledby="faq-title">
  <div class="container narrow">
    <div class="section-head center"><h2 id="faq-title">${title || ui[lang].faqTitle}</h2></div>
    <div class="faq">
      ${items.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><div class="answer">${a.startsWith('<') ? a : `<p>${a}</p>`}</div></details>`).join('\n      ')}
    </div>
  </div>
</section>`;

export const answerBox = (label, text) =>
  `<div class="answer-box"><p><strong>${label}</strong>${text}</p></div>`;

export const ctaBand = (lang, opts = {}) => {
  const fr = lang !== 'en';
  const title = opts.title || (fr ? 'Un projet\u00a0? Parlons-en.' : 'A project? Let\'s talk.');
  const text = opts.text || (fr
    ? 'Par téléphone, WhatsApp ou en ligne. Le devis est gratuit.'
    : 'By phone, WhatsApp or online. Quotes are free.');
  return `
<section class="section">
  <div class="container">
    <div class="feature">
      <h2>${title}</h2>
      <p>${text}</p>
      <div class="btn-row">${btnQuote(lang)}${btnCall(lang, 'btn-light')}${btnWa(lang)}</div>
    </div>
  </div>
</section>`;
};

export const zonesPills = (lang = 'fr') => {
  const cities = [
    ['/electricien-creteil/', 'Créteil'],
    ['/electricien-paris/', 'Paris'],
    ['/electricien-saint-maur-des-fosses/', 'Saint-Maur-des-Fossés'],
    ['/electricien-vitry-sur-seine/', 'Vitry-sur-Seine'],
    ['/electricien-maisons-alfort/', 'Maisons-Alfort'],
    ['/electricien-champigny-sur-marne/', 'Champigny-sur-Marne'],
  ];
  const others = ['Alfortville', 'Bonneuil-sur-Marne', 'Choisy-le-Roi', 'Ivry-sur-Seine', 'Villejuif', 'Fontenay-sous-Bois', 'Nogent-sur-Marne', 'Joinville-le-Pont', 'Sucy-en-Brie', 'Boissy-Saint-Léger', 'Limeil-Brévannes', 'Charenton-le-Pont', 'Vincennes', 'Le Perreux-sur-Marne', 'Villeneuve-Saint-Georges'];
  return `<ul class="pills">${cities.map(([h, n]) => `<li class="${n === 'Créteil' ? 'active' : ''}"><a href="${h}">${lang === 'en' ? n : `Électricien ${n}`}</a></li>`).join('')}${others.map((n) => `<li><span>${n}</span></li>`).join('')}</ul>`;
};

// ------------------------------------------------------------------
// Données structurées (schema.org) — JSON-LD
// ------------------------------------------------------------------
export const businessId = `${site.url}/#business`;

export const businessNode = (lang) => ({
  '@type': 'Electrician',
  '@id': businessId,
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/assets/img/logo.png`,
  image: `${site.url}/assets/img/og-beriselec.png`,
  description: lang === 'en'
    ? 'Independent electrician based in Créteil: new electrical installations, full rewiring, NF C 15-100 compliance and emergency repairs across Paris and Île-de-France.'
    : 'Électricien indépendant à Créteil : installation électrique neuve, rénovation électrique complète, mise aux normes NF C 15-100 et dépannage dans toute l\'Île-de-France.',
  telephone: site.phoneIntl,
  currenciesAccepted: 'EUR',
  knowsLanguage: ['fr', 'en'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    postalCode: site.postalCode,
    addressRegion: site.region,
    addressCountry: 'FR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Île-de-France' },
    { '@type': 'AdministrativeArea', name: 'Val-de-Marne' },
    { '@type': 'City', name: 'Paris' },
    { '@type': 'City', name: 'Créteil' },
    { '@type': 'City', name: 'Saint-Maur-des-Fossés' },
    { '@type': 'City', name: 'Vitry-sur-Seine' },
    { '@type': 'City', name: 'Maisons-Alfort' },
    { '@type': 'City', name: 'Champigny-sur-Marne' },
  ],
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00', closes: '17:00',
  }],
  contactPoint: [{
    '@type': 'ContactPoint',
    telephone: site.phoneIntl,
    contactType: 'customer service',
    areaServed: 'FR',
    availableLanguage: ['French', 'English'],
  }],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: lang === 'en' ? 'Electrical services' : 'Services d\'électricité',
    itemListElement: [
      ['Installation électrique neuve', '/installation-electrique-neuf/'],
      ['Rénovation électrique', '/renovation-electrique/'],
      ['Dépannage électrique', '/depannage-electricien-urgence/'],
    ].map(([n, p]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, url: `${site.url}${p}` } })),
  },
  sameAs: [], // À compléter : fiche Google Business Profile, Pages Jaunes, etc.
});

const websiteNode = {
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: `${site.url}/`,
  name: site.name,
  inLanguage: ['fr-FR', 'en'],
  publisher: { '@id': businessId },
};

export const serviceNode = (page, s) => ({
  '@type': 'Service',
  '@id': `${site.url}${page.path}#service`,
  name: s.name,
  serviceType: s.type || s.name,
  description: s.description || page.description,
  provider: { '@id': businessId },
  areaServed: (s.areas || ['Île-de-France']).map((n) => ({ '@type': 'Place', name: n })),
  url: `${site.url}${page.path}`,
  ...(s.price ? {
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      priceSpecification: {
        '@type': 'PriceSpecification', priceCurrency: 'EUR',
        minPrice: s.price[0], maxPrice: s.price[1],
        ...(s.unit ? { unitText: s.unit } : {}),
        valueAddedTaxIncluded: true,
      },
    },
  } : {}),
});

const buildGraph = (page) => {
  const url = `${site.url}${page.path}`;
  const graph = [businessNode(page.lang), websiteNode];
  const webpage = {
    '@type': page.type === 'article' ? 'WebPage' : (page.path.includes('devis') || page.path.includes('quote') ? 'ContactPage' : 'WebPage'),
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: page.lang === 'en' ? 'en' : 'fr-FR',
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@id': businessId },
    dateModified: page.modified || site.updated,
  };
  if (page.crumbs) {
    webpage.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: page.crumbs.map(([name, path], i) => ({
        '@type': 'ListItem', position: i + 1, name, item: `${site.url}${path}`,
      })),
    });
  }
  graph.push(webpage);
  if (page.faq && page.faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: page.faq.map(([q, a]) => ({
        '@type': 'Question', name: stripTags(q),
        acceptedAnswer: { '@type': 'Answer', text: stripTags(a) },
      })),
    });
  }
  if (page.type === 'article') {
    graph.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: page.h1 || page.title,
      description: page.description,
      inLanguage: 'fr-FR',
      datePublished: page.published,
      dateModified: page.modified || site.updated,
      author: { '@id': businessId },
      publisher: { '@id': businessId },
      mainEntityOfPage: { '@id': `${url}#webpage` },
      image: `${site.url}/assets/img/og-beriselec.png`,
    });
  }
  (page.schema || []).forEach((n) => graph.push(n));
  return { '@context': 'https://schema.org', '@graph': graph };
};

// ------------------------------------------------------------------
// Gabarit de page
// ------------------------------------------------------------------
export const layout = (page, assets) => {
  const L = ui[page.lang];
  const url = `${site.url}${page.path}`;
  const isEn = page.lang === 'en';
  const alt = page.alt; // chemin de la version dans l'autre langue
  const frPath = isEn ? alt : page.path;
  const enPath = isEn ? page.path : alt;
  const hreflang = alt ? `
  <link rel="alternate" hreflang="fr-FR" href="${site.url}${frPath}">
  <link rel="alternate" hreflang="en" href="${site.url}${enPath}">
  <link rel="alternate" hreflang="x-default" href="${site.url}${frPath}">` : '';
  const langSwitch = alt || (isEn ? '/' : '/en/');

  const crumbs = page.crumbs ? `
  <nav class="crumbs container" aria-label="${isEn ? 'Breadcrumb' : 'Fil d\'Ariane'}">
    <ol>${page.crumbs.map(([n, p], i) => i === page.crumbs.length - 1
      ? `<li aria-current="page">${esc(n)}</li>`
      : `<li><a href="${p}">${esc(n)}</a></li>`).join('')}</ol>
  </nav>` : '';

  const navItems = L.nav.map(([h, n]) => `<li><a href="${h}"${page.path === h || (h !== '/' && page.path.startsWith(h) && h.length > 4) ? ' aria-current="page"' : ''}>${n}</a></li>`).join('');

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'fr'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.web3forms.com; form-action https://api.web3forms.com; base-uri 'self'; object-src 'none'; upgrade-insecure-requests">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <link rel="canonical" href="${url}">${hreflang}
  <meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
  <meta name="theme-color" content="#ffffff">
  <meta name="format-detection" content="telephone=no">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/style.css?v=${assets.cssHash}">
  <meta property="og:type" content="${page.type === 'article' ? 'article' : 'website'}">
  <meta property="og:site_name" content="${site.name}">
  <meta property="og:locale" content="${isEn ? 'en_GB' : 'fr_FR'}">
  <meta property="og:title" content="${esc(page.ogTitle || page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${site.url}/assets/img/og-beriselec.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${isEn ? 'Beris Elec, electrician in Créteil and the Paris region' : 'Beris Elec, électricien à Créteil et en Île-de-France'}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(buildGraph(page)).replace(/</g, '\\u003c')}</script>
</head>
<body>
  <a class="skip" href="#main">${L.skip}</a>
  <div class="banner">${L.banner}</div>
  <header class="header">
    <div class="container header-inner">
      <a class="logo" href="${isEn ? '/en/' : '/'}"><span>beris <b>elec</b><span class="sr-only"> – ${isEn ? 'home' : 'accueil'}</span></span></a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">${sm.menu}<span>${L.menu}</span></button>
      <nav class="nav" id="nav" aria-label="${isEn ? 'Main navigation' : 'Navigation principale'}"><ul>${navItems}</ul></nav>
      <div class="header-actions">
        <a class="lang" href="${langSwitch}" hreflang="${isEn ? 'fr' : 'en'}" lang="${isEn ? 'fr' : 'en'}" title="${L.langName}">${L.langLabel}</a>
        <a class="btn btn-dark btn-sm" href="${telHref}">${sm.phone}<span>${site.phone}</span></a>
      </div>
    </div>
  </header>
${crumbs}
  <main id="main">
${page.body}
  </main>

  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="logo" href="${isEn ? '/en/' : '/'}"><span>beris <b>elec</b></span></a>
          <p class="muted small" style="margin-top:16px;max-width:36ch">${L.footerAbout}</p>
          <address>
            <a href="${telHref}">${site.phone}</a><br>
            ${site.city} (${site.postalCode}) · ${site.region}<br>
            ${L.hours}
          </address>
        </div>
        ${L.footerCols.map(([h, links]) => `<div><h2>${h}</h2><ul>${links.map(([href, n]) => `<li><a href="${href}">${n}</a></li>`).join('')}</ul></div>`).join('\n        ')}
      </div>
      <div class="footer-bottom">
        <span>© 2026 ${site.name} — ${isEn ? 'Electrician in Créteil & Île-de-France' : 'Électricien à Créteil et en Île-de-France'}. ${L.rights}</span>
        <ul>${L.legal.map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul>
      </div>
    </div>
  </footer>

  <nav class="mobile-bar" aria-label="${isEn ? 'Quick contact' : 'Contact rapide'}">
    <a class="btn btn-primary" href="${telHref}">${sm.phone}<span>${L.mobile[0]}</span></a>
    <a class="btn btn-light btn-wa" href="${waHref(page.lang)}" rel="noopener" target="_blank">${sm.whatsapp}<span>${L.mobile[1]}</span></a>
    <a class="btn btn-dark" href="${L.quoteHref}">${sm.doc}<span>${L.mobile[2]}</span></a>
  </nav>
  <script src="/assets/app.js?v=${assets.jsHash}" defer></script>
</body>
</html>
`;
};
