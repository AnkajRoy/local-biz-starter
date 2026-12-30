import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useLanguage } from '../i18n/useLanguage';

export function LocationSection() {
  const { contact, hours } = useSiteConfig();
  const { t } = useLanguage();

  return (
    <section id="location" className="scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
            {t.sections.locationEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            {t.sections.locationHeading}
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="themed-card flex flex-col justify-between p-7 lg:col-span-6">
            <div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {t.labels.addressTitle}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">{contact.address.full}</p>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-canvas px-4 py-3">
                  <div>
                    <p className="text-xs text-muted">{t.labels.phonesTitle}</p>
                    <a
                      href={contact.primaryTel}
                      className="inline-flex items-center gap-1.5 font-mono-data text-sm font-medium text-ink hover:text-accent"
                    >
                      <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {contact.primaryPhone}
                    </a>
                  </div>
                  <a
                    href={`https://wa.me/${contact.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.labels.whatsapp}
                  </a>
                </div>

                {contact.alternatePhones.map((alt) => (
                  <div
                    key={alt.tel}
                    className="rounded-xl border border-hairline bg-canvas px-4 py-3"
                  >
                    <p className="text-xs text-muted">{alt.label}</p>
                    <a
                      href={alt.tel}
                      className="font-mono-data text-sm font-medium text-ink hover:text-accent"
                    >
                      {alt.display}
                    </a>
                  </div>
                ))}

                <div className="rounded-xl border border-hairline bg-canvas px-4 py-3">
                  <p className="text-xs text-muted">{t.labels.emailTitle}</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-1.5 break-all font-mono-data text-sm font-medium text-ink hover:text-accent"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    {contact.email}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={contact.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="themed-btn mt-6 inline-flex items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-dark"
            >
              {t.labels.openMaps}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="themed-card p-7 lg:col-span-6">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-ink">
                {t.labels.hoursTitle}
              </h3>
            </div>
            <dl className="mt-5 divide-y divide-hairline rounded-2xl border border-hairline bg-canvas px-4">
              <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                <dt className="text-sm font-medium text-ink">{hours.standardDays}</dt>
                <dd className="font-mono-data text-sm text-ink">{hours.standardHours}</dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                <dt className="text-sm font-medium text-ink">{hours.specialHoursLabel}</dt>
                <dd className="font-mono-data text-sm text-accent">{hours.specialHours}</dd>
              </div>
              {hours.homeOrFieldLabel && hours.homeOrFieldAvailability && (
                <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                  <dt className="text-sm font-medium text-ink">{hours.homeOrFieldLabel}</dt>
                  <dd className="font-mono-data text-sm text-body">
                    {hours.homeOrFieldAvailability}
                  </dd>
                </div>
              )}
            </dl>
            <p className="mt-4 rounded-xl border border-highlight/25 bg-highlight-soft px-4 py-3 text-xs leading-relaxed text-body">
              {hours.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
