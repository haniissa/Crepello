import { useState, type MouseEvent } from 'react';
import {
  Bike,
  CalendarPlus,
  Flame,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { IMAGE_ASSETS } from '../data/assets';
import {
  buildWhatsAppDirectUrl,
  GOOGLE_MAPS_URL,
  I18N,
  type Language,
  type ServiceKey,
  type ServiceOption,
} from '../shared/catalog';

interface HeroSectionProps {
  lang: Language;
  services: ServiceOption[];
  activeService: ServiceKey;
  onSelectService: (service: ServiceKey) => void;
  onOpenReserve: () => void;
}

const SERVICE_ICONS: Record<ServiceKey, typeof Bike> = {
  delivery: Bike,
  nocontact: ShieldCheck,
  takeaway: ShoppingBag,
  dinein: UtensilsCrossed,
  onsite: Users,
};

export function HeroSection({
  lang,
  services,
  activeService,
  onSelectService,
  onOpenReserve,
}: HeroSectionProps) {
  const dict = I18N[lang];
  const [tilt, setTilt] = useState<{ rx: number; ry: number } | null>(null);
  const currentOption =
    services.find((s) => s.key === activeService) ?? services[0];

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const baseY = lang === 'ar' ? 5 : -5;
    setTilt({
      ry: Number((baseY + x * 11).toFixed(2)),
      rx: Number((3 - y * 9).toFixed(2)),
    });
  };

  const handleStageLeave = () => {
    setTilt(null);
  };

  return (
    <section
      id="top"
      className="bg-crepello-surface-low border-b border-crepello-border overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 lg:px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Copy + Interactive Service Switcher + Tactile CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-crepello-muted">
            <span className="inline-flex items-center gap-1.5 text-crepello-ink tabular-nums">
              <Star
                className="w-4 h-4 text-crepello-accent fill-crepello-accent"
                aria-hidden="true"
              />
              {dict.heroRating}
            </span>
            <span aria-hidden="true" className="text-crepello-border">
              ·
            </span>
            <span className="text-crepello-secondary font-semibold">
              {dict.heroHours}
            </span>
            <span aria-hidden="true" className="text-crepello-border hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">{dict.brandLoc}</span>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="font-display text-[clamp(2rem,4vw,3.15rem)] leading-[1.08] tracking-[-0.025em] font-extrabold text-crepello-ink text-balance">
              {dict.heroTitle}
            </h1>
            <p className="text-base lg:text-[17px] leading-relaxed text-crepello-muted max-w-2xl">
              {dict.heroSubtitle}
            </p>
          </div>

          {/* 5-Mode Interactive Service Switcher */}
          <div className="bg-base-100 border border-crepello-border rounded-2xl p-4 sm:p-5 card-3d flex flex-col gap-3">
            <span className="text-xs font-semibold text-crepello-muted">
              {dict.serviceLabel}
            </span>
            <div
              role="tablist"
              aria-label={dict.serviceLabel}
              className="flex flex-wrap gap-2"
            >
              {services.map((option) => {
                const Icon = SERVICE_ICONS[option.key];
                const isActive = option.key === activeService;
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectService(option.key)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-10 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive
                        ? 'bg-crepello-primary text-white shadow-sm'
                        : 'bg-crepello-surface-low text-crepello-ink border border-crepello-border hover:bg-crepello-surface-mid'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{option.label[lang]}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
              <p className="text-sm text-crepello-ink leading-relaxed">
                {currentOption?.perk[lang]}
              </p>
              {activeService === 'onsite' ? (
                <button
                  type="button"
                  onClick={onOpenReserve}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-crepello-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
                >
                  <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                  <span>{dict.ctaReserveGroup}</span>
                </button>
              ) : null}
            </div>
          </div>

          {/* Primary + Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#menu"
              className="btn h-12 min-h-12 px-6 rounded-xl bg-crepello-primary hover:bg-crepello-primary-dark border-0 text-white font-bold btn-3d whitespace-nowrap shrink-0 gap-2"
            >
              <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{dict.ctaOrderMenu}</span>
            </a>

            <a
              href={buildWhatsAppDirectUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn h-12 min-h-12 px-5 rounded-xl bg-base-100 hover:bg-crepello-surface border border-crepello-border text-crepello-ink font-bold btn-3d-soft whitespace-nowrap shrink-0 gap-2"
            >
              <MessageCircle
                className="w-4 h-4 text-crepello-success shrink-0"
                aria-hidden="true"
              />
              <span>{dict.ctaWhatsappDirect}</span>
            </a>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-11 text-sm font-bold text-crepello-primary-dark hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{dict.ctaDirections}</span>
            </a>
          </div>
        </div>

        {/* Interactive 3D Floating Platter Stage */}
        <div className="lg:col-span-5 perspective-stage py-4 px-1">
          <div
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
            style={
              tilt
                ? { transform: `rotateY(${tilt.ry}deg) rotateX(${tilt.rx}deg)` }
                : undefined
            }
            className="hero-3d-frame relative bg-base-100 border border-crepello-border rounded-[26px] p-3"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-crepello-surface-mid">
              <img
                src={IMAGE_ASSETS['dubai-crepe']}
                alt={
                  lang === 'ar'
                    ? 'كريب شوكولاتة دبي مع كنافة الفستق المقرمشة والشوكولاتة البلجيكية'
                    : 'Crepello Dubai Chocolate Crepe with crispy pistachio kunafa and Belgian milk chocolate'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover block"
                loading="eager"
              />
            </div>

            <div className="hero-3d-badge absolute -top-3.5 -start-2.5 bg-crepello-secondary text-white px-3.5 py-2 rounded-full flex items-center gap-1.5 text-xs font-bold whitespace-nowrap">
              <Flame className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.floatBadgeTop}</span>
            </div>

            <div className="hero-3d-badge-bottom absolute -bottom-5 end-4 bg-base-100 border border-crepello-border rounded-2xl px-4 py-2.5 flex items-center gap-3.5">
              <div>
                <span className="text-[11px] font-semibold text-crepello-muted block">
                  {dict.quickStat1Label}
                </span>
                <span className="text-sm font-bold text-crepello-ink whitespace-nowrap">
                  {dict.quickStat1Val}
                </span>
              </div>
              <div className="px-3 py-1 rounded-lg bg-crepello-primary text-white text-sm font-bold tabular-nums whitespace-nowrap">
                3.95 {dict.currency}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
