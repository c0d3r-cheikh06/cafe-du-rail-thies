import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useI18n } from '../i18n';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  scrolled: boolean;
}

export function Navbar({ scrolled }: NavbarProps) {
  const { t } = useI18n();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const links = [
    { href: '#escale', label: t.nav.escale },
    { href: '#histoire', label: t.nav.histoire },
    { href: '#carte', label: t.nav.carte },
    { href: '#boutique', label: t.nav.boutique },
    { href: '#galerie', label: t.nav.galerie },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = () => setDrawerOpen(false);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a href="#accueil" className="site-header__brand" aria-label="Le Café du Rail — Retour à l’accueil">
          <BrandLogo variant="medallion" size="sm" />
          <span className="site-header__brand-text">
            <span className="site-header__brand-name">Le Café du Rail</span>
            <span className="site-header__brand-sub">Thiès · Escale Sud</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Navigation principale">
          {links.map((item) => (
            <a key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a href="#reservation" className="btn btn--signal btn--sm">
            {t.nav.reserveAction}
          </a>
          <button
            type="button"
            className="site-header__burger"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            {drawerOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer" role="dialog" aria-label="Menu mobile">
          <nav className="mobile-drawer__nav">
            <a href="#accueil" onClick={handleNavClick}>
              {t.nav.accueil}
            </a>
            {links.map((item) => (
              <a key={item.href} href={item.href} onClick={handleNavClick}>
                {item.label}
              </a>
            ))}
            <a href="#reservation" className="btn btn--signal" onClick={handleNavClick}>
              {t.nav.reserveAction}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
