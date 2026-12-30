import { ArrowUpRight, Calendar, Clock, Globe, MapPin, Phone, Star } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useLanguage } from '../i18n/useLanguage';

interface HeroProps {
  onOpenBooking: (preset?: { item?: string; modeId?: string }) => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  const config = useSiteConfig();
  const { t } = useLanguage();
  const isFullBleed = config.layout.heroVariant === 'full-bleed-photo';

  if (isFullBleed) {
    return (
      <section
        id="top"
        className="hero-fullbleed-bg relative overflow-x-clip border-b border-hairline text-white"
      >
        {config.identity.heroImagePath && (
          <img
            src={config.identity.heroImagePath}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
        )}
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono-data text-[11px] font-medium text-white">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                {config.identity.languages.join(' · ')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-data text-[11px] font-medium text-white/90">
                {config.identity.category}
              </span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
              {config.identity.heroHeadline}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/82 sm:text-lg">
              {config.identity.heroSubheadline}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono-data text-xs font-medium text-white">
                <Star className="h-3.5 w-3.5 fill-highlight text-highlight" aria-hidden="true" />
                {config.ratingsSummary.average.toFixed(1)} · {config.ratingsSummary.primaryCount}{' '}
                {config.ratingsSummary.primaryPlatform}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono-data text-xs font-medium text-white">
                {t.labels.startingFrom} ₹{config.fees.startingFeeInr.toLocaleString('en-IN')} ·{' '}
                {config.fees.unitLabel}
              </span>
            </div>

            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="themed-btn inline-flex cursor-pointer items-center justify-center gap-2 bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {config.identity.primaryCtaLabel}
              </button>
              <a
                href={config.contact.primaryTel}
                className="themed-btn inline-flex items-center justify-center gap-2 border border-white/25 bg-white/10 px-7 py-3.5 font-mono-data text-sm font-medium text-white transition-colors hover:bg-white/20"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {config.identity.secondaryCtaLabel}
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="top" className="hero-editorial-bg relative overflow-x-clip border-b border-hairline">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 py-1 font-mono-data text-[11px] font-medium text-ink">
                <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {config.identity.languages.join(' · ')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-tint px-3 py-1 font-mono-data text-[11px] font-medium text-body">
                {config.identity.category}
              </span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.4rem]">
              {config.identity.heroHeadline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              {config.identity.heroSubheadline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-highlight-soft px-3.5 py-1.5 font-mono-data text-xs font-medium text-ink">
                <Star className="h-3.5 w-3.5 fill-highlight text-highlight" aria-hidden="true" />
                {config.ratingsSummary.average.toFixed(1)} · {config.ratingsSummary.primaryCount}{' '}
                {config.ratingsSummary.primaryPlatform}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-accent-soft px-3.5 py-1.5 font-mono-data text-xs font-medium text-ink">
                {t.labels.startingFrom} ₹{config.fees.startingFeeInr.toLocaleString('en-IN')} ·{' '}
                {config.fees.unitLabel}
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="themed-btn inline-flex cursor-pointer items-center justify-center gap-2 bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {config.identity.primaryCtaLabel}
              </button>
              <a
                href={config.contact.primaryTel}
                className="themed-btn inline-flex items-center justify-center gap-2 border border-hairline-strong bg-surface px-6 py-3.5 font-mono-data text-sm font-medium text-ink transition-colors hover:border-accent"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                {config.contact.primaryPhone}
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <aside className="themed-card p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <p className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-accent">
                    {t.sections.glanceEyebrow}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
                    {t.sections.glanceTitle}
                  </h2>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-highlight-soft px-3 py-1 font-mono-data text-xs font-medium text-ink">
                  <Star className="h-3.5 w-3.5 fill-highlight text-highlight" aria-hidden="true" />
                  {config.ratingsSummary.average.toFixed(1)}
                </span>
              </div>

              <dl className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                      {t.labels.hoursTitle}
                    </dt>
                    <dd className="mt-0.5 font-mono-data text-sm font-medium text-ink">
                      {config.hours.standardHours}
                    </dd>
                    <dd className="text-xs text-muted">{config.hours.standardDays}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                      {t.labels.addressTitle}
                    </dt>
                    <dd className="mt-0.5 text-sm text-ink">{config.contact.address.line1}</dd>
                    <dd className="text-xs text-muted">
                      {config.contact.address.area}, {config.contact.address.city}{' '}
                      <span className="font-mono-data">{config.contact.address.postalCode}</span>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-hairline pt-4">
                <a
                  href={config.contact.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-dark"
                >
                  {t.labels.openMaps}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
