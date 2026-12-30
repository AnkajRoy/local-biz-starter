import { z } from 'zod';

export const SectionIdSchema = z.enum([
  'hero',
  'trustStrip',
  'catalog',
  'services',
  'staff',
  'ratingsAndCrowd',
  'pricing',
  'accessibility',
  'booking',
  'location',
  'footer',
]);

export type SectionId = z.infer<typeof SectionIdSchema>;

export const SectionEntrySchema = z.object({
  id: SectionIdSchema,
  enabled: z.boolean().default(true),
});

export const LanguageNameSchema = z.enum(['English', 'Hindi', 'Bengali']);

export const ThemeTokensSchema = z.object({
  canvas: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  surface: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  ink: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  bodyInk: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  mutedInk: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  accentDark: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  accentSoft: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  highlight: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  highlightSoft: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  tint: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  hairline: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  hairlineStrong: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  isDark: z.boolean().default(false),
  borderRadius: z.enum(['sharp', 'soft', 'pill']),
  displayFont: z.string().min(1),
  bodyFont: z.string().min(1),
  monoFont: z.string().min(1),
});

export const LayoutConfigSchema = z.object({
  heroVariant: z.enum(['editorial-split', 'full-bleed-photo']),
  catalogVariant: z.enum(['tabbed-grid', 'pricing-tiers']),
});

export const AlternatePhoneSchema = z.object({
  label: z.string().min(1),
  display: z.string().min(1),
  tel: z.string().regex(/^tel:\+?[0-9]+$/),
});

export const CatalogItemSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  duration: z.string().optional(),
  priceLabel: z.string().optional(),
  tag: z.string().optional(),
});

export const CatalogCategorySchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  description: z.string().min(1),
  items: z.array(CatalogItemSchema).min(1),
});

export const PricingTierSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  priceInr: z.number().nonnegative(),
  periodLabel: z.string().min(1),
  description: z.string().min(1),
  features: z.array(z.string().min(1)).min(1),
  highlighted: z.boolean().default(false),
  ctaLabel: z.string().min(1),
});

export const ServiceHighlightSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  badge: z.string().optional(),
});

export const TeamMemberSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  initials: z.string().min(1).max(3),
  role: z.string().min(1),
  credentials: z.string().min(1),
  experienceYears: z.number().nonnegative(),
  bio: z.string().min(1),
  languages: z.array(LanguageNameSchema).min(1),
  photoPath: z.string().nullable().default(null),
});

export const AccessibilityItemSchema = z.object({
  label: z.string().min(1),
  available: z.boolean(),
  detail: z.string().min(1),
});

export const FeaturedQuoteSchema = z.object({
  id: z.string().min(1),
  author: z.string().min(1),
  source: z.string().min(1),
  rating: z.number().min(1).max(5),
  text: z.string().min(1),
});

export const CrowdSlotSchema = z.enum(['quieter', 'priority', 'peak']);

export const BusinessConfigSchema = z.object({
  presetId: z.enum(['clinic', 'salon', 'gym']),
  schemaType: z.enum(['LocalBusiness', 'MedicalClinic', 'HairSalon', 'HealthClub']),
  identity: z.object({
    name: z.string().min(1),
    shortName: z.string().min(1),
    category: z.string().min(1),
    tagline: z.string().min(1),
    heroHeadline: z.string().min(1),
    heroSubheadline: z.string().min(1),
    monogram: z.string().min(1).max(3),
    establishedYear: z.number().int().min(1900).max(2100),
    logoPath: z.string().nullable().default(null),
    heroImagePath: z.string().nullable().default(null),
    languages: z.array(LanguageNameSchema).min(1),
    primaryCtaLabel: z.string().min(1),
    secondaryCtaLabel: z.string().min(1),
  }),
  theme: ThemeTokensSchema,
  layout: LayoutConfigSchema,
  contact: z.object({
    primaryPhone: z.string().min(1),
    primaryTel: z.string().regex(/^tel:\+?[0-9]+$/),
    whatsappDigits: z.string().regex(/^[0-9]{10,15}$/),
    email: z.string().email(),
    alternatePhones: z.array(AlternatePhoneSchema).default([]),
    address: z.object({
      line1: z.string().min(1),
      area: z.string().min(1),
      city: z.string().min(1),
      state: z.string().min(1),
      postalCode: z.string().min(1),
      country: z.string().min(1).default('India'),
      full: z.string().min(1),
    }),
    mapsSearchUrl: z.string().url(),
    onlinePresenceLabels: z.array(z.string().min(1)).default([]),
  }),
  hours: z.object({
    standardHours: z.string().min(1),
    standardDays: z.string().min(1),
    specialHoursLabel: z.string().min(1),
    specialHours: z.string().min(1),
    homeOrFieldLabel: z.string().optional(),
    homeOrFieldAvailability: z.string().optional(),
    note: z.string().min(1),
  }),
  fees: z.object({
    startingFeeInr: z.number().nonnegative(),
    unitLabel: z.string().min(1),
    note: z.string().min(1),
    paymentMethods: z.array(
      z.object({
        name: z.string().min(1),
        detail: z.string().min(1),
      }),
    ),
  }),
  sections: z.array(SectionEntrySchema).min(1),
  trustMetrics: z
    .array(
      z.object({
        value: z.string().min(1),
        label: z.string().min(1),
      }),
    )
    .min(2)
    .max(4),
  catalogCategories: z.array(CatalogCategorySchema).default([]),
  servicesList: z.array(ServiceHighlightSchema).default([]),
  pricingTiers: z.array(PricingTierSchema).default([]),
  team: z.array(TeamMemberSchema).default([]),
  accessibility: z.array(AccessibilityItemSchema).default([]),
  ratingsSummary: z.object({
    average: z.number().min(1).max(5),
    primaryPlatform: z.string().min(1),
    primaryCount: z.number().int().nonnegative(),
    secondaryPlatform: z.string().min(1),
    secondaryCount: z.number().int().nonnegative(),
  }),
  crowdInsights: z.object({
    quieterTimes: z.string().min(1),
    peakTimes: z.string().min(1),
    priorityWindowLabel: z.string().min(1),
    priorityWindowHours: z.string().min(1),
    weeklySchedule: z.array(
      z.object({
        day: z.string().min(1),
        morning: CrowdSlotSchema,
        midday: CrowdSlotSchema,
        evening: CrowdSlotSchema,
      }),
    ),
  }),
  featuredQuotes: z.array(FeaturedQuoteSchema).default([]),
  bookingOptions: z.object({
    provider: z.enum(['whatsapp', 'razorpay-api']).default('whatsapp'),
    visitModes: z
      .array(
        z.object({
          id: z.string().min(1),
          label: z.string().min(1),
          sublabel: z.string().min(1),
        }),
      )
      .min(1),
    timeWindows: z
      .array(
        z.object({
          id: z.string().min(1),
          label: z.string().min(1),
          modes: z.array(z.string().min(1)).min(1),
        }),
      )
      .min(1),
    defaultServicePlaceholder: z.string().min(1),
    notesPlaceholder: z.string().min(1),
    submitLabel: z.string().min(1),
    razorpayTenantId: z.string().optional(),
  }),
  legal: z.object({
    disclaimer: z.string().min(1),
    demoNotice: z.string().optional(),
  }),
});

export type BusinessConfig = z.infer<typeof BusinessConfigSchema>;
export type ThemeTokens = z.infer<typeof ThemeTokensSchema>;
export type CrowdSlot = z.infer<typeof CrowdSlotSchema>;
export type PricingTier = z.infer<typeof PricingTierSchema>;
