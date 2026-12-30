import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, ChevronRight, Menu, Phone, X } from 'lucide-react';
import { useSiteConfig } from '../config/context';
import { useScrollLock } from '../hooks/useScrollLock';
import { useLanguage } from '../i18n/useLanguage';
import { BrandMark } from './BrandMark';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeaderProps {
  onOpenBooking: (preset?: { item?: string; modeId?: string }) => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  const config = useSiteConfig();
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const enabled = new Set(config.sections.filter((s) => s.enabled).map((s) => s.id));
  const navLinks = [
    enabled.has('catalog') && config.layout.catalogVariant === 'tabbed-grid'
      ? { label: t.nav.catalog, href: '#catalog' }
      : enabled.has('pricing') || config.layout.catalogVariant === 'pricing-tiers'
        ? { label: t.nav.pricing, href: '#catalog' }
        : null,
    enabled.has('services') ? { label: t.nav.services, href: '#services' } : null,
    enabled.has('staff') && config.team.length > 0 ? { label: t.nav.staff, href: '#staff' } : null,
    enabled.has('ratingsAndCrowd') ? { label: t.nav.hours, href: '#ratings' } : null,
    enabled.has('location') ? { label: t.nav.location, href: '#location' } : null,
  ].filter(Boolean) as { label: string; href: string }[];

  useScrollLock(mobileOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onResize = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', onResize);
    return () => mq.removeEventListener('change', onResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  function handleNavClick(href: string) {
    setMobileOpen(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (href === '#top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  const drawer =
    mobileOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.openMenu}
            className="fixed inset-0 z-[70] flex flex-col bg-black/45 lg:hidden"
            onClick={() => {
              setMobileOpen(false);
              menuButtonRef.current?.focus();
            }}
          >
            <div
              className="flex max-h-[100dvh] w-full flex-col overflow-y-auto overscroll-contain border-b border-hairline bg-surface shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-3 sm:px-6">
                <button
                  type="button"
                  onClick={() => handleNavClick('#top')}
                  className="flex min-w-0 cursor-pointer items-center gap-2.5 text-left"
                >
                  <BrandMark className="h-9 w-9" inverted={config.theme.isDark} />
                  <div className="min-w-0">
                    <p className="truncate font-display text-base font-semibold leading-tight text-ink">
                      {config.identity.name}
                    </p>
                    <p className="truncate font-mono-data text-[11px] uppercase tracking-[0.06em] text-muted">
                      {config.contact.address.city} · Est. {config.identity.establishedYear}
                    </p>
                  </div>
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label={t.nav.closeMenu}
                  onClick={() => {
                    setMobileOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas text-ink"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav className="px-5 pt-2">
                <ul className="divide-y divide-hairline">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.href);
                        }}
                        className="flex items-center justify-between py-3.5 text-base font-medium text-ink transition-colors hover:text-accent"
                      >
                        <span>{link.label}</span>
                        <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="pb-safe-mobile mt-3 flex flex-col gap-3 border-t border-hairline bg-canvas px-5 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    requestAnimationFrame(() => onOpenBooking());
                  }}
                  className="themed-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-dark"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {config.identity.primaryCtaLabel}
                </button>
                <a
                  href={config.contact.primaryTel}
                  className="themed-btn inline-flex w-full items-center justify-center gap-2 border border-hairline-strong bg-surface px-5 py-3 font-mono-data text-sm font-medium text-ink"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {config.contact.primaryPhone}
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
          scrolled ? 'border-hairline bg-surface shadow-xs' : 'border-hairline/80 bg-canvas'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#top');
            }}
            className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          >
            <BrandMark className="h-9 w-9" inverted={config.theme.isDark} />
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold leading-tight text-ink sm:text-lg">
                {config.identity.name}
              </p>
              <p className="truncate font-mono-data text-[11px] uppercase tracking-[0.06em] text-muted">
                {config.contact.address.city} · Est. {config.identity.establishedYear}
              </p>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium text-body transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <LanguageSwitcher variant="inline" />
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="themed-btn inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {config.identity.primaryCtaLabel}
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <LanguageSwitcher variant="dropdown" />
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface text-ink transition-colors hover:bg-tint"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {drawer}
    </>
  );
}
