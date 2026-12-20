import { useState } from 'react';
import { Coffee, CupSoda, CakeSlice, Flame, UtensilsCrossed } from 'lucide-react';
import { IMAGE_ASSETS } from '../data/assets';
import type { ImageKey, MenuItem } from '../shared/catalog';

interface DishVisualProps {
  imageKey: ImageKey;
  variant?: MenuItem['visualVariant'];
  alt: string;
  className?: string;
}

const VARIANT_OVERLAY: Record<
  NonNullable<MenuItem['visualVariant']>,
  { tint: string; icon: typeof Coffee; position: string }
> = {
  photo: { tint: '', icon: UtensilsCrossed, position: 'object-center' },
  fettuccine: {
    tint: 'bg-gradient-to-tr from-[#3a1f10]/45 via-transparent to-[#c8430c]/15',
    icon: UtensilsCrossed,
    position: 'object-right-bottom',
  },
  'cocoa-cake': {
    tint: 'bg-gradient-to-tr from-[#1e120b]/55 via-[#4a2300]/15 to-transparent',
    icon: CakeSlice,
    position: 'object-left-top',
  },
  brownie: {
    tint: 'bg-gradient-to-tr from-[#1e5b3a]/40 via-transparent to-[#1e120b]/25',
    icon: Flame,
    position: 'object-left-bottom',
  },
  smoothie: {
    tint: 'bg-gradient-to-tr from-[#c8430c]/30 via-transparent to-[#d97707]/25',
    icon: CupSoda,
    position: 'object-top',
  },
  'hot-choc': {
    tint: 'bg-gradient-to-tr from-[#1e5b3a]/45 via-[#1e120b]/15 to-transparent',
    icon: Coffee,
    position: 'object-right',
  },
  coffee: {
    tint: 'bg-gradient-to-tr from-[#1e120b]/60 via-[#4a2300]/20 to-transparent',
    icon: Coffee,
    position: 'object-center',
  },
};

export function DishVisual({
  imageKey,
  variant = 'photo',
  alt,
  className = 'w-full h-full object-cover',
}: DishVisualProps) {
  const [failed, setFailed] = useState(false);
  const src = IMAGE_ASSETS[imageKey];
  const style = VARIANT_OVERLAY[variant];
  const FallbackIcon = style.icon;

  if (failed || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-crepello-surface-low via-crepello-surface-mid to-crepello-tertiary-soft text-crepello-muted p-4 text-center"
        role="img"
        aria-label={alt}
      >
        <FallbackIcon className="w-8 h-8 text-crepello-primary" aria-hidden="true" />
        <span className="text-xs font-semibold line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${className} ${style.position} transition-transform duration-300`}
        loading="eager"
      />
      {style.tint ? (
        <div
          className={`pointer-events-none absolute inset-0 ${style.tint}`}
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
