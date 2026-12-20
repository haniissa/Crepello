import { useEffect } from 'react';
import { Minus, Plus, Send, Trash2, X } from 'lucide-react';
import {
  FREE_DELIVERY_THRESHOLD_JOD,
  I18N,
  SERVICE_OPTIONS,
  type Language,
  type OrderPreviewResult,
  type ServiceKey,
} from '../shared/catalog';

interface OrderBagDrawerProps {
  open: boolean;
  lang: Language;
  service: ServiceKey;
  preview: OrderPreviewResult;
  loading: boolean;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
}

export function OrderBagDrawer({
  open,
  lang,
  service,
  preview,
  loading,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: OrderBagDrawerProps) {
  const dict = I18N[lang];
  const serviceOption = SERVICE_OPTIONS.find((s) => s.key === service);
  const serviceLabel = serviceOption ? serviceOption.label[lang] : service;
  const requiresDelivery = service === 'delivery' || service === 'nocontact';
  const progressPct = Math.min(
    100,
    Math.round((preview.subtotal / FREE_DELIVERY_THRESHOLD_JOD) * 100),
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-crepello-ink/55 backdrop-blur-[2px] flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={dict.bagTitle}
        className="w-full max-w-md h-full bg-base-100 border-s border-crepello-border flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-crepello-border">
          <div>
            <h2 className="font-display text-xl font-bold text-crepello-ink">
              {dict.bagTitle}
            </h2>
            <p className="text-xs font-semibold text-crepello-muted">
              {dict.bagServiceLabel}: {serviceLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.reserveClose}
            className="btn btn-sm btn-square h-10 w-10 min-h-10 rounded-xl bg-crepello-surface-low hover:bg-crepello-surface-mid border border-crepello-border text-crepello-ink"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {requiresDelivery ? (
          <div className="px-5 py-3 bg-crepello-surface-low border-b border-crepello-border flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              {preview.freeDeliveryQualified ? (
                <span className="text-crepello-secondary">
                  {dict.bagFreeUnlocked}
                </span>
              ) : (
                <span className="text-crepello-ink tabular-nums">
                  {dict.bagFreeProgressPrefix}{' '}
                  <strong>
                    {preview.remainingForFreeDelivery.toFixed(2)} {dict.currency}
                  </strong>{' '}
                  {dict.bagFreeProgressSuffix}
                </span>
              )}
              <span className="text-crepello-muted tabular-nums">
                {progressPct}%
              </span>
            </div>
            <progress
              className="progress progress-secondary w-full h-2"
              value={progressPct}
              max={100}
              aria-label="Free delivery progress"
            />
          </div>
        ) : null}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
          {preview.lines.length === 0 ? (
            <div className="my-auto py-12 text-center flex flex-col items-center gap-3">
              <p className="text-sm text-crepello-muted max-w-xs leading-relaxed">
                {dict.bagEmpty}
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="btn btn-sm h-10 min-h-10 rounded-xl bg-crepello-primary hover:bg-crepello-primary-dark border-0 text-white font-bold px-5"
              >
                {dict.ctaOrderMenu}
              </a>
            </div>
          ) : (
            preview.lines.map((line) => (
              <div
                key={line.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-crepello-border bg-crepello-surface-low"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-crepello-ink truncate">
                    {line.name}
                  </p>
                  <span className="text-xs font-semibold text-crepello-primary tabular-nums">
                    {line.lineTotal.toFixed(2)} {dict.currency}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    aria-label={`${dict.removeLabel} ${line.name}`}
                    onClick={() => onRemoveItem(line.id)}
                    className="btn btn-xs btn-square h-8 w-8 rounded-lg bg-base-100 border border-crepello-border text-crepello-muted hover:text-crepello-primary"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Decrease ${line.name}`}
                    onClick={() => onUpdateQty(line.id, -1)}
                    className="btn btn-xs btn-square h-8 w-8 rounded-lg bg-base-100 border border-crepello-border text-crepello-ink hover:bg-crepello-surface-mid"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-6 text-center text-sm font-bold text-crepello-ink tabular-nums">
                    {line.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${line.name}`}
                    onClick={() => onUpdateQty(line.id, 1)}
                    className="btn btn-xs btn-square h-8 w-8 rounded-lg bg-base-100 border border-crepello-border text-crepello-ink hover:bg-crepello-surface-mid"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Checkout */}
        <div className="px-5 py-4 border-t border-crepello-border bg-base-100 flex flex-col gap-3">
          <div className="flex flex-col gap-1.5 text-sm">
            <div className="flex items-center justify-between text-crepello-muted">
              <span>{dict.bagSubtotalLabel}</span>
              <span className="font-semibold tabular-nums">
                {preview.subtotal.toFixed(2)} {dict.currency}
              </span>
            </div>
            <div className="flex items-center justify-between text-crepello-muted">
              <span>{dict.bagDeliveryLabel}</span>
              <span className="font-semibold tabular-nums">
                {!requiresDelivery
                  ? dict.pickupZeroFee
                  : preview.freeDeliveryQualified && preview.lines.length > 0
                    ? dict.bagDeliveryFree
                    : `${preview.deliveryFeeEstimate.toFixed(2)} ${dict.currency}`}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-crepello-border/70">
              <span className="text-base font-bold text-crepello-ink">
                {dict.bagTotalLabel}
              </span>
              <span className="text-lg font-extrabold text-crepello-primary tabular-nums">
                {loading ? '…' : `${preview.totalEstimate.toFixed(2)} ${dict.currency}`}
              </span>
            </div>
          </div>

          <a
            href={preview.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn w-full h-12 min-h-12 rounded-xl bg-crepello-primary hover:bg-crepello-primary-dark border-0 text-white font-bold btn-3d gap-2 whitespace-nowrap"
          >
            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{dict.bagCheckoutBtn}</span>
          </a>

          {preview.lines.length > 0 ? (
            <button
              type="button"
              onClick={onClearBag}
              className="btn btn-ghost btn-sm h-9 text-xs font-semibold text-crepello-muted hover:text-crepello-ink"
            >
              {dict.bagClearBtn}
            </button>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
