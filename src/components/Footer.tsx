import {
  buildWhatsAppDirectUrl,
  CAREEM_URL,
  I18N,
  TALABAT_URL,
  type Language,
} from '../shared/catalog';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const dict = I18N[lang];

  return (
    <footer className="bg-crepello-surface-low border-t border-crepello-border py-6">
      <div className="max-w-[1200px] mx-auto px-4 lg:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-sm text-crepello-muted text-center sm:text-start">
          {dict.footerCopy}
        </span>

        <div className="flex items-center gap-5 text-sm font-bold text-crepello-primary-dark">
          <a
            href={TALABAT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4 whitespace-nowrap"
          >
            Talabat
          </a>
          <a
            href={CAREEM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4 whitespace-nowrap"
          >
            Careem
          </a>
          <a
            href={buildWhatsAppDirectUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4 whitespace-nowrap"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
