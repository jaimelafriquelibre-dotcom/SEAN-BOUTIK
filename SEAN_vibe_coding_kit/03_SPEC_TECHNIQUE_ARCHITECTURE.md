# 3. Spécification technique et architecture

## 3.1 Stack recommandée
Option recommandée pour un site statique moderne :
- Next.js (App Router) ou Astro ; choisir un seul framework.
- TypeScript strict.
- Tailwind CSS ou CSS Modules (un seul système de styles principal).
- Composants accessibles (Radix UI si nécessaire).
- Framer Motion ou Motion pour animations ciblées ; CSS natif pour micro-interactions.
- Données catalogue locales JSON/TypeScript.
- Hébergement statique/CDN compatible avec le framework choisi.

Pour une vitrine purement statique et très rapide, Astro est un excellent choix. Pour une architecture React plus familière aux agents de vibe coding, Next.js en export statique peut convenir si aucune route serveur n'est nécessaire.

## 3.2 Architecture logique
src/
  app/ ou pages/
  components/
    layout/
    navigation/
    product/
    cart/
    motion/
    ui/
  data/
    products.fr.json
    products.en.json (ou un seul fichier avec champs bilingues)
    site-config.ts
  lib/
    currency.ts
    whatsapp.ts
    cart.ts
    i18n.ts
    validation.ts
  styles/
  public/
    images/
    video/
    fonts/
    icons/

## 3.3 Modèle produit
{
  "id": "slug-unique",
  "slug": "collagene-premium",
  "category": "supplements",
  "name": { "fr": "Nom français", "en": "English name" },
  "shortDescription": { "fr": "...", "en": "..." },
  "description": { "fr": "...", "en": "..." },
  "image": "/images/products/slug.webp",
  "gallery": [],
  "basePriceXof": 25000,
  "available": true,
  "featured": false,
  "ingredients": { "fr": [], "en": [] },
  "usage": { "fr": "...", "en": "..." },
  "precautions": { "fr": "...", "en": "..." }
}

Les prix doivent être des nombres entiers en XOF comme devise de référence. Les données de démonstration doivent être supprimées ou remplacées avant lancement.

## 3.4 Devises
- Devise de référence : XOF.
- USD et EUR : conversions d'affichage uniquement.
- Configurer les taux dans un fichier de configuration avec date de mise à jour et source.
- Ne jamais présenter un taux indicatif comme taux bancaire ou taux de paiement.
- Arrondir selon une règle documentée (ex. 2 décimales USD/EUR, 0 décimale XOF).
- Le panier conserve les prix XOF ; le total converti est calculé à l'affichage.
- Afficher une note « conversion indicative » si les taux ne sont pas garantis.
- Ne pas utiliser un taux inventé ou silencieusement périmé.

## 3.5 WhatsApp
Utiliser le lien public https://wa.me/NUMERO?text=TEXTE_ENCODE.
Le numéro est au format international sans +, espace ou tiret.
Le texte doit être construit à partir du panier courant, échappé avec encodeURIComponent.
Exemple de message :
Bonjour SEAN,
Je souhaite connaître la disponibilité des produits suivants :
- [Produit] × [quantité] — [prix unitaire]
Total estimatif : [total] [devise]
Langue : [FR/EN]
Merci de me confirmer la disponibilité, les frais et les modalités de livraison.

Le navigateur ne peut pas garantir que le message est envoyé : WhatsApp s'ouvre avec le texte prérempli et le client doit appuyer sur Envoyer. Prévoir une alternative « Copier le récapitulatif » et un message d'erreur si le numéro n'est pas configuré.

## 3.6 Persistance
- localStorage pour panier, langue, devise et thème.
- Valider/normaliser les données lues (schéma, types, limites).
- Ne pas stocker de données sensibles ou coordonnées bancaires.
- Gérer les cas où le stockage est désactivé ou indisponible.

## 3.7 SEO et partage
- Métadonnées par page et par produit.
- Open Graph et Twitter/X cards.
- sitemap.xml, robots.txt, favicon, manifest si PWA souhaitée.
- Données structurées Product/Offer uniquement avec prix et disponibilité exacts.
- Ne pas publier de notes ou avis structurés fictifs.
