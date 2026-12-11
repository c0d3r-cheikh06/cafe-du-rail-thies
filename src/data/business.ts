export type VerificationStatus = 'verified' | 'pending_owner_confirmation';

export interface BusinessField<T> {
  value: T;
  status: VerificationStatus;
  note?: string;
}

export interface BusinessConfig {
  brandName: string;
  legalOrDisplayAltName?: string;
  creativeSignature: string;
  address: {
    street: BusinessField<string>;
    neighborhood: BusinessField<string>;
    landmark: BusinessField<string>;
    city: string;
    country: string;
    coordinates: BusinessField<{ lat: number; lng: number }>;
  };
  contact: {
    phoneDisplay: BusinessField<string>;
    phoneE164: BusinessField<string>;
    whatsappDigits: BusinessField<string>;
    email: BusinessField<string>;
  };
  socials: {
    instagramHandle: BusinessField<string>;
    instagramUrl: BusinessField<string | null>;
    facebookName: BusinessField<string>;
    facebookUrl: BusinessField<string | null>;
    externalReviewsUrl: BusinessField<string | null>;
  };
  operations: {
    openingHoursVerified: boolean;
    openingHoursSummary: BusinessField<string | null>;
    menuPdfUrl: string | null;
    deliveryVerified: boolean;
  };
  assets: {
    officialVectorLogoAvailable: boolean;
    cleanFacadePhotoAvailable: boolean;
  };
}

/**
 * Configuration commerciale centralisée du Café du Rail.
 * Règle stricte : aucune donnée non confirmée par le propriétaire n'est publiée comme définitive.
 * Structure prête à être alimentée par un futur back-office ou CMS.
 */
export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: 'Café du Rail',
  creativeSignature: 'Une escale, mille saveurs.',
  address: {
    street: {
      value: 'Rue Yacine Boubou',
      status: 'pending_owner_confirmation',
      note: 'Répertorié dans le cahier des charges et plusieurs annuaires locaux.',
    },
    neighborhood: {
      value: 'Escale Sud',
      status: 'pending_owner_confirmation',
      note: 'Croisement Rue de Marseille / quartier Escale Sud à Thiès.',
    },
    landmark: {
      value: 'En face de la Clinique La Conception',
      status: 'pending_owner_confirmation',
    },
    city: 'Thiès',
    country: 'Sénégal',
    coordinates: {
      value: { lat: 14.79579, lng: -16.92735 },
      status: 'pending_owner_confirmation',
      note: 'Point de repère de la Clinique La Conception en face (OpenStreetMap node 4502739890).',
    },
  },
  contact: {
    phoneDisplay: {
      value: '+221 77 350 50 50',
      status: 'pending_owner_confirmation',
      note: 'Numéro répertorié à vérifier avant publication publique définitive.',
    },
    phoneE164: {
      value: '+221773505050',
      status: 'pending_owner_confirmation',
    },
    whatsappDigits: {
      value: '221773505050',
      status: 'pending_owner_confirmation',
      note: 'Vérifier que la ligne WhatsApp Business active correspond bien au +221 77 350 50 50.',
    },
    email: {
      value: 'cafedurail@gmail.com',
      status: 'pending_owner_confirmation',
    },
  },
  socials: {
    instagramHandle: {
      value: '@cafedurail',
      status: 'pending_owner_confirmation',
    },
    instagramUrl: {
      value: 'https://www.instagram.com/cafedurail/',
      status: 'pending_owner_confirmation',
    },
    facebookName: {
      value: 'Café du Rail Thiès',
      status: 'pending_owner_confirmation',
    },
    facebookUrl: {
      value: null,
      status: 'pending_owner_confirmation',
    },
    externalReviewsUrl: {
      value: null,
      status: 'pending_owner_confirmation',
    },
  },
  operations: {
    openingHoursVerified: false,
    openingHoursSummary: {
      value: null,
      status: 'pending_owner_confirmation',
      note: 'Les annuaires publient des horaires divergents (fermeture lundi vs ouverture continue). Ne pas publier sans confirmation.',
    },
    menuPdfUrl: null,
    deliveryVerified: false,
  },
  assets: {
    officialVectorLogoAvailable: false,
    cleanFacadePhotoAvailable: false,
  },
};

export function buildWhatsAppUrl(message: string): string {
  const digits = BUSINESS_CONFIG.contact.whatsappDigits.value.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildMapsLinks() {
  const { lat, lng } = BUSINESS_CONFIG.address.coordinates.value;
  return {
    osm: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=18/${lat}/${lng}`,
    googleMaps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Café du Rail Rue Yacine Boubou Thiès Sénégal')}`,
  };
}
