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

## Mise en ligne (GitHub Pages, gratuit)

1. Chaque modification poussée sur `main` est publiée automatiquement par `.github/workflows/pages.yml` (build `node src/build.mjs`, dossier `dist`).
2. Réglage unique du dépôt : *Settings → Pages → Source : GitHub Actions*, domaine personnalisé `beriselec.fr`, puis *Enforce HTTPS*.
3. DNS chez OVH : enregistrements `A` de `beriselec.fr` vers 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, et `www` en `CNAME` vers `abouissa94000-blip.github.io.`
4. Formulaire de devis : envoyé par FormSubmit (`FORM_ACTION` dans `src/lib.mjs`). La première demande déclenche un e-mail d'activation à confirmer.
5. Google Search Console : propriété « Domaine » validée par TXT chez OVH, sitemap `https://beriselec.fr/sitemap.xml`.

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
