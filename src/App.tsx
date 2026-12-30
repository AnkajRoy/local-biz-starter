import { useCallback, useState, type ReactNode } from 'react';
import { AccessibilitySection } from './components/AccessibilitySection';
import { BookingModal } from './components/BookingModal';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InlineBookingSection } from './components/InlineBookingSection';
import { LocationSection } from './components/LocationSection';
import { MobileActionBar } from './components/MobileActionBar';
import { PolicyModal, type PolicyKey } from './components/PolicyModal';
import { RatingsCrowdSection } from './components/RatingsCrowdSection';
import { ServicesSection } from './components/ServicesSection';
import { TeamSection } from './components/TeamSection';
import { TrustStrip } from './components/TrustStrip';
import { useSiteConfig } from './config/context';
import type { SectionId } from './config/schema';
import { useLanguage } from './i18n/useLanguage';

export function App() {
  const config = useSiteConfig();
  const { t } = useLanguage();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [presetItem, setPresetItem] = useState<string | undefined>(undefined);
  const [presetMode, setPresetMode] = useState<string | undefined>(undefined);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  const openBooking = useCallback((preset?: { item?: string; modeId?: string }) => {
    setPresetItem(preset?.item);
    setPresetMode(preset?.modeId);
    setBookingOpen(true);
  }, []);

  const mainSections = config.sections.filter((s, index, arr) => {
    if (!s.enabled || s.id === 'footer') return false;
    if (s.id === 'pricing' && arr.slice(0, index).some((prev) => prev.enabled && prev.id === 'catalog')) {
      return false;
    }
    if (s.id === 'catalog' && arr.slice(0, index).some((prev) => prev.enabled && prev.id === 'pricing')) {
      return false;
    }
    return true;
  });

  const renderSection = (id: SectionId): ReactNode => {
    switch (id) {
      case 'hero':
        return <Hero key="hero" onOpenBooking={openBooking} />;
      case 'trustStrip':
        return <TrustStrip key="trustStrip" />;
      case 'catalog':
      case 'pricing':
        return <CatalogSection key={id} onSelectItem={(item) => openBooking({ item })} />;
      case 'services':
        return <ServicesSection key="services" />;
      case 'staff':
        return <TeamSection key="staff" />;
      case 'ratingsAndCrowd':
        return <RatingsCrowdSection key="ratingsAndCrowd" />;
      case 'accessibility':
        return <AccessibilitySection key="accessibility" />;
      case 'booking':
        return <InlineBookingSection key="booking" />;
      case 'location':
        return <LocationSection key="location" />;
      case 'footer':
        return <Footer key="footer" onOpenPolicy={setActivePolicy} />;
      default:
        return null;
    }
  };

  const showFooter = config.sections.some((s) => s.id === 'footer' && s.enabled);

  return (
    <div className="min-h-screen bg-canvas text-body">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.nav.skipToContent}
      </a>

      <Header onOpenBooking={openBooking} />

      <main id="main-content">{mainSections.map((section) => renderSection(section.id))}</main>

      {showFooter && <Footer onOpenPolicy={setActivePolicy} />}
      <MobileActionBar />

      <BookingModal
        open={bookingOpen}
        initialItem={presetItem}
        initialModeId={presetMode}
        onClose={() => setBookingOpen(false)}
      />
      <PolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}

export default App;
