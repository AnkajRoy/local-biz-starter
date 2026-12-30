import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useLanguage } from '../i18n/useLanguage';

export function MobileActionBar() {
  const { contact } = useSiteConfig();
  const { t } = useLanguage();

  return (
    <nav
      aria-label="Quick mobile actions"
      className="pb-safe-mobile fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-surface px-3 pt-2 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.22)] md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={contact.primaryTel}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-tint py-2 text-xs font-semibold text-ink"
        >
          <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
          {t.labels.call}
        </a>
        <a
          href={`https://wa.me/${contact.whatsappDigits}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-accent py-2 text-xs font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {t.labels.whatsapp}
        </a>
        <a
          href={contact.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-tint py-2 text-xs font-semibold text-ink"
        >
          <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
          {t.labels.directions}
        </a>
      </div>
    </nav>
  );
}
