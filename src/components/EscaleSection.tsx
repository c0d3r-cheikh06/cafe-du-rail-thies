import { Coffee, Compass, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useI18n } from '../i18n';
import { PlatformBadge, RailDivider } from './RailArtifacts';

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

  return (
    <section id="escale" className="section section--ivory escale-section">
      <div className="container">
        <div className="escale-layout">
          <div className="escale-manifesto">
            <PlatformBadge label={t.escale.platformTag} tone="light" />
            <h2 className="section-title">{t.escale.title}</h2>
            <p className="section-lead">{t.escale.lead}</p>

            <div className="escale-architecture-box">
              <div className="escale-architecture-box__media">
                <img
                  src="/assets/photos/facade-enseigne-bois.webp"
                  alt="Enseigne en lattes de bois Café du Rail Restaurant sur la façade de Thiès"
                  width={354}
                  height={217}
                  loading="lazy"
                />
              </div>
              <div className="escale-architecture-box__copy">
                <h3>{t.escale.architectureNoteTitle}</h3>
                <p>{t.escale.architectureNoteBody}</p>
                <ul className="swatch-strip" aria-label="Palette architecturale extraite de la façade">
                  {MATERIAL_SWATCHES.map((sw) => (
                    <li key={sw.hex} className="swatch-strip__item">
                      <span
                        className="swatch-strip__dot"
                        style={{ backgroundColor: sw.hex }}
                        aria-hidden="true"
                      />
                      <span>{sw.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="escale-mosaic">
            <article className="escale-pillar escale-pillar--feature">
              <div className="escale-pillar__head">
                <span className="mono-tag">{pillars.restaurant.code}</span>
                <UtensilsCrossed size={20} aria-hidden="true" />
              </div>
              <h3>{pillars.restaurant.title}</h3>
              <p>{pillars.restaurant.body}</p>
            </article>

            <article className="escale-pillar escale-pillar--timber">
              <div className="escale-pillar__head">
                <span className="mono-tag">{pillars.conceptStore.code}</span>
                <ShoppingBag size={20} aria-hidden="true" />
              </div>
              <h3>{pillars.conceptStore.title}</h3>
              <p>{pillars.conceptStore.body}</p>
            </article>

            <article className="escale-pillar escale-pillar--ivory">
              <div className="escale-pillar__head">
                <span className="mono-tag">{pillars.cafe.code}</span>
                <Coffee size={20} aria-hidden="true" />
              </div>
              <h3>{pillars.cafe.title}</h3>
              <p>{pillars.cafe.body}</p>
            </article>

            <article className="escale-pillar escale-pillar--outline">
              <div className="escale-pillar__head">
                <span className="mono-tag">{pillars.teaRoom.code}</span>
                <Compass size={20} aria-hidden="true" />
              </div>
              <h3>{pillars.teaRoom.title}</h3>
              <p>{pillars.teaRoom.body}</p>
            </article>
          </div>
        </div>

        <RailDivider tone="light" />
      </div>
    </section>
  );
}
