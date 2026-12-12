import { useScrollReveal } from '../hooks/useScrollReveal';
import { useI18n } from '../i18n';
import { publicAsset } from '../utils/assets';
import { PlatformBadge, RailDivider, ScenicRailWindow } from './RailArtifacts';

const MATERIAL_SWATCHES = [
  { hex: '#3B5257', label: 'Pétrole façade' },
  { hex: '#826544', label: 'Bois claustra' },
  { hex: '#2C2624', label: 'Carreau espresso' },
  { hex: '#198AA1', label: 'Turquoise rail' },
  { hex: '#DAD916', label: 'Signal citron' },
];

export function EscaleSection() {
  const { t } = useI18n();
  const { pillars } = t.escale;
  const { ref, revealed } = useScrollReveal(0.1);

  const editorialIndex = [
    { num: '01', ...pillars.restaurant },
    { num: '02', ...pillars.cafe },
    { num: '03', ...pillars.teaRoom },
    { num: '04', ...pillars.conceptStore },
  ];

  return (
    <section id="escale" className="corridor-section corridor-section--left-sheet">
      <div className="corridor-grid">
        {/* Feuillet éditorial solide à gauche (58%) laissant la voie 3D respirer à droite (42%) */}
        <div
          ref={ref}
          className={`corridor-sheet corridor-sheet--ivory reveal-block ${revealed ? 'is-revealed' : ''}`}
        >
          <div className="corridor-sheet__inner">
            <PlatformBadge label={t.escale.platformTag} tone="light" />
            <h2 className="section-title">{t.escale.title}</h2>
            <p className="section-lead">{t.escale.lead}</p>

            {/* Grande mise en scène éditoriale unique de la façade réelle */}
            <figure className="escale-hero-photo">
              <div className="escale-hero-photo__frame">
                <img
                  src={publicAsset('assets/photos/facade-architectural.webp')}
                  alt="Façade architecturale réelle du Café du Rail rue Yacine Boubou à Thiès"
                  width={859}
                  height={590}
                  loading="lazy"
                />
              </div>
              <figcaption className="escale-hero-photo__caption">
                <div>
                  <strong>{t.escale.architectureNoteTitle}</strong>
                  <span>{t.hero.facadeCaption}</span>
                </div>
                <ul className="swatch-strip" aria-label="Palette extraite de la façade">
                  {MATERIAL_SWATCHES.map((sw) => (
                    <li key={sw.hex} className="swatch-strip__item" title={sw.label}>
                      <span
                        className="swatch-strip__dot"
                        style={{ backgroundColor: sw.hex }}
                        aria-hidden="true"
                      />
                      <span>{sw.label}</span>
                    </li>
                  ))}
                </ul>
              </figcaption>
            </figure>

            {/* Index éditorial structuré par filets fins (remplace les 4 cartes arrondies) */}
            <ol className="editorial-index">
              {editorialIndex.map((item) => (
                <li key={item.num} className="editorial-index__row">
                  <span className="editorial-index__num">{item.num}</span>
                  <div className="editorial-index__body">
                    <div className="editorial-index__head">
                      <h3>{item.title}</h3>
                      <span className="mono-tag">{item.code}</span>
                    </div>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <RailDivider tone="light" />
          </div>
        </div>

        {/* Couloir ouvert sur le trajet continu du train (visible à droite sur desktop, fenêtre dédiée sur mobile) */}
        <div className="corridor-lane">
          <div className="corridor-lane__badge">
            <span className="mono-tag">QUAI 02 · PASSAGE EN VOIE PARALLÈLE</span>
          </div>
          <ScenicRailWindow
            code="PASSAGE QUAI 02"
            caption="Le convoi longe les abords de l’établissement"
            compact
          />
        </div>
      </div>
    </section>
  );
}
