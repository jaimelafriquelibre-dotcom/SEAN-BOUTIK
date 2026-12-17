import { products } from '../data/products';
import { siteConfig, type Currency, type Locale } from '../data/site-config';

type CartLine = { id: string; quantity: number };

const CART_KEY = 'sean-cart-v1';
const LOCALE_KEY = 'sean-locale';
const CURRENCY_KEY = 'sean-currency';

const dictionaries: Record<Locale, Record<string, string>> = {
  fr: {
    shop: 'Boutique', universe: 'Univers', about: 'À propos', contact: 'Contact',
    your_selection: 'Votre sélection', cart: 'Votre panier', currency: 'Devise d’affichage',
    estimated_total: 'Total estimatif', demo_note: 'Montants de démonstration. Conversion indicative.',
    order_whatsapp: 'Commander via WhatsApp', copy_summary: 'Copier le récapitulatif',
    add_cart: 'Ajouter au panier', unavailable: 'Produit indisponible',
    empty_cart: 'Votre panier est vide', copy_done: 'Récapitulatif copié',
    view_product: 'Voir le produit', featured: 'Sélection',
    footer_intro: 'Une maison de beauté, de bien-être et de compléments imaginée avec exigence.',
    install_app: 'Installer l’application',
    explore: 'Explorer', faq: 'FAQ', follow: 'Suivre SEAN', legal: 'Mentions légales',
    privacy: 'Confidentialité', all: 'Tous les produits', search: 'Rechercher',
    sort_featured: 'Sélection', sort_name: 'Nom', sort_price: 'Prix',
    remove: 'Retirer', quantity: 'Quantité', decrease: 'Diminuer', increase: 'Augmenter',
    continue_shopping: 'Continuer mes achats',
    ritual_eyebrow: 'L’art du rituel',
    ritual_heading: 'Un geste. Une sensation. Votre moment.',
    ritual_description: 'Au fil du mouvement, découvrez une sélection pensée pour accompagner chaque rituel avec douceur et intention.',
    ritual_cta: 'Explorer les essentiels'
  },
  en: {
    shop: 'Shop', universe: 'Universe', about: 'About', contact: 'Contact',
    your_selection: 'Your selection', cart: 'Your bag', currency: 'Display currency',
    estimated_total: 'Estimated total', demo_note: 'Demonstration amounts. Indicative conversion.',
    order_whatsapp: 'Order via WhatsApp', copy_summary: 'Copy summary',
    add_cart: 'Add to bag', unavailable: 'Unavailable',
    empty_cart: 'Your bag is empty', copy_done: 'Summary copied',
    view_product: 'View product', featured: 'Selection',
    footer_intro: 'A beauty, wellness and supplement house imagined with exacting standards.',
    install_app: 'Install the app',
    explore: 'Explore', faq: 'FAQ', follow: 'Follow SEAN', legal: 'Legal notice',
    privacy: 'Privacy', all: 'All products', search: 'Search',
    sort_featured: 'Selection', sort_name: 'Name', sort_price: 'Price',
    remove: 'Remove', quantity: 'Quantity', decrease: 'Decrease', increase: 'Increase',
    continue_shopping: 'Continue shopping',
    ritual_eyebrow: 'The art of ritual',
    ritual_heading: 'One gesture. One feeling. Your moment.',
    ritual_description: 'Follow the movement and discover a selection designed to accompany every ritual with care and intention.',
    ritual_cta: 'Explore the essentials'
  }
};

function readStorage(key: string): unknown {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) as unknown : undefined;
  } catch (error) {
    console.warn(`Unable to read ${key} from local storage.`, error);
    return undefined;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Unable to save ${key} to local storage.`, error);
  }
}

function isLocale(value: unknown): value is Locale {
  return siteConfig.supportedLocales.some((supported) => supported === value);
}

function isCurrency(value: unknown): value is Currency {
  return siteConfig.supportedCurrencies.some((supported) => supported === value);
}

function validateCart(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.flatMap((line) => {
    if (!line || typeof line !== 'object') return [];
    const candidate = line as Record<string, unknown>;
    const id = candidate.id;
    const quantity = candidate.quantity;
    if (typeof id !== 'string' || typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1) return [];
    if (!products.some((product) => product.id === id && product.available)) return [];
    if (seen.has(id)) return [];
    seen.add(id);
    return [{ id, quantity: Math.min(quantity, 10) }];
  });
}

let cart = validateCart(readStorage(CART_KEY));
const storedLocale = readStorage(LOCALE_KEY);
let locale: Locale = isLocale(storedLocale) ? storedLocale : siteConfig.defaultLocale;
const storedCurrency = readStorage(CURRENCY_KEY);
let currency: Currency = isCurrency(storedCurrency) ? storedCurrency : siteConfig.baseCurrency;

function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

function getTrustedImageUrl(value: string): string | null {
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin === window.location.origin) return url.href;
    if (url.protocol === 'https:' && url.hostname === 'images.unsplash.com') return url.href;
  } catch (error) {
    console.warn('Ignoring an invalid product image URL.', error);
    return null;
  }
  console.warn('Ignoring a product image URL outside the allowed origins.');
  return null;
}

function formatPrice(xof: number, target: Currency): string {
  if (target === 'XOF') {
    return new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US', {
      maximumFractionDigits: 0
    }).format(xof) + ' FCFA';
  }
  const value = xof * siteConfig.exchangeRates[target];
  return new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US', {
    style: 'currency',
    currency: target,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

function translate(key: string): string {
  return dictionaries[locale][key] ?? key;
}

function applyLocale() {
  document.documentElement.lang = locale;
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((element) => {
    element.textContent = translate(element.dataset.i18n ?? '');
  });
  document.querySelectorAll<HTMLElement>('[data-name-fr][data-name-en]').forEach((element) => {
    element.textContent = locale === 'fr' ? element.dataset.nameFr ?? '' : element.dataset.nameEn ?? '';
  });
  document.querySelectorAll<HTMLElement>('[data-desc-fr][data-desc-en]').forEach((element) => {
    element.textContent = locale === 'fr' ? element.dataset.descFr ?? '' : element.dataset.descEn ?? '';
  });
  const localeLabel = document.getElementById('locale-label');
  if (localeLabel) localeLabel.textContent = locale.toUpperCase();
  document.querySelectorAll<HTMLElement>('[data-price-xof]').forEach((element) => {
    const value = Number(element.dataset.priceXof);
    if (Number.isFinite(value)) element.textContent = formatPrice(value, currency);
  });
  const currencySelect = document.getElementById('currency-select') as HTMLSelectElement | null;
  if (currencySelect) currencySelect.value = currency;
  renderCart();
}

function saveCart() {
  writeStorage(CART_KEY, cart);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  document.querySelectorAll('#cart-count').forEach((element) => { element.textContent = String(count); });

  const container = document.getElementById('cart-items');
  if (!container) return;
  const fragment = document.createDocumentFragment();
  if (cart.length === 0) {
    const empty = document.createElement('div');
    const message = document.createElement('p');
    empty.className = 'cart-empty';
    message.textContent = translate('empty_cart');
    empty.append(message);
    fragment.append(empty);
  } else {
    cart.forEach((line) => {
      const product = getProduct(line.id);
      if (!product) return;
      const name = locale === 'fr' ? product.name.fr : product.name.en;
      const article = document.createElement('article');
      const image = document.createElement('img');
      const details = document.createElement('div');
      const title = document.createElement('h3');
      const price = document.createElement('span');
      const actions = document.createElement('div');
      const decrease = document.createElement('button');
      const quantity = document.createElement('span');
      const increase = document.createElement('button');
      const remove = document.createElement('button');

      article.className = 'cart-line';
      image.alt = '';
      image.width = 76;
      image.height = 92;
      image.loading = 'lazy';
      image.referrerPolicy = 'no-referrer';
      const imageUrl = getTrustedImageUrl(product.image);
      if (imageUrl) image.src = imageUrl;

      title.textContent = name;
      price.className = 'cart-line-price';
      price.textContent = formatPrice(product.basePriceXof, currency);
      actions.className = 'cart-line-actions';
      actions.setAttribute('aria-label', translate('quantity'));

      decrease.type = 'button';
      decrease.dataset.cartAction = 'decrease';
      decrease.dataset.cartId = line.id;
      decrease.setAttribute('aria-label', translate('decrease'));
      decrease.textContent = '−';
      quantity.textContent = String(line.quantity);
      increase.type = 'button';
      increase.dataset.cartAction = 'increase';
      increase.dataset.cartId = line.id;
      increase.setAttribute('aria-label', translate('increase'));
      increase.textContent = '+';
      remove.type = 'button';
      remove.className = 'cart-remove';
      remove.dataset.cartAction = 'remove';
      remove.dataset.cartId = line.id;
      remove.setAttribute('aria-label', translate('remove'));
      remove.textContent = '×';

      actions.append(decrease, quantity, increase);
      details.append(title, price, actions);
      article.append(image, details, remove);
      fragment.append(article);
    });
  }
  container.replaceChildren(fragment);

  const totalXof = cart.reduce((sum, line) => {
    const product = getProduct(line.id);
    return sum + (product?.basePriceXof ?? 0) * line.quantity;
  }, 0);
  const totalElement = document.getElementById('cart-total');
  if (totalElement) totalElement.textContent = formatPrice(totalXof, currency);

  const orderButton = document.getElementById('whatsapp-order') as HTMLButtonElement | null;
  if (orderButton) orderButton.disabled = cart.length === 0;
}

function openCart() {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer) return;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-open');
  setTimeout(() => document.getElementById('cart-close-button')?.focus(), 0);
}

function closeCart() {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer) return;
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-open');
  document.getElementById('cart-open')?.focus();
}

function addToCart(id: string, requestedQuantity = 1) {
  const product = getProduct(id);
  if (!product?.available) return;
  if (!Number.isFinite(requestedQuantity)) {
    console.warn('Ignoring an invalid cart quantity.');
    return;
  }
  const existing = cart.find((line) => line.id === id);
  const quantity = Math.max(1, Math.min(10, Math.floor(requestedQuantity)));
  if (existing) existing.quantity = Math.min(existing.quantity + quantity, 10);
  else cart.push({ id, quantity });
  saveCart();
  openCart();
}

function buildSummary(): string {
  const lines = cart.map((line) => {
    const product = getProduct(line.id);
    if (!product) return '';
    const name = locale === 'fr' ? product.name.fr : product.name.en;
    return `- ${name} × ${line.quantity} — ${formatPrice(product.basePriceXof, currency)}`;
  }).filter(Boolean);
  const totalXof = cart.reduce((sum, line) => {
    const product = getProduct(line.id);
    return sum + (product?.basePriceXof ?? 0) * line.quantity;
  }, 0);
  if (locale === 'fr') {
    return `Bonjour SEAN,\nJe souhaite connaître la disponibilité des produits suivants :\n${lines.join('\n')}\nTotal estimatif : ${formatPrice(totalXof, currency)}\nLangue : FR\nMerci de me confirmer la disponibilité, les frais et les modalités de livraison.`;
  }
  return `Hello SEAN,\nI would like to check availability for the following products:\n${lines.join('\n')}\nEstimated total: ${formatPrice(totalXof, currency)}\nLanguage: EN\nPlease confirm availability, fees and delivery arrangements.`;
}

function openWhatsApp() {
  if (!cart.length) return;
  if (!/^225\d{8,10}$/.test(siteConfig.whatsappNumber) || siteConfig.whatsappNumber === '225000000000') {
    window.alert(locale === 'fr'
      ? 'Le numéro WhatsApp réel n’est pas encore configuré.'
      : 'The real WhatsApp number has not been configured yet.');
    return;
  }
  window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(buildSummary())}`, '_blank', 'noopener,noreferrer');
}

applyLocale();

document.getElementById('cart-open')?.addEventListener('click', openCart);
document.getElementById('cart-close')?.addEventListener('click', closeCart);
document.getElementById('cart-close-button')?.addEventListener('click', closeCart);
document.getElementById('locale-toggle')?.addEventListener('click', () => {
  locale = locale === 'fr' ? 'en' : 'fr';
  writeStorage(LOCALE_KEY, locale);
  applyLocale();
});
document.getElementById('currency-select')?.addEventListener('change', (event) => {
  const selectedCurrency = (event.currentTarget as HTMLSelectElement).value;
  if (!isCurrency(selectedCurrency)) return;
  currency = selectedCurrency;
  writeStorage(CURRENCY_KEY, currency);
  applyLocale();
});
document.getElementById('menu-toggle')?.addEventListener('click', (event) => {
  const button = event.currentTarget as HTMLButtonElement;
  const nav = document.querySelector('.main-nav');
  const open = nav?.classList.toggle('open') ?? false;
  button.setAttribute('aria-expanded', String(open));
});
document.getElementById('cart-items')?.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-cart-action]');
  if (!button) return;
  const id = button.dataset.cartId;
  if (!id) return;
  const line = cart.find((item) => item.id === id);
  if (!line) return;
  if (button.dataset.cartAction === 'increase') line.quantity = Math.min(line.quantity + 1, 10);
  if (button.dataset.cartAction === 'decrease') line.quantity = Math.max(line.quantity - 1, 1);
  if (button.dataset.cartAction === 'remove') cart = cart.filter((item) => item.id !== id);
  saveCart();
});
document.querySelectorAll<HTMLElement>('[data-add-product]').forEach((button) => {
  button.addEventListener('click', () => addToCart(button.dataset.addProduct ?? '', Number(button.dataset.quantity ?? 1)));
});
document.getElementById('whatsapp-order')?.addEventListener('click', openWhatsApp);
document.getElementById('copy-cart')?.addEventListener('click', async () => {
  if (!cart.length) return;
  try {
    await navigator.clipboard.writeText(buildSummary());
    const button = document.getElementById('copy-cart');
    if (button) button.textContent = translate('copy_done');
  } catch (error) {
    console.warn('Clipboard access failed; opening the manual copy fallback.', error);
    window.prompt(locale === 'fr' ? 'Copier le récapitulatif :' : 'Copy summary:', buildSummary());
  }
});
document.addEventListener('keydown', (event) => {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer?.classList.contains('open')) return;
  if (event.key === 'Escape') {
    closeCart();
    return;
  }
  if (event.key !== 'Tab') return;

  const focusable = drawer.querySelectorAll<HTMLElement>(
    'a[href], button:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])'
  );
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (!first || !last) return;
  if (!drawer.contains(document.activeElement)) {
    event.preventDefault();
    first.focus();
  } else if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
