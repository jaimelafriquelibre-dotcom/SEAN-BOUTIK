# 1. PRD — Cahier des charges produit

## 1.1 Objectif
Créer une vitrine e-commerce haut de gamme qui présente les produits SEAN et transforme l'intérêt en conversation commerciale WhatsApp. L'expérience doit inspirer confiance sans formuler de promesses médicales ou commerciales non vérifiées.

## 1.2 Publics
- Visiteurs découvrant la marque.
- Clients recherchant un produit précis.
- Clients mobiles venant d'Instagram, TikTok, Facebook ou recommandations.
- Visiteurs francophones et anglophones.

## 1.3 Parcours
1. Arrivée sur l'accueil : animation d'introduction facultative, avec bouton « Passer ».
2. Découverte de la proposition de valeur et des catégories.
3. Consultation des fiches produits.
4. Ajout au panier et modification des quantités.
5. Sélection de la devise d'affichage.
6. Consultation du récapitulatif : produits, quantités, prix unitaires, sous-total et devise.
7. Bouton « Commander via WhatsApp ».
8. Ouverture de WhatsApp (application ou WhatsApp Web) avec message encodé dans l'URL.
9. Le client envoie lui-même le message et l'équipe SEAN confirme la disponibilité, les frais et les modalités.

## 1.4 Exigences fonctionnelles
- Catalogue chargé depuis un fichier de données local (JSON/TS) pour permettre un déploiement statique.
- Catégories, recherche, tri et filtres simples.
- Fiche produit : galerie, nom, description, ingrédients/composition fournis par le fabricant, mode d'emploi officiel si pertinent, précautions, prix, disponibilité.
- Panier persistant localement (localStorage) avec contrôle des données au chargement.
- Quantité entière positive ; quantité maximale configurable.
- Suppression d'une ligne et vidage du panier.
- Total recalculé à partir des prix XOF de référence.
- Sélecteur de langue FR/EN et devise XOF/USD/EUR.
- Thème clair/sombre avec préférence système et choix mémorisé.
- Boutons WhatsApp visibles dans l'en-tête, les fiches produit, le panier et le pied de page.
- Liens sociaux configurables et ouverts dans un nouvel onglet avec rel noopener noreferrer.
- États vides, chargement, erreur d'image et produit indisponible.
- Aucun faux avis, faux badge « certifié », faux stock ou faux compteur d'urgence.

## 1.5 Exigences non fonctionnelles
- Mobile-first, responsive à partir de 320 px.
- Navigation clavier complète et focus visible.
- Contraste WCAG 2.2 AA visé.
- Images optimisées WebP/AVIF, dimensions explicites, lazy-loading hors hero.
- Core Web Vitals : viser LCP < 2,5 s, INP < 200 ms, CLS < 0,1 sur appareils réalistes.
- Pas de dépendance à une animation pour accéder au contenu.
- SEO technique : titres uniques, descriptions, canonical, sitemap, robots.txt, Open Graph, données structurées prudentes.
- Compatibilité versions récentes de Chrome, Safari, Firefox et Edge.

## 1.6 Pages et sections
- Accueil : hero, proposition de valeur, catégories, produits vedettes, manifeste de marque, réassurance, FAQ courte, CTA.
- Boutique : catalogue, recherche, catégories et filtres.
- Produit : informations et ajout au panier.
- Panier : lignes, quantités, total et commande WhatsApp.
- À propos : histoire, mission, valeurs (contenu à fournir).
- FAQ : commande, livraison, retours, utilisation et contact.
- Contact : WhatsApp, e-mail éventuel, réseaux sociaux.
- Politique de confidentialité, mentions légales, conditions de vente/commande et politique de retour, à adapter à la juridiction applicable.

## 1.7 Critères d'acceptation
- Le panier survit à un rafraîchissement.
- Les quantités et totaux sont exacts.
- Le changement de devise ne modifie pas les prix de référence enregistrés.
- Le message WhatsApp reprend chaque produit, quantité, prix et total dans la langue/devise choisie.
- Un panier vide ne peut pas déclencher une commande.
- Le numéro WhatsApp n'est jamais remplacé par un numéro fictif en production.
- Les liens sociaux sont vérifiés et fonctionnels.
- Les préférences de langue et de thème persistent.
- Le site reste utilisable si les animations sont désactivées.
- Toutes les pages sont utilisables au clavier et sur mobile.
