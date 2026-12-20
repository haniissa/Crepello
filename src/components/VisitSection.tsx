import {
  Clock,
  Map as MapIcon,
  MapPin,
  Phone,
  Star,
  Truck,
} from 'lucide-react';
import { IMAGE_ASSETS } from '../data/assets';
import {
  BRANCH_PHONE_DISPLAY,
  BRANCH_PHONE_TEL,
  GOOGLE_MAPS_URL,
  I18N,
  type Language,
} from '../shared/catalog';

interface VisitSectionProps {
  lang: Language;
}

export function VisitSection({ lang }: VisitSectionProps) {
  const dict = I18N[lang];

  return (
    <section id="visit" className="py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Branch Card */}
        <div className="lg:col-span-7 card-3d bg-base-100 border border-crepello-border rounded-[26px] p-6 lg:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <h2 className="font-display text-[clamp(1.55rem,2.8vw,2.15rem)] font-bold tracking-[-0.02em] text-crepello-ink text-balance">
                {dict.visitHeading}
              </h2>
              <span className="text-xs sm:text-sm font-semibold text-crepello-tertiary whitespace-nowrap shrink-0">
                {dict.visitBadge}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-crepello-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-xs font-semibold text-crepello-muted block">
                    {dict.addrLabel}
                  </span>
                  <p className="text-sm text-crepello-ink leading-relaxed">
                    {dict.addrVal}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="w-5 h-5 text-crepello-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-xs font-semibold text-crepello-muted block">
                    {dict.phoneLabel}
                  </span>
                  <a
                    href={BRANCH_PHONE_TEL}
                    dir="ltr"
                    className="text-sm font-semibold text-crepello-primary tabular-nums hover:underline underline-offset-4"
                  >
                    {BRANCH_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="w-5 h-5 text-crepello-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-xs font-semibold text-crepello-muted block">
                    {dict.hoursLabel}
                  </span>
                  <p className="text-sm text-crepello-ink leading-relaxed">
                    {dict.hoursVal}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck
                  className="w-5 h-5 text-crepello-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-xs font-semibold text-crepello-muted block">
                    {dict.appsLabel}
                  </span>
                  <p className="text-sm text-crepello-ink leading-relaxed">
                    {dict.appsVal}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-5 border-t border-crepello-border">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn h-12 min-h-12 px-6 rounded-xl bg-crepello-primary hover:bg-crepello-primary-dark border-0 text-white font-bold btn-3d whitespace-nowrap shrink-0 gap-2"
            >
              <MapIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{dict.btnOpenMap}</span>
            </a>

            <a
              href={BRANCH_PHONE_TEL}
              className="btn h-12 min-h-12 px-6 rounded-xl bg-crepello-surface-low hover:bg-crepello-surface-mid border border-crepello-border text-crepello-ink font-bold btn-3d-soft whitespace-nowrap shrink-0 gap-2"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{dict.btnCallNow}</span>
            </a>
          </div>
        </div>

        {/* Storefront + Guest Review */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="card-3d border border-crepello-border rounded-[26px] overflow-hidden flex-1 bg-base-100 p-2.5">
            <div className="aspect-[4/3] w-full h-full overflow-hidden rounded-[18px] bg-crepello-surface-mid">
              <img
                src={IMAGE_ASSETS.storefront}
                alt={
                  lang === 'ar'
                    ? 'واجهة فرع كريبيلو المضاءة مساءً'
                    : 'Crepello illuminated exterior storefront at dusk'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <blockquote className="card-3d bg-base-100 border border-crepello-border rounded-[26px] p-5 lg:p-6 flex flex-col gap-3">
            <div
              className="flex items-center gap-1 text-crepello-accent"
              aria-label="5 out of 5 stars"
            >
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star
                  key={idx}
                  className="w-4 h-4 fill-crepello-accent text-crepello-accent"
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="text-sm text-crepello-ink leading-relaxed">
              {dict.guestQuote}
            </p>
            <footer className="text-xs font-semibold text-crepello-muted">
              {dict.guestAuthor}
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
