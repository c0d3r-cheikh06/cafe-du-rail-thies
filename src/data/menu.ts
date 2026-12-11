export type MenuCategoryId =
  | 'cafes-salon-de-the'
  | 'petits-dejeuners-brunch'
  | 'plats-senegalais'
  | 'pizzas-burgers-bistro'
  | 'desserts-douceurs'
  | 'boissons-jus';

export interface MenuCategory {
  id: MenuCategoryId;
  platformCode: string;
  label: string;
  editorialLead: string;
  tracksExplored: string[];
  validationStatus: 'awaiting_owner_menu' | 'verified';
}

export interface MenuItem {
  id: string;
  categoryId: MenuCategoryId;
  name: string;
  shortDescription?: string;
  keyIngredients?: string[];
  priceFcfa?: number;
  allergens?: string[];
  available: boolean;
  isMomentSuggestion?: boolean;
  expiresAt?: string;
  image?: {
    src: string;
    alt: string;
    verified: boolean;
  };
  verifiedByOwner: boolean;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'cafes-salon-de-the',
    platformCode: 'VOIE A',
    label: 'Cafés & Salon de Thé',
    editorialLead:
      'L’esprit salon de thé au cœur de Thiès : pauses café matinales, thés infusés et instants de calme à l’ombre du bois et du fer.',
    tracksExplored: ['Cafés & expressos', 'Thés & infusions', 'Pause goûter'],
    validationStatus: 'awaiting_owner_menu',
  },
  {
    id: 'petits-dejeuners-brunch',
    platformCode: 'VOIE B',
    label: 'Petits-déjeuners & Brunch',
    editorialLead:
      'Des escales matinales et formules brunch conviviales — créneaux et composition officielle en cours de confirmation avec l’établissement.',
    tracksExplored: ['Formules petit-déjeuner', 'Brunch du week-end (si confirmé)'],
    validationStatus: 'awaiting_owner_menu',
  },
  {
    id: 'plats-senegalais',
    platformCode: 'VOIE C',
    label: 'Cuisine Sénégalaise & Africaine',
    editorialLead:
      'Les saveurs du terroir sénégalais et les assiettes du jour cuisinées sur place, entre authenticité et générosité.',
    tracksExplored: ['Plats du terroir sénégalais', 'Suggestions du midi'],
    validationStatus: 'awaiting_owner_menu',
  },
  {
    id: 'pizzas-burgers-bistro',
    platformCode: 'VOIE D',
    label: 'Pizzas, Burgers & Bistro',
    editorialLead:
      'Une table polyvalente réunissant classiques de brasserie, grillades, sandwichs et spécialités au four à partager.',
    tracksExplored: ['Pizzas', 'Burgers & sandwichs', 'Grillades & accompagnements'],
    validationStatus: 'awaiting_owner_menu',
  },
  {
    id: 'desserts-douceurs',
    platformCode: 'VOIE E',
    label: 'Desserts & Douceurs',
    editorialLead:
      'Pâtisseries et notes sucrées servies au salon de thé tout au long de la journée selon la production du jour.',
    tracksExplored: ['Pâtisseries', 'Desserts maison'],
    validationStatus: 'awaiting_owner_menu',
  },
  {
    id: 'boissons-jus',
    platformCode: 'VOIE F',
    label: 'Jus locaux & Boissons',
    editorialLead:
      'Boissons fraîches, jus du terroir et créations maison préparées à la commande.',
    tracksExplored: ['Jus frais', 'Boissons fraîches & cocktails sans alcool'],
    validationStatus: 'awaiting_owner_menu',
  },
];

/**
 * Catalogue des plats vérifiés.
 * RÈGLE STRICTE (Section 22) : laisser vide jusqu'à réception et validation
 * des plats et tarifs exacts en FCFA par le propriétaire du Café du Rail.
 */
export const MENU_ITEMS: MenuItem[] = [];

export function getActiveVerifiedItems(now = new Date()): MenuItem[] {
  return MENU_ITEMS.filter((item) => {
    if (!item.verifiedByOwner || !item.available) return false;
    if (item.expiresAt) {
      const exp = new Date(item.expiresAt);
      if (!Number.isNaN(exp.getTime()) && exp < now) return false;
    }
    return true;
  });
}

export function formatPriceFcfa(price: number): string {
  return `${new Intl.NumberFormat('fr-FR').format(price)} FCFA`;
}
