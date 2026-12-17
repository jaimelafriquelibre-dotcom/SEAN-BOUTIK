# 7. Plan de tests et livraison

## Tests fonctionnels
- Ajout d'un produit, ajout multiple, modification quantité, suppression, vider panier.
- Panier conservé après refresh et navigation.
- Produit indisponible non commandable.
- Panier vide : bouton désactivé ou message explicite.
- WhatsApp : numéro valide, texte encodé, caractères accentués, panier multiligne.
- Vérifier que le navigateur ouvre WhatsApp sans prétendre envoyer le message.
- Conversion XOF/USD/EUR et arrondis.
- Changement FR/EN sur toutes les pages.
- Thème sombre unique, y compris si le système préfère le mode clair.
- Réseaux sociaux et liens externes.

## Tests UX / accessibilité
- 320 px, 375 px, 768 px, 1024 px, 1440 px.
- Navigation complète au clavier.
- Focus visible, labels explicites, alt images, titres hiérarchisés.
- Contrastes des textes et boutons.
- prefers-reduced-motion désactive les animations non essentielles.
- L'intro peut être passée et ne bloque pas le contenu.
- Vérifier zoom 200 %.

## Tests sécurité
- Aucun secret dans le code livré.
- Contrôler les dépendances.
- Vérifier CSP et autres en-têtes sur le domaine déployé.
- Données localStorage invalides : le site récupère proprement sans planter.
- Vérifier l'absence d'injection HTML.
- Vérifier les liens externes et les formulaires.

## Livraison attendue
- Code source complet et lisible.
- README installation/développement/build/déploiement.
- Fichier .env.example uniquement si des variables non secrètes de build sont nécessaires ; aucun secret dans le client.
- Catalogue et configuration séparés.
- Assets optimisés et licences vérifiées.
- Rapport des tests et limites.
- Checklist de mise en production signée par le propriétaire.
