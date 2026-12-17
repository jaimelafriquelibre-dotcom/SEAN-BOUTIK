# 2. Direction artistique et design system

## 2.1 Positionnement
Luxe contemporain, beauté, santé et bien-être. L'interface doit être éditoriale, immersive et sophistiquée, sans surcharge visuelle ni codes médicaux trompeurs.

## 2.2 Palette de départ
Les valeurs ci-dessous sont des propositions à ajuster après réception du logo final.

| Rôle | Couleur | Hex |
|---|---|---|
| Bordeaux principal | Bordeaux profond | #5B1025 |
| Bordeaux sombre | Prune/bordeaux nuit | #260812 |
| Bordeaux secondaire | Rubis | #7A1F38 |
| Or foncé | Or chaud | #B8892E |
| Or clair | Champagne | #E7C879 |
| Blanc ivoire | Fond clair | #F8F5F0 |
| Blanc | Surface | #FFFFFF |
| Texte sombre | Encre | #21191B |
| Texte clair | Ivoire | #F7F1E8 |
| Surface sombre | Nuit | #160D11 |

Ne pas utiliser l'or clair pour du texte fin sur blanc. Vérifier les contrastes WCAG.

## 2.3 Typographie
- Titres : serif éditoriale élégante (ex. Cormorant Garamond ou Playfair Display).
- Interface, paragraphes et boutons : sans-serif lisible (ex. Inter ou Manrope).
- Limiter à deux familles et définir des fallbacks système.

## 2.4 Composants
- Header sticky discret : logo, navigation, langue, devise, thème, panier.
- Hero plein écran avec visuel premium, titre court, CTA et micro-animation.
- Cartes produit : image, catégorie, nom, description courte, prix, CTA.
- Badges uniquement s'ils correspondent à une information vraie (nouveau, rupture, etc.).
- Boutons : primaire bordeaux/or, secondaire contour, tertiaire texte.
- Panier latéral ou page dédiée avec récapitulatif accessible.
- Footer avec navigation, contact et réseaux sociaux.
- Modales accessibles avec gestion du focus et fermeture Escape.

## 2.5 Motion design
- Animation d'introduction de 10 secondes maximum, non bloquante.
- Storyboard proposé : 0–2 s apparition d'un halo champagne et d'un fond bordeaux ; 2–4 s éléments botaniques/capsules abstraits flottants ; 4–7 s révélation d'un produit cosmétique et d'un flacon de complément ; 7–9 s apparition du logotype SEAN ; 9–10 s baseline et transition vers le hero.
- Toujours proposer « Passer l'animation » et respecter prefers-reduced-motion.
- Après la première visite, possibilité de ne plus rejouer automatiquement l'intro pendant la session.
- Parallaxe limitée à de petites amplitudes, sans rotation agressive ni scroll-jacking.
- Sur mobile ou appareils modestes : réduire les effets, utiliser une vidéo compressée ou une animation CSS légère.
- Pas de lecture audio automatique.
- L'animation ne doit pas retarder l'accès au catalogue.

## 2.6 3D et images
Privilégier de vrais visuels produits autorisés. La 3D peut être créée avec CSS transforms et perspective ; utiliser Three.js uniquement si un objet 3D interactif apporte une réelle valeur. Charger les scènes lourdes à la demande. Prévoir des images de remplacement.

## 2.7 Responsive
- Mobile : navigation compacte, CTA WhatsApp facilement accessible, panier simple.
- Tablette : grille de 2–3 colonnes selon largeur.
- Desktop : grille de 3–4 colonnes, composition éditoriale.
- Éviter les textes incrustés dans les images.
