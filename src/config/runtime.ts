import type { BusinessConfig, ThemeTokens } from './schema';

const RADIUS_SCALE: Record<
  ThemeTokens['borderRadius'],
  { card: string; button: string; input: string }
> = {
  sharp: { card: '0.5rem', button: '0.375rem', input: '0.375rem' },
  soft: { card: '1.25rem', button: '9999px', input: '0.75rem' },
  pill: { card: '1.5rem', button: '9999px', input: '9999px' },
};

export function applyThemeToDocument(theme: ThemeTokens): void {
  const root = document.documentElement;
  const radii = RADIUS_SCALE[theme.borderRadius];

  root.style.setProperty('--color-canvas', theme.canvas);
  root.style.setProperty('--color-surface', theme.surface);
  root.style.setProperty('--color-ink', theme.ink);
  root.style.setProperty('--color-body', theme.bodyInk);
  root.style.setProperty('--color-muted', theme.mutedInk);
  root.style.setProperty('--color-accent', theme.accent);
  root.style.setProperty('--color-accent-dark', theme.accentDark);
  root.style.setProperty('--color-accent-soft', theme.accentSoft);
  root.style.setProperty('--color-highlight', theme.highlight);
  root.style.setProperty('--color-highlight-soft', theme.highlightSoft);
  root.style.setProperty('--color-tint', theme.tint);
  root.style.setProperty('--color-hairline', theme.hairline);
  root.style.setProperty('--color-hairline-strong', theme.hairlineStrong);
  root.style.setProperty('--font-display', theme.displayFont);
  root.style.setProperty('--font-sans', theme.bodyFont);
  root.style.setProperty('--font-mono', theme.monoFont);
  root.style.setProperty('--radius-card', radii.card);
  root.style.setProperty('--radius-btn', radii.button);
  root.style.setProperty('--radius-input', radii.input);
  root.dataset.themeMode = theme.isDark ? 'dark' : 'light';

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme.isDark ? theme.canvas : theme.ink);
  }
}

export function applySeoAndJsonLd(config: BusinessConfig): void {
  document.title = `${config.identity.name} — ${config.contact.address.city} | ${config.identity.category}`;

  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute('content', config.identity.tagline);
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': config.schemaType,
    name: config.identity.name,
    description: config.identity.tagline,
    telephone: config.contact.primaryPhone,
    email: config.contact.email,
    priceRange: `₹${config.fees.startingFeeInr}+`,
    foundingDate: String(config.identity.establishedYear),
    availableLanguage: config.identity.languages,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${config.contact.address.line1}, ${config.contact.address.area}`,
      addressLocality: config.contact.address.city,
      addressRegion: config.contact.address.state,
      postalCode: config.contact.address.postalCode,
      addressCountry: 'IN',
    },
    openingHours: config.hours.standardHours,
    aggregateRating:
      config.ratingsSummary.primaryCount > 0
        ? {
            '@type': 'AggregateRating',
            ratingValue: config.ratingsSummary.average.toFixed(1),
            bestRating: '5.0',
            reviewCount: String(config.ratingsSummary.primaryCount),
          }
        : undefined,
  };

  let scriptEl = document.getElementById('business-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.type = 'application/ld+json';
    scriptEl.id = 'business-jsonld';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(jsonLd);
}
