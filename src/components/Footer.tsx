import { Mail, Phone } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useLanguage } from '../i18n/useLanguage';
import { BrandMark } from './BrandMark';
import type { PolicyKey } from './PolicyModal';

interface FooterProps {
  onOpenPolicy: (policy: PolicyKey) => void;
}

export function Footer({ onOpenPolicy }: FooterProps) {
  const { identity, contact, legal, theme } = useSiteConfig();
  const { t } = useLanguage();

  return (
    <footer className="footer-bottom-clearance border-t border-hairline bg-surface text-body">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <BrandMark className="h-10 w-10" inverted={theme.isDark} />
              <div>
                <p className="font-display text-xl font-semibold text-ink">{identity.name}</p>
                <p className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-muted">
                  {identity.category}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{identity.tagline}</p>
            {legal.demoNotice && (
              <p className="mt-3 inline-block rounded-full border border-hairline bg-tint px-3 py-1 font-mono-data text-[11px] text-ink">
                {legal.demoNotice}
              </p>
            )}
          </div>

          <div className="space-y-2 text-sm md:col-span-6 md:text-right">
            <p className="text-muted">{contact.address.full}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 md:justify-end">
              <a
                href={contact.primaryTel}
                className="inline-flex items-center gap-1.5 font-mono-data text-ink hover:text-accent"
              >
                <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {contact.primaryPhone}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-1.5 font-mono-data text-ink hover:text-accent"
              >
                <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {contact.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-hairline pt-6">
          <p className="text-xs leading-relaxed text-muted">{legal.disclaimer}</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono-data text-xs text-muted">
              © 2026 {identity.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-5 text-xs font-medium text-body">
              <button
                type="button"
                onClick={() => onOpenPolicy('privacy')}
                className="cursor-pointer hover:text-accent"
              >
                {t.labels.privacy}
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('terms')}
                className="cursor-pointer hover:text-accent"
              >
                {t.labels.terms}
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('cancellation')}
                className="cursor-pointer hover:text-accent"
              >
                {t.labels.cancellation}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
