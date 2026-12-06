import { ico, sm, photo } from './icons.mjs';
import {
  site, telHref, waHref, btnCall, btnWa, btnQuote, card, checks,
  faqBlock, answerBox, ctaBand, serviceNode, LEGRAND_PDF,
} from './lib.mjs';

const artNew = photo('installation-neuve.jpg', 'Electrical conduits for a new installation');
const artReno = photo('renovation.jpg', 'Consumer unit during rewiring');
const artUrgent = photo('depannage.jpg', 'Electrician wiring a socket during a repair');
const crumbsHome = ['Home', '/en/'];

// ---------------- HOME ----------------
const home = {
  path: '/en/', alt: '/', lang: 'en',
  title: 'English-speaking Electrician in Paris | Beris Elec',
  description: 'English-speaking electrician serving Paris and Île-de-France: new installations, rewiring, fuse box upgrades and emergency repairs. Free quotes.',
  faq: [
    ['Do you speak English?', 'Yes. Quotes, explanations and invoices can be handled in English for residents, expats and landlords in Paris and Île-de-France.'],
    ['Which areas do you cover?', 'Beris Elec is based in Créteil (Val-de-Marne, 94) and covers all of Paris and Île-de-France.'],
    ['Is the quote free?', 'Yes. Quotes are free, written and itemised, with no obligation.'],
  ],
};
home.body = `
<section class="p-hero">
  ${photo('hero.jpg', 'Electrician working on a consumer unit', { eager: true, sizes: '100vw' })}
  <div class="container wrap">
    <span class="label">English-speaking electrician · Paris region</span>
    <h1>Electrician.<br>Electrical installation.</h1>
    <p class="lead">New installations, rewiring and repairs, done to the highest standard by a dedicated craftsman.</p>
    <div class="btn-row">${btnQuote('en', 'btn-white')}${btnCall('en', 'btn-ghost')}</div>
    <div class="p-strip">
      <div><strong>Free quote</strong><span>Itemised, no obligation</span></div>
      <div><strong>NF C 15-100</strong><span>French standard</span></div>
      <div><strong>Emergencies 7/7</strong><span>Across Île-de-France</span></div>
      <div><strong>English · Français</strong><span>Bilingual service</span></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container wrap">
    <div class="p-head"><div><span class="label">Expertise</span><h2>Three trades. One point of contact.</h2></div><p>From the first visit to switch-on, the same craftsman advises, quotes and does the work.</p></div>
    <div class="p-cards">
      <a class="p-card" href="/en/new-electrical-installation/">${artNew}<div class="b"><span class="n">01</span><h3>New installation</h3><p>House, flat, extension.</p></div></a>
      <a class="p-card" href="/en/electrical-rewiring/">${artReno}<div class="b"><span class="n">02</span><h3>Rewiring</h3><p>Fuse box, wiring, compliance.</p></div></a>
      <a class="p-card" href="/en/emergency-electrician/">${artUrgent}<div class="b"><span class="n">03</span><h3>Repairs</h3><p>Price given before any visit.</p></div></a>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container wrap">
    <div class="p-head"><div><span class="label">Method</span><h2>Precise work, step by step.</h2></div><p>A clear method for a project without surprises.</p></div>
    <ol class="p-steps">
      <li><strong>Contact</strong><span>Phone, WhatsApp or form, with a photo.</span></li>
      <li><strong>Visit</strong><span>On-site inspection of your installation.</span></li>
      <li><strong>Quote</strong><span>Free and itemised, in English.</span></li>
      <li><strong>Work</strong><span>Clean worksite, tested installation.</span></li>
    </ol>
  </div>
</section>

<section style="padding-bottom:var(--section)">
  <div class="container wrap"><div class="p-dark">
    <div><span class="label">Wiring standard</span><h2>The NF C 15-100 guide, free.</h2><p>All the rules of the French wiring standard in Legrand's guide (in French).</p>
      <div class="btn-row" style="margin-top:28px"><a class="btn btn-white" href="${LEGRAND_PDF}" target="_blank" rel="noopener">${sm.doc}<span>Download the PDF</span></a></div></div>
    <div class="p-doc" aria-hidden="true"><span>PDF · Legrand</span><strong>NF C 15-100 standard guide</strong><span>Sockets, consumer unit, bathroom, lighting…</span></div>
  </div></div>
</section>

${ctaBand('en')}
`;

// ---------------- NEW INSTALLATION ----------------
const neuf = {
  path: '/en/new-electrical-installation/', alt: '/installation-electrique-neuf/', lang: 'en',
  title: 'New Electrical Installation in Paris | Beris Elec',
  description: 'New electrical installations in Paris and Île-de-France by an English-speaking electrician. NF C 15-100 compliant, Consuel-ready. Free quote.',
  crumbs: [crumbsHome, ['New electrical installation', '/en/new-electrical-installation/']],
  faq: [
    ['What is the Consuel?', 'The Consuel is the French body that certifies new electrical installations. Its stamped certificate is required before your meter can be connected. Beris Elec prepares the installation and paperwork for this inspection.'],
    ['How long does the work take?', 'For a 100 m² house, usually 1 to 3 weeks of electrical work, coordinated with the other trades. The schedule is set out in the quote.'],
  ],
  schema: [],
};
neuf.schema.push(serviceNode(neuf, { name: 'New electrical installation', description: neuf.description, areas: ['Île-de-France', 'Paris'] }));
neuf.body = `
<section class="p-hero p-hero-sm">
  ${artNew}
  <div class="container wrap">
    <span class="label">New installation</span>
    <h1>New electrical installation.</h1>
    <p class="lead">New build, extension or conversion: a complete installation, compliant with NF C 15-100 and ready for the Consuel inspection.</p>
    <div class="btn-row">${btnQuote('en', 'btn-white')}${btnCall('en', 'btn-ghost')}</div>
  </div>
</section>
<section class="section-tight"><div class="container narrow prose">
  ${answerBox('In short', 'Beris Elec handles the whole electrical package: consumer unit, wiring, sockets, lighting, heating, ventilation, data network and <strong>Consuel</strong> certification. Free quote.')}
  <h2>What's included</h2>
  ${checks([
    '<strong>Electrical plan</strong>, room by room.',
    '<strong>Consumer unit</strong> with 30 mA RCDs, breakers and surge protection.',
    '<strong>Sockets, switches, lighting</strong> and dedicated circuits.',
    '<strong>Data network</strong>: RJ45 sockets and communication enclosure.',
    '<strong>Testing and certification</strong> up to the Consuel stamp.',
  ])}
</div></section>
${ctaBand('en', { title: 'Building or extending?' })}
${faqBlock('en', neuf.faq)}
`;

// ---------------- REWIRING ----------------
const reno = {
  path: '/en/electrical-rewiring/', alt: '/renovation-electrique/', lang: 'en',
  title: 'Electrical Rewiring in Paris & Île-de-France | Beris Elec',
  description: 'Full rewiring, fuse box replacement and safety upgrades for flats and houses in Paris and Île-de-France, by an English-speaking electrician. Free quote.',
  crumbs: [crumbsHome, ['Electrical rewiring', '/en/electrical-rewiring/']],
  faq: [
    ['When should a flat be rewired?', 'If the installation is over 30 years old, still has fuses, sockets without earth or fabric-insulated wires, or if breakers trip often. An electrical diagnostic is mandatory when selling or letting if the installation is over 15 years old.'],
    ['Is VAT added to the quote?', 'No. Beris Elec is a micro-enterprise not subject to VAT (article 293 B of the French tax code): the price on the quote is the final price.'],
  ],
  schema: [],
};
reno.schema.push(serviceNode(reno, { name: 'Electrical rewiring', description: reno.description, areas: ['Île-de-France', 'Paris'] }));
reno.body = `
<section class="p-hero p-hero-sm">
  ${artReno}
  <div class="container wrap">
    <span class="label">Rewiring</span>
    <h1>Electrical rewiring.</h1>
    <p class="lead">Old fuse box, fabric wiring, sockets without earth: your installation made safe and modern, explained in English.</p>
    <div class="btn-row">${btnQuote('en', 'btn-white')}${btnCall('en', 'btn-ghost')}</div>
  </div>
</section>
<section class="section-tight"><div class="container narrow prose">
  ${answerBox('In short', 'Full rewiring includes removal of old wiring, a <strong>new consumer unit</strong>, earthed sockets and <strong>NF C 15-100</strong> compliance. Or a targeted safety upgrade when that is enough.')}
  <h2>Warning signs</h2>
  ${checks([
    'Fuse box with no <strong>30 mA RCD</strong>.',
    'Sockets <strong>without earth</strong>, warm or blackened.',
    '<strong>Fabric-insulated</strong> wires.',
    'Breakers <strong>tripping</strong> often.',
  ])}
  <h2 id="fuse-box">Fuse box replacement</h2>
  <p>A modern consumer unit (RCDs, breakers, surge protector, clear labelling) is often the first and most important step.</p>
  <h2 id="compliance">Safety upgrades</h2>
  <p>Earthing, RCD protection, bathroom bonding, dangerous sockets replaced: ideal before letting a flat or after a failed diagnostic.</p>
</div></section>
${ctaBand('en', { title: 'Over 30 years old?' })}
${faqBlock('en', reno.faq)}
`;

// ---------------- EMERGENCY ----------------
const urgent = {
  path: '/en/emergency-electrician/', alt: '/depannage-electricien-urgence/', lang: 'en',
  title: 'Emergency Electrician in Paris & Créteil | Beris Elec',
  description: 'Power cut, tripping breaker, burning smell? English-speaking emergency electrician in Paris and Île-de-France. Price given before any visit.',
  crumbs: [crumbsHome, ['Emergency electrician', '/en/emergency-electrician/']],
  faq: [
    ['Is the price given in advance?', 'Yes. The price is given on the phone before the visit, and a written quote is provided above €150 incl. VAT, as French law requires.'],
    ['The whole building has no power. What should I do?', 'If neighbours are also affected, it is probably a grid outage: check Enedis (the French grid operator). If only your home is affected, call an electrician.'],
  ],
  schema: [],
};
urgent.schema.push(serviceNode(urgent, { name: 'Emergency electrical repair', description: urgent.description, areas: ['Île-de-France', 'Paris'] }));
urgent.body = `
<section class="p-hero p-hero-sm">
  ${artUrgent}
  <div class="container wrap">
    <span class="label">Repairs</span>
    <h1>Emergency electrician.</h1>
    <p class="lead">No power, tripping breaker, burning smell? Call the electrician directly. The price is given before any visit.</p>
    <div class="btn-row">${btnCall('en', 'btn-white')}${btnWa('en', 'btn-ghost')}</div>
  </div>
</section>
<section class="section-tight"><div class="container narrow prose">
  ${answerBox('Emergency', `Burning smell, smoke or sparks: <strong>switch off the main breaker</strong> and call <a href="${telHref}"><strong>${site.phone}</strong></a>. In case of fire, call <strong>18</strong> or <strong>112</strong> first.`)}
  <h2>My commitments</h2>
  ${checks([
    'Price given <strong>on the phone</strong> before coming.',
    '<strong>No unnecessary replacements</strong>.',
    'Itemised invoice at the end of the job.',
  ])}
</div></section>
${faqBlock('en', urgent.faq)}
`;

// ---------------- QUOTE ----------------
const quote = {
  path: '/en/quote/', alt: '/devis/', lang: 'en',
  title: 'Free Electrician Quote in Paris | Beris Elec',
  description: 'Free quote from an English-speaking electrician in Paris and Île-de-France: rewiring, new installation, fuse box, repairs. Call, WhatsApp or form.',
  crumbs: [crumbsHome, ['Free quote', '/en/quote/']],
};
quote.body = `
<section class="page-hero center"><div class="container narrow">
  <h1>Tell me about your project.</h1>
  <p class="lead">Call, send a photo on WhatsApp, or fill in the form. I'll get back to you quickly.</p>
</div></section>
<section class="section-tight" style="padding-top:0"><div class="container split">
  <div class="card">
    <form class="form" name="quote-en" method="POST" action="/en/quote/thank-you/" data-netlify="true" netlify-honeypot="website" enctype="multipart/form-data">
      <input type="hidden" name="form-name" value="quote-en">
      <p class="hp"><label>Do not fill: <input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
      <fieldset class="field" style="border:0;padding:0;margin:0">
        <legend>Type of work</legend>
        <div class="choices" style="margin-top:8px">
          <label><input type="radio" name="work" value="New installation" checked><span>New installation</span></label>
          <label><input type="radio" name="work" value="Rewiring"><span>Rewiring</span></label>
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
      <div><button class="btn btn-primary" type="submit">Send my request</button></div>
    </form>
  </div>
  <aside class="aside"><ul class="contact-list">
    <li><a href="${telHref}">${ico.phone}<span>${site.phone}<small>Mon – Fri, 8am – 5pm · emergencies 7/7</small></span></a></li>
    <li><a href="${waHref('en')}" rel="noopener" target="_blank">${ico.whatsapp}<span>WhatsApp<small>Send a photo</small></span></a></li>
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
  <h1>Thank you.</h1>
  <p class="lead">Your request has been sent. I'll get back to you shortly. For emergencies, please call.</p>
  <div class="btn-row">${btnCall('en', 'btn-primary')}<a class="more" href="/en/">Back to home</a></div>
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
  <p>The legally binding version is the <a href="/mentions-legales/" hreflang="fr">French version</a>. Publisher: Beris Elec, Créteil (94000), France. Phone: <a href="${telHref}">${site.phone}</a>. Hosting: Netlify, Inc., San Francisco, USA. The NF C 15-100 guide offered for download is a Legrand document hosted on Legrand's website.</p>
  <h2 id="privacy">Privacy policy</h2>
  <p>Information sent through the quote form is used only to answer your request. It is never sold or shared and is kept for a maximum of 3 years after the last contact. Under the GDPR you may access, correct or delete your data by calling ${site.phone}. This website uses no advertising cookies or trackers.</p>
</div></section>`;

export const pagesEn = [home, neuf, reno, urgent, quote, thanks, legal];
