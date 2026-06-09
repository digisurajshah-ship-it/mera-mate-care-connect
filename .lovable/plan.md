
# Mera Mate — Build Plan

Australian on-demand healthcare marketplace (Uber/Ola-style) connecting patients with Physiotherapists, Dietitians, Nutritionists, Caregivers, Patient Attendants and Elder Care Specialists. Dark-green + orange theme, 3D/realistic visual language, SEO-first.

## Phase 1 — Foundation (this turn)
Ship a complete, beautiful, SEO-optimised **marketing + information site** (all 26+ pages) with realistic imagery, 3D hero, design system, sitemap/robots, and per-page metadata. Booking/tracking/OTP/payments will be stubbed with clear CTAs ("Book Now" → request form) so the site is fully usable and shippable today.

### Design system
- Dark forest green (`oklch ~0.28 0.08 155`) primary, vibrant orange (`~0.72 0.18 55`) accent, cream/off-white background, deep charcoal text
- Fonts: **Fraunces** (display, editorial weight) + **Inter** (body) via Google Fonts
- 3D feel: layered gradients, soft shadows, glassmorphism cards, parallax hero, generated photorealistic hero images, Framer Motion micro-interactions
- Tokens defined in `src/styles.css`, semantic only — no hardcoded colors in components

### Pages (28 total)

**Core (5)**
1. `/` Home — hero, how-it-works, 6 services, trust signals, testimonials
2. `/about` About Mera Mate
3. `/contact` Contact + AU offices
4. `/how-it-works` 4-step booking flow + tracking explainer
5. `/pricing` Transparent pricing table per service

**Services hub + 6 services + subcategories (19)**
6. `/services` All services overview
7. `/services/physiotherapy` + subs:
   8. `/services/physiotherapy/sports-injury`
   9. `/services/physiotherapy/post-surgery-rehab`
   10. `/services/physiotherapy/neurological`
11. `/services/dietitian` + subs:
   12. `/services/dietitian/clinical-diet`
   13. `/services/dietitian/weight-management`
14. `/services/nutritionist` + subs:
   15. `/services/nutritionist/sports-nutrition`
   16. `/services/nutritionist/pediatric-nutrition`
17. `/services/caregiver` + subs:
   18. `/services/caregiver/home-care`
   19. `/services/caregiver/post-hospitalisation`
20. `/services/patient-attendant` + subs:
   21. `/services/patient-attendant/hospital-attendant`
   22. `/services/patient-attendant/24-7-attendant`
23. `/services/elder-care` + subs:
   24. `/services/elder-care/dementia-care`
   25. `/services/elder-care/palliative-care`

**Booking + portal stubs (3)**
26. `/book` Service selection + request form
27. `/track` Live tracking placeholder (map mock + OTP verification UI)
28. `/join-as-provider` Caregiver onboarding form

**Legal/SEO (3)**
29. `/privacy`, `/terms`, `/faq`

### SEO
- Per-route `head()` with unique title, description, og:title, og:description, og:url, canonical, JSON-LD (Organization root, Service per service page, FAQPage on /faq, BreadcrumbList on subcategories)
- `src/routes/sitemap[.]xml.ts` with all routes
- `public/robots.txt`
- Semantic H1/H2 hierarchy, alt text, AU-localised keywords ("NDIS-aligned", "home care Australia", city names: Sydney, Melbourne, Brisbane, Perth, Adelaide)

### Images
Generate 4 hero photorealistic images (caregiver-with-elder, physio-session, dietitian-consult, brand-hero) saved to `src/assets/`. Service pages reuse + tinted overlays. No placeholders.

### Components
- `Navbar` (sticky, mega-menu for services)
- `Footer` (4 columns, AU contact, social)
- `ServiceCard`, `SubServiceCard`, `Hero3D`, `HowItWorks`, `TestimonialCard`, `TrustBar`, `CTABanner`, `BookingForm`, `FAQAccordion`, `PriceTable`
- All Framer Motion enhanced

## Phase 2 — Backend (future turn, requires Lovable Cloud)
- Auth (patient + provider roles via `user_roles` table)
- Caregiver onboarding + admin verification
- Booking lifecycle (request → match → accept → en-route → arrived → OTP verify → in-progress → complete)
- Real-time location tracking (Supabase Realtime + Mapbox/Leaflet)
- OTP generation + verification
- Payments (Stripe — Lovable Payments)
- Reviews & ratings

I'll flag this clearly at the end and we'll tackle it after you approve Phase 1.

## Technical notes
- TanStack Start file-based routing under `src/routes/`
- Flat dot-separated route files (`services.physiotherapy.sports-injury.tsx`)
- Shared layout via `__root.tsx` (Navbar + Footer wrapping `<Outlet />`)
- All colors via CSS tokens in `src/styles.css` (oklch)
- Framer Motion for animations
- Lucide icons

Approve and I'll build Phase 1 end-to-end.
