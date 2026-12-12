import { BookOpen, Clock3 } from 'lucide-react';
import { CAFE_DU_RAIL_STORY_SLOT, THIES_RAILWAY_MILESTONES } from '../data/history';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useI18n } from '../i18n';
import { publicAsset } from '../utils/assets';
import { PlatformBadge } from './RailArtifacts';

export function HistoireSection() {
  const { t } = useI18n();
  const { ref, revealed } = useScrollReveal(0.1);

  return (
    <section id="histoire" className="histoire-section">
      {/* Acte supérieur : manifeste et archive historique Fortier */}
      <div className="histoire-top-band">
        <div className="container histoire-header">
          <div className="histoire-header__text">
            <PlatformBadge label={t.histoire.platformTag} tone="dark" />
            <h2 className="section-title section-title--light">{t.histoire.title}</h2>
            <p className="section-lead section-lead--light">{t.histoire.lead}</p>
          </div>

          <figure className="archive-card">
            <img
              src={publicAsset('assets/history/thies-gare-aof-fortier.webp')}
              alt="Carte postale ancienne de la gare ferroviaire de Thiès par François-Edmond Fortier"
              width={960}
              height={613}
              loading="lazy"
            />
            <figcaption>
              <strong>Archive historique · Gare de Thiès</strong>
              <span>
                Photographie : François-Edmond Fortier (1862–1928) · Domaine Public (Wikimedia Commons)
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Baie panoramique centrale ouverte sur le travelling latéral du train devant KM 70 */}
      <div className="histoire-scenic-window">
        <div className="histoire-scenic-window__caption">
          <span className="mono-tag">TRAVELLING SUR VOIE MÉTRIQUE · KM 70</span>
          <p>{t.histoire.trainPanelCaption}</p>
        </div>
      </div>

      {/* Frise documentaire vérifiée & dossier fondateurs */}
      <div className="histoire-bottom-band">
        <div
          ref={ref}
          className={`container histoire-grid reveal-block ${revealed ? 'is-revealed' : ''}`}
        >
          <ol className="railway-timeline" aria-label="Chronologie ferroviaire vérifiée de Thiès">
            {THIES_RAILWAY_MILESTONES.map((step) => (
              <li key={step.year} className="railway-timeline__item">
                <div className="railway-timeline__marker" aria-hidden="true" />
                <div className="railway-timeline__content">
                  <div className="railway-timeline__meta">
                    <span className="railway-timeline__year">{step.year}</span>
                    <span className="mono-tag">{step.stationCode}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.summary}</p>
                  <small className="railway-timeline__source">{step.sourceNote}</small>
                </div>
              </li>
            ))}
          </ol>

          <aside className="establishment-story-box">
            <div className="establishment-story-box__header">
              <BookOpen size={19} aria-hidden="true" />
              <h3>{t.histoire.establishmentBoxTitle}</h3>
            </div>
            <p className="establishment-story-box__anchor">
              {CAFE_DU_RAIL_STORY_SLOT.confirmedNarrativeAnchor}
            </p>
            <div className="status-pill status-pill--pending">
              <Clock3 size={14} aria-hidden="true" />
              <span>En attente de validation propriétaire</span>
            </div>
            <p className="establishment-story-box__note">{t.histoire.establishmentBoxStatus}</p>
            <ul className="establishment-story-box__list">
              {CAFE_DU_RAIL_STORY_SLOT.itemsToConfirmWithOwner.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
