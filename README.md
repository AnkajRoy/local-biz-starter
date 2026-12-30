# Local Business Starter (`local-biz-starter`)

Config-driven **React 19 + TypeScript + Vite + Tailwind CSS v4 + Zod** starter template for launching local **Clinic**, **Salon**, or **Gym** websites in under 1 hour by editing a single typed configuration file.

- **Live Demo (Default Preset: `salon`):** https://ankajroy.github.io/local-biz-starter/
- **Repository:** https://github.com/AnkajRoy/local-biz-starter

> **Safety Note:** All 3 bundled presets contain **100% fictional placeholder data** (phones `+91 90000 ...`, `.example` emails, fictional addresses and staff). Never leak real client data into this starter repo.

---

## Included Presets

| Preset Key | Fictional Business | Theme | Hero Layout | Catalog Layout |
| --- | --- | --- | --- | --- |
| `salon` *(default)* | **Kaya Studio Salon** | Warm rose & charcoal (light) | `full-bleed-photo` | `tabbed-grid` (duration + price) |
| `clinic` | **Aarogya Care Clinic** | Calm clinical teal (light) | `editorial-split` | `tabbed-grid` |
| `gym` | **IronPulse Fitness** | Dark slate & electric emerald (dark) | `full-bleed-photo` | `pricing-tiers` (memberships) |

---

## Local Development & Switching Presets

```bash
npm install

# Default (salon)
npm run dev

# Switch industry preset
VITE_PRESET=clinic npm run dev
VITE_PRESET=gym npm run dev
```

Build all 3 presets locally to verify TypeScript, Zod schema validation, and Vite bundling:

```bash
VITE_PRESET=salon npm run build
VITE_PRESET=clinic npm run build
VITE_PRESET=gym npm run build
```

Build for a custom domain root path (`/`):

```bash
VITE_BASE_PATH=/ VITE_PRESET=clinic npm run build
```

---

## Launching a New Client in Under 1 Hour

1. Gather all inputs using [`CLIENT_ONBOARDING_CHECKLIST.md`](CLIENT_ONBOARDING_CHECKLIST.md).
2. Duplicate the closest preset under `src/config/presets/` (or replace its values) matching `BusinessConfigSchema` in [`src/config/schema.ts`](src/config/schema.ts).
3. Update `identity`, `theme`, `layout`, `contact`, `hours`, `fees`, `sections[]`, `catalogCategories[]` / `pricingTiers[]`, `team[]`, `accessibility[]`, and `bookingOptions`.
4. Place real optimized images in `public/images/` and reference them with base-path-safe URLs.
5. Deploy to GitHub Pages (`.github/workflows/deploy.yml`) or attach a custom domain by setting `VITE_BASE_PATH=/`.

---

## Architecture Highlights

- **Strict Zod Config Validation (`src/config/schema.ts`):** Invalid hex colors, malformed phone links, or missing required fields fail immediately at startup.
- **Dynamic Runtime Theme & SEO (`src/config/runtime.ts`):** Injects CSS variables, border-radius scale, light/dark mode, fonts, `<title>`, meta description, and schema.org JSON-LD (`MedicalClinic`, `HairSalon`, `HealthClub`, or `LocalBusiness`) from the active preset.
- **Composable Section Order (`sections[]`):** Toggle and reorder `hero`, `trustStrip`, `catalog`, `services`, `staff`, `ratingsAndCrowd`, `pricing`, `accessibility`, `booking`, `location`, and `footer` without rewriting components.
- **Pluggable Booking Adapter (`src/services/booking.ts`):** Ships with `whatsAppBookingProvider` (active in V1) and a typed `razorpayApiBookingProvider` stub ready for a V2 server-side Razorpay Orders / Route backend.
- **Built-in Multilingual Chrome (`src/i18n/`):** Reusable **English / हिंदी / বাংলা** UI labels with header-only switcher (inline pills on desktop, compact globe tooltip dropdown on mobile/tablet).
- **Mobile-Hardened:** Portaled drawer & modals (`createPortal`), reference-counted iOS-safe scroll lock (`useScrollLock`), `16px` mobile inputs to avoid iOS auto-zoom, and sticky mobile action bar (`Call | WhatsApp | Directions`).
