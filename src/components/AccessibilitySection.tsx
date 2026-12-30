import { Check, CreditCard, IndianRupee, X } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useLanguage } from '../i18n/useLanguage';

export function AccessibilitySection() {
  const { fees, accessibility } = useSiteConfig();
  const { t } = useLanguage();

  return (
    <section id="accessibility" className="scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
            {t.sections.accessibilityEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            {t.sections.accessibilityHeading}
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="themed-card p-7 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono-data text-xs font-medium text-accent">
              <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
              {t.labels.startingFrom}
            </span>
            <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
              <p className="font-mono-data text-5xl font-medium text-ink">
                ₹{fees.startingFeeInr.toLocaleString('en-IN')}
              </p>
              <span className="font-mono-data text-sm text-muted">{fees.unitLabel}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-body">{fees.note}</p>

            <div className="mt-6 border-t border-hairline pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                {t.labels.paymentsTitle}
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {fees.paymentMethods.map((m) => (
                  <div key={m.name} className="rounded-xl border border-hairline bg-canvas p-3.5">
                    <CreditCard className="h-4 w-4 text-accent" aria-hidden="true" />
                    <p className="mt-2 text-xs font-semibold text-ink">{m.name}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{m.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="themed-card p-7 lg:col-span-6">
            <ul className="divide-y divide-hairline">
              {accessibility.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink">{item.label}</p>
                    <p className="mt-0.5 text-xs text-muted">{item.detail}</p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 font-mono-data text-xs font-medium ${
                      item.available
                        ? 'border border-accent/25 bg-accent-soft text-accent'
                        : 'border border-hairline bg-canvas text-muted'
                    }`}
                  >
                    {item.available ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.labels.yes}
                      </>
                    ) : (
                      <>
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.labels.no}
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
