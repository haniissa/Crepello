import {
  CalendarPlus,
  ShieldCheck,
  ShoppingBag,
  Trees,
  Users,
} from 'lucide-react';
import { IMAGE_ASSETS } from '../data/assets';
import { I18N, type Language } from '../shared/catalog';

interface PatioSectionProps {
  lang: Language;
  onOpenReserve: () => void;
}

export function PatioSection({ lang, onOpenReserve }: PatioSectionProps) {
  const dict = I18N[lang];

  const cards = [
    {
      icon: ShieldCheck,
      title: dict.svcCard1Title,
      desc: dict.svcCard1Desc,
    },
    {
      icon: ShoppingBag,
      title: dict.svcCard2Title,
      desc: dict.svcCard2Desc,
    },
    {
      icon: Trees,
      title: dict.svcCard3Title,
      desc: dict.svcCard3Desc,
    },
    {
      icon: Users,
      title: dict.svcCard4Title,
      desc: dict.svcCard4Desc,
      action: onOpenReserve,
      actionLabel: dict.svcCard4Action,
    },
  ];

  return (
    <section
      id="services"
      className="bg-crepello-surface-low border-y border-crepello-border py-12 lg:py-16 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Tilted 3D Gallery Photos */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 py-2">
          <div className="photo-tilt-left bg-base-100 p-2 rounded-2xl border border-crepello-border">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-crepello-surface-mid">
              <img
                src={IMAGE_ASSETS['garden-patio']}
                alt={
                  lang === 'ar'
                    ? 'تراس حديقة كريبيلو المزين بالإضاءة والزرع'
                    : 'Crepello sunlit garden terrace with hanging ivy and string lights'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <div className="photo-tilt-right bg-base-100 p-2 rounded-2xl border border-crepello-border mt-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-crepello-surface-mid">
              <img
                src={IMAGE_ASSETS['fruits-waffle']}
                alt={
                  lang === 'ar'
                    ? 'وافل طازج بالشوكولاتة والفواكه للمجموعات'
                    : 'Fresh Belgian waffle platter with chocolate and seasonal fruit'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        {/* Service Details */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-crepello-ink text-balance">
              {dict.patioHeading}
            </h2>
            <p className="text-base text-crepello-muted leading-relaxed">
              {dict.patioCopy}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="card-3d p-4 rounded-2xl border border-crepello-border bg-base-100 flex items-start gap-3"
                >
                  <Icon
                    className="w-5 h-5 text-crepello-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm sm:text-base font-bold text-crepello-ink">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-crepello-muted leading-relaxed">
                      {card.desc}
                    </p>
                    {card.action ? (
                      <button
                        type="button"
                        onClick={card.action}
                        className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-crepello-primary hover:underline underline-offset-4 self-start cursor-pointer"
                      >
                        <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                        <span>{card.actionLabel}</span>
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
