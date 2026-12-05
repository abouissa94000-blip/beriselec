import { ico, sm, photo, artNew, artReno, artUrgent, artPrice, artMap } from './icons.mjs';
import {
  site, telHref, waHref, btnCall, btnWa, btnQuote, tile, card, steps, checks,
  priceTable, faqBlock, answerBox, ctaBand, zonesPills, serviceNode,
} from './lib.mjs';

const M = site.updatedLabel.fr;
const NOTE_PRIX = `Fourchettes moyennes constatées en Île-de-France (${M}), TVA comprise, à titre indicatif. Le prix exact dépend de votre logement et figure sur votre devis gratuit et détaillé.`;

// ------------------------------------------------------------------
// Grille de prix partagée (une seule source pour toutes les pages)
// ------------------------------------------------------------------
export const PRIX = {
  neuf: ['Installation électrique neuve (maison ou appartement)', '95 à 155 € / m²', 'Tableau, câblage, prises, éclairage, VMC, attestation Consuel. TVA 20 % (neuf).'],
  reno: ['Rénovation électrique complète', '110 à 180 € / m²', 'Dépose de l\'ancien réseau, nouveau tableau, mise aux normes. TVA 10 % (logement de plus de 2 ans).'],
  tableau: ['Remplacement du tableau électrique', '900 à 2 000 €', 'Selon le nombre de rangées, les différentiels et le parafoudre.'],
  normes: ['Mise en sécurité / mise aux normes partielle', '1 500 à 5 000 €', 'Terre, différentiels 30 mA, liaisons équipotentielles, salle de bain.'],
  prise: ['Ajout d\'une prise ou d\'un point lumineux', '90 à 200 €', 'Par point, encastré ou en goulotte, selon l\'accès.'],
  depl: ['Déplacement dépannage', '40 à 70 €', 'Selon la distance depuis Créteil.'],
  heure: ['Main-d\'œuvre (heure)', '60 à 95 € / h', 'Première heure souvent due en entier.'],
  maj: ['Majoration soir, week-end, jour férié', '+50 à +100 %', 'Toujours annoncée avant l\'intervention.'],
};

const servicesTiles = `
<div class="grid grid-3">
  ${tile('/installation-electrique-neuf/', 'house', 'Installation électrique neuve', 'Maison, appartement, extension. Conforme NF C 15-100.')}
  ${tile('/renovation-electrique/', 'reno', 'Rénovation électrique', 'Refaire l\'électricité d\'un logement ancien, de A à Z.')}
  ${tile('/depannage-electricien-urgence/', 'boltCoral', 'Dépannage électrique', 'Panne, court-circuit, disjoncteur qui saute.')}
  ${tile('/renovation-electrique/#tableau', 'panel', 'Tableau électrique', 'Remplacement, mise à niveau, ajout d\'un parafoudre.')}
  ${tile('/renovation-electrique/#mise-aux-normes', 'shield', 'Mise aux normes', 'Mise en sécurité avant vente, location ou travaux.')}
  ${tile('/installation-electrique-neuf/#equipements', 'bulb', 'Prises, éclairage, chauffage', 'Ajout de prises, spots LED, radiateurs, VMC.')}
</div>`;

const trustRow = `
<ul class="trust">
  <li>${ico.person}<div><strong>Un seul interlocuteur</strong><span>Vous parlez directement à l'électricien qui réalise vos travaux.</span></div></li>
  <li>${ico.doc}<div><strong>Devis gratuit et détaillé</strong><span>Poste par poste, sans surprise, avant tout démarrage.</span></div></li>
  <li>${ico.shield}<div><strong>Norme NF C 15-100</strong><span>Installations conformes à la norme en vigueur.</span></div></li>
  <li>${ico.clock}<div><strong>Réponse rapide</strong><span>Par téléphone ou WhatsApp, du lundi au vendredi.</span></div></li>
</ul>`;

// ==================================================================
// ACCUEIL
// ==================================================================
const home = {
  path: '/', alt: '/en/', lang: 'fr',
  title: 'Électricien à Créteil (94) et en Île-de-France | Beris Elec',
  description: 'Électricien à Créteil (94) : installation neuve, rénovation électrique, mise aux normes et dépannage en Île-de-France. Devis gratuit au 07 66 88 28 56.',
  faq: [
    ['Quelle zone couvre Beris Elec ?', 'Beris Elec est basé à Créteil (Val-de-Marne, 94) et intervient dans toute l\'Île-de-France : Paris, Val-de-Marne, Seine-Saint-Denis, Hauts-de-Seine, Essonne, Seine-et-Marne, Yvelines et Val-d\'Oise. Les communes proches de Créteil (Saint-Maur-des-Fossés, Maisons-Alfort, Champigny-sur-Marne, Vitry-sur-Seine…) sont servies en priorité.'],
    ['Combien coûte une rénovation électrique complète ?', `En Île-de-France, comptez en moyenne 110 à 180 € TTC par m² pour refaire entièrement l'électricité d'un logement ancien, soit environ 5 500 à 9 000 € pour un appartement de 50 m². Le devis Beris Elec est gratuit et détaille chaque poste. <a href="/tarifs-electricien/">Voir tous les tarifs</a>.`],
    ['Le devis est-il gratuit ?', 'Oui. Le devis est gratuit, écrit et détaillé poste par poste. Vous pouvez le demander par téléphone, par WhatsApp (avec une photo de votre tableau ou de la pièce) ou via le formulaire en ligne.'],
    ['Intervenez-vous en urgence ?', 'Oui, pour les pannes électriques en Île-de-France. Appelez le 07 66 88 28 56 : le prix du déplacement et de la main-d\'œuvre vous est annoncé au téléphone, avant toute intervention, majorations éventuelles comprises (soir, week-end).'],
    ['Parlez-vous anglais ?', 'Oui, Beris Elec accompagne aussi les clients anglophones à Paris et en Île-de-France : devis et échanges en anglais. <a href="/en/" hreflang="en" lang="en">English version</a>.'],
  ],
};
home.body = `
<section class="hero dark glow grid-bg">
  <div class="container hero-grid">
    <div>
      <span class="eyebrow"><span class="dot" aria-hidden="true"></span>Électricien à Créteil · Toute l'Île-de-France</span>
      <h1>Votre électricien de confiance, de Créteil à Paris</h1>
      <p class="lead">Installation électrique neuve, rénovation complète et dépannage. Un artisan qualifié, un seul interlocuteur, un devis gratuit et détaillé, et des installations conformes à la norme NF C 15-100.</p>
      <div class="btn-row">${btnQuote('fr')}${btnCall('fr', 'btn-dark')}${btnWa('fr')}</div>
      <div class="stats">
        <div><strong>Devis gratuit</strong><span>détaillé poste par poste</span></div>
        <div><strong>NF C 15-100</strong><span>norme en vigueur</span></div>
        <div><strong>FR · EN</strong><span>service bilingue</span></div>
      </div>
    </div>
    <div class="hero-visual">
      <div class="frame">${photo('hero.jpg', 'Électricien Beris Elec au travail sur un tableau électrique', { eager: true, sizes: '(max-width: 900px) 100vw, 520px' })}</div>
      <div class="float f1" aria-hidden="true">
        <strong>Exemple de devis · T2 50 m²</strong>
        <div class="row">Tableau + différentiels 30 mA<b>1 400 €</b></div>
        <div class="row">Câblage, prises, éclairage<b>5 300 €</b></div>
        <div class="row">Contrôle et mise en service<b>600 €</b></div>
        <div class="row total">Total TTC<b>7 300 €</b></div>
      </div>
      <div class="float f2" aria-hidden="true"><span class="ok">Installation contrôlée</span></div>
    </div>
  </div>
</section>

<section class="section-tight"><div class="container">${trustRow}</div></section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <span class="kicker">Spécialités</span>
      <h2>Installation neuve et rénovation, de A à Z</h2>
      <p class="lead">Les deux cœurs de métier de Beris Elec : concevoir une installation sûre et durable, ou remettre à neuf l'électricité d'un logement ancien.</p>
    </div>
    <div class="svc">
      <a class="svc-card" href="/installation-electrique-neuf/"><div class="media">${artNew}</div><div class="body"><h3>Installation électrique neuve</h3><p>Maison, appartement, extension ou combles : une installation pensée pour vous, prête pour le Consuel.</p><span class="more">Découvrir ${sm.chev}</span></div></a>
      <a class="svc-card" href="/renovation-electrique/"><div class="media">${artReno}</div><div class="body"><h3>Rénovation électrique complète</h3><p>Tableau à fusibles, prises sans terre, fils en tissu : tout est remis à neuf et en sécurité, pièce par pièce.</p><span class="more">Découvrir ${sm.chev}</span></div></a>
    </div>
  </div>
</section>

<section class="section soft">
  <div class="container">
    <div class="section-head center">
      <span class="kicker">Services</span>
      <h2>Tous vos travaux d'électricité</h2>
      <p class="lead">Du simple ajout de prise à la rénovation complète d'une maison, chaque chantier est réalisé avec le même soin.</p>
    </div>
    ${servicesTiles}
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="feature navy">
      <div>
        <span class="kicker">Pourquoi Beris Elec</span>
        <h2>Un artisan passionné, pas un centre d'appels</h2>
        <p>Beris Elec, c'est un électricien indépendant installé à Créteil. Quand vous appelez, c'est lui qui répond, qui vient voir votre logement, qui rédige le devis et qui réalise les travaux. Vous savez qui entre chez vous, et le travail est fait comme pour sa propre maison.</p>
        <div class="btn-row"><a class="btn btn-dark" href="/a-propos/">En savoir plus ${sm.chev}</a></div>
      </div>
      <div class="chat" aria-hidden="true">
        <div class="bubble"><div class="who"><i></i>Chantier terminé</div>Tableau neuf, différentiels 30 mA, parafoudre et prises de terre dans toutes les pièces. Tout est testé et étiqueté.</div>
        <div class="bubble right"><div class="who"><i></i>Client</div>Merci, c'est propre et on comprend enfin notre tableau !</div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <span class="kicker">Réalisations</span>
      <h2>Un travail propre, visible et durable</h2>
      <p class="lead">Quelques chantiers récents en Île-de-France.</p>
    </div>
    <div class="gallery">
      <figure>${photo('realisation-1.jpg', 'Chantier réalisé par Beris Elec : tableau électrique', { sizes: '(max-width: 760px) 50vw, 33vw' })}<figcaption>Tableau électrique</figcaption></figure>
      <figure>${photo('realisation-2.jpg', 'Chantier réalisé par Beris Elec : rénovation électrique', { sizes: '(max-width: 760px) 50vw, 33vw' })}<figcaption>Rénovation</figcaption></figure>
      <figure>${photo('realisation-3.jpg', 'Chantier réalisé par Beris Elec : éclairage', { sizes: '(max-width: 760px) 50vw, 33vw' })}<figcaption>Éclairage</figcaption></figure>
    </div>
  </div>
</section>

<section class="section soft">
  <div class="container">
    <div class="section-head center">
      <span class="kicker">Comment ça marche</span>
      <h2>Simple, du premier appel à la mise en service</h2>
    </div>
    ${steps([
      ['Vous me contactez', 'Par téléphone, WhatsApp ou formulaire. Une photo du tableau aide à préparer la visite.'],
      ['Visite et diagnostic', 'Je viens voir votre installation, j\'écoute vos besoins et je vous conseille.'],
      ['Devis gratuit et détaillé', 'Chaque poste est chiffré. Vous décidez à tête reposée, sans engagement.'],
      ['Travaux et contrôle', 'Chantier propre, installation testée, tableau étiqueté et explications claires.'],
    ])}
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="section-head center">
      <span class="kicker">Tarifs ${M.split(' ')[1]}</span>
      <h2>Des prix clairs, annoncés à l'avance</h2>
      <p class="lead">Voici les fourchettes moyennes pratiquées en Île-de-France. Votre prix exact figure sur le devis gratuit.</p>
    </div>
    ${priceTable(null, ['Prestation', 'Prix indicatif TTC', 'Ce qui est compris'], [PRIX.neuf, PRIX.reno, PRIX.tableau, PRIX.depl], NOTE_PRIX)}
    <div class="btn-row" style="margin-top:24px;justify-content:center"><a class="btn btn-light" href="/tarifs-electricien/">Voir tous les tarifs ${sm.chev}</a></div>
  </div>
</section>

<section class="section">
  <div class="container center">
    <div class="section-head">
      <span class="kicker">Zones d'intervention</span>
      <h2>Basé à Créteil, j'interviens dans toute l'Île-de-France</h2>
      <p class="lead">Val-de-Marne en priorité, Paris et toute la région parisienne sur rendez-vous.</p>
    </div>
    ${zonesPills()}
    <p style="margin-top:24px"><a href="/zones-intervention/">Voir toutes les zones d'intervention</a></p>
  </div>
</section>

${ctaBand('fr')}
${faqBlock('fr', home.faq)}
`;

// ==================================================================
// INSTALLATION NEUVE
// ==================================================================
const neuf = {
  path: '/installation-electrique-neuf/', alt: '/en/new-electrical-installation/', lang: 'fr',
  title: 'Installation électrique neuve en Île-de-France | Beris Elec',
  description: 'Installation électrique neuve à Créteil, Paris et en Île-de-France : maison, appartement, extension. Norme NF C 15-100, Consuel. Devis gratuit.',
  crumbs: [['Accueil', '/'], ['Installation électrique neuve', '/installation-electrique-neuf/']],
  faq: [
    ['Quel est le prix d\'une installation électrique neuve ?', 'En Île-de-France, une installation électrique neuve coûte en moyenne 95 à 155 € TTC par m², soit environ 9 500 à 15 500 € TTC pour une maison de 100 m². Le prix varie selon le nombre de points, le chauffage, la domotique et les finitions choisies.'],
    ['Faut-il une attestation Consuel pour une installation neuve ?', 'Oui. Toute installation électrique neuve doit obtenir une attestation de conformité visée par le Consuel avant la mise en service du compteur par le fournisseur d\'énergie. Beris Elec prépare l\'installation et le dossier pour ce contrôle.'],
    ['Quelle norme s\'applique à une installation neuve ?', 'La norme NF C 15-100 dans sa version révisée publiée en août 2024, d\'application obligatoire depuis le 1er septembre 2025. Elle impose notamment un nombre minimum de prises par pièce, des protections différentielles 30 mA et, dans de nombreux cas, un parafoudre.'],
    ['Combien de temps durent les travaux ?', 'Pour une maison individuelle de 100 m², comptez généralement 1 à 3 semaines de travaux électriques, en coordination avec les autres corps de métier (plaquiste, plombier, menuisier). Le planning précis est fixé dans le devis.'],
  ],
  schema: [],
};
neuf.schema.push(serviceNode(neuf, { name: 'Installation électrique neuve', description: neuf.description, price: [95, 155], unit: 'm²', areas: ['Île-de-France', 'Paris', 'Val-de-Marne', 'Créteil'] }));
neuf.body = `
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <span class="kicker">Installation neuve</span>
      <h1>Installation électrique neuve à Créteil et en Île-de-France</h1>
      <p class="lead">Construction, extension, aménagement de combles ou d'un sous-sol : je conçois et réalise votre installation électrique complète, conforme à la norme NF C 15-100 et prête pour le contrôle Consuel.</p>
      <div class="btn-row">${btnQuote('fr')}${btnCall('fr')}</div>
    </div>
    <div class="art">${artNew}</div>
  </div>
</section>

<section class="section-tight">
  <div class="container split">
    <div class="prose">
      ${answerBox('En bref', 'Une installation électrique neuve en Île-de-France coûte en moyenne <strong>95 à 155 € TTC/m²</strong>. Beris Elec réalise tout le lot électricité : tableau, câblage, prises, éclairage, chauffage, VMC, réseau et préparation du <strong>Consuel</strong>. Devis gratuit sous quelques jours.')}
      <h2>Ce que comprend votre installation</h2>
      ${checks([
        '<strong>Étude et plan électrique</strong> pièce par pièce, adaptés à votre mode de vie (télétravail, cuisine, extérieur).',
        '<strong>Tableau électrique</strong> avec interrupteurs différentiels 30 mA, disjoncteurs, parafoudre et gaine technique logement (GTL).',
        '<strong>Câblage et appareillage</strong> : prises, interrupteurs, points lumineux, circuits spécialisés (four, plaques, lave-linge…).',
        '<strong>Réseau de communication</strong> : prises RJ45 et coffret de communication.',
        '<strong>Mise à la terre</strong> et liaisons équipotentielles.',
        '<strong>Contrôles et mise en service</strong> : essais, repérage du tableau et accompagnement jusqu\'au visa Consuel.',
      ])}
      <h2 id="equipements">Équipements à prévoir dès maintenant</h2>
      <p>Une installation neuve est le meilleur moment pour anticiper. Ajouter un circuit plus tard coûte toujours plus cher que de le prévoir au départ.</p>
      <div class="grid grid-2" style="margin:24px 0">
        ${card('bulb', 'Éclairage LED', '<p>Spots encastrés, rubans LED, éclairage extérieur et détecteurs de présence.</p>')}
        ${card('heat', 'Chauffage et VMC', '<p>Radiateurs électriques à inertie, sèche-serviettes, ventilation mécanique (VMC).</p>')}
        ${card('plug', 'Prises bien placées', '<p>Plans de travail, bureau, tête de lit, terrasse : les prises là où vous en avez besoin.</p>')}
        ${card('car', 'Pré-équipement recharge', '<p>Gaine et réservation au tableau pour une future borne de véhicule électrique.</p>')}
      </div>
      <h2>Prix d'une installation électrique neuve</h2>
      ${priceTable(null, ['Type de logement', 'Budget indicatif TTC', 'Détail'], [
        ['Studio / T1 (30 m²)', '3 000 à 4 700 €', 'Tableau compact, une dizaine de circuits.'],
        ['Appartement T3 (65 m²)', '6 200 à 10 000 €', 'Cuisine équipée, 2 chambres, salle de bain.'],
        ['Maison (100 m²)', '9 500 à 15 500 €', 'Selon chauffage, extérieur, domotique.'],
        ['Extension / combles (20 m²)', '2 000 à 3 500 €', 'Raccordement au tableau existant si conforme.'],
      ], NOTE_PRIX)}
      <h2>Le déroulement de votre chantier</h2>
      ${steps([
        ['Rendez-vous', 'Visite du chantier ou étude des plans.'],
        ['Devis détaillé', 'Chaque point et chaque circuit chiffré.'],
        ['Passage des gaines', 'Avant cloisons et doublages.'],
        ['Finitions et Consuel', 'Appareillage, tableau, essais, conformité.'],
      ])}
    </div>
    <aside class="aside">
      <div class="card">
        <h3>Votre projet en 2 minutes</h3>
        <p class="muted">Décrivez votre projet, joignez vos plans ou une photo : je vous rappelle pour en parler.</p>
        <div class="btn-row">${btnQuote('fr', 'btn-primary', 'Demander un devis')}${btnWa('fr')}</div>
      </div>
      <div class="card">
        <h3>À lire aussi</h3>
        <p><a href="/guides/norme-nf-c-15-100/">Norme NF C 15-100 : l'essentiel</a></p>
        <p><a href="/tarifs-electricien/">Tous les tarifs 2026</a></p>
      </div>
    </aside>
  </div>
</section>
${ctaBand('fr', { title: 'Vous construisez ou agrandissez ?' })}
${faqBlock('fr', neuf.faq)}
`;

// ==================================================================
// RÉNOVATION
// ==================================================================
const reno = {
  path: '/renovation-electrique/', alt: '/en/electrical-rewiring/', lang: 'fr',
  title: 'Rénovation électrique en Île-de-France : prix 2026 | Beris Elec',
  description: 'Refaire l\'électricité d\'un appartement ou d\'une maison à Créteil, Paris et en Île-de-France : tableau, mise aux normes. 110 à 180 € TTC/m². Devis gratuit.',
  crumbs: [['Accueil', '/'], ['Rénovation électrique', '/renovation-electrique/']],
  faq: [
    ['Quand faut-il refaire l\'électricité d\'un logement ?', 'Il faut envisager une rénovation électrique si votre logement a plus de 30 ans sans travaux, s\'il a encore des fusibles à broche, des prises sans terre, des fils en tissu, si le disjoncteur saute souvent ou si vous sentez des odeurs de brûlé. Avant une vente ou une location, le diagnostic électrique est obligatoire pour une installation de plus de 15 ans.'],
    ['Combien coûte une rénovation électrique complète ?', 'En Île-de-France, comptez 110 à 180 € TTC par m² : environ 5 500 à 9 000 € pour un appartement de 50 m² et 11 000 à 18 000 € pour une maison de 100 m². Une mise en sécurité partielle coûte 1 500 à 5 000 €.'],
    ['Peut-on rester dans le logement pendant les travaux ?', 'Souvent oui. Le chantier est organisé pièce par pièce et le courant est rétabli chaque soir dans les pièces de vie lorsque c\'est possible. Pour une rénovation lourde (saignées dans tout le logement), il est plus confortable de prévoir les travaux dans un logement inoccupé.'],
    ['Quelle TVA pour une rénovation électrique ?', 'Pour un logement achevé depuis plus de 2 ans, la TVA est de 10 % sur la main-d\'œuvre et le matériel fourni par l\'électricien. Une attestation simplifiée est à remplir avant le début des travaux.'],
    ['Une rénovation électrique donne-t-elle droit à MaPrimeRénov\' ?', 'Non, une rénovation électrique seule n\'est pas éligible à MaPrimeRénov\'. Certains équipements liés à la performance énergétique (VMC double flux, pompe à chaleur…) peuvent l\'être dans le cadre d\'un projet plus large, à vérifier sur france-renov.gouv.fr.'],
  ],
  schema: [],
};
reno.schema.push(serviceNode(reno, { name: 'Rénovation électrique', description: reno.description, price: [110, 180], unit: 'm²', areas: ['Île-de-France', 'Paris', 'Val-de-Marne', 'Créteil'] }));
reno.body = `
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <span class="kicker">Rénovation</span>
      <h1>Rénovation électrique complète en Île-de-France</h1>
      <p class="lead">Votre logement a encore des fusibles, des prises sans terre ou un tableau qui disjoncte ? Je remets votre installation à neuf et en sécurité, en appartement comme en maison, à Créteil, Paris et dans toute la région.</p>
      <div class="btn-row">${btnQuote('fr')}${btnCall('fr')}</div>
    </div>
    <div class="art">${artReno}</div>
  </div>
</section>

<section class="section-tight">
  <div class="container split">
    <div class="prose">
      ${answerBox('En bref', 'Refaire l\'électricité d\'un logement en Île-de-France coûte en moyenne <strong>110 à 180 € TTC/m²</strong>, soit 5 500 à 9 000 € pour 50 m². Beris Elec prend tout en charge : diagnostic, dépose de l\'ancien réseau, <strong>tableau neuf</strong>, câblage, prises avec terre et mise en conformité <strong>NF C 15-100</strong>.')}
      <h2>Les signes qu'il faut rénover</h2>
      ${checks([
        'Tableau à <strong>fusibles</strong> ou à disjoncteur unique, sans interrupteur différentiel 30 mA.',
        'Prises <strong>sans broche de terre</strong>, prises qui chauffent ou noircies.',
        'Fils gainés de <strong>tissu</strong>, baguettes en bois, câbles apparents.',
        'Le <strong>disjoncteur saute</strong> dès que plusieurs appareils fonctionnent.',
        'Rallonges et multiprises partout, faute de prises en nombre suffisant.',
        'Logement de <strong>plus de 30 ans</strong> jamais rénové, ou achat d\'un bien ancien.',
      ])}
      <p>Une installation vétuste n'est pas qu'un problème de confort : elle augmente les risques d'électrocution et d'incendie. Si vous avez le moindre doute, un diagnostic sur place permet de savoir s'il faut tout refaire ou seulement sécuriser.</p>

      <h2 id="tableau">Remplacement du tableau électrique</h2>
      <p>Le tableau est le cœur de la sécurité de votre logement. Remplacer un vieux tableau par un tableau moderne (interrupteurs différentiels 30 mA, disjoncteurs divisionnaires, parafoudre, repérage clair) est souvent la première étape. Comptez <strong>900 à 2 000 € TTC</strong> selon la taille du logement et le nombre de circuits.</p>

      <h2 id="mise-aux-normes">Mise aux normes et mise en sécurité</h2>
      <p>Tout refaire n'est pas toujours nécessaire. Une <strong>mise en sécurité</strong> corrige les points dangereux : mise à la terre, protection différentielle, liaisons équipotentielles de la salle de bain, remplacement des prises et conducteurs dangereux. C'est la solution idéale avant une mise en location ou après un diagnostic électrique défavorable (1 500 à 5 000 € TTC).</p>

      <h2>Prix d'une rénovation électrique</h2>
      ${priceTable(null, ['Logement', 'Budget indicatif TTC', 'Remarque'], [
        ['Studio (25 m²)', '2 800 à 4 500 €', 'Tableau compact, 8 à 10 circuits.'],
        ['Appartement 50 m²', '5 500 à 9 000 €', 'Le cas le plus fréquent en petite couronne.'],
        ['Appartement 80 m²', '8 800 à 14 400 €', 'Selon l\'accès (moulures, parquet ancien).'],
        ['Maison 100 m²', '11 000 à 18 000 €', 'Selon étages, sous-sol, extérieur.'],
        [PRIX.tableau[0], PRIX.tableau[1], PRIX.tableau[2]],
        [PRIX.normes[0], PRIX.normes[1], PRIX.normes[2]],
      ], NOTE_PRIX)}
      <p>Pour aller plus loin : <a href="/guides/prix-renovation-electrique-2026/">notre guide complet du prix d'une rénovation électrique en 2026</a>.</p>

      <h2>Un chantier propre et organisé</h2>
      ${steps([
        ['Diagnostic', 'État des lieux complet de l\'installation existante.'],
        ['Devis détaillé', 'Tout refaire ou sécuriser : vous choisissez.'],
        ['Travaux pièce par pièce', 'Protection des sols, nettoyage quotidien.'],
        ['Contrôle final', 'Essais, tableau étiqueté, explications.'],
      ])}
    </div>
    <aside class="aside">
      <div class="card">
        <h3>Envoyez une photo de votre tableau</h3>
        <p class="muted">C'est le moyen le plus rapide d'avoir un premier avis sur votre installation.</p>
        <div class="btn-row">${btnWa('fr', 'btn-dark')}${btnQuote('fr', 'btn-primary', 'Devis gratuit')}</div>
      </div>
      <div class="card">
        <h3>À lire aussi</h3>
        <p><a href="/guides/prix-renovation-electrique-2026/">Prix rénovation électrique 2026</a></p>
        <p><a href="/guides/disjoncteur-qui-saute/">Disjoncteur qui saute : que faire ?</a></p>
      </div>
    </aside>
  </div>
</section>
${ctaBand('fr', { title: 'Votre installation a plus de 30 ans ?', text: 'Faites le point avec un électricien : une photo de votre tableau sur WhatsApp suffit pour un premier avis. Le devis est gratuit.' })}
${faqBlock('fr', reno.faq)}
`;

// ==================================================================
// DÉPANNAGE
// ==================================================================
const depannage = {
  path: '/depannage-electricien-urgence/', alt: '/en/emergency-electrician/', lang: 'fr',
  title: 'Dépannage électricien en urgence, Créteil et Paris | Beris Elec',
  description: 'Panne de courant, disjoncteur qui saute ? Dépannage électrique à Créteil, Paris et en Île-de-France, prix annoncé avant de venir. Appelez le 07 66 88 28 56.',
  crumbs: [['Accueil', '/'], ['Dépannage électrique', '/depannage-electricien-urgence/']],
  faq: [
    ['Combien coûte un dépannage électrique en Île-de-France ?', 'Comptez en moyenne 40 à 70 € TTC de déplacement et 60 à 95 € TTC par heure de main-d\'œuvre, avec une majoration de 50 à 100 % le soir, le week-end et les jours fériés. Beris Elec vous annonce le prix au téléphone avant de se déplacer.'],
    ['Que faire en attendant l\'électricien ?', 'Coupez le disjoncteur général si vous sentez une odeur de brûlé, voyez de la fumée ou des étincelles. Ne touchez pas un appareil ou une prise endommagés, n\'utilisez jamais d\'eau sur un feu d\'origine électrique et appelez le 18 ou le 112 en cas d\'incendie.'],
    ['Plus de courant du tout : est-ce une panne Enedis ?', 'Vérifiez d\'abord si vos voisins ont aussi perdu le courant et consultez l\'application ou le numéro dépannage d\'Enedis (09 726 750 suivi du numéro de votre département, 94 pour le Val-de-Marne). Si la panne ne concerne que votre logement, le problème vient de votre installation : appelez un électricien.'],
    ['Faut-il un devis pour un dépannage ?', 'Oui : la réglementation impose d\'informer le client des tarifs avant l\'intervention, et un devis écrit est obligatoire au-delà de 150 € TTC. Chez Beris Elec, le prix est toujours annoncé avant de commencer.'],
  ],
  schema: [],
};
depannage.schema.push(serviceNode(depannage, { name: 'Dépannage électrique', type: 'Dépannage électrique d\'urgence', description: depannage.description, areas: ['Île-de-France', 'Paris', 'Val-de-Marne', 'Créteil'] }));
depannage.body = `
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <span class="kicker">Dépannage</span>
      <h1>Dépannage électrique en urgence en Île-de-France</h1>
      <p class="lead">Plus de courant, disjoncteur qui saute, prise qui grésille, odeur de brûlé ? Appelez directement l'électricien. Le prix vous est annoncé avant l'intervention.</p>
      <div class="btn-row">${btnCall('fr', 'btn-primary')}${btnWa('fr')}</div>
    </div>
    <div class="art">${artUrgent}</div>
  </div>
</section>

<section class="section-tight">
  <div class="container split">
    <div class="prose">
      ${answerBox('Urgence', 'Odeur de brûlé, fumée ou étincelles : <strong>coupez le disjoncteur général</strong>, éloignez-vous de l\'appareil et appelez le <a href="${telHref}"><strong>${site.phone}</strong></a>. En cas d\'incendie, appelez d\'abord le <strong>18</strong> ou le <strong>112</strong>.')}
      <h2>Les pannes les plus fréquentes</h2>
      <div class="grid grid-2" style="margin:24px 0">
        ${card('boltCoral', 'Disjoncteur qui saute', '<p>Surcharge, court-circuit ou défaut d\'isolement : on trouve le circuit en cause et on répare.</p>')}
        ${card('panel', 'Panne de courant partielle', '<p>Une pièce, un circuit ou des prises sans courant : recherche de panne méthodique.</p>')}
        ${card('plug', 'Prise ou interrupteur abîmé', '<p>Prise qui chauffe, noircie, arrachée : remplacement immédiat et sécurisé.</p>')}
        ${card('heat', 'Chauffe-eau, radiateur, plaques', '<p>Appareil qui ne fonctionne plus : vérification de l\'alimentation et des protections.</p>')}
      </div>
      <p>Avant d'appeler, consultez notre guide : <a href="/guides/disjoncteur-qui-saute/">disjoncteur qui saute, que faire ?</a> Certaines pannes se règlent en quelques minutes, sans se déplacer.</p>

      <h2>Tarifs de dépannage transparents</h2>
      ${priceTable(null, ['Poste', 'Prix indicatif TTC', 'Précision'], [PRIX.depl, PRIX.heure, PRIX.maj, PRIX.prise], `${NOTE_PRIX} Conformément à la réglementation, les tarifs sont communiqués avant l'intervention et un devis écrit est remis au-delà de 150 € TTC.`)}

      <h2>Mes engagements</h2>
      ${checks([
        'Prix du déplacement et de la main-d\'œuvre annoncés <strong>au téléphone</strong>, avant de venir.',
        '<strong>Pas de remplacement inutile</strong> : on répare ce qui doit l\'être, on vous explique pourquoi.',
        'Facture détaillée remise à la fin de l\'intervention.',
        'Si de gros travaux sont nécessaires, un <strong>devis séparé</strong> vous est proposé : vous restez libre.',
      ])}
      <h2>Méfiez-vous des faux dépanneurs</h2>
      <p>Des prospectus imitant des numéros officiels et des tarifs exorbitants circulent en Île-de-France. Un vrai professionnel annonce ses prix, remet un devis écrit au-delà de 150 € TTC et ne vous demande jamais de payer en liquide avant d'avoir terminé.</p>
    </div>
    <aside class="aside">
      <div class="card">
        <h3>Besoin d'un électricien maintenant ?</h3>
        <p class="muted">Appelez directement. Si je ne peux pas répondre, laissez un message ou écrivez sur WhatsApp : je vous rappelle au plus vite.</p>
        <div class="btn-row">${btnCall('fr', 'btn-primary')}${btnWa('fr')}</div>
      </div>
    </aside>
  </div>
</section>
${faqBlock('fr', depannage.faq)}
`;

// ==================================================================
// TARIFS
// ==================================================================
const tarifs = {
  path: '/tarifs-electricien/', alt: '/en/electrician-prices/', lang: 'fr',
  title: 'Tarifs électricien 2026 en Île-de-France | Beris Elec',
  description: 'Prix d\'un électricien en Île-de-France en 2026 : rénovation 110 à 180 €/m², installation neuve 95 à 155 €/m², tableau 900 à 2 000 €, dépannage.',
  crumbs: [['Accueil', '/'], ['Tarifs électricien', '/tarifs-electricien/']],
  faq: [
    ['Quel est le tarif horaire d\'un électricien en Île-de-France ?', 'En 2026, le tarif horaire moyen d\'un électricien en Île-de-France se situe entre 60 et 95 € TTC, hors déplacement. Il est plus élevé qu\'en province (environ +20 %) en raison des coûts de déplacement et de stationnement.'],
    ['Pourquoi les prix varient-ils autant ?', 'Le prix dépend de l\'état de l\'installation existante, de l\'accessibilité (moulures, parquet, plafonds hauts), du nombre de points électriques, de la gamme d\'appareillage choisie et des équipements (chauffage, domotique, extérieur).'],
    ['Quelle TVA s\'applique aux travaux d\'électricité ?', 'TVA de 20 % pour une construction neuve ou un logement de moins de 2 ans, 10 % pour les travaux de rénovation dans un logement de plus de 2 ans. Certains travaux d\'amélioration énergétique peuvent bénéficier de 5,5 %.'],
    ['Le déplacement pour le devis est-il payant ?', 'Non, le devis est gratuit. Pour un dépannage, le déplacement est facturé et son prix est annoncé à l\'avance au téléphone.'],
  ],
};
tarifs.body = `
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <span class="kicker">Tarifs · ${M}</span>
      <h1>Tarifs d'un électricien en Île-de-France en 2026</h1>
      <p class="lead">Des prix clairs avant de décider. Voici les fourchettes moyennes constatées en Île-de-France pour les principaux travaux d'électricité, TVA comprise.</p>
      <div class="btn-row">${btnQuote('fr')}${btnCall('fr')}</div>
    </div>
    <div class="art">${artPrice}</div>
  </div>
</section>
<section class="section-tight">
  <div class="container narrow prose">
    ${answerBox('En bref', 'En Île-de-France en 2026 : <strong>110 à 180 € TTC/m²</strong> pour une rénovation électrique complète, <strong>95 à 155 € TTC/m²</strong> pour une installation neuve, <strong>900 à 2 000 €</strong> pour un tableau électrique, et <strong>60 à 95 € TTC/h</strong> de main-d\'œuvre en dépannage, plus 40 à 70 € de déplacement.')}
    <h2>Gros travaux</h2>
    ${priceTable(null, ['Prestation', 'Prix indicatif TTC', 'Ce qui est compris'], [PRIX.neuf, PRIX.reno, PRIX.tableau, PRIX.normes])}
    <h2>Petits travaux</h2>
    ${priceTable(null, ['Prestation', 'Prix indicatif TTC', 'Précision'], [
      PRIX.prise,
      ['Remplacement d\'une prise ou d\'un interrupteur', '60 à 120 €', 'Appareillage standard fourni.'],
      ['Pose d\'un luminaire ou plafonnier', '70 à 150 €', 'Hors fourniture du luminaire.'],
      ['Création d\'un circuit spécialisé (four, plaques, lave-linge)', '250 à 500 €', 'Avec protection au tableau.'],
      ['Pose d\'un radiateur électrique', '150 à 350 €', 'Hors fourniture du radiateur.'],
      ['Installation d\'une VMC simple flux', '600 à 1 200 €', 'Fourniture et pose.'],
    ])}
    <h2>Dépannage</h2>
    ${priceTable(null, ['Poste', 'Prix indicatif TTC', 'Précision'], [PRIX.depl, PRIX.heure, PRIX.maj], NOTE_PRIX)}
    <h2>Ce qui fait varier le prix</h2>
    ${checks([
      '<strong>L\'état de l\'existant</strong> : un réseau à déposer entièrement demande plus de temps.',
      '<strong>L\'accès</strong> : immeuble haussmannien, moulures, parquet ancien, plafonds hauts.',
      '<strong>Le nombre de points</strong> : prises, éclairages, circuits spécialisés.',
      '<strong>La gamme d\'appareillage</strong> : standard, design, connecté.',
      '<strong>La TVA</strong> : 20 % en neuf, 10 % en rénovation (logement de plus de 2 ans).',
    ])}
    <p>Pour un chiffrage précis, rien ne remplace un devis sur place. Il est gratuit et sans engagement. Pour comprendre le détail d'une rénovation, lisez notre <a href="/guides/prix-renovation-electrique-2026/">guide du prix de la rénovation électrique en 2026</a>.</p>
  </div>
</section>
${ctaBand('fr', { title: 'Obtenez votre prix exact', text: 'Décrivez vos travaux en 2 minutes, ou envoyez une photo sur WhatsApp. Vous recevez un devis gratuit, détaillé poste par poste.' })}
${faqBlock('fr', tarifs.faq)}
`;

// ==================================================================
// PAGES VILLES (contenu unique par ville — jamais de copier-coller)
// ==================================================================
const villes = [
  {
    slug: 'creteil', name: 'Créteil', cp: '94000', dept: 'Val-de-Marne (94)',
    intro: 'Beris Elec est installé à Créteil : c\'est ici que je suis le plus réactif. Des grands ensembles du Mont-Mesly aux maisons de Créteil Village et des bords de Marne, je connais bien le parc de logements de la ville.',
    logement: 'Une grande partie des immeubles cristoliens date des années 1960 à 1980. Beaucoup d\'appartements ont encore leur tableau d\'origine, parfois sans interrupteur différentiel 30 mA, et des prises sans terre dans les chambres. Remplacer le tableau et mettre l\'installation en sécurité est souvent la priorité, avant une rénovation plus complète.',
    quartiers: ['Créteil Village', 'Mont-Mesly', 'Le Palais', 'L\'Échat', 'La Pointe du Lac', 'Les Bords de Marne', 'Les Buttes', 'La Habette'],
    acces: 'Intervention le plus souvent dans la journée en cas de panne, selon le planning.',
  },
  {
    slug: 'paris', name: 'Paris', cp: '75', dept: 'Paris (75)',
    intro: 'J\'interviens dans tous les arrondissements de Paris, et en particulier dans l\'Est et le Sud parisien (11e, 12e, 13e, 14e, 19e, 20e), facilement accessibles depuis Créteil.',
    logement: 'Les immeubles haussmanniens et anciens concentrent les installations les plus vétustes : fils en tissu, baguettes, tableaux à fusibles, salles de bain mal protégées. La rénovation y demande du savoir-faire pour respecter les moulures, les parquets et les règles de copropriété. Je m\'adapte aux contraintes parisiennes : horaires de travaux, ascenseur étroit, stationnement.',
    quartiers: ['Paris 11e', 'Paris 12e', 'Paris 13e', 'Paris 14e', 'Paris 15e', 'Paris 19e', 'Paris 20e', 'Tous arrondissements'],
    acces: 'Rendez-vous planifiés dans tout Paris, dépannage selon disponibilité.',
  },
  {
    slug: 'saint-maur-des-fosses', name: 'Saint-Maur-des-Fossés', cp: '94100 / 94210', dept: 'Val-de-Marne (94)',
    intro: 'Voisine directe de Créteil, Saint-Maur-des-Fossés fait partie de mes zones d\'intervention prioritaires, de La Varenne-Saint-Hilaire au Parc Saint-Maur.',
    logement: 'Saint-Maur compte de nombreuses maisons, dont beaucoup de pavillons en meulière du début du XXe siècle. Ces maisons ont souvent connu des ajouts électriques successifs au fil des décennies : plusieurs tableaux, circuits mélangés, absence de terre à l\'étage. Une rénovation électrique bien pensée permet de tout remettre au propre, et d\'anticiper la recharge d\'un véhicule électrique ou l\'éclairage du jardin.',
    quartiers: ['La Varenne-Saint-Hilaire', 'Le Parc Saint-Maur', 'Adamville', 'Champignol', 'La Pie', 'Saint-Maur Créteil', 'Le Vieux Saint-Maur'],
    acces: 'Commune limitrophe de Créteil : intervention rapide.',
  },
  {
    slug: 'vitry-sur-seine', name: 'Vitry-sur-Seine', cp: '94400', dept: 'Val-de-Marne (94)',
    intro: 'À quelques kilomètres de Créteil, Vitry-sur-Seine est l\'une des plus grandes villes du Val-de-Marne. J\'y réalise aussi bien des dépannages que des rénovations complètes et des installations neuves.',
    logement: 'Vitry mêle résidences des années 1960-1970, pavillons et constructions récentes. Dans les appartements anciens, les besoins les plus courants sont le remplacement du tableau, l\'ajout de prises dans la cuisine et le séjour, et la mise en sécurité de la salle de bain. Pour les pavillons, la rénovation complète est souvent le meilleur investissement avant de gros travaux de décoration.',
    quartiers: ['Centre-ville', 'Port-à-l\'Anglais', 'Les Ardoines', 'Plateau', 'Coteau-Malassis', 'Moulin-Vert'],
    acces: 'Intervention planifiée rapidement, dépannage selon disponibilité.',
  },
  {
    slug: 'maisons-alfort', name: 'Maisons-Alfort', cp: '94700', dept: 'Val-de-Marne (94)',
    intro: 'Maisons-Alfort, commune voisine de Créteil, fait partie de mes secteurs d\'intervention les plus proches : Charentonneau, Alfort, le Vert de Maisons ou les Juilliottes.',
    logement: 'On y trouve à la fois des immeubles anciens près de Paris, des résidences des années 1970 et des quartiers pavillonnaires. Les demandes les plus fréquentes : remplacer un tableau vieillissant, ajouter des circuits pour une cuisine refaite, rénover entièrement un appartement acheté dans l\'ancien avant d\'emménager.',
    quartiers: ['Charentonneau', 'Alfort', 'Le Vert de Maisons', 'Les Juilliottes', 'Centre', 'Les Planètes'],
    acces: 'Commune limitrophe de Créteil : intervention rapide.',
  },
  {
    slug: 'champigny-sur-marne', name: 'Champigny-sur-Marne', cp: '94500', dept: 'Val-de-Marne (94)',
    intro: 'De Cœuilly aux bords de Marne, j\'interviens à Champigny-sur-Marne pour les particuliers, en maison comme en appartement.',
    logement: 'Champigny est une ville très pavillonnaire. Beaucoup de maisons ont été agrandies (véranda, combles, garage aménagé) sans que l\'installation électrique ne suive. Résultat : un tableau saturé, des rallonges, et parfois des circuits non protégés. Je vous propose une remise à niveau du tableau ou une rénovation complète, et l\'électricité de vos futures extensions.',
    quartiers: ['Cœuilly', 'Le Plant', 'Les Mordacs', 'Bois-l\'Abbé', 'Centre-ville', 'Les Boullereaux', 'Bords de Marne'],
    acces: 'Intervention planifiée rapidement depuis Créteil.',
  },
];

const villePages = villes.map((v) => {
  const p = {
    path: `/electricien-${v.slug}/`, lang: 'fr',
    title: `Électricien à ${v.name} (${v.cp.split(' ')[0]}) | Beris Elec`,
    description: `Électricien à ${v.name} : rénovation, installation neuve, tableau électrique et dépannage. Artisan basé à Créteil, devis gratuit au ${site.phone}.`,
    crumbs: [['Accueil', '/'], ['Zones d\'intervention', '/zones-intervention/'], [`Électricien ${v.name}`, `/electricien-${v.slug}/`]],
    faq: [
      [`Combien coûte un électricien à ${v.name} ?`, `À ${v.name}, comptez en moyenne 60 à 95 € TTC de l'heure, 110 à 180 € TTC/m² pour une rénovation électrique complète et 900 à 2 000 € pour un tableau électrique neuf. Le devis Beris Elec est gratuit.`],
      [`Intervenez-vous rapidement à ${v.name} ?`, `${v.acces} Appelez le ${site.phone} ou écrivez sur WhatsApp pour connaître les prochaines disponibilités.`],
      [`Quels quartiers de ${v.name} couvrez-vous ?`, `Toute la commune, notamment : ${v.quartiers.join(', ')}.`],
    ],
    schema: [],
  };
  p.schema.push(serviceNode(p, { name: `Électricien à ${v.name}`, type: 'Électricité générale', description: p.description, areas: [v.name, v.dept] }));
  p.body = `
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <span class="kicker">${v.dept}</span>
      <h1>Électricien à ${v.name}</h1>
      <p class="lead">${v.intro}</p>
      <div class="btn-row">${btnCall('fr', 'btn-primary')}${btnWa('fr')}</div>
    </div>
    <div class="art">${artMap}</div>
  </div>
</section>
<section class="section-tight">
  <div class="container split">
    <div class="prose">
      ${answerBox('En bref', `Beris Elec est un électricien indépendant basé à Créteil qui intervient à <strong>${v.name} (${v.cp})</strong> pour l'installation électrique neuve, la rénovation complète, le remplacement de tableau, la mise aux normes NF C 15-100 et le dépannage. Devis gratuit au <a href="${telHref}">${site.phone}</a>.`)}
      <h2>L'électricité des logements à ${v.name}</h2>
      <p>${v.logement}</p>
      <h2>Mes services à ${v.name}</h2>
      <div class="grid" style="margin:24px 0">
        ${tile('/renovation-electrique/', 'reno', `Rénovation électrique à ${v.name}`, 'De 110 à 180 € TTC/m², tableau et mise aux normes inclus.')}
        ${tile('/installation-electrique-neuf/', 'house', `Installation neuve à ${v.name}`, 'Construction, extension, combles. Préparation du Consuel.')}
        ${tile('/depannage-electricien-urgence/', 'boltCoral', `Dépannage à ${v.name}`, 'Prix annoncé au téléphone avant de se déplacer.')}
      </div>
      <h2>Quartiers desservis</h2>
      <ul class="pills">${v.quartiers.map((q) => `<li><span>${q}</span></li>`).join('')}</ul>
    </div>
    <aside class="aside">
      <div class="card">
        <h3>Électricien à ${v.name}</h3>
        <p class="muted">Lun – ven, 8h – 17h. Urgences 7j/7.</p>
        <div class="btn-row">${btnCall('fr', 'btn-dark')}${btnQuote('fr', 'btn-light', 'Devis gratuit')}</div>
      </div>
    </aside>
  </div>
</section>
${ctaBand('fr', { title: `Un projet électrique à ${v.name} ?` })}
${faqBlock('fr', p.faq)}
`;
  return p;
});

// ==================================================================
// ZONES
// ==================================================================
const zones = {
  path: '/zones-intervention/', lang: 'fr',
  title: 'Zones d\'intervention : Créteil, Paris, Île-de-France | Beris Elec',
  description: 'Depuis Créteil, Beris Elec intervient dans tout le Val-de-Marne (94), à Paris (75) et dans toute l\'Île-de-France (92, 93, 77, 78, 91, 95).',
  crumbs: [['Accueil', '/'], ['Zones d\'intervention', '/zones-intervention/']],
};
zones.body = `
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <span class="kicker">Zones d'intervention</span>
      <h1>Électricien à Créteil, dans le Val-de-Marne et en Île-de-France</h1>
      <p class="lead">Basé à Créteil, j'interviens en priorité dans le Val-de-Marne et à Paris, et sur rendez-vous dans toute l'Île-de-France.</p>
      <div class="btn-row">${btnQuote('fr')}${btnCall('fr')}</div>
    </div>
    <div class="art">${artMap}</div>
  </div>
</section>
<section class="section-tight">
  <div class="container">
    <div class="section-head"><h2>Villes principales</h2></div>
    <div class="grid grid-3">
      ${villes.map((v) => tile(`/electricien-${v.slug}/`, 'pin', `Électricien ${v.name}`, `${v.dept} · ${v.cp}`)).join('\n      ')}
    </div>
  </div>
</section>
<section class="section">
  <div class="container narrow prose">
    <h2>Départements couverts</h2>
    ${priceTable(null, ['Département', 'Intervention', 'Communes (exemples)'], [
      ['Val-de-Marne (94)', 'Prioritaire', 'Créteil, Saint-Maur, Maisons-Alfort, Vitry, Champigny, Alfortville, Ivry, Villejuif, Vincennes, Nogent, Sucy-en-Brie…'],
      ['Paris (75)', 'Prioritaire', 'Tous les arrondissements, en particulier 11e, 12e, 13e, 14e, 19e, 20e.'],
      ['Seine-Saint-Denis (93)', 'Sur rendez-vous', 'Montreuil, Noisy-le-Grand, Rosny-sous-Bois, Bagnolet…'],
      ['Hauts-de-Seine (92)', 'Sur rendez-vous', 'Boulogne-Billancourt, Issy-les-Moulineaux, Montrouge…'],
      ['Essonne (91)', 'Sur rendez-vous', 'Évry-Courcouronnes, Massy, Athis-Mons…'],
      ['Seine-et-Marne (77)', 'Sur rendez-vous', 'Chelles, Marne-la-Vallée, Pontault-Combault…'],
      ['Yvelines (78), Val-d\'Oise (95)', 'Sur rendez-vous', 'Projets de rénovation et installation neuve.'],
    ])}
    <h2>Autres communes du Val-de-Marne</h2>
    ${zonesPills()}
  </div>
</section>
${ctaBand('fr')}
`;

// ==================================================================
// GUIDES
// ==================================================================
const guidePrix = {
  path: '/guides/prix-renovation-electrique-2026/', lang: 'fr', type: 'article',
  published: '2026-12-05',
  h1: 'Prix d\'une rénovation électrique en 2026 en Île-de-France',
  title: 'Prix rénovation électrique 2026 au m² en Île-de-France',
  description: 'Combien coûte une rénovation électrique en 2026 ? 110 à 180 € TTC/m² en Île-de-France. Prix par surface, tableau, TVA à 10 %, aides et conseils.',
  crumbs: [['Accueil', '/'], ['Guides', '/guides/'], ['Prix rénovation électrique 2026', '/guides/prix-renovation-electrique-2026/']],
  faq: [
    ['Quel est le prix au m² d\'une rénovation électrique en 2026 ?', 'En Île-de-France, une rénovation électrique complète coûte en moyenne 110 à 180 € TTC par m² en 2026, fourniture, pose et nouveau tableau compris. En province, les prix sont en général environ 20 % plus bas.'],
    ['Combien coûte la rénovation électrique d\'un appartement de 50 m² ?', 'Environ 5 500 à 9 000 € TTC en Île-de-France pour une rénovation complète (tableau neuf, câblage, prises et éclairage refaits).'],
    ['Combien coûte la rénovation électrique d\'une maison de 100 m² ?', 'Environ 11 000 à 18 000 € TTC en Île-de-France, selon le nombre d\'étages, le sous-sol, l\'extérieur et l\'état de l\'existant.'],
  ],
};
guidePrix.body = `
<article class="section-tight">
  <div class="container narrow prose">
    <span class="kicker">Guide · Prix</span>
    <h1>${guidePrix.h1}</h1>
    <p class="meta">Par Beris Elec, électricien à Créteil · ${site.updatedLabel.fr}</p>
    ${answerBox('Réponse courte', 'En 2026, refaire entièrement l\'électricité d\'un logement en Île-de-France coûte <strong>110 à 180 € TTC par m²</strong> : environ <strong>5 500 à 9 000 €</strong> pour un appartement de 50 m² et <strong>11 000 à 18 000 €</strong> pour une maison de 100 m². Une simple mise en sécurité coûte 1 500 à 5 000 €.')}
    <h2>Prix selon la surface</h2>
    ${priceTable(null, ['Surface', 'Rénovation complète (TTC)', 'Mise en sécurité (TTC)'], [
      ['25 m² (studio)', '2 800 à 4 500 €', '1 200 à 2 200 €'],
      ['50 m² (T2-T3)', '5 500 à 9 000 €', '1 800 à 3 500 €'],
      ['80 m² (T4)', '8 800 à 14 400 €', '2 500 à 4 500 €'],
      ['100 m² (maison)', '11 000 à 18 000 €', '3 000 à 5 000 €'],
    ], NOTE_PRIX)}
    <h2>Ce que comprend une rénovation complète</h2>
    ${checks([
      'La dépose de l\'ancien réseau (ou sa neutralisation).',
      'Un <strong>tableau électrique neuf</strong> avec interrupteurs différentiels 30 mA et parafoudre si nécessaire.',
      'Le <strong>câblage complet</strong> sous gaine, encastré ou en moulure selon le logement.',
      'Les prises (avec terre), interrupteurs et points lumineux selon la norme NF C 15-100.',
      'La mise à la terre et les liaisons équipotentielles de la salle de bain.',
      'Les essais, le repérage du tableau et, si besoin, l\'attestation de conformité.',
    ])}
    <h2>Les 5 facteurs qui font varier le prix</h2>
    <ol>
      <li><strong>L'état de l'existant</strong> : remplacer des fils en tissu dans un immeuble ancien demande plus de travail qu'une simple mise à niveau.</li>
      <li><strong>Le mode de pose</strong> : l'encastré (saignées, rebouchage) coûte plus cher que la goulotte ou la moulure, mais il est plus esthétique.</li>
      <li><strong>Le nombre de points</strong> : la norme fixe des minimums, mais chaque prise ou éclairage supplémentaire s'ajoute.</li>
      <li><strong>L'accès et la localisation</strong> : en Paris intra-muros, stationnement et contraintes de copropriété comptent.</li>
      <li><strong>Les options</strong> : domotique, éclairage LED intégré, pré-équipement borne de recharge, réseau RJ45.</li>
    </ol>
    <h2>TVA et aides</h2>
    <p>Pour un logement achevé depuis plus de 2 ans, la <strong>TVA est de 10 %</strong> sur les travaux de rénovation électrique (main-d'œuvre et matériel fourni par l'électricien). Une rénovation électrique seule <strong>n'est pas éligible à MaPrimeRénov'</strong>, mais elle peut être intégrée à un projet global de rénovation énergétique. Renseignez-vous sur <a href="https://france-renov.gouv.fr" rel="noopener">france-renov.gouv.fr</a>.</p>
    <h2>Conseils pour bien maîtriser votre budget</h2>
    ${checks([
      'Demandez un <strong>devis détaillé poste par poste</strong>, pas un forfait global.',
      'Faites les travaux électriques <strong>avant la peinture et les sols</strong>.',
      'Prévoyez dès maintenant les besoins futurs (borne, extérieur, bureau).',
      'Vérifiez l\'<strong>assurance décennale</strong> et le numéro SIRET de l\'artisan.',
    ])}
    <p>Pour un prix précis, <a href="/devis/">demandez votre devis gratuit</a> ou consultez <a href="/renovation-electrique/">notre page rénovation électrique</a>.</p>
  </div>
</article>
${faqBlock('fr', guidePrix.faq)}
${ctaBand('fr')}
`;

const guideNorme = {
  path: '/guides/norme-nf-c-15-100/', lang: 'fr', type: 'article',
  published: '2026-12-05',
  h1: 'Norme NF C 15-100 : ce qu\'il faut savoir en 2026',
  title: 'Norme NF C 15-100 en 2026 : règles essentielles et nouveautés',
  description: 'NF C 15-100 : version 2024 obligatoire depuis septembre 2025, nombre de prises par pièce, salle de bain, tableau, parafoudre. Le résumé clair d\'un électricien.',
  crumbs: [['Accueil', '/'], ['Guides', '/guides/'], ['Norme NF C 15-100', '/guides/norme-nf-c-15-100/']],
  faq: [
    ['La norme NF C 15-100 est-elle obligatoire dans un logement ancien ?', 'Elle s\'applique obligatoirement aux installations neuves et aux parties rénovées. Un logement ancien n\'a pas à être mis entièrement aux normes, mais il doit être sûr : en cas de vente ou de location, un diagnostic électrique est obligatoire si l\'installation a plus de 15 ans.'],
    ['Quelle est la dernière version de la NF C 15-100 ?', 'La version révisée a été publiée par l\'AFNOR en août 2024, sous forme d\'une série de normes. Elle est d\'application obligatoire depuis le 1er septembre 2025 ; c\'est la date de dépôt du permis de construire (ou de la commande des travaux) qui détermine la version applicable.'],
    ['Combien de prises faut-il dans une chambre ?', 'La norme impose au minimum 3 prises de courant dans une chambre, en plus d\'un point d\'éclairage et d\'une prise de communication.'],
  ],
};
guideNorme.body = `
<article class="section-tight">
  <div class="container narrow prose">
    <span class="kicker">Guide · Réglementation</span>
    <h1>${guideNorme.h1}</h1>
    <p class="meta">Par Beris Elec, électricien à Créteil · ${site.updatedLabel.fr}</p>
    ${answerBox('Réponse courte', 'La <strong>NF C 15-100</strong> est la norme française qui fixe les règles des installations électriques basse tension dans les logements. Sa version révisée, publiée en <strong>août 2024</strong>, est obligatoire depuis le <strong>1er septembre 2025</strong> pour les installations neuves et rénovées. Elle définit notamment le nombre de prises par pièce, les protections du tableau et les règles de la salle de bain.')}
    <h2>Les principales règles par pièce</h2>
    ${priceTable(null, ['Pièce', 'Minimum de prises', 'À savoir'], [
      ['Séjour', '5 prises minimum', '1 prise par tranche de 4 m² (jusqu\'à 7 exigées), + prise de communication.'],
      ['Chambre', '3 prises', 'Dont une près de la prise de communication.'],
      ['Cuisine', '6 prises', 'Dont 4 au-dessus du plan de travail, + circuits spécialisés (plaques, four, lave-vaisselle).'],
      ['Salle de bain', '1 prise minimum', 'Hors volumes 0, 1 et 2 ; liaison équipotentielle obligatoire.'],
      ['Entrée, couloir', '1 prise', 'Pour l\'entretien (aspirateur).'],
    ], 'Résumé simplifié à titre informatif. Seul le texte officiel de la norme (AFNOR) fait foi.')}
    <h2>Le tableau électrique</h2>
    ${checks([
      '<strong>Interrupteurs différentiels 30 mA</strong> protégeant tous les circuits, avec des types adaptés (type A pour plaques de cuisson et lave-linge notamment).',
      '<strong>Disjoncteurs divisionnaires</strong> calibrés selon la section des câbles.',
      '<strong>Réserve de place</strong> pour les extensions futures.',
      'Une <strong>gaine technique logement (GTL)</strong> regroupant tableau et coffret de communication.',
    ])}
    <h2>Les nouveautés de la révision 2024</h2>
    ${checks([
      '<strong>Parafoudre</strong> rendu obligatoire dans de nombreux cas à l\'origine de l\'installation.',
      '<strong>Dispositifs de détection d\'arc</strong> recommandés sur certains circuits de prises.',
      'Une partie dédiée à l\'<strong>efficacité énergétique</strong>.',
      'Une partie dédiée aux <strong>bornes de recharge</strong> de véhicules électriques.',
    ])}
    <h2>Vente, location : le diagnostic électrique</h2>
    <p>Pour vendre ou louer un logement dont l'installation électrique a plus de 15 ans, un <strong>diagnostic électricité</strong> réalisé par un diagnostiqueur certifié est obligatoire. Il ne signifie pas qu'il faut tout refaire, mais il signale les anomalies à corriger. Une mise en sécurité ciblée suffit souvent.</p>
    <p>Besoin d'une mise aux normes ? Consultez <a href="/renovation-electrique/#mise-aux-normes">notre page rénovation et mise aux normes</a> ou <a href="/devis/">demandez un devis gratuit</a>.</p>
  </div>
</article>
${faqBlock('fr', guideNorme.faq)}
${ctaBand('fr')}
`;

const guideDisj = {
  path: '/guides/disjoncteur-qui-saute/', lang: 'fr', type: 'article',
  published: '2026-12-05',
  h1: 'Disjoncteur qui saute : causes et que faire ?',
  title: 'Disjoncteur qui saute : 5 causes et que faire ? | Beris Elec',
  description: 'Votre disjoncteur saute ? Surcharge, court-circuit, défaut d\'isolement, humidité : la méthode simple pour trouver la cause, et quand appeler un électricien.',
  crumbs: [['Accueil', '/'], ['Guides', '/guides/'], ['Disjoncteur qui saute', '/guides/disjoncteur-qui-saute/']],
  faq: [
    ['Pourquoi mon disjoncteur saute-t-il sans raison ?', 'Il y a toujours une raison : le plus souvent un appareil défectueux (chauffe-eau, lave-linge, four), de l\'humidité dans une prise ou une boîte extérieure, ou une surcharge. La méthode consiste à couper tous les circuits puis à les remettre un par un pour identifier le coupable.'],
    ['Est-ce dangereux si le disjoncteur saute souvent ?', 'Le disjoncteur fait son travail : il vous protège. Mais un déclenchement répété signale un défaut qu\'il faut trouver. Ne le bloquez jamais et ne remplacez pas un disjoncteur par un calibre supérieur : appelez un électricien.'],
    ['Le disjoncteur général saute quand j\'allume plusieurs appareils, que faire ?', 'Vous dépassez probablement la puissance de votre abonnement (6, 9, 12 kVA…). Étalez l\'utilisation des appareils puissants ou demandez à votre fournisseur d\'augmenter la puissance souscrite, après vérification de votre installation par un électricien.'],
  ],
};
guideDisj.body = `
<article class="section-tight">
  <div class="container narrow prose">
    <span class="kicker">Guide · Dépannage</span>
    <h1>${guideDisj.h1}</h1>
    <p class="meta">Par Beris Elec, électricien à Créteil · ${site.updatedLabel.fr}</p>
    ${answerBox('Réponse courte', 'Un disjoncteur saute à cause d\'une <strong>surcharge</strong>, d\'un <strong>court-circuit</strong> ou d\'un <strong>défaut d\'isolement</strong> (souvent un appareil ou de l\'humidité). Pour trouver la cause : débranchez les appareils, coupez tous les disjoncteurs, réarmez le différentiel, puis remettez les circuits <strong>un par un</strong>. Si le problème persiste ou si vous sentez une odeur de brûlé, appelez un électricien.')}
    <h2>Quel disjoncteur a sauté ?</h2>
    ${priceTable(null, ['Appareil', 'Où ?', 'Ce que ça indique'], [
      ['Disjoncteur de branchement (général)', 'Près du compteur', 'Surcharge globale (puissance d\'abonnement dépassée) ou défaut important.'],
      ['Interrupteur différentiel 30 mA', 'Tableau, en tête de rangée', 'Fuite de courant : appareil défectueux, humidité, câble abîmé.'],
      ['Disjoncteur divisionnaire', 'Tableau, un par circuit', 'Surcharge ou court-circuit sur ce circuit précis.'],
    ])}
    <h2>La méthode en 5 étapes</h2>
    <ol>
      <li><strong>Débranchez</strong> les appareils du circuit concerné (ou de tout le logement si c'est le différentiel).</li>
      <li><strong>Abaissez</strong> tous les disjoncteurs divisionnaires sous le différentiel qui a sauté.</li>
      <li><strong>Réarmez</strong> le différentiel.</li>
      <li><strong>Remontez les disjoncteurs un par un</strong> : celui qui fait sauter le différentiel désigne le circuit en défaut.</li>
      <li>Sur ce circuit, <strong>rebranchez les appareils un par un</strong> pour trouver le coupable.</li>
    </ol>
    <h2>Les 5 causes les plus fréquentes</h2>
    ${checks([
      '<strong>Un appareil défectueux</strong> : chauffe-eau, lave-linge, four, radiateur.',
      '<strong>L\'humidité</strong> : prise extérieure, salle de bain, infiltration.',
      '<strong>Une surcharge</strong> : trop d\'appareils puissants sur un même circuit ou multiprise.',
      '<strong>Un court-circuit</strong> : câble abîmé (clou, perçage, rongeur), prise endommagée.',
      '<strong>Une installation vieillissante</strong> : isolants dégradés, connexions desserrées.',
    ])}
    <h2>Quand appeler un électricien ?</h2>
    <p>Appelez sans attendre si le disjoncteur saute <strong>sans aucun appareil branché</strong>, si vous constatez une <strong>odeur de brûlé</strong>, une prise qui chauffe ou noircit, ou si le problème revient régulièrement. Ne bloquez jamais un disjoncteur et ne le remplacez pas par un calibre supérieur : c'est un risque d'incendie.</p>
    <p>À Créteil, à Paris et en Île-de-France : <a href="/depannage-electricien-urgence/">dépannage électrique Beris Elec</a>, ou appelez le <a href="${telHref}">${site.phone}</a>.</p>
  </div>
</article>
${faqBlock('fr', guideDisj.faq)}
${ctaBand('fr', { title: 'Le problème persiste ?', text: 'Appelez ou envoyez une photo de votre tableau sur WhatsApp. Le prix du dépannage vous est annoncé avant de vous déplacer.' })}
`;

const guides = [guidePrix, guideNorme, guideDisj];

const guidesIndex = {
  path: '/guides/', lang: 'fr',
  title: 'Guides électricité : prix, normes et pannes | Beris Elec',
  description: 'Guides pratiques d\'un électricien à Créteil : prix d\'une rénovation électrique en 2026, norme NF C 15-100, disjoncteur qui saute. Réponses claires.',
  crumbs: [['Accueil', '/'], ['Guides', '/guides/']],
};
guidesIndex.body = `
<section class="page-hero center">
  <div class="container">
    <span class="kicker">Guides pratiques</span>
    <h1>Vos questions d'électricité, des réponses claires</h1>
    <p class="lead">Prix, normes, pannes : des guides rédigés par un électricien, mis à jour en ${M}.</p>
  </div>
</section>
<section class="section-tight">
  <div class="container">
    <div class="grid grid-3">
      ${tile(guidePrix.path, 'euro', 'Prix d\'une rénovation électrique en 2026', 'Coût au m², par surface, TVA et aides.')}
      ${tile(guideNorme.path, 'shield', 'Norme NF C 15-100 : l\'essentiel', 'Règles par pièce, tableau, nouveautés 2024.')}
      ${tile(guideDisj.path, 'boltCoral', 'Disjoncteur qui saute : que faire ?', 'Les causes et la méthode en 5 étapes.')}
    </div>
  </div>
</section>
${ctaBand('fr')}
`;

// ==================================================================
// À PROPOS
// ==================================================================
const about = {
  path: '/a-propos/', lang: 'fr',
  title: 'À propos de Beris Elec, électricien indépendant à Créteil',
  description: 'Beris Elec, électricien indépendant et passionné basé à Créteil : un seul interlocuteur du devis à la fin du chantier, partout en Île-de-France.',
  crumbs: [['Accueil', '/'], ['À propos', '/a-propos/']],
};
about.body = `
<section class="page-hero">
  <div class="container narrow prose">
    <span class="kicker">À propos</span>
    <h1>Un électricien passionné, à votre écoute</h1>
    <p class="lead">Beris Elec est une entreprise d'électricité indépendante créée à Créteil. Derrière le nom, il y a un artisan qui travaille seul et qui aime son métier.</p>
    <div class="art" style="margin:32px 0">${photo('portrait.jpg', 'Le fondateur de Beris Elec, électricien à Créteil', { w: 1600, h: 1200 })}</div>
    <h2>Pourquoi travailler avec un indépendant ?</h2>
    ${checks([
      '<strong>Un seul interlocuteur</strong> : la personne qui vous conseille est celle qui réalise les travaux.',
      '<strong>Pas d\'intermédiaire</strong> : pas de plateforme ni de commission, un prix juste.',
      '<strong>Un travail soigné</strong> : chaque chantier engage ma réputation, je le traite comme le mien.',
      '<strong>Des explications claires</strong> : vous comprenez ce qui est fait chez vous, et pourquoi.',
    ])}
    <h2>Mes valeurs</h2>
    <div class="grid grid-2" style="margin:24px 0">
      ${card('shield', 'Sécurité avant tout', '<p>Une installation électrique protège votre famille. Je ne transige jamais avec la norme.</p>')}
      ${card('euro', 'Transparence', '<p>Devis détaillé, prix annoncés, pas de mauvaise surprise sur la facture.</p>')}
      ${card('clock', 'Ponctualité', '<p>Les rendez-vous sont respectés, et vous êtes prévenu en cas d\'imprévu.</p>')}
      ${card('chat', 'Français et anglais', '<p>J\'accompagne aussi les clients anglophones de Paris et d\'Île-de-France.</p>')}
    </div>
  </div>
</section>
${ctaBand('fr')}
`;

// ==================================================================
// DEVIS / CONTACT
// ==================================================================
const devis = {
  path: '/devis/', alt: '/en/quote/', lang: 'fr',
  title: 'Devis électricien gratuit, Créteil et Île-de-France | Beris Elec',
  description: 'Devis gratuit d\'électricien : rénovation, installation neuve, tableau, dépannage. Par téléphone au 07 66 88 28 56, WhatsApp ou formulaire.',
  crumbs: [['Accueil', '/'], ['Devis gratuit', '/devis/']],
};
devis.body = `
<section class="page-hero">
  <div class="container">
    <span class="kicker">Devis gratuit</span>
    <h1>Parlons de votre projet</h1>
    <p class="lead" style="max-width:640px">Le plus rapide : appelez ou envoyez une photo sur WhatsApp. Vous préférez écrire ? Remplissez le formulaire, je vous recontacte rapidement.</p>
  </div>
</section>
<section class="section-tight" style="padding-top:0">
  <div class="container split">
    <div class="card">
      <form class="form" name="devis" method="POST" action="/devis/merci/" data-netlify="true" netlify-honeypot="site-web" enctype="multipart/form-data">
        <input type="hidden" name="form-name" value="devis">
        <p class="hp"><label>Ne pas remplir : <input type="text" name="site-web" tabindex="-1" autocomplete="off"></label></p>
        <fieldset class="field" style="border:0;padding:0;margin:0">
          <legend>Type de travaux</legend>
          <div class="choices" style="margin-top:8px">
            <label><input type="radio" name="travaux" value="Rénovation électrique" checked><span>Rénovation</span></label>
            <label><input type="radio" name="travaux" value="Installation neuve"><span>Installation neuve</span></label>
            <label><input type="radio" name="travaux" value="Tableau électrique"><span>Tableau</span></label>
            <label><input type="radio" name="travaux" value="Mise aux normes"><span>Mise aux normes</span></label>
            <label><input type="radio" name="travaux" value="Dépannage"><span>Dépannage</span></label>
            <label><input type="radio" name="travaux" value="Autre"><span>Autre</span></label>
          </div>
        </fieldset>
        <div class="row">
          <div class="field"><label for="f-nom">Nom</label><input type="text" id="f-nom" name="nom" autocomplete="name" required></div>
          <div class="field"><label for="f-tel">Téléphone</label><input id="f-tel" name="telephone" type="tel" autocomplete="tel" inputmode="tel" required></div>
        </div>
        <div class="row">
          <div class="field"><label for="f-email">E-mail <span class="muted">(facultatif)</span></label><input id="f-email" name="email" type="email" autocomplete="email"></div>
          <div class="field"><label for="f-ville">Ville ou code postal</label><input type="text" id="f-ville" name="ville" autocomplete="address-level2" required></div>
        </div>
        <div class="row">
          <div class="field"><label for="f-logement">Logement</label>
            <select id="f-logement" name="logement"><option>Appartement</option><option>Maison</option><option>Local professionnel</option></select></div>
          <div class="field"><label for="f-surface">Surface approximative (m²)</label><input type="text" id="f-surface" name="surface" inputmode="numeric"></div>
        </div>
        <div class="field"><label for="f-msg">Votre projet</label><textarea id="f-msg" name="message" placeholder="Ex. : appartement de 1975, tableau à fusibles, je souhaite refaire toute l'électricité avant d'emménager." required></textarea></div>
        <div class="field"><label for="f-photo">Photo (tableau, pièce, plan) <span class="muted">— facultatif</span></label><input id="f-photo" name="photo" type="file" accept="image/*,.pdf"><span class="hint">Une photo du tableau électrique aide beaucoup à préparer le devis.</span></div>
        <label class="consent"><input type="checkbox" name="consentement" value="oui" required><span>J'accepte que mes informations soient utilisées pour être recontacté au sujet de ma demande. Voir la <a href="/mentions-legales/#confidentialite">politique de confidentialité</a>.</span></label>
        <div><button class="btn btn-primary" type="submit">${sm.doc}<span>Envoyer ma demande</span></button></div>
      </form>
    </div>
    <aside class="aside">
      <ul class="contact-list">
        <li><a href="${telHref}">${ico.phone}<span>${site.phone}<small>Lun – ven, 8h – 17h · urgences 7j/7</small></span></a></li>
        <li><a href="${waHref('fr')}" rel="noopener" target="_blank">${ico.whatsapp}<span>WhatsApp<small>Envoyez une photo de votre tableau</small></span></a></li>
        <li><a href="/zones-intervention/">${ico.pin}<span>Créteil (94)<small>Toute l'Île-de-France</small></span></a></li>
      </ul>
    </aside>
  </div>
</section>
`;

const merci = {
  path: '/devis/merci/', lang: 'fr', noindex: true,
  title: 'Demande envoyée – Beris Elec',
  description: 'Merci, votre demande de devis a bien été envoyée à Beris Elec.',
};
merci.body = `
<section class="section center">
  <div class="container narrow">
    <span class="eyebrow"><span class="dot" aria-hidden="true"></span>Demande reçue</span>
    <h1>Merci, votre demande est bien partie !</h1>
    <p class="lead">Je vous recontacte rapidement. Pour une urgence, appelez directement.</p>
    <div class="btn-row" style="justify-content:center">${btnCall('fr', 'btn-primary')}<a class="btn btn-light" href="/">Retour à l'accueil</a></div>
  </div>
</section>`;

// ==================================================================
// MENTIONS LÉGALES
// ==================================================================
const legal = {
  path: '/mentions-legales/', alt: '/en/legal-notice/', lang: 'fr',
  title: 'Mentions légales et confidentialité | Beris Elec',
  description: 'Mentions légales, hébergement, assurance et politique de confidentialité du site beriselec.fr, édité par Beris Elec, électricien à Créteil (94).',
  crumbs: [['Accueil', '/'], ['Mentions légales', '/mentions-legales/']],
};
legal.body = `
<section class="section-tight">
  <div class="container narrow prose">
    <h1>Mentions légales</h1>
    <h2>Éditeur du site</h2>
    <p><strong>Beris Elec</strong> — <span class="todo">[forme juridique à compléter]</span><br>
    Dirigeant et responsable de la publication : <span class="todo">[nom à compléter]</span><br>
    Adresse : <span class="todo">[adresse à compléter]</span>, 94000 Créteil<br>
    SIRET : <span class="todo">[à compléter]</span> · TVA intracommunautaire : <span class="todo">[à compléter ou « TVA non applicable, art. 293 B du CGI »]</span><br>
    Téléphone : <a href="${telHref}">${site.phone}</a></p>
    <h2>Assurance professionnelle</h2>
    <p>Assurance responsabilité civile décennale : <span class="todo">[assureur, n° de contrat et zone couverte à compléter]</span>.</p>
    <h2>Hébergement</h2>
    <p>Netlify, Inc. — 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis — netlify.com</p>
    <h2>Propriété intellectuelle</h2>
    <p>Les textes, illustrations et le logo de ce site sont la propriété de Beris Elec. Toute reproduction sans autorisation est interdite.</p>
    <h2 id="confidentialite">Politique de confidentialité</h2>
    <p>Les informations envoyées via le formulaire de devis (nom, téléphone, e-mail, ville, description du projet, photo) servent uniquement à répondre à votre demande et à établir un devis. Elles ne sont ni vendues ni cédées. Elles sont conservées 3 ans au maximum après le dernier contact.</p>
    <p>Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données : contactez-nous au ${site.phone}. Vous pouvez aussi saisir la CNIL (cnil.fr).</p>
    <p>Ce site n'utilise <strong>aucun cookie publicitaire ni traceur</strong> et ne charge aucune ressource externe (polices hébergées sur le site).</p>
    <h2>Médiation de la consommation</h2>
    <p>En cas de litige, vous pouvez recourir gratuitement au médiateur de la consommation : <span class="todo">[nom et coordonnées du médiateur à compléter]</span>.</p>
  </div>
</section>`;

const notFound = {
  path: '/404.html', lang: 'fr', noindex: true,
  title: 'Page introuvable – Beris Elec',
  description: 'Cette page n\'existe pas ou a été déplacée.',
};
notFound.body = `
<section class="section center">
  <div class="container narrow">
    <span class="eyebrow"><span class="dot" aria-hidden="true"></span>Erreur 404</span>
    <h1>Court-circuit : cette page n'existe pas</h1>
    <p class="lead">Elle a peut-être été déplacée. Voici de quoi rétablir le courant :</p>
    <div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="/">Retour à l'accueil</a>${btnCall('fr')}</div>
  </div>
</section>`;

export const pagesFr = [home, neuf, reno, depannage, tarifs, zones, ...villePages, guidesIndex, ...guides, about, devis, merci, legal, notFound];
