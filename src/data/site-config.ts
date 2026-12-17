export type Locale = 'fr' | 'en';
export type Currency = 'XOF' | 'USD' | 'EUR';

export const siteConfig = {
  brandName: 'SEAN',
  whatsappNumber: '2250717263971',
  defaultLocale: 'fr' as Locale,
  supportedLocales: ['fr', 'en'] as Locale[],
  baseCurrency: 'XOF' as Currency,
  supportedCurrencies: ['XOF', 'USD', 'EUR'] as Currency[],
  demoMode: true,
  exchangeRates: {
    XOF: 1,
    USD: 0.00161,
    EUR: 0.00152,
    updatedAt: '2026-12-17',
    source: 'Données de démonstration'
  },
  socialLinks: {
    instagram: '',
    facebook: 'https://www.facebook.com/hiphoppourchrist/',
    tiktok: 'https://www.tiktok.com/@hiphoppourchrist',
    youtube: 'https://www.youtube.com/@Hip-HopPourChrist'
  },
  contactEmail: ''
};
