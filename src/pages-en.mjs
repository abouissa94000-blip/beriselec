import { ico, sm, photo } from './icons.mjs';
const artNew = photo('installation-neuve.jpg', 'New electrical installation by Beris Elec');
const artReno = photo('renovation.jpg', 'Electrical rewiring by Beris Elec');
const artUrgent = photo('depannage.jpg', 'Beris Elec electrician on an emergency call-out');
const artPrice = photo('tableau.jpg', 'New consumer unit installed by Beris Elec');
import {
  site, telHref, waHref, btnCall, btnWa, btnQuote, tile, card, steps, checks,
  priceTable, faqBlock, answerBox, ctaBand, zonesPills, serviceNode,
} from './lib.mjs';

const NOTE = `Average price ranges observed in Île-de-France (${site.updatedLabel.en}), VAT included, for guidance only. Your exact price is set out in a free, itemised quote.`;
const P = {
  neuf: ['New electrical installation', '€95 – €155 / m²', 'Consumer unit, wiring, sockets, lighting, ventilation, Consuel certificate. 20% VAT.'],
  reno: ['Full rewiring', '€110 – €180 / m²', 'Old wiring removed, new consumer unit, NF C 15-100 compliance. 10% VAT.'],
  tableau: ['Consumer unit (fuse box) replacement', '€900 – €2,000', 'Depending on circuits, RCDs and surge protection.'],
  normes: ['Safety upgrade / partial compliance', '€1,500 – €5,000', 'Earthing, 30 mA RCDs, bathroom bonding.'],
  depl: ['Emergency call-out', '€40 – €70', 'Depending on distance from Créteil.'],
  heure: ['Labour (per hour)', '€60 – €95 / h', 'First hour usually charged in full.'],
  maj: ['Evening, weekend, bank-holiday surcharge', '+50% to +100%', 'Always quoted before any work.'],
};

const crumbsHome = ['Home', '/en/'];

// ---------------- HOME ----------------
const home = {
  path: '/en/', alt: '/', lang: 'en',
  title: 'English-speaking Electrician in Paris | Beris Elec',
  description: 'English-speaking electrician serving Paris and Île-de-France: new installations, rewiring, fuse box upgrades and emergency repairs. Free quotes.',
  faq: [
    ['Do you speak English?', 'Yes. Beris Elec works with English-speaking residents, expats and landlords in Paris and Île-de-France. Quotes, explanations and invoices can be handled in English.'],
    ['Which areas do you cover?', 'Beris Elec is based in Créteil (Val-de-Marne, 94) and covers all of Paris and Île-de-France, with priority for Val-de-Marne and the east and south of Paris.'],
    ['How much does an electrician cost in Paris?', 'In 2026, expect around €60–€95 per hour including VAT, plus a €40–€70 call-out fee for emergencies. Full rewiring costs about €110–€180 per m². Quotes are free.'],
    ['My flat has an old fuse box. Is it dangerous?', 'Old fuse boxes often lack 30 mA residual current devices (RCDs), which protect against electric shock. It is worth having it checked and, in most cases, replaced with a modern consumer unit (€900–€2,000).'],
  ],
};
home.body = `
<section class="hero dark glow grid-bg">
  <div class="container hero-grid">
    <div>
      <span class="eyebrow"><span class="dot" aria-hidden="true"></span>English-speaking electrician · Paris region</span>
      <h1>A trusted electrician who speaks your language</h1>
      <p class="lead">New installations, full rewiring and emergency repairs across Paris and Île-de-France. One dedicated professional, clear free quotes, and work compliant with the French standard NF C 15-100.</p>
      <div class="btn-row">${btnQuote('en')}${btnCall('en', 'btn-dark')}${btnWa('en')}</div>
      <div class="stats">
        <div><strong>Free quote</strong><span>itemised, in English</span></div>
        <div><strong>NF C 15-100</strong><span>French standard</span></div>
        <div><strong>EN · FR</strong><span>bilingual service</span></div>
      </div>
    </div>
    <div class="hero-visual">
      <div class="frame">${photo('hero.jpg', 'Beris Elec electrician working on a consumer unit', { eager: true, sizes: '(max-width: 900px) 100vw, 520px' })}</div>
      <div class="float f1" aria-hidden="true">
        <strong>Sample quote · 50 m² flat</strong>
        <div class="row">Consumer unit + 30 mA RCDs<b>€1,400</b></div>
        <div class="row">Wiring, sockets, lighting<b>€5,300</b></div>
        <div class="row">Testing &amp; commissioning<b>€600</b></div>
        <div class="row total">Total incl. VAT<b>€7,300</b></div>
      </div>
      <div class="float f2" aria-hidden="true"><span class="ok">Installation tested</span></div>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="svc">
      <a class="svc-card" href="/en/new-electrical-installation/"><div class="media">${artNew}</div><div class="body"><h3>New electrical installation</h3><p>New build, extension or loft conversion: a complete installation, ready for the French Consuel inspection.</p><span class="more">Learn more ${sm.chev}</span></div></a>
      <a class="svc-card" href="/en/electrical-rewiring/"><div class="media">${artReno}</div><div class="body"><h3>Full rewiring</h3><p>Old Parisian flat, fuse box, no earth? Your installation made safe and modern, room by room.</p><span class="more">Learn more ${sm.chev}</span></div></a>
    </div>
  </div>
</section>
<section class="section-tight"><div class="container">
<ul class="trust">
  <li>${ico.chat}<div><strong>English &amp; French</strong><span>No misunderstanding about your project or your quote.</span></div></li>
  <li>${ico.doc}<div><strong>Free itemised quote</strong><span>Every line priced before any work starts.</span></div></li>
  <li>${ico.shield}<div><strong>NF C 15-100</strong><span>Work compliant with the French wiring standard.</span></div></li>
  <li>${ico.person}<div><strong>One point of contact</strong><span>The electrician you speak to does the work.</span></div></li>
</ul></div></section>
<section class="section">
  <div class="container">
    <div class="section-head center"><span class="kicker">Services</span><h2>All your electrical work</h2></div>
    <div class="grid grid-3">
      ${tile('/en/new-electrical-installation/', 'house', 'New installation', 'Houses, flats, extensions. Consuel-ready.')}
      ${tile('/en/electrical-rewiring/', 'reno', 'Full rewiring', 'Old installations made safe and up to standard.')}
      ${tile('/en/emergency-electrician/', 'boltCoral', 'Emergency repairs', 'Power cuts, tripping breakers, burning smell.')}
      ${tile('/en/electrical-rewiring/#fuse-box', 'panel', 'Fuse box replacement', 'Modern consumer unit with RCDs and surge protection.')}
      ${tile('/en/electrical-rewiring/#compliance', 'shield', 'Safety & compliance', 'Before selling, letting or after a failed inspection.')}
      ${tile('/en/electrician-prices/', 'euro', 'Prices 2026', 'Transparent price ranges for the Paris region.')}
    </div>
  </div>
</section>
<section class="section-tight" id="about">
  <div class="container">
    <div class="feature navy">
      <div>
        <span class="kicker">About Beris Elec</span>
        <h2>A passionate craftsman, not a call centre</h2>
        <p>Beris Elec is an independent electrician based in Créteil. When you call, you speak to the person who visits, writes the quote and does the work: no middleman, no surprises, and clear explanations of French electrical rules.</p>
      </div>
      <div class="chat" aria-hidden="true">
        <div class="bubble right"><div class="who"><i></i>Client</div>We just bought a flat in the 11th and nothing in the fuse box is labelled…</div>
        <div class="bubble"><div class="who"><i></i>Beris Elec</div>No problem, I'll check every circuit, label the board and tell you exactly what needs upgrading.</div>
      </div>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="section-head center"><span class="kicker">How it works</span><h2>From first call to switch-on</h2></div>
    ${steps([
      ['Get in touch', 'Phone, WhatsApp or form. A photo of your fuse box helps.'],
      ['On-site visit', 'I inspect your installation and listen to your needs.'],
      ['Free quote', 'Itemised, in English, with no obligation.'],
      ['Work & testing', 'Clean worksite, tested installation, labelled board.'],
    ])}
  </div>
</section>
<section class="section-tight" id="areas">
  <div class="container center">
    <div class="section-head"><span class="kicker">Areas covered</span><h2>Based in Créteil, serving all of Île-de-France</h2>
    <p class="lead">Paris (all arrondissements), Val-de-Marne, Hauts-de-Seine, Seine-Saint-Denis and the rest of the region by appointment.</p></div>
    ${zonesPills('en')}
  </div>
</section>
${ctaBand('en')}
${faqBlock('en', home.faq)}
`;

// ---------------- NEW INSTALLATION ----------------
const neuf = {
  path: '/en/new-electrical-installation/', alt: '/installation-electrique-neuf/', lang: 'en',
  title: 'New Electrical Installation in Paris | Beris Elec',
  description: 'New electrical installations in Paris and Île-de-France by an English-speaking electrician. NF C 15-100 compliant, Consuel-ready. Free quote.',
  crumbs: [crumbsHome, ['New electrical installation', '/en/new-electrical-installation/']],
  faq: [
    ['How much does a new electrical installation cost?', 'In Île-de-France, around €95–€155 per m² including VAT, so roughly €9,500–€15,500 for a 100 m² house.'],
    ['What is the Consuel?', 'The Consuel is the French body that certifies new electrical installations. Its stamped certificate is required before the energy supplier can connect your meter. Beris Elec prepares the installation and paperwork for this inspection.'],
  ],
  schema: [],
};
neuf.schema.push(serviceNode(neuf, { name: 'New electrical installation', description: neuf.description, price: [95, 155], unit: 'm²', areas: ['Île-de-France', 'Paris'] }));
neuf.body = `
<section class="page-hero"><div class="container page-hero-grid"><div>
  <span class="kicker">New installation</span>
  <h1>New electrical installation in Paris &amp; Île-de-France</h1>
  <p class="lead">New build, extension, loft or basement conversion: a complete installation designed around your life, compliant with NF C 15-100 and ready for the Consuel inspection.</p>
  <div class="btn-row">${btnQuote('en')}${btnCall('en')}</div>
</div><div class="art">${artNew}</div></div></section>
<section class="section-tight"><div class="container narrow prose">
  ${answerBox('In short', 'A new electrical installation in Île-de-France costs about <strong>€95–€155 per m²</strong> including VAT. Beris Elec handles the whole electrical package: consumer unit, wiring, sockets, lighting, heating, ventilation, data network and <strong>Consuel</strong> certification.')}
  <h2>What's included</h2>
  ${checks([
    '<strong>Electrical plan</strong> room by room, adapted to how you live and work.',
    '<strong>Consumer unit</strong> with 30 mA RCDs, circuit breakers and surge protection.',
    '<strong>Wiring and fittings</strong>: sockets, switches, lighting, dedicated circuits (oven, hob, washing machine).',
    '<strong>Data network</strong>: RJ45 sockets and communication enclosure.',
    '<strong>Testing and certification</strong> up to the Consuel stamp.',
  ])}
  <h2>Prices</h2>
  ${priceTable(null, ['Property', 'Indicative budget (incl. VAT)', 'Details'], [
    ['Studio (30 m²)', '€3,000 – €4,700', 'Compact board, about ten circuits.'],
    ['Flat (65 m²)', '€6,200 – €10,000', 'Fitted kitchen, 2 bedrooms, bathroom.'],
    ['House (100 m²)', '€9,500 – €15,500', 'Depending on heating, outdoor, smart home.'],
  ], NOTE)}
</div></section>
${ctaBand('en', { title: 'Building or extending?' })}
${faqBlock('en', neuf.faq)}
`;

// ---------------- REWIRING ----------------
const reno = {
  path: '/en/electrical-rewiring/', alt: '/renovation-electrique/', lang: 'en',
  title: 'Electrical Rewiring in Paris: 2026 Prices | Beris Elec',
  description: 'Full rewiring, fuse box replacement and safety upgrades for flats and houses in Paris and Île-de-France. English-speaking electrician. €110–€180/m². Free quote.',
  crumbs: [crumbsHome, ['Electrical rewiring', '/en/electrical-rewiring/']],
  faq: [
    ['When should a flat be rewired?', 'Consider rewiring if your installation is over 30 years old, still has fuses, sockets without earth, fabric-insulated wires, or if breakers trip frequently. An electrical diagnostic is mandatory in France when selling or letting a property whose installation is over 15 years old.'],
    ['How much does rewiring cost in Paris?', 'Around €110–€180 per m² including VAT: about €5,500–€9,000 for a 50 m² flat.'],
    ['What VAT rate applies?', '10% for renovation work in homes completed more than 2 years ago, 20% for new builds.'],
  ],
  schema: [],
};
reno.schema.push(serviceNode(reno, { name: 'Electrical rewiring', description: reno.description, price: [110, 180], unit: 'm²', areas: ['Île-de-France', 'Paris'] }));
reno.body = `
<section class="page-hero"><div class="container page-hero-grid"><div>
  <span class="kicker">Rewiring</span>
  <h1>Electrical rewiring in Paris &amp; Île-de-France</h1>
  <p class="lead">Many Parisian flats still have old fuse boxes, fabric wiring or sockets without earth. I make your installation safe and modern, with explanations in English.</p>
  <div class="btn-row">${btnQuote('en')}${btnCall('en')}</div>
</div><div class="art">${artReno}</div></div></section>
<section class="section-tight"><div class="container narrow prose">
  ${answerBox('In short', 'A full rewire in Île-de-France costs about <strong>€110–€180 per m²</strong> including VAT (around €5,500–€9,000 for 50 m²). It includes removal of old wiring, a <strong>new consumer unit</strong>, earthed sockets and <strong>NF C 15-100</strong> compliance.')}
  <h2>Warning signs</h2>
  ${checks([
    'Fuse box or a single breaker, with no <strong>30 mA RCD</strong>.',
    'Sockets <strong>without earth</strong>, warm or blackened sockets.',
    '<strong>Fabric-insulated</strong> wires, surface wiring in wooden trunking.',
    'Breakers <strong>tripping</strong> when several appliances run.',
  ])}
  <h2 id="fuse-box">Fuse box replacement</h2>
  <p>Replacing an old fuse box with a modern consumer unit (RCDs, breakers, surge protector, clear labelling) is often the first and most important step: <strong>€900–€2,000</strong> including VAT.</p>
  <h2 id="compliance">Safety upgrades</h2>
  <p>Full rewiring isn't always necessary. A targeted <strong>safety upgrade</strong> (earthing, RCD protection, bathroom bonding, replacing dangerous sockets) is ideal before letting a flat or after a failed electrical diagnostic: <strong>€1,500–€5,000</strong>.</p>
  ${priceTable(null, ['Work', 'Indicative price (incl. VAT)', 'Details'], [P.reno, P.tableau, P.normes], NOTE)}
</div></section>
${ctaBand('en', { title: 'Is your installation over 30 years old?' })}
${faqBlock('en', reno.faq)}
`;

// ---------------- EMERGENCY ----------------
const urgent = {
  path: '/en/emergency-electrician/', alt: '/depannage-electricien-urgence/', lang: 'en',
  title: 'Emergency Electrician in Paris & Créteil | Beris Elec',
  description: 'Power cut, tripping breaker, burning smell? English-speaking emergency electrician in Paris and Île-de-France. Prices given before any visit.',
  crumbs: [crumbsHome, ['Emergency electrician', '/en/emergency-electrician/']],
  faq: [
    ['How much is an emergency electrician in Paris?', 'Expect a €40–€70 call-out fee and €60–€95 per hour including VAT, with a 50–100% surcharge in the evening, at weekends and on bank holidays. Beris Elec gives you the price on the phone before coming.'],
    ['The whole building has no power. What should I do?', 'If neighbours are also affected, it is probably a grid outage: check Enedis (the French grid operator) on its app or emergency line. If only your home is affected, the problem is your installation: call an electrician.'],
  ],
  schema: [],
};
urgent.schema.push(serviceNode(urgent, { name: 'Emergency electrical repair', description: urgent.description, areas: ['Île-de-France', 'Paris'] }));
urgent.body = `
<section class="page-hero"><div class="container page-hero-grid"><div>
  <span class="kicker">Emergency</span>
  <h1>Emergency electrician in Paris &amp; Île-de-France</h1>
  <p class="lead">No power, tripping breaker, crackling socket, burning smell? Call the electrician directly. The price is given before any visit.</p>
  <div class="btn-row">${btnCall('en', 'btn-primary')}${btnWa('en')}</div>
</div><div class="art">${artUrgent}</div></div></section>
<section class="section-tight"><div class="container narrow prose">
  ${answerBox('Emergency', 'Burning smell, smoke or sparks: <strong>switch off the main breaker</strong>, move away and call <a href="${telHref}"><strong>${site.phone}</strong></a>. In case of fire, call <strong>18</strong> or <strong>112</strong> first.')}
  <h2>Transparent emergency pricing</h2>
  ${priceTable(null, ['Item', 'Indicative price (incl. VAT)', 'Details'], [P.depl, P.heure, P.maj], NOTE)}
  <h2>My commitments</h2>
  ${checks([
    'Call-out and labour rates given <strong>on the phone</strong> before coming.',
    '<strong>No unnecessary replacements</strong>: I fix what needs fixing and explain why.',
    'Itemised invoice at the end of the job.',
  ])}
</div></section>
${faqBlock('en', urgent.faq)}
`;

// ---------------- PRICES ----------------
const prices = {
  path: '/en/electrician-prices/', alt: '/tarifs-electricien/', lang: 'en',
  title: 'Electrician Prices 2026 in Paris | Beris Elec',
  description: 'Electrician prices in Paris in 2026: rewiring €110–€180/m², new installation €95–€155/m², fuse box €900–€2,000, hourly rate €60–€95 incl. VAT.',
  crumbs: [crumbsHome, ['Electrician prices', '/en/electrician-prices/']],
  faq: [
    ['What is the hourly rate of an electrician in Paris?', 'In 2026, between about €60 and €95 per hour including VAT, excluding the call-out fee. Prices in Île-de-France are roughly 20% higher than elsewhere in France.'],
    ['Is the quote free?', 'Yes, quotes are free and itemised. For emergency repairs, the call-out fee is charged and announced in advance.'],
  ],
};
prices.body = `
<section class="page-hero"><div class="container page-hero-grid"><div>
  <span class="kicker">Prices · ${site.updatedLabel.en}</span>
  <h1>Electrician prices in Paris &amp; Île-de-France (2026)</h1>
  <p class="lead">Clear prices before you decide: average ranges observed in the Paris region, VAT included.</p>
  <div class="btn-row">${btnQuote('en')}${btnCall('en')}</div>
</div><div class="art">${artPrice}</div></div></section>
<section class="section-tight"><div class="container narrow prose">
  ${answerBox('In short', 'In Île-de-France in 2026: <strong>€110–€180/m²</strong> for full rewiring, <strong>€95–€155/m²</strong> for a new installation, <strong>€900–€2,000</strong> for a new consumer unit, and <strong>€60–€95/hour</strong> for repairs plus a €40–€70 call-out fee.')}
  ${priceTable(null, ['Work', 'Indicative price (incl. VAT)', 'Details'], [P.neuf, P.reno, P.tableau, P.normes, P.depl, P.heure, P.maj], NOTE)}
  <h2>VAT in France</h2>
  <p>20% for new builds and homes under 2 years old, 10% for renovation work in older homes, 5.5% for some energy-efficiency improvements.</p>
</div></section>
${ctaBand('en', { title: 'Get your exact price' })}
${faqBlock('en', prices.faq)}
`;

// ---------------- QUOTE ----------------
const quote = {
  path: '/en/quote/', alt: '/devis/', lang: 'en',
  title: 'Free Electrician Quote in Paris | Beris Elec',
  description: 'Free quote from an English-speaking electrician in Paris and Île-de-France: rewiring, new installation, fuse box, repairs. Call, WhatsApp or form.',
  crumbs: [crumbsHome, ['Free quote', '/en/quote/']],
};
quote.body = `
<section class="page-hero"><div class="container">
  <span class="kicker">Free quote</span>
  <h1>Tell me about your project</h1>
  <p class="lead" style="max-width:640px">Fastest: call or send a photo on WhatsApp. Prefer writing? Fill in the form and I'll get back to you quickly.</p>
</div></section>
<section class="section-tight" style="padding-top:0"><div class="container split">
  <div class="card">
    <form class="form" name="quote-en" method="POST" action="/en/quote/thank-you/" data-netlify="true" netlify-honeypot="website" enctype="multipart/form-data">
      <input type="hidden" name="form-name" value="quote-en">
      <p class="hp"><label>Do not fill: <input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
      <fieldset class="field" style="border:0;padding:0;margin:0">
        <legend>Type of work</legend>
        <div class="choices" style="margin-top:8px">
          <label><input type="radio" name="work" value="Rewiring" checked><span>Rewiring</span></label>
          <label><input type="radio" name="work" value="New installation"><span>New installation</span></label>
          <label><input type="radio" name="work" value="Fuse box"><span>Fuse box</span></label>
          <label><input type="radio" name="work" value="Repair"><span>Repair</span></label>
          <label><input type="radio" name="work" value="Other"><span>Other</span></label>
        </div>
      </fieldset>
      <div class="row">
        <div class="field"><label for="e-name">Name</label><input type="text" id="e-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="e-tel">Phone</label><input id="e-tel" name="phone" type="tel" autocomplete="tel" required></div>
      </div>
      <div class="row">
        <div class="field"><label for="e-email">Email <span class="muted">(optional)</span></label><input id="e-email" name="email" type="email" autocomplete="email"></div>
        <div class="field"><label for="e-city">City or postcode</label><input type="text" id="e-city" name="city" required></div>
      </div>
      <div class="field"><label for="e-msg">Your project</label><textarea id="e-msg" name="message" required placeholder="E.g. 60 m² flat in Paris 11e, old fuse box, we'd like to rewire before moving in."></textarea></div>
      <div class="field"><label for="e-photo">Photo (fuse box, room, plan) <span class="muted">— optional</span></label><input id="e-photo" name="photo" type="file" accept="image/*,.pdf"></div>
      <label class="consent"><input type="checkbox" name="consent" value="yes" required><span>I agree that my details may be used to contact me about my request. See the <a href="/en/legal-notice/#privacy">privacy policy</a>.</span></label>
      <div><button class="btn btn-primary" type="submit">${sm.doc}<span>Send my request</span></button></div>
    </form>
  </div>
  <aside class="aside"><ul class="contact-list">
    <li><a href="${telHref}">${ico.phone}<span>${site.phone}<small>Mon – Fri, 8am – 5pm · emergencies 7/7</small></span></a></li>
    <li><a href="${waHref('en')}" rel="noopener" target="_blank">${ico.whatsapp}<span>WhatsApp<small>Send a photo of your fuse box</small></span></a></li>
  </ul></aside>
</div></section>
`;

const thanks = {
  path: '/en/quote/thank-you/', lang: 'en', noindex: true,
  title: 'Request sent – Beris Elec',
  description: 'Thank you, your quote request has been sent to Beris Elec.',
};
thanks.body = `
<section class="section center"><div class="container narrow">
  <span class="eyebrow"><span class="dot" aria-hidden="true"></span>Request received</span>
  <h1>Thank you, your request has been sent!</h1>
  <p class="lead">I'll get back to you shortly. For emergencies, please call.</p>
  <div class="btn-row" style="justify-content:center">${btnCall('en', 'btn-primary')}<a class="btn btn-light" href="/en/">Back to home</a></div>
</div></section>`;

const legal = {
  path: '/en/legal-notice/', alt: '/mentions-legales/', lang: 'en',
  title: 'Legal Notice & Privacy | Beris Elec',
  description: 'Legal notice, hosting details and privacy policy for beriselec.fr, the website of Beris Elec, electrician in Créteil and Paris.',
  crumbs: [crumbsHome, ['Legal notice', '/en/legal-notice/']],
};
legal.body = `
<section class="section-tight"><div class="container narrow prose">
  <h1>Legal notice</h1>
  <p>The legally binding version of the legal notice is the <a href="/mentions-legales/" hreflang="fr">French version</a>. Publisher: Beris Elec, Créteil (94000), France. Phone: <a href="${telHref}">${site.phone}</a>. Hosting: Netlify, Inc., San Francisco, USA.</p>
  <h2 id="privacy">Privacy policy</h2>
  <p>Information sent through the quote form is used only to answer your request and prepare a quote. It is never sold or shared and is kept for a maximum of 3 years after the last contact. Under the GDPR you may access, correct or delete your data by calling ${site.phone}. This website uses no advertising cookies or trackers.</p>
</div></section>`;

export const pagesEn = [home, neuf, reno, urgent, prices, quote, thanks, legal];
