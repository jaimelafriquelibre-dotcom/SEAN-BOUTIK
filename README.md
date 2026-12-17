# SEAN — Boutique vitrine

## Présentation

Prototype Astro statique premium pour SEAN : catalogue, fiche produit, panier persistant, multilangue FR/EN, devise XOF/USD/EUR, thème clair/sombre et préparation de commande via WhatsApp.

Les données actuelles sont des démonstrations fictives. Elles ne doivent pas être utilisées comme informations commerciales ou réglementaires.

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

Le dossier `dist/` peut être déployé sur un hébergement statique.

Le fichier `public/_headers` fournit une base d’en-têtes pour les plateformes compatibles, notamment Netlify et Cloudflare Pages. Les exceptions CSP devront être révisées si de nouveaux domaines ou services analytics sont ajoutés.

## Fichiers à personnaliser

- `src/data/products.ts` : catalogue et informations produit.
- `src/data/site-config.ts` : numéro WhatsApp, taux de change, réseaux sociaux et paramètres.
- `src/styles/global.css` : identité visuelle.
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
