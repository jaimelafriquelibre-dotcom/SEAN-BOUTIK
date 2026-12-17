# 6. Prompts prêts à copier dans l'outil de Vibe Coding

## Prompt maître — construire le projet
Tu es un développeur senior front-end, architecte logiciel, designer UX/UI et spécialiste accessibilité/performance. Construis SEAN, une boutique vitrine premium de compléments alimentaires et cosmétiques.

Respecte intégralement les documents du dossier : PRD, design system, architecture, sécurité et configuration. Le site est bilingue français/anglais, affiche les prix en XOF/USD/EUR, utilise un thème sombre unique, un catalogue, des fiches produits, un panier local et une redirection WhatsApp avec récapitulatif prérempli.

Contraintes :
1. Le site doit fonctionner sans backend ni paiement intégré.
2. Ne fabrique aucune information commerciale, aucun produit réel, aucune certification, aucun avis client et aucun numéro de téléphone. Utilise des placeholders clairement signalés.
3. Le prix de référence est XOF. Les conversions USD/EUR sont configurables et affichent leur date/source.
4. Le client doit envoyer lui-même le message WhatsApp ; ne prétends pas que la commande a été transmise ou payée.
5. Prévois une animation d'introduction de 10 secondes maximum, un bouton Passer et le respect de prefers-reduced-motion.
6. Le motion design et les effets 3D doivent rester fluides, discrets, responsive et désactivables.
7. Utilise TypeScript strict, composants réutilisables, données séparées de la présentation et code maintenable.
8. Accessibilité WCAG 2.2 AA visée, navigation clavier, focus visible, contraste, textes alternatifs.
9. Sécurité : aucune clé secrète côté client, validation du localStorage, encodage URL, liens externes sûrs, en-têtes HTTP configurables.
10. Optimise SEO, images, Core Web Vitals et responsive mobile-first.

Commence par proposer l'arborescence, les décisions techniques et les risques. Ensuite construis par étapes, exécute les tests, corrige les erreurs et fournis un README de déploiement. Ne passe pas à l'étape suivante tant que la précédente ne compile pas.

## Prompt 2 — direction artistique
Applique une direction artistique de luxe contemporain : bordeaux profond, ivoire, or chaud, typographie éditoriale serif pour les titres et sans-serif pour l'interface. Le rendu doit évoquer une maison premium de beauté et bien-être, sans ressembler à un template générique. Crée des compositions éditoriales, des espaces généreux, des cartes produits raffinées, des détails dorés sobres, des transitions fluides et une hiérarchie très claire. Le site doit rester lisible, rapide et accessible.

## Prompt 3 — panier et WhatsApp
Implémente le panier côté client avec persistance localStorage et validation de schéma. Conserve le prix source en XOF et calcule l'affichage dans la devise choisie. Empêche une commande si le panier est vide ou si le numéro WhatsApp n'est pas configuré. Génère un message bilingue cohérent contenant les noms, quantités, prix unitaires, total, devise et mention « montant estimatif ». Ouvre wa.me avec encodeURIComponent. Ajoute un bouton de copie du récapitulatif. N'affirme jamais que WhatsApp a envoyé le message.

## Prompt 4 — audit qualité et sécurité
Audite le projet : compilation, erreurs TypeScript, tests unitaires panier/devise/WhatsApp, accessibilité clavier, contraste, responsive, liens cassés, images manquantes, SEO, dépendances vulnérables, secrets dans le bundle, en-têtes HTTP et comportement prefers-reduced-motion. Corrige les problèmes et fournis un rapport des points non vérifiables sans accès à l'hébergeur.

## Prompt 5 — préparation production
Remplace tous les placeholders uniquement à partir des informations fournies par le propriétaire. Vérifie le numéro WhatsApp, les réseaux sociaux, les prix, les taux de change, les descriptions et les textes légaux. Génère une checklist de lancement et explique les étapes de déploiement, de test sur domaine réel et de retour arrière.
