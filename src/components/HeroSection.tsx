import { ArrowDownRight, CalendarCheck, MapPin, MessageCircle, Utensils } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../data/business';
import { useI18n } from '../i18n';
import { PlatformBadge } from './RailArtifacts';

export function HeroSection() {
  const { t } = useI18n();
  const quickWhatsAppUrl = buildWhatsAppUrl(t.carte.whatsAppMenuPrefill);

  return (
    <section id="accueil" className="hero-section">
      <div className="container hero-section__inner">
        <div className="hero-section__editorial">
          <PlatformBadge label={t.hero.platformTag} tone="dark" />

          <div className="hero-section__identity">
            <span className="hero-section__brand-kicker">{BUSINESS_CONFIG.brandName}</span>
            <a href="#contact" className="hero-section__location">
              <MapPin size={14} aria-hidden="true" />
              <span>{t.hero.locationChip}</span>
            </a>
          </div>

          <h1 className="hero-section__title">
            Une escale, <em className="hero-section__title-italic">mille saveurs.</em>
          </h1>

          <p className="hero-section__subtitle">{t.hero.subtitle}</p>

          <div className="hero-section__ctas">
            <a href="#carte" className="btn btn--petrol">
              <Utensils size={17} aria-hidden="true" />
              <span>{t.hero.primaryCta}</span>
            </a>
            <a href="#reservation" className="btn btn--signal">
              <CalendarCheck size={17} aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </a>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost-light"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>{t.hero.tertiaryCta}</span>
            </a>
          </div>
        </div>

        {/* Fenêtre dégagée sur la locomotive 3D sur mobile & tablette portrait */}
        <div className="hero-section__mobile-stage-spacer" aria-hidden="true">
          <span className="mono-tag">LOCOMOTIVE ALSTHOM · VOIE MÉTRIQUE THIÈS</span>
        </div>
      </div>

      <div className="container hero-section__bottom-cue">
        <a href="#escale" className="scroll-cue">
          <span className="scroll-cue__line" aria-hidden="true" />
          <span>{t.hero.trainScrollHint}</span>
          <ArrowDownRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
