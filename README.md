# Site internet Beris Elec — beriselec.fr

Site statique ultra-rapide (aucun framework, aucune dépendance) pour Beris Elec, électricien à Créteil (94).
Design minimal façon Apple : blanc, gris clair, un seul bleu (#0071e3).

## Structure

```
src/
  lib.mjs          → coordonnées de l'entreprise (source unique), gabarit, composants, schema.org
  pages-fr.mjs     → contenu des pages françaises
  pages-en.mjs     → contenu des pages anglaises
  icons.mjs        → icônes et illustrations SVG
  build.mjs        → générateur : pages, sitemap.xml, robots.txt, llms.txt, favicon
  assets/          → CSS, JS (menu mobile), polices auto-hébergées, images
  static/          → fichiers copiés à la racine (icônes PNG)
scripts/
  make-images.cjs  → régénère l'image de partage et les icônes (Playwright)
  preview.cjs      → crée un aperçu autonome d'une page
dist/              → site généré, prêt à publier
```

## Commandes

```bash
node src/build.mjs                  # génère le site dans dist/
cd dist && python3 -m http.server   # aperçu local sur http://localhost:8000
```

## Mise en ligne (Netlify, gratuit)

1. Créer un compte sur netlify.com, puis « Add new site » → importer ce dépôt (ou glisser le dossier `dist/`).
2. Netlify lit `netlify.toml` : build `node src/build.mjs`, dossier `dist`.
3. Les formulaires de devis fonctionnent automatiquement (Netlify Forms). Dans *Forms → Notifications*, ajouter l'e-mail qui doit recevoir les demandes.
4. *Domain management* → ajouter `beriselec.fr` et suivre les instructions DNS de votre registrar.
5. Déclarer le site dans **Google Search Console** et **Bing Webmaster Tools**, puis soumettre `https://beriselec.fr/sitemap.xml`.

## SEO / GEO intégrés

- Une page par service, par ville (6) et 2 guides (liés en pied de page), avec un contenu unique pour chaque ville.
- Guide NF C 15-100 : le bouton « Télécharger le PDF » pointe directement vers le guide gratuit de Legrand (`LEGRAND_PDF` dans `src/lib.mjs`).
- Données structurées JSON-LD sur chaque page : `Electrician` (LocalBusiness), `Service`, `BreadcrumbList`, `FAQPage`, `Article`.
- Encadrés « En bref » : réponses courtes, chiffrées et datées, que les IA (ChatGPT, Perplexity, Google AI Overviews) peuvent citer.
- `llms.txt` (résumé factuel pour les IA) ; `robots.txt` ouvert aux robots de recherche et d'IA.
- Version anglaise reliée par `hreflang` ; sitemap avec alternatives de langue.
- Coordonnées identiques partout (nom, ville, téléphone), toutes définies dans `src/lib.mjs`.

## À compléter avant la mise en ligne

Rechercher `[à compléter]` dans `src/pages-fr.mjs` (page mentions légales) :
- forme juridique, nom du dirigeant, adresse, SIRET, TVA ;
- **assurance décennale** (assureur, n° de contrat) — obligatoire pour un électricien ;
- médiateur de la consommation (obligatoire pour les clients particuliers).

Après création de la fiche **Google Business Profile**, ajouter son lien dans `sameAs` (`src/lib.mjs`).

## Vos photos

Déposez vos photos (JPG, idéalement 1600 px de large ou plus) dans `src/assets/photos/` en gardant **exactement ces noms**, puis lancez `npm run build` :

| Fichier | Où elle apparaît | Sujet conseillé |
|---|---|---|
| `hero.jpg` (paysage, 2:1) | Accueil, en grand sous le titre | Vous au travail devant un tableau |
| `installation-neuve.jpg` | Page et carte « Installation neuve » | Chantier neuf, gaines, boîtiers |
| `renovation.jpg` | Page et carte « Rénovation » | Logement en rénovation |
| `depannage.jpg` | Page « Dépannage » | Intervention, appareil de mesure |
| `intervention.jpg` | Pages villes et zones | Votre véhicule ou vos outils |
| `portrait.jpg` | Page « À propos » | Votre portrait en tenue |

Le script `scripts/optimize-photos.mjs` crée automatiquement les versions WebP légères en 3 tailles.
