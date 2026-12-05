// Icônes au trait, monochromes (style produit : Stripe / Mercury).
// Décoratives : aria-hidden, le texte voisin porte le sens.

const line = (d, cls = '') =>
  `<span class="ico${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false">${d}</svg></span>`;

const P = {
  bolt: '<path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12l1-8Z"/>',
  house: '<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v10.5h13V9"/><path d="m12.5 11.5-2 3h3l-2 3"/>',
  reno: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M8 7.5v4M12 7.5v4M16 7.5v4M8 16h8"/>',
  panel: '<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M7.5 8v3.5M11 8v3.5M14.5 8v3.5M7.5 15.5h9"/>',
  plug: '<path d="M9 3.5v4M15 3.5v4"/><path d="M6.5 7.5h11V11a5.5 5.5 0 0 1-11 0V7.5Z"/><path d="M12 16.5v4"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3Z"/>',
  shield: '<path d="M12 3 5 5.8v5.4c0 4.4 3 8 7 9.3 4-1.3 7-4.9 7-9.3V5.8L12 3Z"/><path d="m9 12 2 2 4-4.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  euro: '<path d="M17 6.5A6.5 6.5 0 1 0 17 17.5"/><path d="M5 10h8M5 14h8"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-6 7-6s6.2 2.4 7 6"/>',
  doc: '<path d="M7 3.5h7l4 4v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1Z"/><path d="M14 3.5V8h4M9 13h6M9 16.5h4"/>',
  car: '<path d="M5 16.5V11l2-4.5h10l2 4.5v5.5"/><path d="M3.5 11h17M5 16.5h14"/><circle cx="8" cy="16.5" r="1.5"/><circle cx="16" cy="16.5" r="1.5"/>',
  heat: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M8 9.5v5M12 9.5v5M16 9.5v5"/>',
  phone: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2C11 19.5 4.5 13 4.5 5.5a2 2 0 0 1 2-2Z"/>',
  whatsapp: '<path d="M4 20l1.2-3.6A8.5 8.5 0 1 1 8 19.1L4 20Z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 1c-1.2-.5-2.5-1.8-3-3l1-1-1-2L9 8.5Z"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  chat: '<path d="M4 6.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5v-3.5H6a2 2 0 0 1-2-2v-8Z"/><path d="M8.5 10.5h7"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
};

export const ico = Object.fromEntries(Object.entries(P).map(([k, d]) => [k, line(d)]));
ico.boltCoral = line(P.bolt, ' ico-alert');
ico.whatsapp = line(P.whatsapp, ' ico-wa');

// Petites icônes de bouton (couleur héritée)
export const sm = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M6.6 2.5c.6 0 1.1.4 1.3.9l1.4 3.4c.2.5.1 1.1-.3 1.5L7.3 9.8a13 13 0 0 0 6.9 6.9l1.5-1.7c.4-.4 1-.5 1.5-.3l3.4 1.4c.5.2.9.7.9 1.3v2.9c0 1.1-.9 2-2 2C10.6 22.3 1.7 13.4 1.7 4.5c0-1.1.9-2 2-2h2.9Z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6a13.3 13.3 0 0 1-5.1-4.5c-.4-.5-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5l1 2.3c.1.2.1.4 0 .6l-.3.5-.5.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.3 1.1 2.3 1.5 2.6 1.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.3.7-.2l2.2 1.1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z"/></svg>',
  doc: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 6.5h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>',
};

export const logoMark = `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect width="48" height="48" rx="12" fill="#533afd"/><path d="M27.2 8.5 14 27.2h9l-2.2 12.3L34.5 20.6h-9.3l2-12.1Z" fill="#fff"/></svg>`;

// ------------------------------------------------------------------
// Photos : vos propres photos vont dans src/assets/photos/ (mêmes noms).
// Format conseillé : JPG, 1600 px de large, < 300 Ko.
// ------------------------------------------------------------------
import { readFileSync, existsSync } from 'node:fs';
const MANIFEST_URL = new URL('./assets/photos/opt/manifest.json', import.meta.url);
const manifest = existsSync(MANIFEST_URL) ? JSON.parse(readFileSync(MANIFEST_URL, 'utf8')) : {};

// <picture> responsive : WebP en 3 largeurs + JPG de secours (voir scripts/optimize-photos.mjs)
export const photo = (file, alt, { eager = false, w = 1600, h = 1067, sizes = '(max-width: 760px) 100vw, 50vw' } = {}) => {
  const m = manifest[file];
  const name = file.replace(/\.[^.]+$/, '');
  const load = eager ? ' fetchpriority="high"' : ' loading="lazy"';
  if (!m) return `<img src="/assets/photos/${file}" alt="${alt}" width="${w}" height="${h}"${load} decoding="async">`;
  const W = Math.min(1600, m.w), H = Math.round(W * m.ratio);
  const srcset = m.widths.map((x) => `/assets/photos/opt/${name}-${x}.webp ${x}w`).join(', ');
  return `<picture><source type="image/webp" srcset="${srcset}" sizes="${sizes}"><img src="/assets/photos/opt/${name}.jpg" alt="${alt}" width="${W}" height="${H}"${load} decoding="async"></picture>`;
};

export const artNew = photo('installation-neuve.jpg', 'Installation électrique neuve réalisée par Beris Elec');
export const artReno = photo('renovation.jpg', 'Rénovation électrique d\'un logement par Beris Elec');
export const artUrgent = photo('depannage.jpg', 'Électricien Beris Elec en intervention de dépannage');
export const artPrice = photo('tableau.jpg', 'Tableau électrique neuf installé par Beris Elec');
export const artMap = photo('intervention.jpg', 'Beris Elec en intervention en Île-de-France');
