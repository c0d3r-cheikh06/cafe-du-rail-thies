import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n';
import { BrandLogo } from './BrandLogo';

interface IntroCurtainProps {
  open: boolean;
  onFinish: () => void;
}

/**
 * Séquence d'entrée cinématographique V2 :
 * tracé animé de la double voie métrique, faisceau de phare, sceau officiel,
 * entrée manuelle et raccourci immédiat sans son automatique.
 */
export function IntroCurtain({ open, onFinish }: IntroCurtainProps) {
  const { t } = useI18n();
  const skipBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    skipBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFinish();
    };
    window.addEventListener('keydown', onKeyDown);

    const timer = window.setTimeout(() => {
      onFinish();
    }, 3400);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(timer);
    };
  }, [open, onFinish]);

  if (!open) return null;

  return (
    <div
      className="intro-curtain"
      role="dialog"
      aria-modal="true"
      aria-label={t.intro.headline}
    >
      <div className="intro-curtain__beam" aria-hidden="true" />

      <svg
        className="intro-curtain__svg-rails"
        viewBox="0 0 1200 110"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,78 Q600,14 1200,78"
          fill="none"
          stroke="rgba(218, 217, 22, 0.72)"
          strokeWidth="2.5"
          className="intro-curtain__rail-draw"
        />
        <path
          d="M0,92 Q600,28 1200,92"
          fill="none"
          stroke="rgba(25, 138, 161, 0.85)"
          strokeWidth="3"
          className="intro-curtain__rail-draw intro-curtain__rail-draw--delayed"
        />
      </svg>

      <div className="intro-curtain__content">
        <p className="intro-curtain__station">{t.intro.stationTag}</p>
        <div className="intro-curtain__logo-wrap">
          <BrandLogo variant="hero-seal" size="lg" />
        </div>
        <h2 className="intro-curtain__title">{t.intro.headline}</h2>
        <p className="intro-curtain__subline">{t.intro.subline}</p>

        <div className="intro-curtain__actions">
          <button type="button" className="btn btn--signal" onClick={onFinish}>
            <span>{t.intro.enterCta}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>

          <button
            ref={skipBtnRef}
            type="button"
            className="intro-curtain__skip"
            onClick={onFinish}
          >
            {t.intro.skipCta}
          </button>
        </div>
      </div>
    </div>
  );
}
