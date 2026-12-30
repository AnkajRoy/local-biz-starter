import { useEffect, type ReactNode } from 'react';
import { SiteConfigContext } from './context';
import { applySeoAndJsonLd, applyThemeToDocument } from './runtime';
import type { BusinessConfig } from './schema';

interface SiteConfigProviderProps {
  config: BusinessConfig;
  children: ReactNode;
}

export function SiteConfigProvider({ config, children }: SiteConfigProviderProps) {
  useEffect(() => {
    applyThemeToDocument(config.theme);
    applySeoAndJsonLd(config);
  }, [config]);

  return <SiteConfigContext.Provider value={config}>{children}</SiteConfigContext.Provider>;
}
