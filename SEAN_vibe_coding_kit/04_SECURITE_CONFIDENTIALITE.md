# 4. Sécurité, confidentialité et limites d'un site statique

## 4.1 Réalité du périmètre
Un site statique sans compte, paiement ni backend réduit fortement la surface d'attaque, mais aucun site ne peut être garanti « inviolable ». La sécurité dépend aussi du domaine, de l'hébergeur, des dépendances, des comptes sociaux et des appareils utilisés.

## 4.2 Mesures indispensables
- HTTPS activé et redirection HTTP vers HTTPS.
- En-têtes de sécurité chez l'hébergeur : Content-Security-Policy adaptée, Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- CSP restrictive ; éviter unsafe-inline si possible et documenter les exceptions.
- Dépendances à jour, lockfile commité, audit régulier et suppression des paquets inutiles.
- Pas de secrets, clés privées ou jetons dans le code client, le dépôt ou les variables exposées au navigateur.
- Validation stricte des données locales du panier.
- Échapper/encoder les données utilisées dans les URL et messages.
- Ne pas injecter de HTML non fiable (éviter dangerouslySetInnerHTML).
- Liens externes avec rel="noopener noreferrer".
- Protection du compte registrar, hébergeur et dépôt par MFA, mots de passe uniques et accès minimum.
- Sauvegarder le dépôt et les fichiers source.
- Scanner les dépendances et vérifier les alertes de sécurité avant déploiement.
- Désactiver les formulaires de collecte tant qu'aucun traitement sécurisé et politique de confidentialité n'est défini.

## 4.3 WhatsApp et paiement
Le site ne collecte pas de paiement. Le lien WhatsApp ouvre une conversation et ne constitue ni une transaction ni une commande confirmée. Ne jamais demander au client d'envoyer des données bancaires, mots de passe ou codes OTP dans le chat.

## 4.4 Données personnelles
Pour la V1, limiter les données collectées au strict minimum. Si analytics, pixels publicitaires, newsletter ou formulaires sont ajoutés, déterminer les obligations de consentement, de conservation, d'information et de droits des personnes selon les lois applicables (notamment Côte d'Ivoire et pays ciblés). Rédiger une politique réelle et adaptée ; ne pas copier un modèle sans validation.

## 4.5 Compléments alimentaires et cosmétiques
- Utiliser uniquement des informations produit validées par le fabricant/fournisseur.
- Ne pas promettre de guérison, perte de poids garantie, traitement ou résultat médical.
- Afficher les précautions, allergènes, ingrédients et consignes officiels lorsqu'ils sont fournis.
- Ne pas inventer de certification, d'origine, de test clinique ou d'autorisation réglementaire.
- Vérifier les règles d'étiquetage, publicité et commercialisation dans chaque pays de vente.
- Ajouter un avertissement adapté lorsque nécessaire, sans substituer un avis médical.

## 4.6 Checklist avant production
[ ] HTTPS et domaine vérifiés
[ ] En-têtes sécurité vérifiés
[ ] Dépendances auditées
[ ] Aucun secret dans le bundle
[ ] Numéro WhatsApp réel testé
[ ] Politique de confidentialité adaptée
[ ] Mentions légales et conditions validées
[ ] Données produits et allégations validées
[ ] Consentement cookies/analytics si requis
[ ] Tests mobile, clavier, lecteurs d'écran
