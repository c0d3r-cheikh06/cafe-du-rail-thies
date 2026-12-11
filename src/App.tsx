import { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarCheck, Utensils } from 'lucide-react';
import { BoutiqueAndGallerySection } from './components/BoutiqueAndGallerySection';
import { CarteSection } from './components/CarteSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { EscaleSection } from './components/EscaleSection';
import { HeroSection } from './components/HeroSection';
import { HistoireSection } from './components/HistoireSection';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { JourneyTracker } from './components/RailArtifacts';
import { RailwayStage } from './components/RailwayStage';
import { ReservationSection } from './components/ReservationSection';
import { useI18n } from './i18n';

const INTRO_STORAGE_KEY = 'cafe_du_rail_intro_seen_v1';

function prefersReducedMotionQuery(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const { t } = useI18n();
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => prefersReducedMotionQuery());
  const [introOpen, setIntroOpen] = useState<boolean>(() => {
    if (prefersReducedMotionQuery()) return false;
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('skipIntro') === '1') return false;
      return window.localStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolledHeader, setScrolledHeader] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const closeIntro = useCallback(() => {
    setIntroOpen(false);
    try {
      window.localStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignorer si stockage local restreint
    }
  }, []);

  const replayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    setIntroOpen(true);
  }, [reducedMotion]);

  useEffect(() => {
    let ticking = false;
    const sectionIds = [
      'accueil',
      'escale',
      'histoire',
      'carte',
      'boutique',
      'galerie',
      'experience',
      'reservation',
      'contact',
    ];

    const update = () => {
      ticking = false;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrollProgress(Math.min(1, Math.max(0, y / docHeight)));
      setScrolledHeader(y > 48);

      const probeY = window.innerHeight * 0.36;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const journeyStops = useMemo(
    () => [
      { id: 'accueil', code: 'Q01', label: t.nav.accueil },
      { id: 'escale', code: 'Q02', label: t.nav.escale },
      { id: 'histoire', code: 'Q03', label: t.nav.histoire },
      { id: 'carte', code: 'Q04', label: t.nav.carte },
      { id: 'boutique', code: 'Q05', label: t.nav.boutique },
      { id: 'galerie', code: 'Q06', label: t.nav.galerie },
      { id: 'reservation', code: 'Q08', label: t.nav.reservation },
      { id: 'contact', code: 'FIN', label: t.nav.contact },
    ],
    [t]
  );

  // Mettre le rendu 3D en veille dès que la gastronomie et les formulaires prennent 100% de l'écran
  const trainActive = activeSection === 'accueil' || activeSection === 'escale' || activeSection === 'histoire' || scrollProgress < 0.56;

  return (
    <div className="app-shell">
      <a href="#contenu-principal" className="skip-to-content">
        Aller au contenu principal
      </a>

      <RailwayStage
        scrollProgress={scrollProgress}
        active={trainActive}
        reducedMotion={reducedMotion}
      />

      <Navbar scrolled={scrolledHeader} />
      <JourneyTracker activeSection={activeSection} items={journeyStops} />

      <main id="contenu-principal" className="main-flow">
        <HeroSection />
        <EscaleSection />
        <HistoireSection />
        <CarteSection />
        <BoutiqueAndGallerySection />
        <ReservationSection />
        <ContactAndFooter onReplayIntro={replayIntro} />
      </main>

      {/* Barre d'accès rapide mobile (Section 10.1 & 13) */}
      <div className={`mobile-quick-bar ${scrolledHeader ? 'is-visible' : ''}`}>
        <a href="#carte" className="mobile-quick-bar__btn mobile-quick-bar__btn--menu">
          <Utensils size={16} aria-hidden="true" />
          <span>{t.nav.carte}</span>
        </a>
        <a href="#reservation" className="mobile-quick-bar__btn mobile-quick-bar__btn--book">
          <CalendarCheck size={16} aria-hidden="true" />
          <span>{t.nav.reserveAction}</span>
        </a>
      </div>

      <IntroCurtain open={introOpen} onFinish={closeIntro} />
    </div>
  );
}
