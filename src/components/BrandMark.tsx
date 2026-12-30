import { useSiteConfig } from '../config/context';

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

export function BrandMark({ className = 'h-9 w-9', inverted = false }: BrandMarkProps) {
  const { identity } = useSiteConfig();

  if (identity.logoPath) {
    return (
      <img
        src={identity.logoPath}
        alt=""
        aria-hidden="true"
        className={`${className} shrink-0 object-contain`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`themed-btn inline-flex shrink-0 items-center justify-center font-display text-sm font-semibold tracking-tight ${
        inverted
          ? 'bg-accent text-white'
          : 'bg-ink text-surface'
      } ${className}`}
    >
      {identity.monogram}
    </span>
  );
}
