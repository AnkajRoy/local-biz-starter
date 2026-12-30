import { Sparkles } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useLanguage } from '../i18n/useLanguage';

export function ServicesSection() {
  const { servicesList } = useSiteConfig();
  const { t } = useLanguage();

  if (servicesList.length === 0) return null;

  return (
    <section id="services" className="section-surface-band scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
            {t.sections.servicesEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            {t.sections.servicesHeading}
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {servicesList.map((service) => (
            <article key={service.name} className="themed-card p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-tint text-accent">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                {service.badge && (
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono-data text-[11px] font-medium text-accent">
                    {service.badge}
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{service.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
