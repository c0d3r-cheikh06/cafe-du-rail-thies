export type SupportedLocale = 'fr' | 'en';

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  intro: {
    stationTag: string;
    headline: string;
    subline: string;
    enterCta: string;
    skipCta: string;
  };
  nav: {
    accueil: string;
    escale: string;
    histoire: string;
    carte: string;
    boutique: string;
    galerie: string;
    reservation: string;
    contact: string;
    reserveAction: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    platformTag: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    tertiaryCta: string;
    locationChip: string;
    facadeCaption: string;
    facadeRefNotice: string;
    trainScrollHint: string;
    trainFallbackLabel: string;
  };
  escale: {
    platformTag: string;
    title: string;
    lead: string;
    pillars: {
      restaurant: { code: string; title: string; body: string };
      cafe: { code: string; title: string; body: string };
      teaRoom: { code: string; title: string; body: string };
      conceptStore: { code: string; title: string; body: string };
    };
    architectureNoteTitle: string;
    architectureNoteBody: string;
  };
  histoire: {
    platformTag: string;
    title: string;
    lead: string;
    trainPanelCaption: string;
    establishmentBoxTitle: string;
    establishmentBoxStatus: string;
  };
  carte: {
    platformTag: string;
    title: string;
    lead: string;
    validationBannerTitle: string;
    validationBannerBody: string;
    momentsTitle: string;
    momentsEmptyText: string;
    askMenuWhatsApp: string;
    whatsAppMenuPrefill: string;
    reserveFromMenu: string;
    pdfUnavailableNote: string;
    categoriesTitle: string;
    tracksExploredLabel: string;
    itemsCountZeroLabel: string;
  };
  boutique: {
    platformTag: string;
    title: string;
    lead: string;
    askBoutiqueWhatsApp: string;
    whatsAppBoutiquePrefill: string;
    statusNotice: string;
  };
  galerie: {
    platformTag: string;
    title: string;
    lead: string;
    shootPendingTitle: string;
    shootPendingBody: string;
    openLightboxLabel: string;
    closeLightboxLabel: string;
    prevPhotoLabel: string;
    nextPhotoLabel: string;
  };
  experience: {
    platformTag: string;
    title: string;
    lead: string;
    moments: Array<{ code: string; title: string; description: string }>;
  };
  reservation: {
    platformTag: string;
    ticketHeader: string;
    title: string;
    lead: string;
    noticeImportant: string;
    fields: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      date: string;
      time: string;
      guests: string;
      notes: string;
      notesPlaceholder: string;
    };
    submitWhatsApp: string;
    copyMessageBtn: string;
    copiedFeedback: string;
    previewTitle: string;
    validationErrors: {
      nameRequired: string;
      phoneInvalid: string;
      dateRequired: string;
      timeRequired: string;
      guestsInvalid: string;
    };
    sentTitle: string;
    sentDescription: string;
    resetForm: string;
  };
  contact: {
    platformTag: string;
    title: string;
    lead: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursPendingValue: string;
    socialsLabel: string;
    openOsm: string;
    openGoogleMaps: string;
    callNow: string;
    writeWhatsApp: string;
    unverifiedNote: string;
  };
  footer: {
    signature: string;
    replayIntro: string;
    privacyLink: string;
    privacyTitle: string;
    privacyBody: string[];
    closeModal: string;
    copyright: string;
  };
}
