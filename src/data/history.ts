export interface RailwayMilestone {
  year: string;
  stationCode: string;
  title: string;
  summary: string;
  sourceNote: string;
}

export const THIES_RAILWAY_MILESTONES: RailwayMilestone[] = [
  {
    year: '1885',
    stationCode: 'KM 70 · DAKAR–SAINT-LOUIS',
    title: 'La naissance d’un carrefour',
    summary:
      'L’inauguration de la ligne Dakar–Saint-Louis, première voie ferrée d’Afrique occidentale française, établit une halte à Thiès et amorce le destin ferroviaire de la ville.',
    sourceNote: 'Recoupement documentaire : Wikipedia, AllAfrica.',
  },
  {
    year: '1907 — 1924',
    stationCode: 'VOIE MÉTRIQUE 1 000 MM',
    title: 'L’axe stratégique Thiès–Kayes & le Dakar–Niger',
    summary:
      'La construction du tronçon Thiès–Kayes achève la liaison entre l’océan Atlantique et le fleuve Niger (1 287 km jusqu’à Koulikoro), faisant de Thiès le pivot du réseau.',
    sourceNote: 'Recoupement documentaire : Wikipedia, Le Soleil, Entreprises coloniales.',
  },
  {
    year: '1923',
    stationCode: 'ATELIERS CENTRAUX',
    title: 'Le poumon technique des ateliers de Thiès',
    summary:
      'L’installation des grands ateliers de réparation et d’entretien des locomotives et wagons façonne l’une des premières unités industrielles du Sénégal et une culture d’artisans du métal et du rail.',
    sourceNote: 'Recoupement documentaire : Wikipedia, UCAD.',
  },
  {
    year: '1938 & 1947–1948',
    stationCode: 'MÉMOIRE CHEMINOTE',
    title: 'De la dignité ouvrière aux « Bouts de bois de Dieu »',
    summary:
      'Après la répression sanglante de la grève du 27 septembre 1938, la grande grève victorieuse du Dakar–Niger (1947–1948) ancre Thiès dans l’histoire sociale ouest-africaine et la littérature d’Ousmane Sembène.',
    sourceNote: 'Recoupement documentaire : Heritage.sn, Le Quotidien, CPGE.',
  },
  {
    year: 'Années 2020',
    stationCode: 'RENAISSANCE DE LA GARE',
    title: 'La Cité du Rail tournée vers demain',
    summary:
      'La réhabilitation de la gare historique de Thiès et les projets de relance ferroviaire perpétuent l’attachement profond de la ville à son patrimoine du rail.',
    sourceNote: 'Recoupement documentaire : AFD, Wikipedia, Heritage.sn.',
  },
];

export interface EstablishmentStorySlot {
  status: 'awaiting_owner_story';
  confirmedNarrativeAnchor: string;
  itemsToConfirmWithOwner: string[];
}

export const CAFE_DU_RAIL_STORY_SLOT: EstablishmentStorySlot = {
  status: 'awaiting_owner_story',
  confirmedNarrativeAnchor:
    'Dans une ville façonnée par le rail, le Café du Rail propose sa propre escale : une maison chaleureuse mêlant table gourmande, salon de thé et concept store au cœur du quartier Escale Sud.',
  itemsToConfirmWithOwner: [
    'Année exacte d’ouverture du Café du Rail à Thiès',
    'Histoire de ses fondateurs et origine du nom / du concept store',
    'Identité de l’équipe en cuisine et savoir-faire mis à l’honneur',
  ],
};
