import { useMemo, useState } from 'react';
import { CalendarCheck, FileText, Info, MessageCircle, Sparkles } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../data/business';
import {
  MENU_CATEGORIES,
  formatPriceFcfa,
  getActiveVerifiedItems,
  type MenuCategoryId,
} from '../data/menu';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useI18n } from '../i18n';
import { PlatformBadge, RailDivider, ScenicRailWindow } from './RailArtifacts';

export function CarteSection() {
  const { t } = useI18n();
  const [activeCategoryId, setActiveCategoryId] = useState<MenuCategoryId>(MENU_CATEGORIES[0].id);
  const { ref, revealed } = useScrollReveal(0.08);

  const verifiedItems = useMemo(() => getActiveVerifiedItems(), []);
  const momentSuggestions = useMemo(
    () => verifiedItems.filter((item) => item.isMomentSuggestion),
    [verifiedItems]
  );

  const activeCategory = useMemo(
    () => MENU_CATEGORIES.find((c) => c.id === activeCategoryId) ?? MENU_CATEGORIES[0],
    [activeCategoryId]
  );

  const categoryItems = useMemo(
    () => verifiedItems.filter((item) => item.categoryId === activeCategory.id),
    [verifiedItems, activeCategory.id]
  );

  const whatsAppMenuHref = buildWhatsAppUrl(t.carte.whatsAppMenuPrefill);

  return (
    <section id="carte" className="corridor-section corridor-section--right-sheet">
      <div className="corridor-grid corridor-grid--right">
        {/* Couloir ouvert à gauche sur desktop : le train accompagne la consultation de la carte */}
        <div className="corridor-lane corridor-lane--left">
          <div className="corridor-lane__badge">
            <span className="mono-tag">QUAI 04 · WAGON-RESTAURANT EN MARCHE</span>
          </div>
          <ScenicRailWindow
            code="VOIE GASTRONOMIQUE"
            caption="Le train poursuit sa route vers la table du Café du Rail"
            compact
          />
        </div>

        {/* Grand feuillet gastronomique à droite (64%) */}
        <div
          ref={ref}
          className={`corridor-sheet corridor-sheet--ivory-right reveal-block ${revealed ? 'is-revealed' : ''}`}
        >
          <div className="corridor-sheet__inner">
            <div className="carte-header">
              <div>
                <PlatformBadge label={t.carte.platformTag} tone="light" />
                <h2 className="section-title">{t.carte.title}</h2>
                <p className="section-lead">{t.carte.lead}</p>
              </div>

              <div className="carte-header__actions">
                <a
                  href={whatsAppMenuHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--petrol"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>{t.carte.askMenuWhatsApp}</span>
                </a>
                <a href="#reservation" className="btn btn--signal">
                  <CalendarCheck size={17} aria-hidden="true" />
                  <span>{t.carte.reserveFromMenu}</span>
                </a>
              </div>
            </div>

            <div className="validation-banner" role="note">
              <Info size={20} className="validation-banner__icon" aria-hidden="true" />
              <div>
                <strong>{t.carte.validationBannerTitle}</strong>
                <p>{t.carte.validationBannerBody}</p>
              </div>
            </div>

            <div className="moments-panel">
              <div className="moments-panel__head">
                <span className="mono-tag">
                  <Sparkles size={13} aria-hidden="true" /> {t.carte.momentsTitle}
                </span>
                {BUSINESS_CONFIG.operations.menuPdfUrl ? (
                  <a
                    href={BUSINESS_CONFIG.operations.menuPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="moments-panel__pdf"
                  >
                    <FileText size={15} aria-hidden="true" />
                    <span>Carte PDF</span>
                  </a>
                ) : (
                  <span className="moments-panel__pdf-note">{t.carte.pdfUnavailableNote}</span>
                )}
              </div>

              {momentSuggestions.length > 0 ? (
                <div className="moments-list">
                  {momentSuggestions.map((dish) => (
                    <article key={dish.id} className="dish-row">
                      <div className="dish-row__info">
                        <h4>{dish.name}</h4>
                        {dish.shortDescription && <p>{dish.shortDescription}</p>}
                      </div>
                      {typeof dish.priceFcfa === 'number' && (
                        <span className="dish-row__price">{formatPriceFcfa(dish.priceFcfa)}</span>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="moments-panel__empty">{t.carte.momentsEmptyText}</p>
              )}
            </div>

            <div className="carte-tabs-wrap">
              <div className="carte-tabs" role="tablist" aria-label={t.carte.categoriesTitle}>
                {MENU_CATEGORIES.map((cat) => {
                  const selected = cat.id === activeCategory.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      id={`tab-${cat.id}`}
                      aria-controls={`panel-${cat.id}`}
                      className={`carte-tab ${selected ? 'is-active' : ''}`}
                      onClick={() => setActiveCategoryId(cat.id)}
                    >
                      <span className="carte-tab__code">{cat.platformCode}</span>
                      <span className="carte-tab__label">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              id={`panel-${activeCategory.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeCategory.id}`}
              className="carte-sheet"
            >
              <div className="carte-sheet__head">
                <div>
                  <span className="mono-tag">{activeCategory.platformCode}</span>
                  <h3>{activeCategory.label}</h3>
                  <p>{activeCategory.editorialLead}</p>
                </div>
                <span className="status-pill status-pill--pending">
                  {categoryItems.length > 0
                    ? `${categoryItems.length} références validées`
                    : t.carte.itemsCountZeroLabel}
                </span>
              </div>

              {categoryItems.length > 0 ? (
                <div className="carte-dish-columns">
                  {categoryItems.map((dish) => (
                    <article key={dish.id} className="dish-entry">
                      {dish.image?.verified && (
                        <img
                          src={dish.image.src}
                          alt={dish.image.alt}
                          className="dish-entry__thumb"
                          loading="lazy"
                        />
                      )}
                      <div className="dish-entry__body">
                        <div className="dish-entry__top">
                          <h4>{dish.name}</h4>
                          {typeof dish.priceFcfa === 'number' && (
                            <span className="dish-entry__price">{formatPriceFcfa(dish.priceFcfa)}</span>
                          )}
                        </div>
                        {dish.shortDescription && <p>{dish.shortDescription}</p>}
                        {dish.keyIngredients && dish.keyIngredients.length > 0 && (
                          <p className="dish-entry__meta">
                            Ingrédients : {dish.keyIngredients.join(', ')}
                          </p>
                        )}
                        {dish.allergens && dish.allergens.length > 0 && (
                          <p className="dish-entry__allergens">
                            Allergènes : {dish.allergens.join(', ')}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="carte-sheet__placeholder">
                  <p className="carte-sheet__tracks-title">{t.carte.tracksExploredLabel}</p>
                  <ul className="carte-sheet__tracks">
                    {activeCategory.tracksExplored.map((track) => (
                      <li key={track}>{track}</li>
                    ))}
                  </ul>
                  <div className="carte-sheet__cta-row">
                    <a
                      href={buildWhatsAppUrl(
                        `Bonjour Le Café du Rail, je souhaiterais connaître vos propositions actuelles dans la catégorie « ${activeCategory.label} ».`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline-dark btn--sm"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>Demander cette rubrique sur WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <RailDivider tone="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
