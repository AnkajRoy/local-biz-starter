import { createContext, useContext } from 'react';
import type { BusinessConfig } from './schema';

export const SiteConfigContext = createContext<BusinessConfig | null>(null);

export function useSiteConfig(): BusinessConfig {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) {
    throw new Error('useSiteConfig must be used inside a SiteConfigProvider');
  }
  return ctx;
}
