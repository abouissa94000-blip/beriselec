// Icônes pleines, colorées et arrondies (jamais de pictos "fil de fer").
// Chaque icône de badge est décorative : aria-hidden, le texte voisin porte le sens.

const badge = (bg, inner) =>
  `<svg class="ico" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect width="48" height="48" rx="16" fill="${bg}"/>${inner}</svg>`;

export const ico = {
  bolt: badge('#ffc82c', '<path d="M26.6 8 14 27.2h8.6L20.4 40 34 20.4h-8.8L26.6 8Z" fill="#2b2a29"/>'),
  boltCoral: badge('#ff7a59', '<path d="M26.6 8 14 27.2h8.6L20.4 40 34 20.4h-8.8L26.6 8Z" fill="#fff"/>'),
  house: badge('#0b57d0', '<path d="M24 11 10 22.5V37a2 2 0 0 0 2 2h8v-9h8v9h8a2 2 0 0 0 2-2V22.5L24 11Z" fill="#fff"/><path d="m25 25-4 5h3l-1 4 4-5h-3l1-4Z" fill="#ffc82c"/>'),
  reno: badge('#ff7a59', '<rect x="11" y="14" width="26" height="22" rx="5" fill="#fff"/><rect x="15" y="18" width="5" height="9" rx="2" fill="#2b2a29"/><rect x="21.5" y="18" width="5" height="9" rx="2" fill="#ffc82c"/><rect x="28" y="18" width="5" height="9" rx="2" fill="#2b2a29"/><rect x="15" y="29.5" width="18" height="3" rx="1.5" fill="#e5e0da"/>'),
  panel: badge('#2ec4a0', '<rect x="12" y="10" width="24" height="28" rx="5" fill="#fff"/><rect x="16" y="15" width="4" height="8" rx="1.5" fill="#2b2a29"/><rect x="22" y="15" width="4" height="8" rx="1.5" fill="#2b2a29"/><rect x="28" y="15" width="4" height="8" rx="1.5" fill="#0b57d0"/><rect x="16" y="27" width="16" height="6" rx="2" fill="#ffc82c"/>'),
  plug: badge('#3db7ff', '<circle cx="24" cy="24" r="13" fill="#fff"/><circle cx="19.5" cy="24" r="2.6" fill="#2b2a29"/><circle cx="28.5" cy="24" r="2.6" fill="#2b2a29"/><rect x="22.6" y="13.5" width="2.8" height="4" rx="1.4" fill="#2b2a29"/>'),
  bulb: badge('#ffc82c', '<path d="M24 9a10 10 0 0 0-5.8 18.1c.9.7 1.4 1.7 1.4 2.8V31h8.8v-1.1c0-1.1.5-2.1 1.4-2.8A10 10 0 0 0 24 9Z" fill="#fff"/><rect x="19.6" y="33" width="8.8" height="3" rx="1.5" fill="#2b2a29"/><rect x="21" y="37.5" width="6" height="2.5" rx="1.25" fill="#2b2a29"/>'),
  shield: badge('#0e1b4d', '<path d="M24 9 12 13.5v9.2c0 7.4 5.1 13.2 12 15.3 6.9-2.1 12-7.9 12-15.3v-9.2L24 9Z" fill="#ffc82c"/><path d="m18.5 24 4 4 7.5-8" fill="none" stroke="#0e1b4d" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'),
  clock: badge('#3db7ff', '<circle cx="24" cy="24" r="14" fill="#fff"/><path d="M24 16v8.5l5.5 3.5" fill="none" stroke="#2b2a29" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'),
  euro: badge('#2ec4a0', '<circle cx="24" cy="24" r="14" fill="#fff"/><path d="M29.5 17.5a8 8 0 1 0 0 13M15 22h10M15 26.5h10" fill="none" stroke="#2b2a29" stroke-width="3" stroke-linecap="round"/>'),
  person: badge('#ff7a59', '<circle cx="24" cy="19" r="7" fill="#fff"/><path d="M11 38c1.5-7 6.6-10.5 13-10.5S35.5 31 37 38H11Z" fill="#fff"/>'),
  doc: badge('#0b57d0', '<path d="M15 9h12l8 8v20a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3Z" fill="#fff"/><path d="M27 9v6a2 2 0 0 0 2 2h6" fill="#cfe0ff"/><rect x="17" y="23" width="13" height="2.6" rx="1.3" fill="#2b2a29"/><rect x="17" y="29" width="9" height="2.6" rx="1.3" fill="#ffc82c"/>'),
  car: badge('#2ec4a0', '<rect x="14" y="10" width="14" height="28" rx="4" fill="#fff"/><path d="m22.5 15-4.5 7h3.2l-1 5.5 4.6-7.2h-3.3l1-5.3Z" fill="#2ec4a0"/><path d="M28 30h3a3 3 0 0 0 3-3v-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="31" y="15" width="6" height="6" rx="2" fill="#fff"/>'),
  heat: badge('#ff7a59', '<rect x="10" y="15" width="28" height="20" rx="5" fill="#fff"/><rect x="14" y="19" width="3" height="12" rx="1.5" fill="#ff7a59"/><rect x="19.5" y="19" width="3" height="12" rx="1.5" fill="#ff7a59"/><rect x="25" y="19" width="3" height="12" rx="1.5" fill="#ff7a59"/><rect x="30.5" y="19" width="3" height="12" rx="1.5" fill="#ff7a59"/>'),
  phone: badge('#0b57d0', '<path d="M18.2 12.5c.8 0 1.5.5 1.8 1.2l1.7 4.1c.3.7.1 1.5-.4 2l-2.1 1.9a16 16 0 0 0 7 7l1.9-2.1c.5-.6 1.3-.7 2-.4l4.1 1.7c.7.3 1.2 1 1.2 1.8V33c0 1.4-1.1 2.5-2.5 2.5C21.8 35.5 12.5 26.2 12.5 15c0-1.4 1.1-2.5 2.5-2.5h3.2Z" fill="#fff"/>'),
  whatsapp: badge('#1fa855', '<path d="M24 10.5a13.4 13.4 0 0 0-11.6 20.2L10.6 37l6.5-1.7A13.4 13.4 0 1 0 24 10.5Z" fill="#fff"/><path d="M19.6 17.6c.3 0 .6 0 .8.6l1.1 2.6c.1.3.1.6-.1.8l-.9 1.1c-.2.2-.2.5 0 .8a10 10 0 0 0 4.6 4c.3.1.6.1.8-.1l1.1-1.3c.2-.3.5-.3.8-.2l2.6 1.2c.3.2.5.3.5.6 0 .8-.3 2-1.7 2.6-1.3.6-3.4.5-6.4-1.1-3.5-1.9-5.6-5.4-5.9-6.6-.4-1.6.4-3.2 1.3-3.8.4-.2.9-.2 1.3-.2Z" fill="#1fa855"/>'),
  mail: badge('#ffc82c', '<rect x="10" y="14" width="28" height="20" rx="5" fill="#fff"/><path d="m12 17 12 9 12-9" fill="none" stroke="#2b2a29" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
  pin: badge('#ff7a59', '<path d="M24 9a10 10 0 0 0-10 10c0 7.5 10 19 10 19s10-11.5 10-19A10 10 0 0 0 24 9Z" fill="#fff"/><circle cx="24" cy="19" r="4" fill="#ff7a59"/>'),
  chat: badge('#3db7ff', '<path d="M12 15a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-8l-7 6v-6.3A5 5 0 0 1 12 25V15Z" fill="#fff"/><circle cx="19" cy="20" r="2" fill="#2b2a29"/><circle cx="24" cy="20" r="2" fill="#2b2a29"/><circle cx="29" cy="20" r="2" fill="#2b2a29"/>'),
};

// Petites icônes de bouton (couleur héritée)
export const sm = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M6.6 2.5c.6 0 1.1.4 1.3.9l1.4 3.4c.2.5.1 1.1-.3 1.5L7.3 9.8a13 13 0 0 0 6.9 6.9l1.5-1.7c.4-.4 1-.5 1.5-.3l3.4 1.4c.5.2.9.7.9 1.3v2.9c0 1.1-.9 2-2 2C10.6 22.3 1.7 13.4 1.7 4.5c0-1.1.9-2 2-2h2.9Z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6a13.3 13.3 0 0 1-5.1-4.5c-.4-.5-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5l1 2.3c.1.2.1.4 0 .6l-.3.5-.5.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.3 1.1 2.3 1.5 2.6 1.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.3.7-.2l2.2 1.1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z"/></svg>',
  doc: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7 2h7l6 6v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm6 1.5V8a1 1 0 0 0 1 1h4.5L13 3.5ZM8 13h8v2H8v-2Zm0 4h5v2H8v-2Z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 6.5h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m9 6 6 6-6 6"/></svg>',
};

export const logoMark = `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect width="48" height="48" rx="15" fill="#0b57d0"/><path d="M27.2 7.5 13.5 27.6h9.3L20.5 40.5 35 19.9h-9.6l1.8-12.4Z" fill="#ffc82c"/></svg>`;

// --------- Illustrations (plates, formes douces) ---------

export const artNew = `<svg viewBox="0 0 340 260" role="img" aria-label="Illustration d'une maison neuve alimentée en électricité">
  <ellipse cx="170" cy="236" rx="150" ry="18" fill="#efe7dd"/>
  <circle cx="272" cy="58" r="34" fill="#ffc82c"/>
  <path d="M60 120 170 40l110 80v108a8 8 0 0 1-8 8H68a8 8 0 0 1-8-8V120Z" fill="#eef4ff"/>
  <path d="M42 128 170 32l128 96" fill="none" stroke="#0b57d0" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="88" y="130" width="62" height="52" rx="10" fill="#0b57d0"/>
  <rect x="96" y="138" width="20" height="16" rx="4" fill="#ffc82c"/>
  <rect x="122" y="138" width="20" height="16" rx="4" fill="#ffc82c"/>
  <rect x="96" y="158" width="46" height="16" rx="4" fill="#3db7ff"/>
  <rect x="186" y="150" width="56" height="86" rx="10" fill="#0e1b4d"/>
  <circle cx="228" cy="196" r="5" fill="#ffc82c"/>
  <circle cx="170" cy="96" r="20" fill="#fff"/>
  <path d="M173 80 161 99h8l-2 13 12-19h-8l2-13Z" fill="#ff7a59"/>
  <path d="M20 236c10-24 30-30 44-22" fill="none" stroke="#2ec4a0" stroke-width="10" stroke-linecap="round"/>
  <path d="M318 236c-8-18-22-24-36-18" fill="none" stroke="#2ec4a0" stroke-width="10" stroke-linecap="round"/>
</svg>`;

export const artReno = `<svg viewBox="0 0 340 260" role="img" aria-label="Illustration d'un tableau électrique rénové dans un appartement">
  <circle cx="64" cy="64" r="40" fill="#172a6b"/>
  <circle cx="290" cy="200" r="54" fill="#172a6b"/>
  <rect x="96" y="34" width="150" height="196" rx="22" fill="#fff"/>
  <rect x="112" y="52" width="118" height="28" rx="10" fill="#eef4ff"/>
  <circle cx="128" cy="66" r="6" fill="#2ec4a0"/>
  <rect x="142" y="62" width="70" height="8" rx="4" fill="#0b57d0"/>
  <g fill="#0e1b4d">
    <rect x="114" y="96" width="18" height="40" rx="6"/><rect x="138" y="96" width="18" height="40" rx="6"/>
    <rect x="162" y="96" width="18" height="40" rx="6"/><rect x="186" y="96" width="18" height="40" rx="6"/>
    <rect x="210" y="96" width="18" height="40" rx="6"/>
  </g>
  <g fill="#ffc82c">
    <rect x="118" y="102" width="10" height="12" rx="3"/><rect x="142" y="102" width="10" height="12" rx="3"/>
    <rect x="166" y="102" width="10" height="12" rx="3"/><rect x="190" y="102" width="10" height="12" rx="3"/>
    <rect x="214" y="102" width="10" height="12" rx="3"/>
  </g>
  <g fill="#3db7ff">
    <rect x="114" y="148" width="18" height="40" rx="6"/><rect x="138" y="148" width="18" height="40" rx="6"/>
    <rect x="162" y="148" width="18" height="40" rx="6"/>
  </g>
  <rect x="186" y="148" width="42" height="40" rx="8" fill="#ff7a59"/>
  <rect x="112" y="202" width="118" height="10" rx="5" fill="#e5e0da"/>
  <path d="M286 40 266 72h14l-4 24 22-34h-14l2-22Z" fill="#ffc82c"/>
</svg>`;

export const artUrgent = `<svg viewBox="0 0 340 260" role="img" aria-label="Illustration d'une intervention de dépannage électrique">
  <circle cx="170" cy="130" r="112" fill="#fff1c2"/>
  <rect x="104" y="52" width="132" height="160" rx="22" fill="#fff"/>
  <rect x="122" y="72" width="96" height="70" rx="12" fill="#0e1b4d"/>
  <path d="M176 82 154 116h14l-4 18 22-32h-14l4-20Z" fill="#ffc82c"/>
  <rect x="122" y="156" width="44" height="40" rx="10" fill="#ff7a59"/>
  <rect x="174" y="156" width="44" height="40" rx="10" fill="#2ec4a0"/>
  <circle cx="286" cy="58" r="22" fill="#ff7a59"/>
  <rect x="283" y="44" width="6" height="18" rx="3" fill="#fff"/><circle cx="286" cy="70" r="3.5" fill="#fff"/>
  <circle cx="54" cy="196" r="16" fill="#3db7ff"/>
</svg>`;

export const artPrice = `<svg viewBox="0 0 340 260" role="img" aria-label="Illustration d'un devis détaillé">
  <circle cx="250" cy="80" r="64" fill="#fff1c2"/>
  <rect x="80" y="30" width="170" height="210" rx="20" fill="#fff" stroke="#e5e0da" stroke-width="2"/>
  <rect x="100" y="54" width="80" height="12" rx="6" fill="#0e1b4d"/>
  <rect x="100" y="84" width="130" height="8" rx="4" fill="#e5e0da"/><rect x="100" y="104" width="110" height="8" rx="4" fill="#e5e0da"/>
  <rect x="100" y="124" width="120" height="8" rx="4" fill="#e5e0da"/><rect x="100" y="144" width="90" height="8" rx="4" fill="#e5e0da"/>
  <rect x="100" y="176" width="130" height="40" rx="12" fill="#0b57d0"/>
  <rect x="114" y="190" width="56" height="12" rx="6" fill="#ffc82c"/>
  <circle cx="276" cy="196" r="34" fill="#2ec4a0"/>
  <path d="m262 196 10 10 18-20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const artMap = `<svg viewBox="0 0 340 260" role="img" aria-label="Carte stylisée de l'Île-de-France centrée sur Créteil">
  <path d="M60 70c30-40 120-50 180-30s80 70 60 120-90 80-160 70S30 110 60 70Z" fill="#eef4ff"/>
  <path d="M110 90c20-20 70-24 100-10s36 46 20 70-60 34-96 26-44-66-24-86Z" fill="#cfe0ff"/>
  <circle cx="160" cy="118" r="18" fill="#fff" stroke="#0b57d0" stroke-width="4"/>
  <text x="160" y="123" text-anchor="middle" font-family="Jakarta, sans-serif" font-size="12" font-weight="800" fill="#0b57d0">75</text>
  <path d="M196 150c0-11 9-20 20-20s20 9 20 20c0 15-20 36-20 36s-20-21-20-36Z" fill="#ff7a59"/>
  <circle cx="216" cy="150" r="7" fill="#fff"/>
  <rect x="160" y="196" width="112" height="30" rx="15" fill="#0e1b4d"/>
  <text x="216" y="216" text-anchor="middle" font-family="Jakarta, sans-serif" font-size="13" font-weight="700" fill="#fff">Créteil · 94</text>
  <circle cx="92" cy="80" r="6" fill="#ffc82c"/><circle cx="262" cy="70" r="6" fill="#ffc82c"/>
  <circle cx="84" cy="170" r="6" fill="#ffc82c"/><circle cx="282" cy="150" r="6" fill="#ffc82c"/>
  <circle cx="128" cy="212" r="6" fill="#ffc82c"/>
</svg>`;
