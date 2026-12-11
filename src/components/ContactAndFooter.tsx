import { useEffect, useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { BUSINESS_CONFIG, buildMapsLinks, buildWhatsAppUrl } from '../data/business';
import { useI18n } from '../i18n';
import { BrandLogo } from './BrandLogo';
import { PlatformBadge } from './RailArtifacts';

interface ContactAndFooterProps {
  onReplayIntro: () => void;
}

export function ContactAndFooter({ onReplayIntro }: ContactAndFooterProps) {
  const { t } = useI18n();
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const maps = buildMapsLinks();
  const waQuick = buildWhatsAppUrl('Bonjour Le Café du Rail, je souhaite obtenir des renseignements pratiques.');

  useEffect(() => {
    if (!privacyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [privacyOpen]);

  return (
    <>
      <section id="contact" className="section section--night contact-section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-info">
              <PlatformBadge label={t.contact.platformTag} tone="dark" />
              <h2 className="section-title section-title--light">{t.contact.title}</h2>
              <p className="section-lead section-lead--light">{t.contact.lead}</p>

              <dl className="contact-list">
                <div className="contact-list__item">
                  <dt>
                    <MapPin size={16} aria-hidden="true" />
                    <span>{t.contact.addressLabel}</span>
                  </dt>
                  <dd>
                    <strong>{BUSINESS_CONFIG.address.street.value}</strong>
                    <span>
                      {BUSINESS_CONFIG.address.landmark.value} · Quartier{' '}
                      {BUSINESS_CONFIG.address.neighborhood.value}, {BUSINESS_CONFIG.address.city},{' '}
                      {BUSINESS_CONFIG.address.country}
                    </span>
                  </dd>
                </div>

                <div className="contact-list__item">
                  <dt>
                    <Phone size={16} aria-hidden="true" />
                    <span>{t.contact.phoneLabel}</span>
                  </dt>
                  <dd>
                    <a href={`tel:${BUSINESS_CONFIG.contact.phoneE164.value}`} className="contact-link-strong">
                      {BUSINESS_CONFIG.contact.phoneDisplay.value}
                    </a>
                    <small>{t.contact.unverifiedNote}</small>
                  </dd>
                </div>

                <div className="contact-list__item">
                  <dt>
                    <Mail size={16} aria-hidden="true" />
                    <span>{t.contact.emailLabel}</span>
                  </dt>
                  <dd>
                    <a href={`mailto:${BUSINESS_CONFIG.contact.email.value}`}>
                      {BUSINESS_CONFIG.contact.email.value}
                    </a>
                  </dd>
                </div>

                <div className="contact-list__item">
                  <dt>
                    <Clock size={16} aria-hidden="true" />
                    <span>{t.contact.hoursLabel}</span>
                  </dt>
                  <dd>
                    <span className="contact-hours-pending">{t.contact.hoursPendingValue}</span>
                  </dd>
                </div>
              </dl>

              <div className="contact-actions">
                <a href={`tel:${BUSINESS_CONFIG.contact.phoneE164.value}`} className="btn btn--signal">
                  <Phone size={17} aria-hidden="true" />
                  <span>{t.contact.callNow}</span>
                </a>
                <a
                  href={waQuick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--petrol"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>{t.contact.writeWhatsApp}</span>
                </a>
              </div>
            </div>

            <div className="contact-map-panel">
              <div className="station-locator-card">
                <div className="station-locator-card__top">
                  <span className="mono-tag">REPÈRE ESCALE SUD · THIÈS</span>
                  <span className="mono-tag">
                    {BUSINESS_CONFIG.address.coordinates.value.lat.toFixed(5)}° N ·{' '}
                    {Math.abs(BUSINESS_CONFIG.address.coordinates.value.lng).toFixed(5)}° W
                  </span>
                </div>

                <div className="station-locator-card__visual">
                  <img
                    src="/assets/photos/facade-architectural.webp"
                    alt="Façade du Café du Rail face à la Clinique La Conception"
                    width={859}
                    height={590}
                    loading="lazy"
                  />
                  <div className="station-locator-card__pin">
                    <MapPin size={18} aria-hidden="true" />
                    <div>
                      <strong>Le Café du Rail</strong>
                      <span>Rue Yacine Boubou · Face Clinique La Conception</span>
                    </div>
                  </div>
                </div>

                <div className="station-locator-card__links">
                  <a
                    href={maps.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost-light btn--sm"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>{t.contact.openGoogleMaps}</span>
                  </a>
                  <a
                    href={maps.osm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost-light btn--sm"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>{t.contact.openOsm}</span>
                  </a>
                </div>

                <p className="station-locator-card__social">
                  Instagram répertorié (à confirmer) :{' '}
                  {BUSINESS_CONFIG.socials.instagramUrl.value ? (
                    <a
                      href={BUSINESS_CONFIG.socials.instagramUrl.value}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {BUSINESS_CONFIG.socials.instagramHandle.value}
                    </a>
                  ) : (
                    <span>{BUSINESS_CONFIG.socials.instagramHandle.value}</span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div className="site-footer__brand">
            <BrandLogo variant="medallion" size="sm" />
            <div>
              <p className="site-footer__sig">{t.footer.signature}</p>
              <small>{t.footer.copyright}</small>
            </div>
          </div>

          <div className="site-footer__links">
            <button type="button" className="footer-link-btn" onClick={onReplayIntro}>
              <RotateCcw size={14} aria-hidden="true" />
              <span>{t.footer.replayIntro}</span>
            </button>
            <button type="button" className="footer-link-btn" onClick={() => setPrivacyOpen(true)}>
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{t.footer.privacyLink}</span>
            </button>
          </div>
        </div>
      </footer>

      {privacyOpen && (
        <div className="privacy-modal" role="dialog" aria-modal="true" aria-label={t.footer.privacyTitle}>
          <button
            type="button"
            className="privacy-modal__backdrop"
            aria-label={t.footer.closeModal}
            onClick={() => setPrivacyOpen(false)}
          />
          <div className="privacy-modal__panel">
            <div className="privacy-modal__head">
              <h3>{t.footer.privacyTitle}</h3>
              <button
                type="button"
                className="privacy-modal__close"
                aria-label={t.footer.closeModal}
                onClick={() => setPrivacyOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="privacy-modal__body">
              {t.footer.privacyBody.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
