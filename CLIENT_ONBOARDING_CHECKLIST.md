# Client Onboarding Checklist (India Local Businesses)

Use this checklist before spinning up a new Clinic, Salon, Gym, or local shop website from `local-biz-starter`.

---

## 1. Business Identity & Branding
- [ ] **Registered / Display Business Name** (exact spelling used on Google Maps & signboard)
- [ ] **Category & Short Tagline** (1 crisp sentence)
- [ ] **Established Year**
- [ ] **Logo File** (SVG or high-res transparent PNG, square or horizontal)
- [ ] **Brand Colors** (or pick a preset: `clinic` teal, `salon` rose/charcoal, `gym` dark emerald)
- [ ] **Languages Offered** (English / Hindi / Bengali / other regional languages)

## 2. Contact, Location & Verified Presence
- [ ] **Primary Phone Number** (`+91 ...`)
- [ ] **WhatsApp Booking Number** (digits with country code, e.g. `91...`)
- [ ] **Alternate Phone / Helpline** *(optional)*
- [ ] **Business Email Address**
- [ ] **Exact Full Postal Address** (floor, building, landmark, area, city, state, PIN code)
- [ ] **Verified Google Maps Link / Share URL** (never guess or fabricate a Place ID)
- [ ] **Official Social / Directory URLs** (Instagram, Facebook, Justdial, Practo, etc.)

## 3. Hours, Services & Pricing
- [ ] **Standard Operating Hours & Closed Days**
- [ ] **Special Hours** (e.g., Senior Priority Hours, Women-Only Batch, Bridal Suite)
- [ ] **Home / Field Visit Availability** *(if applicable)*
- [ ] **Service / Treatment Catalog or Membership Tiers** (name, short description, duration, starting price in INR)
- [ ] **Accepted Payment Methods** (UPI / Google Pay / NFC / Cards / Cash)
- [ ] **Peak vs. Quieter Hours** (for the Visit Planner table)

## 4. Team & Authentic Media (No Fake Photos/Quotes!)
- [ ] **Owner / Lead Specialist Details** (name, real qualification/certifications, years of experience, languages spoken)
- [ ] **Real High-Resolution Photos** (camera originals preferred over phone screenshots):
  - Practitioner / stylist / coach headshots (4:5 portrait)
  - Exterior storefront & interior photos
- [ ] **Verified Ratings Summary** (exact platform + count, e.g. Google Reviews, Justdial)
- [ ] **Real Patient/Customer Quotes** *(optional — written permission recommended)*

## 5. Accessibility & Honest Amenities
- [ ] Step-free / wheelchair-accessible entrance (`Yes` / `No`)
- [ ] Accessible seating / waiting area (`Yes` / `No`)
- [ ] Dedicated parking (`Yes` / `No`)
- [ ] Restroom / accessible washroom (`Yes` / `No`)

## 6. Domain & Ownership (Keep Under Client's Account)
- [ ] **Domain Name** (e.g., `theirbusiness.in` — purchase under **client's own registrar account** for trust & continuity)
- [ ] **DNS Access** (to add GitHub Pages / Cloudflare / Vercel records)
- [ ] **Google Search Console & Google Business Profile** access *(optional for local SEO setup)*

## 7. V2 Only — Online Payments (Razorpay Live KYC)
Required **only** when switching from V1 WhatsApp booking to online advance checkout:
- [ ] **Business PAN** (or Proprietor PAN for sole proprietorship)
- [ ] **GST Certificate** *(if GST-registered)* or **Udyam / Shop & Establishment Certificate**
- [ ] **Business Bank Account** + cancelled cheque / bank statement
- [ ] **Authorized Signatory KYC** (Aadhaar / PAN / address proof)
- [ ] **Live Policy Pages Approved** (Privacy Policy, Terms & Conditions, Refund & Cancellation Policy with clear refund window, India DPDP Act 2023 contact)
- [ ] **Razorpay Route / Per-Tenant API Keys** configured strictly in server-side env vars (never in frontend GitHub repos)

## 8. Final Pre-Launch Sign-Off
- [ ] Remove `demoNotice` & placeholder disclaimer copy
- [ ] Verify every `tel:`, `mailto:`, `wa.me`, and Google Maps link
- [ ] Test desktop (`1440px`), tablet (`768px`), and mobile (`390px`)
- [ ] Confirm `VITE_PRESET` and `VITE_BASE_PATH` in `.github/workflows/deploy.yml`
- [ ] Get written client approval before pushing to production domain
