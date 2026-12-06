import { ico, sm, photo, artNew, artReno, artUrgent, artMap } from './icons.mjs';
import {
  site, telHref, waHref, btnCall, btnWa, btnQuote, tile, card, checks,
  priceTable, faqBlock, answerBox, ctaBand, zonesPills, serviceNode, LEGRAND_PDF,
} from './lib.mjs';

const M = site.updatedLabel.fr;
const legrandLink = (label = 'Télécharger le PDF') =>
  `<a class="btn btn-light" href="${LEGRAND_PDF}" target="_blank" rel="noopener">${sm.doc}<span>${label}</span></a>`;

// ==================================================================
// ACCUEIL — court, aéré
// ==================================================================
const home = {
  path: '/', alt: '/en/', lang: 'fr',
  title: 'Électricien à Créteil (94) et en Île-de-France | Beris Elec',
  description: 'Électricien à Créteil (94) : installation électrique neuve, rénovation, mise aux normes et dépannage en Île-de-France. Devis gratuit au 07 66 88 28 56.',
  faq: [
    ['Où intervient Beris Elec ?', 'Beris Elec est basé à Créteil (Val-de-Marne, 94) et intervient dans toute l\'Île-de-France, en priorité dans le Val-de-Marne et à Paris.'],
    ['Le devis est-il gratuit ?', 'Oui. Le devis est gratuit, écrit et détaillé poste par poste, sans engagement.'],
    ['Intervenez-vous en urgence ?', 'Oui, pour les pannes électriques en Île-de-France. Appelez le 07 66 88 28 56 : le prix est annoncé avant toute intervention.'],
  ],
};
home.body = `
<section class="p-hero">
  ${photo('hero.jpg', 'Électricien travaillant sur un tableau électrique', { eager: true, sizes: '100vw' })}
  <div class="container wrap">
    <span class="label">Électricien · Île-de-France</span>
    <h1>Électricien.<br>Installation électrique.</h1>
    <p class="lead">Installation neuve, rénovation et dépannage, réalisés dans les règles de l'art par un artisan dédié.</p>
    <div class="btn-row">${btnQuote('fr', 'btn-white')}${btnCall('fr', 'btn-ghost')}</div>
    <div class="p-strip">
      <div><strong>Devis gratuit</strong><span>Détaillé, sans engagement</span></div>
      <div><strong>NF C 15-100</strong><span>Norme en vigueur</span></div>
      <div><strong>Urgences 7j/7</strong><span>En Île-de-France</span></div>
      <div><strong>Français · English</strong><span>Service bilingue</span></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container wrap">
    <div class="p-head"><div><span class="label">Expertises</span><h2>Trois métiers. Un seul interlocuteur.</h2></div><p>Du premier rendez-vous à la mise en service, c'est le même artisan qui conseille, chiffre et réalise.</p></div>
    <div class="p-cards">
      <a class="p-card" href="/installation-electrique-neuf/">${artNew}<div class="b"><span class="n">01</span><h3>Installation neuve</h3><p>Maison, appartement, extension.</p></div></a>
      <a class="p-card" href="/renovation-electrique/">${artReno}<div class="b"><span class="n">02</span><h3>Rénovation</h3><p>Tableau, câblage, mise aux normes.</p></div></a>
      <a class="p-card" href="/depannage-electricien-urgence/">${artUrgent}<div class="b"><span class="n">03</span><h3>Dépannage</h3><p>Prix annoncé avant de venir.</p></div></a>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container wrap">
    <div class="p-head"><div><span class="label">Méthode</span><h2>Un travail précis, étape par étape.</h2></div><p>Une méthode claire pour un chantier sans surprise.</p></div>
    <ol class="p-steps">
      <li><strong>Échange</strong><span>Appel, WhatsApp ou formulaire, avec une photo.</span></li>
      <li><strong>Visite</strong><span>Diagnostic sur place de votre installation.</span></li>
      <li><strong>Devis</strong><span>Gratuit, détaillé poste par poste.</span></li>
      <li><strong>Réalisation</strong><span>Chantier propre, installation testée.</span></li>
    </ol>
  </div>
</section>

<section style="padding-bottom:var(--section)">
  <div class="container wrap"><div class="p-dark">
    <div><span class="label">Norme électrique</span><h2>Le guide NF C 15-100, gratuit.</h2><p>Toutes les règles de la norme, pièce par pièce, dans le guide Legrand.</p>
      <div class="btn-row" style="margin-top:28px"><a class="btn btn-white" href="${LEGRAND_PDF}" target="_blank" rel="noopener">${sm.doc}<span>Télécharger le PDF</span></a><a class="more" style="color:#2997ff" href="/guides/norme-nf-c-15-100/">Le résumé Beris Elec</a></div></div>
    <div class="p-doc" aria-hidden="true"><span>PDF · Legrand</span><strong>Guide de la norme NF C 15-100</strong><span>Prises, tableau, salle de bain, éclairage…</span></div>
  </div></div>
</section>

${ctaBand('fr')}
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
    ['Faut-il une attestation Consuel pour une installation neuve ?', 'Oui. Toute installation électrique neuve doit obtenir une attestation de conformité visée par le Consuel avant la mise en service du compteur. Beris Elec prépare l\'installation et le dossier pour ce contrôle.'],
    ['Quelle norme s\'applique à une installation neuve ?', 'La norme NF C 15-100 dans sa version révisée publiée en août 2024, d\'application obligatoire depuis septembre 2025. Elle impose notamment un nombre minimum de prises par pièce, des protections différentielles 30 mA et, dans de nombreux cas, un parafoudre.'],
    ['Combien de temps durent les travaux ?', 'Pour une maison de 100 m², comptez généralement 1 à 3 semaines de travaux électriques, en coordination avec les autres corps de métier. Le planning est fixé dans le devis.'],
  ],
  schema: [],
};
neuf.schema.push(serviceNode(neuf, { name: 'Installation électrique neuve', description: neuf.description, areas: ['Île-de-France', 'Paris', 'Val-de-Marne', 'Créteil'] }));
neuf.body = `
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <span class="kicker">Installation neuve</span>
      <h1>Installation électrique neuve.</h1>
      <p class="lead">Construction, extension, combles ou sous-sol : une installation complète, conforme à la norme NF C 15-100 et prête pour le Consuel.</p>
      <div class="btn-row">${btnQuote('fr')}${btnCall('fr', 'btn-light')}</div>
    </div>
    <div class="art">${artNew}</div>
  </div>
</section>
<section class="section-tight">
  <div class="container split">
    <div class="prose">
      ${answerBox('En bref', 'Beris Elec réalise tout le lot électricité de votre construction ou extension : tableau, câblage, prises, éclairage, chauffage, VMC, réseau et préparation du <strong>Consuel</strong>, dans le respect de la norme <strong>NF C 15-100</strong>. Devis gratuit.')}
      <h2>Ce que comprend votre installation</h2>
      ${checks([
        '<strong>Plan électrique</strong> pièce par pièce, adapté à votre façon de vivre.',
        '<strong>Tableau électrique</strong> avec différentiels 30 mA, disjoncteurs, parafoudre et gaine technique logement.',
        '<strong>Prises, interrupteurs, éclairage</strong> et circuits spécialisés (four, plaques, lave-linge).',
        '<strong>Réseau</strong> : prises RJ45 et coffret de communication.',
        '<strong>Mise à la terre</strong>, essais et accompagnement jusqu\'au visa Consuel.',
      ])}
      <h2 id="equipements">À prévoir dès maintenant</h2>
      <p>Ajouter un circuit plus tard coûte toujours plus cher que de le prévoir au départ.</p>
      <div class="grid grid-2" style="margin:24px 0">
        ${card('bulb', 'Éclairage LED', '<p>Spots encastrés, rubans LED, extérieur, détecteurs.</p>')}
        ${card('heat', 'Chauffage et VMC', '<p>Radiateurs à inertie, sèche-serviettes, ventilation.</p>')}
        ${card('plug', 'Prises bien placées', '<p>Plan de travail, bureau, tête de lit, terrasse.</p>')}
        ${card('car', 'Recharge véhicule', '<p>Gaine et réserve au tableau pour une future borne.</p>')}
      </div>
    </div>
    <aside class="aside">
      <div class="card">
        <h3>Votre projet</h3>
        <p class="muted">Décrivez-le en 2 minutes, joignez vos plans : je vous rappelle.</p>
        <div class="btn-row">${btnQuote('fr', 'btn-primary', 'Demander un devis')}${btnWa('fr')}</div>
      </div>
    </aside>
  </div>
</section>
${ctaBand('fr', { title: 'Vous construisez ? Parlons-en.' })}
${faqBlock('fr', neuf.faq)}
`;

// ==================================================================
// RÉNOVATION
// ==================================================================
const reno = {
  path: '/renovation-electrique/', alt: '/en/electrical-rewiring/', lang: 'fr',
  title: 'Rénovation électrique en Île-de-France | Beris Elec',
  description: 'Refaire l\'électricité d\'un appartement ou d\'une maison à Créteil, Paris et en Île-de-France : tableau, mise aux normes, mise en sécurité. Devis gratuit.',
  crumbs: [['Accueil', '/'], ['Rénovation électrique', '/renovation-electrique/']],
  faq: [
    ['Quand faut-il refaire l\'électricité d\'un logement ?', 'Si votre logement a plus de 30 ans sans travaux, des fusibles, des prises sans terre, des fils gainés de tissu, ou si le disjoncteur saute souvent. Pour vendre ou louer, un diagnostic électrique est obligatoire si l\'installation a plus de 15 ans.'],
    ['Peut-on rester dans le logement pendant les travaux ?', 'Souvent oui : le chantier avance pièce par pièce et le courant est rétabli chaque soir dans les pièces de vie lorsque c\'est possible.'],
    ['Quelle TVA pour une rénovation électrique ?', 'Pour un logement achevé depuis plus de 2 ans, la TVA est de 10 % sur la main-d\'œuvre et le matériel fourni par l\'électricien.'],
  ],
  schema: [],
};
reno.schema.push(serviceNode(reno, { name: 'Rénovation électrique', description: reno.description, areas: ['Île-de-France', 'Paris', 'Val-de-Marne', 'Créteil'] }));
reno.body = `
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <span class="kicker">Rénovation</span>
      <h1>Rénovation électrique.</h1>
      <p class="lead">Fusibles, prises sans terre, tableau qui disjoncte : votre installation remise à neuf et en sécurité, en appartement comme en maison.</p>
      <div class="btn-row">${btnQuote('fr')}${btnCall('fr', 'btn-light')}</div>
    </div>
    <div class="art">${artReno}</div>
  </div>
</section>
<section class="section-tight">
  <div class="container split">
    <div class="prose">
      ${answerBox('En bref', 'Beris Elec prend en charge toute la rénovation : diagnostic, dépose de l\'ancien réseau, <strong>tableau neuf</strong>, câblage, prises avec terre et mise en conformité <strong>NF C 15-100</strong>. Ou une simple mise en sécurité si c\'est suffisant.')}
      <h2>Les signes qu'il faut rénover</h2>
      ${checks([
        'Tableau à <strong>fusibles</strong>, sans interrupteur différentiel 30 mA.',
        'Prises <strong>sans terre</strong>, qui chauffent ou noircissent.',
        'Fils gainés de <strong>tissu</strong>, baguettes en bois.',
        'Le <strong>disjoncteur saute</strong> souvent.',
        'Logement de <strong>plus de 30 ans</strong> jamais rénové.',
      ])}
      <h2 id="tableau">Remplacement du tableau électrique</h2>
      <p>Le tableau est le cœur de la sécurité du logement. Un tableau moderne, avec différentiels 30 mA, disjoncteurs, parafoudre et repérage clair, est souvent la première étape.</p>
      <h2 id="mise-aux-normes">Mise aux normes et mise en sécurité</h2>
      <p>Tout refaire n'est pas toujours nécessaire. Une <strong>mise en sécurité</strong> corrige les points dangereux : terre, protection différentielle, salle de bain, prises abîmées. Idéal avant une location ou après un diagnostic défavorable.</p>
    </div>
    <aside class="aside">
      <div class="card">
        <h3>Une photo suffit</h3>
        <p class="muted">Envoyez une photo de votre tableau pour un premier avis.</p>
        <div class="btn-row">${btnWa('fr')}${btnQuote('fr', 'btn-primary', 'Devis gratuit')}</div>
      </div>
    </aside>
  </div>
</section>
${ctaBand('fr', { title: 'Votre installation a plus de 30 ans ?' })}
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
    ['Que faire en attendant l\'électricien ?', 'Coupez le disjoncteur général si vous sentez une odeur de brûlé, voyez de la fumée ou des étincelles. Ne touchez pas un appareil endommagé et appelez le 18 ou le 112 en cas d\'incendie.'],
    ['Plus de courant du tout : est-ce une panne Enedis ?', 'Si vos voisins sont aussi privés de courant, c\'est probablement une panne du réseau : consultez l\'application ou le numéro dépannage d\'Enedis. Si seul votre logement est touché, appelez un électricien.'],
    ['Le prix est-il annoncé avant ?', 'Oui. Le prix est annoncé au téléphone avant l\'intervention, et un devis écrit est remis au-delà de 150 € TTC, comme le prévoit la réglementation.'],
  ],
  schema: [],
};
depannage.schema.push(serviceNode(depannage, { name: 'Dépannage électrique', type: 'Dépannage électrique d\'urgence', description: depannage.description, areas: ['Île-de-France', 'Paris', 'Val-de-Marne', 'Créteil'] }));
depannage.body = `
<section class="page-hero">
  <div class="container page-hero-grid">
    <div>
      <span class="kicker">Dépannage</span>
      <h1>Dépannage électrique.</h1>
      <p class="lead">Plus de courant, disjoncteur qui saute, odeur de brûlé ? Appelez directement l'électricien. Le prix est annoncé avant de venir.</p>
      <div class="btn-row">${btnCall('fr', 'btn-primary')}${btnWa('fr')}</div>
    </div>
    <div class="art">${artUrgent}</div>
  </div>
</section>
<section class="section-tight">
  <div class="container narrow prose">
    ${answerBox('Urgence', `Odeur de brûlé, fumée ou étincelles : <strong>coupez le disjoncteur général</strong> et appelez le <a href="${telHref}"><strong>${site.phone}</strong></a>. En cas d'incendie, appelez d'abord le <strong>18</strong> ou le <strong>112</strong>.`)}
    <h2>Les pannes les plus fréquentes</h2>
    <div class="grid grid-2" style="margin:24px 0">
      ${card('boltCoral', 'Disjoncteur qui saute', '<p>Surcharge, court-circuit, défaut d\'isolement : on trouve et on répare.</p>')}
      ${card('panel', 'Panne partielle', '<p>Une pièce ou des prises sans courant : recherche méthodique.</p>')}
      ${card('plug', 'Prise abîmée', '<p>Prise qui chauffe ou noircie : remplacement sécurisé.</p>')}
      ${card('heat', 'Appareil en panne', '<p>Chauffe-eau, radiateur, plaques : vérification de l\'alimentation.</p>')}
    </div>
    <h2>Mes engagements</h2>
    ${checks([
      'Prix annoncé <strong>au téléphone</strong>, avant de venir.',
      '<strong>Pas de remplacement inutile</strong> : on répare ce qui doit l\'être.',
      'Facture détaillée à la fin de l\'intervention.',
    ])}
    <p>Avant d'appeler : <a href="/guides/disjoncteur-qui-saute/">disjoncteur qui saute, que faire ?</a></p>
  </div>
</section>
${faqBlock('fr', depannage.faq)}
`;

// ==================================================================
// PAGES VILLES (contenu unique par ville)
// ==================================================================
const villes = [
  { slug: 'creteil', name: 'Créteil', cp: '94000', dept: 'Val-de-Marne (94)',
    intro: 'Beris Elec est installé à Créteil : c\'est ici que je suis le plus réactif, du Mont-Mesly à Créteil Village.',
    logement: 'Une grande partie des immeubles cristoliens date des années 1960 à 1980. Beaucoup d\'appartements ont encore leur tableau d\'origine, parfois sans différentiel 30 mA, et des prises sans terre. Remplacer le tableau et mettre l\'installation en sécurité est souvent la priorité.',
    quartiers: ['Créteil Village', 'Mont-Mesly', 'Le Palais', 'L\'Échat', 'La Pointe du Lac', 'Les Bords de Marne', 'Les Buttes', 'La Habette'] },
  { slug: 'paris', name: 'Paris', cp: '75', dept: 'Paris (75)',
    intro: 'J\'interviens dans tous les arrondissements, en particulier dans l\'Est et le Sud parisien, faciles d\'accès depuis Créteil.',
    logement: 'Les immeubles haussmanniens et anciens concentrent les installations les plus vétustes : fils en tissu, tableaux à fusibles, salles de bain mal protégées. La rénovation y demande du soin pour respecter moulures, parquets et règles de copropriété.',
    quartiers: ['Paris 11e', 'Paris 12e', 'Paris 13e', 'Paris 14e', 'Paris 15e', 'Paris 19e', 'Paris 20e', 'Tous arrondissements'] },
  { slug: 'saint-maur-des-fosses', name: 'Saint-Maur-des-Fossés', cp: '94100 / 94210', dept: 'Val-de-Marne (94)',
    intro: 'Voisine de Créteil, Saint-Maur fait partie de mes zones prioritaires, de La Varenne au Parc Saint-Maur.',
    logement: 'Saint-Maur compte de nombreuses maisons, dont des pavillons en meulière du début du XXe siècle, qui ont connu des ajouts électriques successifs : plusieurs tableaux, circuits mélangés, pas de terre à l\'étage. Une rénovation remet tout au propre.',
    quartiers: ['La Varenne-Saint-Hilaire', 'Le Parc Saint-Maur', 'Adamville', 'Champignol', 'La Pie', 'Le Vieux Saint-Maur'] },
  { slug: 'vitry-sur-seine', name: 'Vitry-sur-Seine', cp: '94400', dept: 'Val-de-Marne (94)',
    intro: 'À quelques kilomètres de Créteil, j\'interviens à Vitry pour les dépannages, rénovations et installations neuves.',
    logement: 'Vitry mêle résidences des années 1960-1970, pavillons et constructions récentes. Les besoins les plus courants : remplacement du tableau, prises en cuisine et séjour, mise en sécurité de la salle de bain.',
    quartiers: ['Centre-ville', 'Port-à-l\'Anglais', 'Les Ardoines', 'Plateau', 'Coteau-Malassis', 'Moulin-Vert'] },
  { slug: 'maisons-alfort', name: 'Maisons-Alfort', cp: '94700', dept: 'Val-de-Marne (94)',
    intro: 'Commune voisine de Créteil, Maisons-Alfort est l\'un de mes secteurs les plus proches.',
    logement: 'Immeubles anciens près de Paris, résidences des années 1970 et quartiers pavillonnaires : on y remplace souvent des tableaux vieillissants et on rénove des appartements achetés dans l\'ancien avant d\'emménager.',
    quartiers: ['Charentonneau', 'Alfort', 'Le Vert de Maisons', 'Les Juilliottes', 'Centre', 'Les Planètes'] },
  { slug: 'champigny-sur-marne', name: 'Champigny-sur-Marne', cp: '94500', dept: 'Val-de-Marne (94)',
    intro: 'De Cœuilly aux bords de Marne, j\'interviens à Champigny en maison comme en appartement.',
    logement: 'Ville très pavillonnaire : beaucoup de maisons ont été agrandies (véranda, combles, garage) sans que l\'électricité suive. Tableau saturé, rallonges, circuits non protégés : je propose une remise à niveau ou une rénovation complète.',
    quartiers: ['Cœuilly', 'Le Plant', 'Les Mordacs', 'Bois-l\'Abbé', 'Centre-ville', 'Les Boullereaux'] },
];

const villePages = villes.map((v) => {
  const p = {
    path: `/electricien-${v.slug}/`, lang: 'fr',
    title: `Électricien à ${v.name} (${v.cp.split(' ')[0]}) | Beris Elec`,
    description: `Électricien à ${v.name} : installation électrique, rénovation, tableau électrique et dépannage. Basé à Créteil, devis gratuit au ${site.phone}.`,
    crumbs: [['Accueil', '/'], ['Zones d\'intervention', '/zones-intervention/'], [`Électricien ${v.name}`, `/electricien-${v.slug}/`]],
    faq: [
      [`Intervenez-vous rapidement à ${v.name} ?`, `Oui. Appelez le ${site.phone} ou écrivez sur WhatsApp pour connaître les prochaines disponibilités à ${v.name}.`],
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
      <h1>Électricien à ${v.name}.</h1>
      <p class="lead">${v.intro}</p>
      <div class="btn-row">${btnCall('fr', 'btn-primary')}${btnWa('fr')}</div>
    </div>
    <div class="art">${artMap}</div>
  </div>
</section>
<section class="section-tight">
  <div class="container narrow prose">
    ${answerBox('En bref', `Beris Elec, électricien indépendant basé à Créteil, intervient à <strong>${v.name} (${v.cp})</strong> pour l'installation électrique, la rénovation, le tableau électrique, la mise aux normes NF C 15-100 et le dépannage. Devis gratuit au <a href="${telHref}">${site.phone}</a>.`)}
    <h2>L'électricité à ${v.name}</h2>
    <p>${v.logement}</p>
    <div class="grid" style="margin:28px 0">
      ${tile('/installation-electrique-neuf/', 'house', `Installation électrique à ${v.name}`, 'Construction, extension, combles.')}
      ${tile('/renovation-electrique/', 'reno', `Rénovation électrique à ${v.name}`, 'Tableau, câblage, mise aux normes.')}
      ${tile('/depannage-electricien-urgence/', 'boltCoral', `Dépannage à ${v.name}`, 'Prix annoncé avant de venir.')}
    </div>
    <h2>Quartiers</h2>
    <ul class="pills">${v.quartiers.map((q) => `<li><span>${q}</span></li>`).join('')}</ul>
  </div>
</section>
${ctaBand('fr', { title: `Un projet à ${v.name} ?` })}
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
<section class="page-hero center">
  <div class="container narrow">
    <span class="kicker">Zones d'intervention</span>
    <h1>De Créteil à toute l'Île-de-France.</h1>
    <p class="lead">Val-de-Marne et Paris en priorité, le reste de la région sur rendez-vous.</p>
  </div>
</section>
<section class="section-tight">
  <div class="container">
    <div class="grid grid-3">
      ${villes.map((v) => tile(`/electricien-${v.slug}/`, 'pin', `Électricien ${v.name}`, `${v.dept}`)).join('\n      ')}
    </div>
  </div>
</section>
<section class="section">
  <div class="container narrow center">
    <h2>Et aussi</h2>
    <p class="lead" style="margin-bottom:28px">Seine-Saint-Denis (93), Hauts-de-Seine (92), Essonne (91), Seine-et-Marne (77), Yvelines (78), Val-d'Oise (95).</p>
    ${zonesPills()}
  </div>
</section>
${ctaBand('fr')}
`;

// ==================================================================
// GUIDES (accessibles depuis le pied de page)
// ==================================================================
const guideNorme = {
  path: '/guides/norme-nf-c-15-100/', lang: 'fr', type: 'article', published: '2026-12-05',
  h1: 'Norme NF C 15-100 : l\'essentiel.',
  title: 'Norme NF C 15-100 en 2026 : règles essentielles et guide PDF',
  description: 'NF C 15-100 : version 2024 obligatoire depuis 2025, prises par pièce, salle de bain, tableau, parafoudre. Résumé clair et guide PDF gratuit à télécharger.',
  crumbs: [['Accueil', '/'], ['Guides', '/guides/'], ['Norme NF C 15-100', '/guides/norme-nf-c-15-100/']],
  faq: [
    ['La norme NF C 15-100 est-elle obligatoire dans un logement ancien ?', 'Elle s\'applique aux installations neuves et aux parties rénovées. Un logement ancien n\'a pas à être entièrement mis aux normes, mais il doit être sûr ; pour vendre ou louer, un diagnostic électrique est obligatoire si l\'installation a plus de 15 ans.'],
    ['Où télécharger un guide de la norme NF C 15-100 en PDF ?', 'Legrand propose gratuitement un guide PDF complet qui explique toutes les règles de la norme pour le logement : il est disponible en téléchargement sur cette page.'],
    ['Combien de prises faut-il dans une chambre ?', 'Au minimum 3 prises de courant, en plus d\'un point d\'éclairage et d\'une prise de communication.'],
  ],
};
guideNorme.body = `
<article class="section-tight">
  <div class="container narrow prose">
    <span class="kicker">Guide · Réglementation</span>
    <h1>${guideNorme.h1}</h1>
    <p class="meta">Par Beris Elec, électricien à Créteil · ${M}</p>
    ${answerBox('Réponse courte', 'La <strong>NF C 15-100</strong> fixe les règles des installations électriques dans les logements. Sa version révisée, publiée en <strong>août 2024</strong>, est obligatoire depuis <strong>septembre 2025</strong> pour les installations neuves et rénovées.')}
    <div class="card" style="margin:0 0 36px;text-align:center">
      <h3>Le guide complet, gratuit</h3>
      <p class="muted">Le guide NF C 15-100 de Legrand détaille toutes les règles pour le logement, pièce par pièce.</p>
      <div class="btn-row" style="justify-content:center">${legrandLink()}</div>
    </div>
    <h2>Les règles par pièce</h2>
    ${priceTable(null, ['Pièce', 'Minimum', 'À savoir'], [
      ['Séjour', '5 prises', '1 par tranche de 4 m², + prise de communication.'],
      ['Chambre', '3 prises', 'Dont une près de la prise de communication.'],
      ['Cuisine', '6 prises', 'Dont 4 au-dessus du plan de travail, + circuits spécialisés.'],
      ['Salle de bain', '1 prise', 'Hors volumes 0, 1 et 2 ; liaison équipotentielle.'],
      ['Entrée, couloir', '1 prise', 'Pour l\'entretien.'],
    ], 'Résumé simplifié. Seul le texte officiel de la norme fait foi.')}
    <h2>Le tableau électrique</h2>
    ${checks([
      '<strong>Différentiels 30 mA</strong> sur tous les circuits (type A pour plaques et lave-linge).',
      '<strong>Disjoncteurs</strong> calibrés selon la section des câbles.',
      '<strong>Réserve de place</strong> pour les extensions.',
      '<strong>Gaine technique logement</strong> avec le coffret de communication.',
    ])}
    <h2>Nouveautés de la révision 2024</h2>
    ${checks([
      '<strong>Parafoudre</strong> obligatoire dans de nombreux cas.',
      '<strong>Détecteurs d\'arc</strong> recommandés sur certains circuits de prises.',
      'Une partie <strong>efficacité énergétique</strong>.',
      'Une partie <strong>bornes de recharge</strong> de véhicules électriques.',
    ])}
  </div>
</article>
${faqBlock('fr', guideNorme.faq)}
${ctaBand('fr', { title: 'Une mise aux normes ?' })}
`;

const guideDisj = {
  path: '/guides/disjoncteur-qui-saute/', lang: 'fr', type: 'article', published: '2026-12-05',
  h1: 'Disjoncteur qui saute : que faire ?',
  title: 'Disjoncteur qui saute : 5 causes et que faire ? | Beris Elec',
  description: 'Votre disjoncteur saute ? Surcharge, court-circuit, défaut d\'isolement, humidité : la méthode simple pour trouver la cause, et quand appeler un électricien.',
  crumbs: [['Accueil', '/'], ['Guides', '/guides/'], ['Disjoncteur qui saute', '/guides/disjoncteur-qui-saute/']],
  faq: [
    ['Pourquoi mon disjoncteur saute-t-il sans raison ?', 'Il y a toujours une raison : souvent un appareil défectueux, de l\'humidité ou une surcharge. Coupez tous les circuits puis remettez-les un par un pour trouver le coupable.'],
    ['Est-ce dangereux si le disjoncteur saute souvent ?', 'Le disjoncteur vous protège, mais un déclenchement répété signale un défaut. Ne le bloquez jamais et ne le remplacez pas par un calibre supérieur : appelez un électricien.'],
  ],
};
guideDisj.body = `
<article class="section-tight">
  <div class="container narrow prose">
    <span class="kicker">Guide · Dépannage</span>
    <h1>${guideDisj.h1}</h1>
    <p class="meta">Par Beris Elec, électricien à Créteil · ${M}</p>
    ${answerBox('Réponse courte', 'Un disjoncteur saute à cause d\'une <strong>surcharge</strong>, d\'un <strong>court-circuit</strong> ou d\'un <strong>défaut d\'isolement</strong>. Débranchez les appareils, coupez tous les disjoncteurs, réarmez le différentiel, puis remettez les circuits <strong>un par un</strong>. Si le problème persiste, appelez un électricien.')}
    <h2>La méthode en 5 étapes</h2>
    <ol>
      <li><strong>Débranchez</strong> les appareils du circuit concerné.</li>
      <li><strong>Abaissez</strong> tous les disjoncteurs sous le différentiel qui a sauté.</li>
      <li><strong>Réarmez</strong> le différentiel.</li>
      <li><strong>Remontez les disjoncteurs un par un</strong> : celui qui fait tout sauter désigne le circuit en défaut.</li>
      <li><strong>Rebranchez les appareils un par un</strong> pour trouver le coupable.</li>
    </ol>
    <h2>Les causes fréquentes</h2>
    ${checks([
      '<strong>Appareil défectueux</strong> : chauffe-eau, lave-linge, four.',
      '<strong>Humidité</strong> : prise extérieure, salle de bain.',
      '<strong>Surcharge</strong> : trop d\'appareils sur un circuit.',
      '<strong>Câble abîmé</strong> : perçage, rongeur.',
      '<strong>Installation vieillissante</strong>.',
    ])}
    <h2>Quand appeler un électricien ?</h2>
    <p>Si le disjoncteur saute <strong>sans appareil branché</strong>, en cas d'<strong>odeur de brûlé</strong> ou de prise qui chauffe, ou si le problème revient. <a href="/depannage-electricien-urgence/">Dépannage Beris Elec</a>, ou appelez le <a href="${telHref}">${site.phone}</a>.</p>
  </div>
</article>
${faqBlock('fr', guideDisj.faq)}
${ctaBand('fr')}
`;

const guidesIndex = {
  path: '/guides/', lang: 'fr',
  title: 'Guides électricité : norme NF C 15-100, pannes | Beris Elec',
  description: 'Guides pratiques d\'un électricien à Créteil : l\'essentiel de la norme NF C 15-100 avec guide PDF gratuit, et que faire quand le disjoncteur saute.',
  crumbs: [['Accueil', '/'], ['Guides', '/guides/']],
};
guidesIndex.body = `
<section class="page-hero center">
  <div class="container narrow">
    <span class="kicker">Guides</span>
    <h1>Des réponses claires.</h1>
    <p class="lead">Les questions qu'on me pose le plus souvent, expliquées simplement.</p>
  </div>
</section>
<section class="section-tight">
  <div class="container narrow grid">
    ${tile(guideNorme.path, 'shield', 'Norme NF C 15-100 : l\'essentiel', 'Règles par pièce, tableau, guide PDF gratuit.')}
    ${tile(guideDisj.path, 'boltCoral', 'Disjoncteur qui saute : que faire ?', 'Les causes et la méthode en 5 étapes.')}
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
<section class="page-hero center">
  <div class="container narrow">
    <span class="kicker">À propos</span>
    <h1>Un électricien passionné.</h1>
    <p class="lead">Beris Elec est une entreprise d'électricité indépendante créée à Créteil. Derrière le nom, un artisan qui travaille seul et qui aime son métier.</p>
  </div>
  <div class="container"><div class="hero-photo" style="margin-top:48px">${photo('portrait.jpg', 'Électricien posant un luminaire', { sizes: '(max-width: 1080px) 100vw, 1000px' })}</div></div>
</section>
<section class="section-tight">
  <div class="container">
    <div class="grid grid-2">
      ${card('person', 'Un seul interlocuteur', '<p>La personne qui vous conseille est celle qui réalise les travaux.</p>')}
      ${card('shield', 'La sécurité avant tout', '<p>Une installation protège votre famille : la norme est toujours respectée.</p>')}
      ${card('doc', 'Transparence', '<p>Devis détaillé, explications claires, pas de mauvaise surprise.</p>')}
      ${card('chat', 'Français et anglais', '<p>J\'accompagne aussi les clients anglophones.</p>')}
    </div>
  </div>
</section>
${ctaBand('fr')}
`;

// ==================================================================
// DEVIS
// ==================================================================
const devis = {
  path: '/devis/', alt: '/en/quote/', lang: 'fr',
  title: 'Devis électricien gratuit, Créteil et Île-de-France | Beris Elec',
  description: 'Devis gratuit d\'électricien : installation, rénovation, tableau, dépannage. Par téléphone au 07 66 88 28 56, WhatsApp ou formulaire en ligne.',
  crumbs: [['Accueil', '/'], ['Devis gratuit', '/devis/']],
};
devis.body = `
<section class="page-hero center">
  <div class="container narrow">
    <h1>Parlons de votre projet.</h1>
    <p class="lead">Appelez, envoyez une photo sur WhatsApp, ou remplissez le formulaire. Je vous recontacte rapidement.</p>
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
            <label><input type="radio" name="travaux" value="Installation neuve" checked><span>Installation neuve</span></label>
            <label><input type="radio" name="travaux" value="Rénovation électrique"><span>Rénovation</span></label>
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
        <div class="field"><label for="f-msg">Votre projet</label><textarea id="f-msg" name="message" placeholder="Ex. : maison de 100 m² en construction, je cherche un électricien pour toute l'installation." required></textarea></div>
        <div class="field"><label for="f-photo">Photo (tableau, pièce, plan) <span class="muted">— facultatif</span></label><input id="f-photo" name="photo" type="file" accept="image/*,.pdf"></div>
        <label class="consent"><input type="checkbox" name="consentement" value="oui" required><span>J'accepte que mes informations soient utilisées pour être recontacté au sujet de ma demande. Voir la <a href="/mentions-legales/#confidentialite">politique de confidentialité</a>.</span></label>
        <div><button class="btn btn-primary" type="submit">Envoyer ma demande</button></div>
      </form>
    </div>
    <aside class="aside">
      <ul class="contact-list">
        <li><a href="${telHref}">${ico.phone}<span>${site.phone}<small>Lun – ven, 8h – 17h · urgences 7j/7</small></span></a></li>
        <li><a href="${waHref('fr')}" rel="noopener" target="_blank">${ico.whatsapp}<span>WhatsApp<small>Envoyez une photo</small></span></a></li>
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
<section class="section center"><div class="container narrow">
  <h1>Merci.</h1>
  <p class="lead">Votre demande est bien partie. Je vous recontacte rapidement. Pour une urgence, appelez directement.</p>
  <div class="btn-row">${btnCall('fr', 'btn-primary')}<a class="more" href="/">Retour à l'accueil</a></div>
</div></section>`;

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
    SIRET : <span class="todo">[à compléter]</span> · TVA : <span class="todo">[à compléter ou « TVA non applicable, art. 293 B du CGI »]</span><br>
    Téléphone : <a href="${telHref}">${site.phone}</a></p>
    <h2>Assurance professionnelle</h2>
    <p>Assurance responsabilité civile décennale : <span class="todo">[assureur, n° de contrat et zone couverte à compléter]</span>.</p>
    <h2>Hébergement</h2>
    <p>Netlify, Inc. — 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis.</p>
    <h2>Propriété intellectuelle</h2>
    <p>Les textes, photos et le logo de ce site sont la propriété de Beris Elec. Le guide NF C 15-100 proposé en téléchargement est un document de Legrand, hébergé sur le site de Legrand.</p>
    <h2 id="confidentialite">Politique de confidentialité</h2>
    <p>Les informations envoyées via le formulaire de devis servent uniquement à répondre à votre demande. Elles ne sont ni vendues ni cédées et sont conservées 3 ans au maximum après le dernier contact. Conformément au RGPD, vous pouvez y accéder, les rectifier ou les supprimer en appelant le ${site.phone}, et saisir la CNIL (cnil.fr).</p>
    <p>Ce site n'utilise <strong>aucun cookie publicitaire ni traceur</strong>.</p>
    <h2>Médiation de la consommation</h2>
    <p>En cas de litige : <span class="todo">[nom et coordonnées du médiateur à compléter]</span>.</p>
  </div>
</section>`;

const notFound = {
  path: '/404.html', lang: 'fr', noindex: true,
  title: 'Page introuvable – Beris Elec',
  description: 'Cette page n\'existe pas ou a été déplacée.',
};
notFound.body = `
<section class="section center"><div class="container narrow">
  <h1>Page introuvable.</h1>
  <p class="lead">Elle a peut-être été déplacée.</p>
  <div class="btn-row"><a class="btn btn-primary" href="/">Retour à l'accueil</a>${btnCall('fr', 'btn-light')}</div>
</div></section>`;

export const pagesFr = [home, neuf, reno, depannage, zones, ...villePages, guidesIndex, guideNorme, guideDisj, about, devis, merci, legal, notFound];
