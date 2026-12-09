export const MERCHANT_BASE_PATH = '/merchant';

export const ALL_MERCHANT_PAGES = [
  { id: 'dashboard', label: 'Tableau de bord' },
  { id: 'establishment', label: 'Mon établissement' },
  { id: 'offers', label: 'Mes offres' },
  { id: 'add-offer', label: 'Ajouter une offre' },
  { id: 'orders', label: 'Commandes' },
  { id: 'qr-scanner', label: 'Validation QR Code' },
  { id: 'statistics', label: 'Statistiques' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'settings', label: 'Paramètres' },
  // Nouvelles pages ajoutées
  { id: 'grouped-offers', label: 'Offres Groupées' },
  { id: 'create-grouped', label: 'Créer un Pack' },
  { id: 'create-surprise', label: 'Panier Surprise' },
] as const;

export type MerchantPageId = 
  | 'dashboard' | 'establishment' | 'offers' | 'add-offer' | 'orders' 
  | 'qr-scanner' | 'statistics' | 'notifications' | 'settings'
  | 'grouped-offers' | 'create-grouped' | 'create-surprise' | 'login';

export const MERCHANT_PAGE_IDS: readonly MerchantPageId[] = ALL_MERCHANT_PAGES.map((p) => p.id);
export const MERCHANT_DEFAULT_PAGE: MerchantPageId = 'dashboard';
export const MERCHANT_AUTH_PAGES: readonly MerchantPageId[] = ['login'];