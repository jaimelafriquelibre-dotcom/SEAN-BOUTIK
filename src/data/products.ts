export interface LocalizedText {
  fr: string;
  en: string;
}

export interface Product {
  id: string;
  slug: string;
  category: 'supplements' | 'face' | 'body' | 'hair' | 'wellness';
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  image: string;
  gallery: string[];
  basePriceXof: number;
  available: boolean;
  featured: boolean;
  format: LocalizedText;
  ingredients: LocalizedText[];
  usage: LocalizedText;
  precautions: LocalizedText;
}

export const products: Product[] = [
  {
    id: 'demo-radiance',
    slug: 'radiance-elixir',
    category: 'face',
    name: { fr: 'Élixir Éclat', en: 'Radiance Elixir' },
    shortDescription: {
      fr: 'Sérum visage de démonstration aux notes botanique.',
      en: 'Demonstration facial serum with botanical notes.'
    },
    description: {
      fr: 'Une formule de démonstration pensée pour illustrer une routine quotidienne premium.',
      en: 'A demonstration formula created to illustrate a premium daily routine.'
    },
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=85'
    ],
    basePriceXof: 24000,
    available: true,
    featured: true,
    format: { fr: 'Flacon 30 ml', en: '30 ml bottle' },
    ingredients: [
      { fr: 'Ingrédients de démonstration', en: 'Demonstration ingredients' }
    ],
    usage: {
      fr: 'À titre de démonstration uniquement.',
      en: 'For demonstration purposes only.'
    },
    precautions: {
      fr: 'Produit fictif : ne pas utiliser.',
      en: 'Fictional product: do not use.'
    }
  },
  {
    id: 'demo-collagen',
    slug: 'collagene-lumiere',
    category: 'supplements',
    name: { fr: 'Collagène Lumière', en: 'Luminous Collagen' },
    shortDescription: {
      fr: 'Complément de démonstration pour illustrer le catalogue.',
      en: 'Demonstration supplement for the catalogue.'
    },
    description: {
      fr: 'Une référence fictive pour présenter les informations complémentaires et nutritionnelles.',
      en: 'A fictional reference for presenting supplement information.'
    },
    image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=900&q=85',
    gallery: ['https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=1200&q=85'],
    basePriceXof: 18500,
    available: true,
    featured: true,
    format: { fr: 'Boîte de 30', en: 'Box of 30' },
    ingredients: [
      { fr: 'Formule fictive', en: 'Fictional formula' }
    ],
    usage: {
      fr: 'Mode d’emploi à fournir pour le produit réel.',
      en: 'Usage directions to be provided for the real product.'
    },
    precautions: {
      fr: 'Produit fictif : ne pas utiliser.',
      en: 'Fictional product: do not use.'
    }
  },
  {
    id: 'demo-silk',
    slug: 'huile-silk',
    category: 'body',
    name: { fr: 'Huile Silk', en: 'Silk Body Oil' },
    shortDescription: {
      fr: 'Huile corps illustrative aux textures soyeuses.',
      en: 'Illustrative body oil with a silky texture.'
    },
    description: {
      fr: 'Une présentation de démonstration pour l’univers soins du corps.',
      en: 'A demonstration presentation for the body care universe.'
    },
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85',
    gallery: ['https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=85'],
    basePriceXof: 21000,
    available: true,
    featured: true,
    format: { fr: 'Flacon 100 ml', en: '100 ml bottle' },
    ingredients: [
      { fr: 'Ingrédients de démonstration', en: 'Demonstration ingredients' }
    ],
    usage: { fr: 'À titre illustratif.', en: 'Illustrative only.' },
    precautions: { fr: 'Produit fictif : ne pas utiliser.', en: 'Fictional product: do not use.' }
  },
  {
    id: 'demo-hair',
    slug: 'rituel-boucles',
    category: 'hair',
    name: { fr: 'Rituel Boucles', en: 'Curl Ritual' },
    shortDescription: {
      fr: 'Soin capillaire fictif pour cheveux texturés.',
      en: 'Fictional hair care for textured hair.'
    },
    description: {
      fr: 'Une fiche exemple pour la catégorie soins capillaires.',
      en: 'An example sheet for the hair care category.'
    },
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85',
    gallery: ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85'],
    basePriceXof: 16500,
    available: false,
    featured: false,
    format: { fr: 'Pot 200 ml', en: '200 ml jar' },
    ingredients: [{ fr: 'Formule fictive', en: 'Fictional formula' }],
    usage: { fr: 'Mode d’emploi à fournir.', en: 'Usage directions to be provided.' },
    precautions: { fr: 'Produit fictif : ne pas utiliser.', en: 'Fictional product: do not use.' }
  },
  {
    id: 'demo-night',
    slug: 'baume-nuit',
    category: 'face',
    name: { fr: 'Baume Nuit', en: 'Night Balm' },
    shortDescription: {
      fr: 'Baume visage nocturne de démonstration.',
      en: 'Demonstration nightly facial balm.'
    },
    description: {
      fr: 'Une texture riche illustrée dans une routine premium.',
      en: 'A rich texture illustrated within a premium routine.'
    },
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85',
    gallery: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=85'],
    basePriceXof: 22000,
    available: true,
    featured: false,
    format: { fr: 'Pot 50 ml', en: '50 ml jar' },
    ingredients: [{ fr: 'Ingrédients de démonstration', en: 'Demonstration ingredients' }],
    usage: { fr: 'À titre illustratif.', en: 'Illustrative only.' },
    precautions: { fr: 'Produit fictif : ne pas utiliser.', en: 'Fictional product: do not use.' }
  },
  {
    id: 'demo-wellness',
    slug: 'infusion-calme',
    category: 'wellness',
    name: { fr: 'Infusion Calme', en: 'Calm Infusion' },
    shortDescription: {
      fr: 'Infusion bien-être fictive pour le rituel du soir.',
      en: 'Fictional wellness infusion for an evening ritual.'
    },
    description: {
      fr: 'Une référence d’exemple pour les produits de bien-être.',
      en: 'An example reference for wellness products.'
    },
    image: 'https://images.unsplash.com/photo-1594631661960-347623272c6a?auto=format&fit=crop&w=900&q=85',
    gallery: ['https://images.unsplash.com/photo-1594631661960-347623272c6a?auto=format&fit=crop&w=1200&q=85'],
    basePriceXof: 9500,
    available: true,
    featured: false,
    format: { fr: 'Boîte de 20 sachets', en: 'Box of 20 sachets' },
    ingredients: [{ fr: 'Plantes fictives', en: 'Fictional herbs' }],
    usage: { fr: 'Préparation à fournir.', en: 'Preparation to be provided.' },
    precautions: { fr: 'Produit fictif : ne pas utiliser.', en: 'Fictional product: do not use.' }
  }
];

export const categoryLabels = {
  supplements: { fr: 'Compléments', en: 'Supplements' },
  face: { fr: 'Visage', en: 'Face' },
  body: { fr: 'Corps', en: 'Body' },
  hair: { fr: 'Cheveux', en: 'Hair' },
  wellness: { fr: 'Bien-être', en: 'Wellness' }
};
