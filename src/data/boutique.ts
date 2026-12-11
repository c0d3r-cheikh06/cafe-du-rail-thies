export interface BoutiqueProduct {
  id: string;
  name: string;
  description: string;
  origin?: string;
  available: boolean;
  imageSrc?: string;
  verifiedByOwner: boolean;
}

export const BOUTIQUE_PILLARS = [
  {
    code: 'ATELIER 01',
    title: 'Produits du terroir sénégalais',
    detail:
      'Sélection mise en avant dans l’espace concept store visible dès la façade bois de l’établissement.',
  },
  {
    code: 'ATELIER 02',
    title: 'Savoir-faire & artisanat local',
    detail:
      'Créations et idées cadeaux valorisant les artisans et producteurs de la région — références exactes en attente d’inventaire officiel.',
  },
  {
    code: 'ATELIER 03',
    title: 'Découverte sur place ou sur demande',
    detail:
      'Aucune vente en ligne ni faux stock simulé : renseignement direct auprès de l’équipe au comptoir ou par WhatsApp.',
  },
];

/**
 * Catalogue boutique validé : vide tant que la liste officielle des produits
 * du concept store n'a pas été confirmée par le Café du Rail.
 */
export const BOUTIQUE_PRODUCTS: BoutiqueProduct[] = [];
