import { useCallback, useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Expand, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { BOUTIQUE_PILLARS, BOUTIQUE_PRODUCTS } from '../data/boutique';
import { buildWhatsAppUrl } from '../data/business';
import { useI18n } from '../i18n';
import { PlatformBadge, RailDivider } from './RailArtifacts';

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
    id: 'facade-main',
    src: '/assets/photos/facade-architectural.webp',
    alt: 'Façade réelle du Café du Rail à Thiès avec mur bleu pétrole, bois et plantes',
    title: 'Façade Rue Yacine Boubou',
    caption: 'Cadrage architectural réel : enseigne en lattes bois, murs bleu pétrole et parvis ombragé.',
    credit: 'Référence fournie (capture Google Maps cadrée — prise de vue HD prévue).',
    layout: 'wide',
  },
  {
    id: 'concept-store',
    src: '/assets/photos/facade-concept-store.webp',
    alt: 'Mur bois du concept store et fenêtre à grille métallique noire au Café du Rail',
    title: 'L’espace Concept Store & Verrière',
    caption: 'Bardage bois horizontal, store rayé et ferronnerie sombre caractéristiques de la devanture.',
    credit: 'Référence fournie (détail façade réelle du Café du Rail).',
    layout: 'tall',
  },
  {
    id: 'enseigne-bois',
    src: '/assets/photos/facade-enseigne-bois.webp',
    alt: 'Enseigne en bois Café du Rail Restaurant en lettres turquoise et rails vert et bleu',
    title: 'L’enseigne sur claustra bois',
    caption: 'Détail du lettrage manuscrit en relief et des deux courbes ferroviaires de l’enseigne.',
    credit: 'Référence fournie (détail façade réelle du Café du Rail).',
    layout: 'square',
  },
  {
    id: 'archive-thies',
    src: '/assets/history/thies-gare-aof-fortier.webp',
    alt: 'Photographie historique de la gare ferroviaire de Thiès par François-Edmond Fortier',
    title: 'Archive patrimoine · Gare de Thiès',
    caption: 'Document historique illustrant l’architecture ferroviaire qui inspire le nom du lieu.',
    credit: 'François-Edmond Fortier (1862–1928) — Domaine Public (Wikimedia Commons).',
    layout: 'square',
  },
];

export function BoutiqueAndGallerySection() {
  const { t } = useI18n();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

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
      {/* SECTION E — LA BOUTIQUE LOCALE */}
      <section id="boutique" className="section section--timber boutique-section">
        <div className="container">
          <div className="boutique-grid">
            <div className="boutique-copy">
              <PlatformBadge label={t.boutique.platformTag} tone="dark" />
              <h2 className="section-title section-title--light">{t.boutique.title}</h2>
              <p className="section-lead section-lead--light">{t.boutique.lead}</p>

              <div className="boutique-pillars">
                {BOUTIQUE_PILLARS.map((pillar) => (
                  <article key={pillar.code} className="boutique-pillar">
                    <span className="mono-tag">{pillar.code}</span>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.detail}</p>
                  </article>
                ))}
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

            <div className="boutique-visual">
              <figure className="timber-frame">
                <img
                  src="/assets/photos/facade-concept-store.webp"
                  alt="Espace concept store sur la façade en bois du Café du Rail"
                  width={530}
                  height={410}
                  loading="lazy"
                />
                <figcaption>
                  Façade « concept store » réelle — bois naturel, store rayé et ferronnerie.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F — GALERIE AUTHENTIQUE */}
      <section id="galerie" className="section section--ivory galerie-section">
        <div className="container">
          <div className="section-header-split">
            <div>
              <PlatformBadge label={t.galerie.platformTag} tone="light" />
              <h2 className="section-title">{t.galerie.title}</h2>
            </div>
            <p className="section-lead">{t.galerie.lead}</p>
          </div>

          <div className="galerie-mosaic">
            {VERIFIED_GALLERY_ITEMS.map((item, index) => (
              <figure
                key={item.id}
                className={`galerie-item galerie-item--${item.layout}`}
              >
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
        </div>
      </section>

      {/* SECTION G — L'EXPÉRIENCE */}
      <section id="experience" className="section section--sand experience-section">
        <div className="container">
          <PlatformBadge label={t.experience.platformTag} tone="light" />
          <h2 className="section-title">{t.experience.title}</h2>
          <p className="section-lead">{t.experience.lead}</p>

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
      </section>

      {/* LIGHTBOX ACCESSIBLE */}
      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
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
                <button
                  type="button"
                  onClick={prevPhoto}
                  aria-label={t.galerie.prevPhotoLabel}
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={nextPhoto}
                  aria-label={t.galerie.nextPhotoLabel}
                >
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
