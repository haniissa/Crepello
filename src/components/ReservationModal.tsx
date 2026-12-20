import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { submitReservation } from '../lib/api';
import {
  I18N,
  reservationSchema,
  type Language,
  type ReservationRecord,
  type SeatingArea,
} from '../shared/catalog';

interface ReservationModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onSuccessToast: (message: string) => void;
}

function getDefaultDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

export function ReservationModal({
  open,
  lang,
  onClose,
  onSuccessToast,
}: ReservationModalProps) {
  const dict = I18N[lang];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(6);
  const [date, setDate] = useState(getDefaultDate);
  const [time, setTime] = useState('20:00');
  const [seatingArea, setSeatingArea] = useState<SeatingArea>('terrace');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleReset = () => {
    setConfirmed(null);
    setError('');
    setName('');
    setPhone('');
    setGuests(6);
    setDate(getDefaultDate());
    setTime('20:00');
    setSeatingArea('terrace');
    setNotes('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      guests: Number(guests),
      date,
      time,
      seatingArea,
      notes: notes.trim(),
      lang,
    };

    const parsed = reservationSchema.safeParse(payload);
    if (!parsed.success) {
      setError(dict.errorRequired);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitReservation(parsed.data);
      setConfirmed(result.reservation);
      onSuccessToast(`${dict.reserveToast} (${result.reservation.reference})`);
    } catch {
      setError(dict.errorRequired);
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-crepello-ink/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={dict.reserveTitle}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-base-100 border border-crepello-border rounded-[26px] shadow-2xl p-6 flex flex-col gap-5"
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-crepello-border">
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-crepello-ink">
              {dict.reserveTitle}
            </h2>
            <p className="text-sm text-crepello-muted leading-relaxed">
              {dict.reserveSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.reserveClose}
            className="btn btn-sm btn-square h-10 w-10 min-h-10 rounded-xl bg-crepello-surface-low hover:bg-crepello-surface-mid border border-crepello-border text-crepello-ink shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {confirmed ? (
          <div className="flex flex-col gap-4 py-2">
            <div className="flex items-center gap-3 text-crepello-secondary">
              <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-bold text-crepello-ink">
                  {dict.reserveSuccessTitle}
                </h3>
                <p className="text-sm text-crepello-muted tabular-nums">
                  {dict.reserveSuccessRef}:{' '}
                  <strong className="text-crepello-primary">
                    {confirmed.reference}
                  </strong>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-crepello-border bg-crepello-surface-low p-4 text-sm text-crepello-ink flex flex-col gap-1.5">
              <p>
                <strong>{dict.reserveName}:</strong> {confirmed.name}
              </p>
              <p>
                <strong>{dict.reserveGuests}:</strong>{' '}
                <span className="tabular-nums">{confirmed.guests}</span>
              </p>
              <p>
                <strong>{dict.reserveDate}:</strong>{' '}
                <span className="tabular-nums" dir="ltr">
                  {confirmed.date} · {confirmed.time}
                </span>
              </p>
              <p>
                <strong>{dict.reserveArea}:</strong>{' '}
                {confirmed.seatingArea === 'terrace'
                  ? dict.reserveAreaTerrace
                  : dict.reserveAreaIndoor}
              </p>
            </div>

            <a
              href={confirmed.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn w-full h-12 min-h-12 rounded-xl bg-crepello-primary hover:bg-crepello-primary-dark border-0 text-white font-bold btn-3d gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{dict.reserveWhatsappBtn}</span>
            </a>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="btn btn-ghost btn-sm text-crepello-primary font-semibold"
              >
                {dict.reserveReset}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-sm rounded-xl bg-crepello-surface-low border border-crepello-border text-crepello-ink font-semibold"
              >
                {dict.reserveClose}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-crepello-ink">
                <span>{dict.reserveName}</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={dict.reserveNamePh}
                  className="input w-full bg-base-200 border-crepello-border text-crepello-ink focus:border-crepello-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-crepello-ink">
                <span>{dict.reservePhone}</span>
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={dict.reservePhonePh}
                  className="input w-full bg-base-200 border-crepello-border text-crepello-ink tabular-nums focus:border-crepello-primary focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-crepello-ink">
                <span>{dict.reserveGuests}</span>
                <input
                  type="number"
                  min={2}
                  max={30}
                  required
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="input w-full bg-base-200 border-crepello-border text-crepello-ink tabular-nums focus:border-crepello-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-crepello-ink">
                <span>{dict.reserveDate}</span>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="input w-full bg-base-200 border-crepello-border text-crepello-ink tabular-nums text-xs sm:text-sm focus:border-crepello-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-crepello-ink">
                <span>{dict.reserveTime}</span>
                <input
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="input w-full bg-base-200 border-crepello-border text-crepello-ink tabular-nums text-xs sm:text-sm focus:border-crepello-primary focus:outline-none"
                />
              </label>
            </div>

            <div className="flex flex-col gap-1.5 text-sm font-semibold text-crepello-ink">
              <span>{dict.reserveArea}</span>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { key: 'terrace', label: dict.reserveAreaTerrace },
                    { key: 'indoor', label: dict.reserveAreaIndoor },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setSeatingArea(option.key)}
                    className={`btn h-11 min-h-11 rounded-xl text-sm font-semibold border whitespace-nowrap ${
                      seatingArea === option.key
                        ? 'bg-crepello-secondary text-white border-crepello-secondary'
                        : 'bg-crepello-surface-low text-crepello-ink border-crepello-border hover:bg-crepello-surface-mid'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-crepello-ink">
              <span>{dict.reserveNotes}</span>
              <textarea
                rows={2}
                maxLength={400}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={dict.reserveNotesPh}
                className="textarea w-full bg-base-200 border-crepello-border text-crepello-ink focus:border-crepello-primary focus:outline-none"
              />
            </label>

            {error ? (
              <p
                role="alert"
                className="text-sm font-semibold text-crepello-primary-dark"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="btn w-full h-12 min-h-12 rounded-xl bg-crepello-primary hover:bg-crepello-primary-dark border-0 text-white font-bold btn-3d whitespace-nowrap"
            >
              {submitting ? dict.reserveSubmitting : dict.reserveSubmit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
