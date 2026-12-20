import { Globe, ShoppingBag } from 'lucide-react';
import { I18N, type Language } from '../shared/catalog';

interface HeaderProps {
  lang: Language;
  bagCount: number;
  onToggleLang: () => void;
  onOpenBag: () => void;
  onOpenReserve: () => void;
}

export function Header({
  lang,
  bagCount,
  onToggleLang,
  onOpenBag,
  onOpenReserve,
}: HeaderProps) {
  const dict = I18N[lang];

  return (
    <header className="sticky top-0 z-40 bg-base-100/95 backdrop-blur-md border-b border-crepello-border">
      <div className="max-w-[1200px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-lg"
        >
          <span
            className="w-9 h-9 rounded-xl bg-crepello-primary text-white flex items-center justify-center font-display text-lg font-extrabold btn-3d shrink-0"
            aria-hidden="true"
          >
            C
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-crepello-ink">
            {dict.brandName}
          </span>
        </a>

        <nav
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-crepello-muted"
          aria-label="Primary"
        >
          <a
            href="#menu"
            className="hover:text-crepello-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {dict.navMenu}
          </a>
          <a
            href="#services"
            className="hover:text-crepello-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {dict.navServices}
          </a>
          <a
            href="#visit"
            className="hover:text-crepello-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {dict.navVisit}
          </a>
          <button
            type="button"
            onClick={onOpenReserve}
            className="hover:text-crepello-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {dict.navReserve}
          </button>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="btn btn-sm h-10 min-h-10 rounded-full bg-base-100 border border-crepello-border text-crepello-ink hover:bg-base-300 btn-3d-soft px-3.5 whitespace-nowrap shrink-0 gap-1.5 font-semibold"
            aria-label={lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
          >
            <Globe className="w-4 h-4 text-crepello-primary shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm">{dict.langSwitchLabel}</span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="btn btn-sm h-10 min-h-10 rounded-xl bg-crepello-primary hover:bg-crepello-primary-dark border-0 text-white btn-3d px-3.5 whitespace-nowrap shrink-0 gap-2 font-bold"
            aria-label={dict.navBag}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline text-sm">{dict.navBag}</span>
            <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-base-100 text-crepello-primary text-xs font-bold tabular-nums">
              {bagCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
