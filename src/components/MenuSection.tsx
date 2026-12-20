import { useState, type MouseEvent } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import {
  I18N,
  type Language,
  type MenuCategory,
  type MenuItem,
} from '../shared/catalog';
import { DishVisual } from './DishVisual';

interface MenuSectionProps {
  lang: Language;
  activeCat: MenuCategory;
  items: MenuItem[];
  loading: boolean;
  onSelectCategory: (cat: MenuCategory) => void;
  onAddItem: (item: MenuItem) => void;
}

const CATEGORIES: { key: MenuCategory; labelKey: 'tabSweets' | 'tabSavory' | 'tabCakes' | 'tabDrinks' }[] = [
  { key: 'sweets', labelKey: 'tabSweets' },
  { key: 'savory', labelKey: 'tabSavory' },
  { key: 'cakes', labelKey: 'tabCakes' },
  { key: 'drinks', labelKey: 'tabDrinks' },
];

function MenuDishCard({
  item,
  lang,
  onAdd,
}: {
  item: MenuItem;
  lang: Language;
  onAdd: (item: MenuItem) => void;
}) {
  const dict = I18N[lang];
  const text = item[lang];
  const [tilt, setTilt] = useState<{ rx: number; ry: number } | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      ry: Number((x * 7).toFixed(2)),
      rx: Number((-y * 7).toFixed(2)),
    });
  };

  const handleAddClick = () => {
    onAdd(item);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 650);
  };

  return (
    <div className="card-3d-wrap h-full">
      <article
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt(null)}
        style={
          tilt
            ? {
                transform: `rotateY(${tilt.ry}deg) rotateX(${tilt.rx}deg) translateY(-4px)`,
              }
            : undefined
        }
        className="card-3d bg-base-100 border border-crepello-border rounded-[22px] overflow-hidden flex flex-col justify-between h-full"
      >
        <div>
          <div className="relative aspect-[4/3] bg-crepello-surface-mid overflow-hidden border-b border-crepello-border">
            <DishVisual
              imageKey={item.imageKey}
              variant={item.visualVariant}
              alt={text.name}
            />
          </div>

          <div className="p-4 sm:p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-crepello-secondary">
                {text.tag}
              </span>
              <span className="text-sm font-extrabold text-crepello-primary tabular-nums whitespace-nowrap">
                {item.price.toFixed(2)} {dict.currency}
              </span>
            </div>

            <h3 className="text-base font-bold text-crepello-ink leading-snug">
              {text.name}
            </h3>
            <p className="text-sm text-crepello-muted leading-relaxed">
              {text.desc}
            </p>
          </div>
        </div>

        <footer className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1">
          <button
            type="button"
            onClick={handleAddClick}
            className={`btn w-full h-11 min-h-11 rounded-xl border-0 font-bold whitespace-nowrap gap-2 transition-colors ${
              justAdded
                ? 'bg-crepello-secondary text-white'
                : 'bg-crepello-primary hover:bg-crepello-primary-dark text-white btn-3d'
            }`}
          >
            {justAdded ? (
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{justAdded ? dict.addedToast : dict.addBtn}</span>
          </button>
        </footer>
      </article>
    </div>
  );
}

export function MenuSection({
  lang,
  activeCat,
  items,
  loading,
  onSelectCategory,
  onAddItem,
}: MenuSectionProps) {
  const dict = I18N[lang];

  return (
    <section id="menu" className="py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-4 lg:px-6 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-crepello-ink text-balance">
              {dict.menuHeading}
            </h2>
            <p className="text-sm sm:text-base text-crepello-muted max-w-2xl">
              {dict.menuSubheading}
            </p>
          </div>
          <p className="text-sm font-semibold text-crepello-secondary shrink-0">
            {dict.promoBadge}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={dict.navMenu}
          className="flex flex-wrap gap-2.5"
        >
          {CATEGORIES.map((category) => {
            const isActive = category.key === activeCat;
            return (
              <button
                key={category.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category.key)}
                className={`px-4 py-2.5 min-h-11 rounded-full text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive
                    ? 'bg-crepello-primary text-white btn-3d'
                    : 'bg-base-100 text-crepello-ink border border-crepello-border hover:bg-crepello-surface-low btn-3d-soft'
                }`}
              >
                {dict[category.labelKey]}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {loading ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pt-2"
            aria-busy="true"
          >
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className="bg-base-100 border border-crepello-border rounded-[22px] overflow-hidden"
              >
                <div className="aspect-[4/3] skeleton rounded-none bg-crepello-surface-mid" />
                <div className="p-5 flex flex-col gap-3">
                  <div className="h-4 w-24 skeleton bg-crepello-surface-mid" />
                  <div className="h-5 w-3/4 skeleton bg-crepello-surface-mid" />
                  <div className="h-10 w-full skeleton bg-crepello-surface-mid" />
                  <div className="h-11 w-full skeleton rounded-xl bg-crepello-surface-mid" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch pt-2">
            {items.map((item) => (
              <MenuDishCard
                key={item.id}
                item={item}
                lang={lang}
                onAdd={onAddItem}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
