# SEAN — Boutique vitrine

## Présentation

Prototype Astro statique premium pour SEAN : catalogue, fiche produit, panier persistant, multilangue FR/EN, devise XOF/USD/EUR, thème sombre, commande WhatsApp et scènes Three.js liées au défilement. L’identité visuelle associe bordeaux, or jaune et ivoire à une interface spatiale et immersive.

Les données actuelles sont des démonstrations fictives. Elles ne doivent pas être utilisées comme informations commerciales ou réglementaires.

## Direction visuelle

SEAN adopte une direction d’atelier-orbite : typographie éditoriale, bordeaux profond, ivoire et or jaune, détails ludiques et surfaces flottantes. La page d’accueil met en scène un flacon Three.js interactif, cadré pour rester intégralement visible selon la taille de l’écran. La scène 3D liée au défilement fonctionne aussi sur smartphone avec un rendu allégé; des animations CSS prennent le relais si WebGL ou GSAP ne sont pas disponibles. Les animations respectent la préférence système de réduction du mouvement. L’application utilise un thème sombre unique.

## Installation

```bash
npm install
npm run dev
```

## Compilation

```bash
npm run build
npm run preview
```

Le dossier `dist/` peut être déployé sur un hébergement statique. Les contrôles et les cartes ont des formes arrondies, des retours tactiles et une attraction magnétique réservée aux pointeurs précis; les transitions entre pages et les animations 3D se désactivent ou s'allègent selon les capacités du navigateur et les préférences de mouvement.

Le fichier `public/_headers` définit les en-têtes de sécurité pour les plateformes compatibles, notamment Cloudflare Pages. La CSP n’autorise pas les styles en ligne; ajouter des services ou domaines externes nécessite une révision ciblée de la politique. Le flacon 3D d’accueil utilise un rendu réduit sur mobile; la scène liée au défilement reste statique sur petit écran et toutes les scènes WebGL s’effacent lorsque `prefers-reduced-motion` est actif.

## Fichiers à personnaliser

- `src/data/products.ts` : catalogue et informations produit.
- `src/data/site-config.ts` : numéro WhatsApp, taux de change, réseaux sociaux et paramètres.
- `src/styles/atelier-orbite.css` : direction bordeaux/jaune/ivoire, thème sombre et surfaces immersives.
- `public/` : assets locaux et documents légaux éventuels.

## Avant production

Remplacer toutes les données de démonstration :

- numéro WhatsApp réel ;
- prix, produits, disponibilités, formats et photos ;
- noms, descriptions et informations officielles ;
- taux de change vérifiés et date/source ;
- liens sociaux ;
- identité juridique, livraison, retours, mentions légales et confidentialité ;
- domaine, HTTPS et en-têtes de sécurité.
