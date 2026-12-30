import { CheckCircle2 } from 'lucide-react';
import { useSiteConfig } from '../config/context';

export function TrustStrip() {
  const { trustMetrics } = useSiteConfig();

  return (
    <section className="border-b border-hairline bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trustMetrics.map((metric) => (
            <div key={metric.value} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-accent">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono-data text-base font-medium text-ink">{metric.value}</p>
                <p className="mt-0.5 text-sm text-muted">{metric.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
