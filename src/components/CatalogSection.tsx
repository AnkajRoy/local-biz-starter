import { useState } from 'react';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useLanguage } from '../i18n/useLanguage';

interface CatalogSectionProps {
  onSelectItem: (item: string) => void;
}

export function CatalogSection({ onSelectItem }: CatalogSectionProps) {
  const config = useSiteConfig();
  const { t } = useLanguage();
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    () => config.catalogCategories[0]?.id ?? 'all',
  );

  // Variant 1: Membership / Pricing Tiers (e.g. Gym preset)
  if (config.layout.catalogVariant === 'pricing-tiers' && config.pricingTiers.length > 0) {
    return (
      <section id="catalog" className="scroll-mt-20 py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
              {t.sections.pricingEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              {t.sections.pricingHeading}
            </h2>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-3">
            {config.pricingTiers.map((tier) => (
              <article
                key={tier.id}
                className={`themed-card flex flex-col justify-between p-7 ${
                  tier.highlighted ? 'ring-2 ring-accent' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold text-ink">{tier.name}</h3>
                    {tier.highlighted && (
                      <span className="rounded-full bg-accent-soft px-3 py-1 font-mono-data text-[11px] font-medium text-accent">
                        {t.labels.recommended}
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline gap-2">
                    <span className="font-mono-data text-4xl font-medium text-ink">
                      ₹{tier.priceInr.toLocaleString('en-IN')}
                    </span>
                    <span className="font-mono-data text-xs text-muted">{tier.periodLabel}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-body">{tier.description}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-body">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectItem(`${tier.name} (₹${tier.priceInr.toLocaleString('en-IN')})`)}
                  className={`themed-btn mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 px-5 py-3 text-sm font-semibold transition-colors ${
                    tier.highlighted
                      ? 'bg-accent text-white hover:bg-accent-dark'
                      : 'border border-hairline-strong bg-canvas text-ink hover:border-accent hover:text-accent'
                  }`}
                >
                  {tier.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Variant 2: Tabbed Service / Treatment Grid (e.g. Clinic & Salon presets)
  if (config.catalogCategories.length === 0) return null;
  const activeCat =
    config.catalogCategories.find((c) => c.id === activeCategoryId) ?? config.catalogCategories[0];

  return (
    <section id="catalog" className="scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
            {t.sections.catalogEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            {t.sections.catalogHeading}
          </h2>
        </div>

        <div role="tablist" className="mt-7 flex flex-wrap gap-2">
          {config.catalogCategories.map((cat) => {
            const active = cat.id === activeCat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategoryId(cat.id)}
                className={`themed-btn cursor-pointer border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'border-accent bg-accent text-white'
                    : 'border-hairline bg-surface text-body hover:border-accent hover:text-accent'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="mt-4 max-w-2xl text-sm text-muted">{activeCat.description}</p>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {activeCat.items.map((item) => (
            <article
              key={item.name}
              className="themed-card flex flex-col justify-between p-6 transition-colors hover:border-hairline-strong"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-ink">{item.name}</h3>
                  {item.priceLabel && (
                    <span className="shrink-0 font-mono-data text-sm font-medium text-accent">
                      {item.priceLabel}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  {item.duration && (
                    <span className="inline-flex items-center gap-1 font-mono-data text-xs text-muted">
                      <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {item.duration}
                    </span>
                  )}
                  {item.tag && (
                    <span className="rounded-full bg-tint px-2.5 py-0.5 font-mono-data text-[11px] font-medium text-ink">
                      {item.tag}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectItem(item.name)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-accent hover:text-accent-dark"
                >
                  {t.labels.bookNow}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
