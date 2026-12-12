import { useScrollReveal } from '../hooks/useScrollReveal';

interface PlatformBadgeProps {
  label: string;
  tone?: 'dark' | 'light';
}

export function PlatformBadge({ label, tone = 'light' }: PlatformBadgeProps) {
  return (
    <div className={`platform-badge platform-badge--${tone}`}>
      <span className="platform-badge__dot" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function RailDivider({ tone = 'light' }: { tone?: 'dark' | 'light' }) {
  const { ref, revealed } = useScrollReveal(0.2);
  return (
    <div
      ref={ref}
      className={`rail-divider rail-divider--${tone} ${revealed ? 'is-revealed' : ''}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 800 18" preserveAspectRatio="none" className="rail-divider__svg">
        <line x1="0" y1="4" x2="800" y2="4" stroke="currentColor" strokeWidth="1.2" className="rail-divider__line" />
        <line x1="0" y1="14" x2="800" y2="14" stroke="currentColor" strokeWidth="1.2" className="rail-divider__line" />
        <line
          x1="0"
          y1="9"
          x2="800"
          y2="9"
          stroke="currentColor"
          strokeWidth="6"
          strokeDasharray="3 21"
          className="rail-divider__sleepers"
        />
      </svg>
    </div>
  );
}

/**
 * Fenêtre scénique dédiée aux écrans étroits (< 980px) et transitions panoramiques,
 * garantissant que la locomotive 3D demeure visible et identifiée à chaque étape.
 */
export function ScenicRailWindow({
  code,
  caption,
  compact = false,
}: {
  code: string;
  caption: string;
  compact?: boolean;
}) {
  return (
    <div className={`scenic-rail-window ${compact ? 'scenic-rail-window--compact' : ''}`}>
      <div className="scenic-rail-window__hud">
        <span className="mono-tag">{code}</span>
        <span className="scenic-rail-window__text">{caption}</span>
      </div>
    </div>
  );
}

interface JourneyHUDProps {
  activeSection: string;
  progress: number;
  stops: Array<{ id: string; label: string; code: string }>;
}

export function JourneyHUD({ activeSection, progress, stops }: JourneyHUDProps) {
  const pct = Math.round(progress * 100);
  const current = stops.find((s) => s.id === activeSection) ?? stops[0];

  return (
    <aside className="journey-hud" aria-label="Avancement du voyage ferroviaire">
      <div className="journey-hud__track" aria-hidden="true">
        <div className="journey-hud__fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="container journey-hud__inner">
        <div className="journey-hud__status">
          <span className="journey-hud__beacon" aria-hidden="true" />
          <span className="journey-hud__code">{current.code}</span>
          <span className="journey-hud__name">{current.label}</span>
          <span className="journey-hud__pct">{pct}%</span>
        </div>

        <nav className="journey-hud__stops" aria-label="Stations du parcours">
          {stops.map((stop) => {
            const isActive = stop.id === activeSection;
            return (
              <a
                key={stop.id}
                href={`#${stop.id}`}
                className={`journey-hud__pill ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span>{stop.code}</span>
                <span className="journey-hud__pill-label">{stop.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
