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

Le dossier `dist/` peut être déployé sur un hébergement statique. Les contrôles et les cartes ont des formes arrondies, des retours tactiles et une attraction magnétique réservée aux pointeurs précis; les transitions entre pages et les animations 3D s’adaptent aux capacités du navigateur, avec un repli CSS si WebGL échoue ou perd son contexte.

L’application est installable comme PWA et met en cache une page hors ligne et les ressources visitées. Le fichier `public/_headers` définit les en-têtes de sécurité pour Cloudflare Pages; la CSP n’autorise pas les styles en ligne. Les scènes WebGL s’effacent et le mouvement se réduit lorsque `prefers-reduced-motion` est actif.

## Application installable (PWA)

Le manifeste et le service worker rendent SEAN installable et fournissent une page hors ligne ainsi qu’un cache réseau pour les pages et ressources visitées. Le bouton d’installation apparaît lorsque le navigateur propose son invite native; sur iPhone/iPad, utiliser **Partager → Sur l’écran d’accueil**. L’installation et le service worker nécessitent HTTPS (ou `localhost` en développement).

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
