import { Clock, Phone } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useLanguage } from '../i18n/useLanguage';
import { BookingForm } from './BookingForm';

export function InlineBookingSection() {
  const { hours, contact } = useSiteConfig();
  const { t } = useLanguage();

  return (
    <section id="booking" className="section-surface-band scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
              {t.sections.bookingEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              {t.sections.bookingHeading}
            </h2>
            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-hairline bg-canvas p-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-ink">{hours.specialHoursLabel}</p>
                  <p className="font-mono-data text-xs text-muted">{hours.specialHours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-hairline bg-canvas p-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-ink">{t.labels.call}</p>
                  <a
                    href={contact.primaryTel}
                    className="font-mono-data text-xs font-medium text-accent hover:underline"
                  >
                    {contact.primaryPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="themed-card p-6 sm:p-8">
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
