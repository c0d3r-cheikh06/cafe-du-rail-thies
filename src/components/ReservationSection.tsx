import { useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, Check, Copy, MessageCircle, RotateCcw, Ticket } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useI18n } from '../i18n';
import { PlatformBadge, ScenicRailWindow } from './RailArtifacts';

interface ReservationFormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
  honeypot: string;
}

function getTodayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function sanitizeText(raw: string): string {
  return raw.replace(/[<>]/g, '').trim();
}

export function ReservationSection() {
  const { t } = useI18n();
  const todayIso = useMemo(() => getTodayIso(), []);
  const { ref, revealed } = useScrollReveal(0.1);

  const [form, setForm] = useState<ReservationFormState>({
    name: '',
    phone: '',
    date: todayIso,
    time: '13:00',
    guests: '2',
    notes: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ReservationFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const formattedMessage = useMemo(() => {
    const cleanName = sanitizeText(form.name) || '—';
    const cleanPhone = sanitizeText(form.phone) || '—';
    const cleanNotes = sanitizeText(form.notes);
    const lines = [
      'Bonjour Le Café du Rail (Thiès),',
      'Je souhaite faire une demande de réservation :',
      `• Nom : ${cleanName}`,
      `• Téléphone : ${cleanPhone}`,
      `• Date souhaitée : ${form.date || '—'}`,
      `• Heure souhaitée : ${form.time || '—'}`,
      `• Nombre de personnes : ${form.guests || '—'}`,
    ];
    if (cleanNotes) {
      lines.push(`• Précision : ${cleanNotes}`);
    }
    lines.push('Merci de me confirmer la disponibilité de la table.');
    return lines.join('\n');
  }, [form]);

  const whatsAppUrl = useMemo(() => buildWhatsAppUrl(formattedMessage), [formattedMessage]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ReservationFormState, string>> = {};
    const cleanName = sanitizeText(form.name);
    const digits = form.phone.replace(/\D/g, '');
    const guestCount = Number(form.guests);

    if (cleanName.length < 2) nextErrors.name = t.reservation.validationErrors.nameRequired;
    if (digits.length < 7 || digits.length > 15) nextErrors.phone = t.reservation.validationErrors.phoneInvalid;
    if (!form.date || form.date < todayIso) nextErrors.date = t.reservation.validationErrors.dateRequired;
    if (!form.time) nextErrors.time = t.reservation.validationErrors.timeRequired;
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 40) {
      nextErrors.guests = t.reservation.validationErrors.guestsInvalid;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.honeypot.trim().length > 0) return;
    if (!validate()) return;
    setSubmitted(true);
    window.open(whatsAppUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="reservation" className="corridor-section corridor-section--right-sheet">
      <div className="corridor-grid corridor-grid--right">
        {/* Couloir gauche ouvert : la locomotive freine à l'approche du quai de réservation */}
        <div className="corridor-lane corridor-lane--left">
          <div className="corridor-lane__badge">
            <span className="mono-tag">QUAI 08 · RALENTISSEMENT AVANT TERMINUS</span>
          </div>
          <ScenicRailWindow
            code="APPROCHE EN GARE"
            caption="Le train ralentit à l’approche du quai pendant la préparation de votre billet"
            compact
          />
        </div>

        {/* Billet d'Escale solide sur papier crème à droite */}
        <div
          ref={ref}
          className={`corridor-sheet corridor-sheet--ivory-right reveal-block ${revealed ? 'is-revealed' : ''}`}
        >
          <div className="corridor-sheet__inner">
            <div className="reservation-intro">
              <PlatformBadge label={t.reservation.platformTag} tone="light" />
              <h2 className="section-title">{t.reservation.title}</h2>
              <p className="section-lead">{t.reservation.lead}</p>
            </div>

            <div className="ticket-boarding">
              <div className="ticket-boarding__head">
                <span className="mono-tag">
                  <Ticket size={14} aria-hidden="true" /> {t.reservation.ticketHeader}
                </span>
                <span className="mono-tag">
                  DEST. {BUSINESS_CONFIG.contact.phoneDisplay.value} (À VÉRIFIER)
                </span>
              </div>

              <div className="ticket-boarding__body">
                {submitted ? (
                  <div className="ticket-confirmation">
                    <h3>{t.reservation.sentTitle}</h3>
                    <p>{t.reservation.sentDescription}</p>
                    <div className="ticket-confirmation__actions">
                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--signal"
                      >
                        <MessageCircle size={17} aria-hidden="true" />
                        <span>{t.reservation.submitWhatsApp}</span>
                      </a>
                      <button type="button" className="btn btn--outline-dark" onClick={handleCopy}>
                        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                        <span>{copied ? t.reservation.copiedFeedback : t.reservation.copyMessageBtn}</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn--ghost-dark"
                        onClick={() => setSubmitted(false)}
                      >
                        <RotateCcw size={16} aria-hidden="true" />
                        <span>{t.reservation.resetForm}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form className="ticket-form" onSubmit={handleSubmit} noValidate>
                    <div className="sr-honeypot" aria-hidden="true">
                      <label htmlFor="res-company">Ne pas remplir</label>
                      <input
                        id="res-company"
                        name="website_url"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.honeypot}
                        onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                      />
                    </div>

                    <div className="ticket-form__row">
                      <div className="field">
                        <label htmlFor="res-name">{t.reservation.fields.name}</label>
                        <input
                          id="res-name"
                          type="text"
                          required
                          maxLength={80}
                          placeholder={t.reservation.fields.namePlaceholder}
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          aria-invalid={Boolean(errors.name)}
                        />
                        {errors.name && <span className="field__error">{errors.name}</span>}
                      </div>

                      <div className="field">
                        <label htmlFor="res-phone">{t.reservation.fields.phone}</label>
                        <input
                          id="res-phone"
                          type="tel"
                          required
                          maxLength={24}
                          placeholder={t.reservation.fields.phonePlaceholder}
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          aria-invalid={Boolean(errors.phone)}
                        />
                        {errors.phone && <span className="field__error">{errors.phone}</span>}
                      </div>
                    </div>

                    <div className="ticket-form__row ticket-form__row--3">
                      <div className="field">
                        <label htmlFor="res-date">{t.reservation.fields.date}</label>
                        <input
                          id="res-date"
                          type="date"
                          required
                          min={todayIso}
                          value={form.date}
                          onChange={(e) => setForm({ ...form, date: e.target.value })}
                          aria-invalid={Boolean(errors.date)}
                        />
                        {errors.date && <span className="field__error">{errors.date}</span>}
                      </div>

                      <div className="field">
                        <label htmlFor="res-time">{t.reservation.fields.time}</label>
                        <input
                          id="res-time"
                          type="time"
                          required
                          value={form.time}
                          onChange={(e) => setForm({ ...form, time: e.target.value })}
                          aria-invalid={Boolean(errors.time)}
                        />
                        {errors.time && <span className="field__error">{errors.time}</span>}
                      </div>

                      <div className="field">
                        <label htmlFor="res-guests">{t.reservation.fields.guests}</label>
                        <input
                          id="res-guests"
                          type="number"
                          min={1}
                          max={40}
                          required
                          value={form.guests}
                          onChange={(e) => setForm({ ...form, guests: e.target.value })}
                          aria-invalid={Boolean(errors.guests)}
                        />
                        {errors.guests && <span className="field__error">{errors.guests}</span>}
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="res-notes">{t.reservation.fields.notes}</label>
                      <textarea
                        id="res-notes"
                        rows={3}
                        maxLength={280}
                        placeholder={t.reservation.fields.notesPlaceholder}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      />
                    </div>

                    <div className="ticket-notice" role="note">
                      <AlertCircle size={18} aria-hidden="true" />
                      <p>{t.reservation.noticeImportant}</p>
                    </div>

                    <div className="ticket-form__submit">
                      <button type="submit" className="btn btn--signal">
                        <MessageCircle size={17} aria-hidden="true" />
                        <span>{t.reservation.submitWhatsApp}</span>
                      </button>
                      <button type="button" className="btn btn--outline-dark" onClick={handleCopy}>
                        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                        <span>{copied ? t.reservation.copiedFeedback : t.reservation.copyMessageBtn}</span>
                      </button>
                    </div>
                  </form>
                )}

                <aside className="ticket-preview" aria-label={t.reservation.previewTitle}>
                  <span className="mono-tag">{t.reservation.previewTitle}</span>
                  <pre className="ticket-preview__text">{formattedMessage}</pre>
                  <div className="ticket-preview__stub">
                    <span>QUAI THIÈS</span>
                    <span>DEMANDE NON CONFIRMÉE AVANT RÉPONSE</span>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
