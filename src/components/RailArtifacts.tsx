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
  return (
    <div className={`rail-divider rail-divider--${tone}`} aria-hidden="true">
      <span className="rail-divider__track" />
      <span className="rail-divider__ties" />
      <span className="rail-divider__track" />
    </div>
  );
}

interface JourneyTrackerProps {
  activeSection: string;
  items: Array<{ id: string; label: string; code: string }>;
}

export function JourneyTracker({ activeSection, items }: JourneyTrackerProps) {
  return (
    <aside className="journey-tracker" aria-label="Progression du parcours sur le site">
      <div className="journey-tracker__rail" aria-hidden="true" />
      <ul>
        {items.map((item) => {
          const isCurrent = activeSection === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`journey-tracker__stop ${isCurrent ? 'is-active' : ''}`}
                aria-current={isCurrent ? 'location' : undefined}
              >
                <span className="journey-tracker__node" aria-hidden="true" />
                <span className="journey-tracker__meta">
                  <span className="journey-tracker__code">{item.code}</span>
                  <span className="journey-tracker__name">{item.label}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
