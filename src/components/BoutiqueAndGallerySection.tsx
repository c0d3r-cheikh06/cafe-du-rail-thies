import { useCallback, useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Expand, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { BOUTIQUE_PILLARS, BOUTIQUE_PRODUCTS } from '../data/boutique';
import { buildWhatsAppUrl } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useI18n } from '../i18n';
import { publicAsset } from '../utils/assets';
import { PlatformBadge, RailDivider, ScenicRailWindow } from './RailArtifacts';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  credit: string;
  layout: 'wide' | 'tall' | 'square';
}

const VERIFIED_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'enseigne-bois',
    src: publicAsset('assets/photos/facade-enseigne-bois.webp'),
    alt: 'Enseigne en lattes de bois Café du Rail Restaurant en lettres turquoise',
    title: 'L’enseigne sur claustra bois',
    caption: 'Lettrage manuscrit en relief et double rail peint sur lattes de bois doré.',
    credit: 'Référence fournie (détail façade réelle du Café du Rail à Thiès).',
    layout: 'wide',
  },
  {
    id: 'ferronnerie-cactus',
    src: publicAsset('assets/photos/facade-ferronnerie-cactus.webp'),
    alt: 'Mur bleu pétrole, ferronnerie sombre, carrelage charbon et cactus en pot',
    title: 'Bleu pétrole, ferronnerie & cactus',
    caption: 'Verrières industrielles à petits carreaux, soubassement charbon et plantes en pots.',
    credit: 'Référence fournie (détail façade réelle du Café du Rail à Thiès).',
    layout: 'tall',
  },
  {
    id: 'terrasse-ombre',
    src: publicAsset('assets/photos/facade-terrasse-ombre.webp'),
    alt: 'Seuil d’entrée ombragé, plante en pot et marches carrelées du Café du Rail',
    title: 'Le seuil ombragé du parvis',
    caption: 'Ombre portée des arbres sur le parvis et accès vers l’intérieur du restaurant.',
    credit: 'Référence fournie (détail façade réelle du Café du Rail à Thiès).',
    layout: 'square',
  },
];

export function BoutiqueAndGallerySection() {
  const { t } = useI18n();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const { ref: boutiqueRef, revealed: boutiqueRevealed } = useScrollReveal(0.1);
  const { ref: galerieRef, revealed: galerieRevealed } = useScrollReveal(0.1);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevPhoto = useCallback(() => {
    setLightboxIdx((idx) =>
      idx === null ? null : (idx - 1 + VERIFIED_GALLERY_ITEMS.length) % VERIFIED_GALLERY_ITEMS.length
    );
  }, []);
  const nextPhoto = useCallback(() => {
    setLightboxIdx((idx) => (idx === null ? null : (idx + 1) % VERIFIED_GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'ArrowRight') nextPhoto();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, closeLightbox, prevPhoto, nextPhoto]);

  const activePhoto = lightboxIdx !== null ? VERIFIED_GALLERY_ITEMS[lightboxIdx] : null;
  const verifiedProducts = BOUTIQUE_PRODUCTS.filter((p) => p.verifiedByOwner);

  return (
    <>
      {/* SECTION E — CONCEPT STORE (Bois & laiton à gauche, train doré à droite) */}
      <section id="boutique" className="corridor-section corridor-section--left-sheet">
        <div className="corridor-grid">
          <div
            ref={boutiqueRef}
            className={`corridor-sheet corridor-sheet--timber reveal-block ${boutiqueRevealed ? 'is-revealed' : ''}`}
          >
            <div className="corridor-sheet__inner">
              <PlatformBadge label={t.boutique.platformTag} tone="dark" />
              <h2 className="section-title section-title--light">{t.boutique.title}</h2>
              <p className="section-lead section-lead--light">{t.boutique.lead}</p>

              <div className="boutique-editorial-split">
                <figure className="timber-frame">
                  <img
                    src={publicAsset('assets/photos/facade-concept-store.webp')}
                    alt="Bardage bois et store du concept store sur la façade du Café du Rail"
                    width={360}
                    height={375}
                    loading="lazy"
                  />
                  <figcaption>Bardage bois « concept store » et store rayé de l’établissement.</figcaption>
                </figure>

                <ol className="boutique-atelier-list">
                  {BOUTIQUE_PILLARS.map((pillar) => (
                    <li key={pillar.code} className="boutique-atelier-item">
                      <span className="mono-tag">{pillar.code}</span>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {verifiedProducts.length > 0 ? (
                <div className="boutique-products-list">
                  {verifiedProducts.map((prod) => (
                    <div key={prod.id} className="boutique-product-row">
                      <strong>{prod.name}</strong>
                      <p>{prod.description}</p>
                      {prod.origin && <small>Origine : {prod.origin}</small>}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="boutique-status-note">
                  <ShoppingBag size={16} aria-hidden="true" />
                  <span>{t.boutique.statusNotice}</span>
                </p>
              )}

              <a
                href={buildWhatsAppUrl(t.boutique.whatsAppBoutiquePrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--signal"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>{t.boutique.askBoutiqueWhatsApp}</span>
              </a>
            </div>
          </div>

          <div className="corridor-lane">
            <div className="corridor-lane__badge">
              <span className="mono-tag">QUAI 05 · TRAVELLING ARRIÈRE 3/4</span>
            </div>
            <ScenicRailWindow
              code="ATELIER & TERROIR"
              caption="Perspective trois-quarts arrière sous lumière dorée de fin d’après-midi"
              compact
            />
          </div>
        </div>
      </section>

      {/* SECTION F — GALERIE AUTHENTIQUE + SECTION G L'EXPÉRIENCE + BAIE DIAGONALE */}
      <section id="galerie" className="galerie-stage-wrapper">
        <div className="section section--sand galerie-section">
          <div
            ref={galerieRef}
            className={`container reveal-block ${galerieRevealed ? 'is-revealed' : ''}`}
          >
            <div className="section-header-split">
              <div>
                <PlatformBadge label={t.galerie.platformTag} tone="light" />
                <h2 className="section-title">{t.galerie.title}</h2>
              </div>
              <p className="section-lead">{t.galerie.lead}</p>
            </div>

            <div className="galerie-mosaic">
              {VERIFIED_GALLERY_ITEMS.map((item, index) => (
                <figure key={item.id} className={`galerie-item galerie-item--${item.layout}`}>
                  <button
                    type="button"
                    className="galerie-item__trigger"
                    onClick={() => setLightboxIdx(index)}
                    aria-label={`${t.galerie.openLightboxLabel} : ${item.title}`}
                  >
                    <img src={item.src} alt={item.alt} loading="lazy" />
                    <span className="galerie-item__zoom" aria-hidden="true">
                      <Expand size={16} />
                    </span>
                  </button>
                  <figcaption className="galerie-item__meta">
                    <strong>{item.title}</strong>
                    <span>{item.caption}</span>
                  </figcaption>
                </figure>
              ))}

              <aside className="galerie-pending-card">
                <Camera size={24} aria-hidden="true" />
                <span className="mono-tag">REPORTAGE À VENIR</span>
                <h3>{t.galerie.shootPendingTitle}</h3>
                <p>{t.galerie.shootPendingBody}</p>
              </aside>
            </div>

            <RailDivider tone="light" />

            <div id="experience" className="experience-ribbon">
              <div className="experience-ribbon__head">
                <PlatformBadge label={t.experience.platformTag} tone="light" />
                <h2 className="experience-ribbon__title">{t.experience.title}</h2>
              </div>
              <div className="experience-bands">
                {t.experience.moments.map((m) => (
                  <article key={m.code} className="experience-band">
                    <span className="mono-tag">{m.code}</span>
                    <h3>{m.title}</h3>
                    <p>{m.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Baie panoramique ouverte sur le convoi au passage de la galerie */}
        <div className="galerie-scenic-pass">
          <div className="scenic-rail-window__hud">
            <span className="mono-tag">QUAI 06 · VUE PANORAMIQUE LARGE</span>
            <span className="scenic-rail-window__text">
              Derniers kilomètres avant l’entrée en gare de destination
            </span>
          </div>
        </div>
      </section>

      {activePhoto && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={activePhoto.title}>
          <button
            type="button"
            className="lightbox__backdrop"
            aria-label={t.galerie.closeLightboxLabel}
            onClick={closeLightbox}
          />
          <div className="lightbox__panel">
            <button
              type="button"
              className="lightbox__close"
              onClick={closeLightbox}
              aria-label={t.galerie.closeLightboxLabel}
            >
              <X size={22} />
            </button>
            <div className="lightbox__media">
              <img src={activePhoto.src} alt={activePhoto.alt} />
            </div>
            <div className="lightbox__footer">
              <div>
                <h3>{activePhoto.title}</h3>
                <p>{activePhoto.caption}</p>
                <small>{activePhoto.credit}</small>
              </div>
              <div className="lightbox__nav">
                <button type="button" onClick={prevPhoto} aria-label={t.galerie.prevPhotoLabel}>
                  <ChevronLeft size={20} />
                </button>
                <button type="button" onClick={nextPhoto} aria-label={t.galerie.nextPhotoLabel}>
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
