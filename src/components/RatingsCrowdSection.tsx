import { BadgeCheck, Clock, Star } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import type { CrowdSlot } from '../config/schema';
import { useLanguage } from '../i18n/useLanguage';

export function RatingsCrowdSection() {
  const { ratingsSummary, crowdInsights, contact, hours, featuredQuotes } = useSiteConfig();
  const { t } = useLanguage();

  const slotStyles: Record<CrowdSlot, { label: string; className: string }> = {
    quieter: {
      label: t.labels.quieter,
      className: 'bg-accent-soft text-accent border border-accent/25',
    },
    priority: {
      label: t.labels.priority,
      className: 'bg-tint text-ink border border-hairline-strong',
    },
    peak: {
      label: t.labels.peak,
      className: 'bg-highlight-soft text-highlight border border-highlight/30',
    },
  };

  return (
    <section id="ratings" className="section-surface-band scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
              {t.sections.ratingsEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              {t.sections.ratingsHeading}
            </h2>

            <div className="themed-card mt-6 p-6">
              <div className="flex items-end justify-between border-b border-hairline pb-5">
                <div>
                  <p className="font-mono-data text-4xl font-medium text-ink">
                    {ratingsSummary.average.toFixed(1)}
                    <span className="text-lg text-muted"> / 5.0</span>
                  </p>
                  <div className="mt-2 flex gap-1" aria-label="Rating stars">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className="h-4 w-4 fill-highlight text-highlight"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="font-mono-data text-xs text-muted">
                  {ratingsSummary.primaryCount + ratingsSummary.secondaryCount} total
                </p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-hairline bg-canvas p-4">
                  <p className="font-mono-data text-2xl font-medium text-ink">
                    {ratingsSummary.primaryCount}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{ratingsSummary.primaryPlatform}</p>
                </div>
                <div className="rounded-xl border border-hairline bg-canvas p-4">
                  <p className="font-mono-data text-2xl font-medium text-ink">
                    {ratingsSummary.secondaryCount}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{ratingsSummary.secondaryPlatform}</p>
                </div>
              </div>
            </div>

            {contact.onlinePresenceLabels.length > 0 && (
              <ul className="mt-4 space-y-2">
                {contact.onlinePresenceLabels.map((label) => (
                  <li
                    key={label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm"
                  >
                    <span className="flex min-w-0 items-center gap-2 font-medium text-ink">
                      <BadgeCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span className="truncate">{label}</span>
                    </span>
                    <span className="shrink-0 font-mono-data text-[11px] text-muted">
                      {t.labels.verifiedListing}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {featuredQuotes.length > 0 && (
              <div className="mt-5 space-y-3">
                {featuredQuotes.map((q) => (
                  <blockquote key={q.id} className="themed-card p-5 text-sm text-body">
                    <p>“{q.text}”</p>
                    <footer className="mt-2 font-mono-data text-xs text-muted">
                      — {q.author} · {q.source} ({q.rating.toFixed(1)}★)
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="themed-card h-full p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
                    {t.sections.crowdEyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                    {t.sections.crowdHeading}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-tint px-3 py-1 font-mono-data text-xs font-medium text-ink">
                  <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {hours.standardHours}
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-accent/25 bg-accent-soft p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-accent">
                    {t.labels.quieter}
                  </p>
                  <p className="mt-1 text-sm text-ink">{crowdInsights.quieterTimes}</p>
                </div>
                <div className="rounded-xl border border-highlight/30 bg-highlight-soft p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-highlight">
                    {t.labels.peak}
                  </p>
                  <p className="mt-1 text-sm text-ink">{crowdInsights.peakTimes}</p>
                </div>
                <div className="rounded-xl border border-hairline-strong bg-tint p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                    {crowdInsights.priorityWindowLabel}
                  </p>
                  <p className="mt-1 font-mono-data text-sm text-ink">
                    {crowdInsights.priorityWindowHours}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="mb-2 font-mono-data text-[11px] text-muted sm:hidden">
                  {t.labels.swipeHint}
                </p>
                <div className="overflow-x-auto overscroll-x-contain">
                  <table className="w-full min-w-[420px] border-separate border-spacing-y-2 text-left">
                    <thead>
                      <tr className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-muted">
                        <th className="pr-3 font-medium">{t.labels.day}</th>
                        <th className="px-1.5 font-medium">{t.labels.morning}</th>
                        <th className="px-1.5 font-medium">{t.labels.midday}</th>
                        <th className="pl-1.5 font-medium">{t.labels.evening}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {crowdInsights.weeklySchedule.map((row) => (
                        <tr key={row.day}>
                          <td className="pr-3 font-mono-data text-xs font-medium text-ink">
                            {row.day}
                          </td>
                          {(['morning', 'midday', 'evening'] as const).map((slot) => {
                            const st = slotStyles[row[slot]];
                            return (
                              <td key={slot} className="px-1.5 py-0.5 first:pl-0 last:pr-0">
                                <span
                                  className={`block rounded-lg px-2.5 py-2 text-center font-mono-data text-[11px] font-medium ${st.className}`}
                                >
                                  {st.label}
                                </span>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="mt-4 text-xs text-muted">{hours.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
