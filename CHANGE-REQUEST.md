# Vecta Tech site  -  single-prompt change request

HOW TO USE THIS FILE
1. Fill in SECTION A and set the toggles in SECTION B. Anything you leave as `<<...>>`
   stays a placeholder  -  the AI is told not to invent it.
2. Copy this **entire file** and paste it as one prompt to the AI, prefixed with:
   "Apply this change request to the Next.js site in ./site. Follow it exactly."

---

# SECTION A  -  FACTS TO SUBSTITUTE
Replace the text inside each `<<>>`. Delete nothing; if you don't have a value yet,
leave the `<<...>>` exactly as it is.

## A1. Contact & identity
```
COMPANY_LEGAL_NAME   = <<Vecta Tech Ltd / full registered name>>
EMAIL                = <<hello@vectatech.co.tz>>
PHONE                = <<+255 7XX XXX XXX>>          (display format, with spaces)
WHATSAPP_NUMBER      = <<255XXXXXXXXX>>              (digits only, for wa.me links)
STREET_ADDRESS       = <<Street, building, floor>>
CITY_REGION          = <<Dar es Salaam, Tanzania>>
POSTAL_CODE          = <<P.O. Box ...>>
TIN_OR_REG_NO        = <<company registration / TIN, or leave blank>>
OFFICE_HOURS         = <<Mon - Fri, 08:30 - 17:30 EAT>>
RESPONSE_PROMISE     = <<We reply within one working day>>
PRIMARY_DOMAIN       = <<https://vectatech.co.tz>>   (no trailing slash)
APP_LOGIN_URL        = <<https://app.vectatech.co.tz>> or <<NONE>>
DEMO_SANDBOX_URL     = <<https://demo.vectatech.co.tz>> or <<NONE>>
```

## A2. Social links (use `NONE` to have the link removed, not left as `#`)
```
LINKEDIN_URL  = <<https://www.linkedin.com/company/...>>
INSTAGRAM_URL = <<https://www.instagram.com/...>>
X_URL         = <<NONE>>
FACEBOOK_URL  = <<NONE>>
GITHUB_URL    = <<NONE>>
YOUTUBE_URL   = <<NONE>>
```

## A3. Real projects  -  replace the 4 `[Project name]` cards in `lib/site.ts`
Fill as many as you truly have. Confidential clients are fine: write the sector
instead of a name (e.g. "Confidential  -  retail chain, 12 branches").
```
PROJECT_1_TITLE    = <<e.g. Multi-branch POS rollout>>
PROJECT_1_CLIENT   = <<client or sector>>
PROJECT_1_CATEGORY = <<Software | Security>>
PROJECT_1_YEAR     = <<2025>>
PROJECT_1_PROBLEM  = <<one sentence: what was broken / what they needed>>
PROJECT_1_BUILT    = <<one sentence: what you built or tested>>
PROJECT_1_RESULT   = <<one sentence with a NUMBER, e.g. "Stock-outs down 30% across 4 branches">>
PROJECT_1_TAGS     = <<Web app, Next.js, M-Pesa>>
PROJECT_1_LINK     = <<https://... or NONE>>

PROJECT_2_TITLE    = <<>>
PROJECT_2_CLIENT   = <<>>
PROJECT_2_CATEGORY = <<Software | Security>>
PROJECT_2_YEAR     = <<>>
PROJECT_2_PROBLEM  = <<>>
PROJECT_2_BUILT    = <<>>
PROJECT_2_RESULT   = <<>>
PROJECT_2_TAGS     = <<>>
PROJECT_2_LINK     = <<NONE>>

PROJECT_3_TITLE    = <<>>
PROJECT_3_CLIENT   = <<>>
PROJECT_3_CATEGORY = <<Software | Security>>
PROJECT_3_YEAR     = <<>>
PROJECT_3_PROBLEM  = <<>>
PROJECT_3_BUILT    = <<>>
PROJECT_3_RESULT   = <<>>
PROJECT_3_TAGS     = <<>>
PROJECT_3_LINK     = <<NONE>>

PROJECT_4_TITLE    = <<DELETE THIS CARD>>   (write DELETE THIS CARD if you only have 3)
```

## A4. Case studies (longer form, for /work/[slug] or a section on /work)
```
CASE_1_HEADLINE = <<Outcome in one line, with the number>>
CASE_1_BODY     = <<3 - 5 sentences: problem → what we built → result>>
CASE_1_METRIC   = <<30% fewer stock-outs>>
CASE_1_QUOTE    = <<"..." or NONE>>
CASE_1_ATTRIB   = <<Name, Role, Company or NONE>>

CASE_2_HEADLINE = <<>>
CASE_2_BODY     = <<>>
CASE_2_METRIC   = <<>>
CASE_2_QUOTE    = <<NONE>>
CASE_2_ATTRIB   = <<NONE>>

CASE_3_HEADLINE = <<>>
CASE_3_BODY     = <<>>
CASE_3_METRIC   = <<>>
CASE_3_QUOTE    = <<NONE>>
CASE_3_ATTRIB   = <<NONE>>
```

## A5. Testimonials (only real ones  -  write NONE for any you don't have)
```
TESTIMONIAL_1_QUOTE   = <<up to 30 words, their words>>
TESTIMONIAL_1_NAME    = <<Full name>>
TESTIMONIAL_1_ROLE    = <<Role>>
TESTIMONIAL_1_COMPANY = <<Company>>
TESTIMONIAL_1_PHOTO   = <<public/testimonials/name.jpg or NONE>>

TESTIMONIAL_2_QUOTE   = <<NONE>>
TESTIMONIAL_2_NAME    = <<>>
TESTIMONIAL_2_ROLE    = <<>>
TESTIMONIAL_2_COMPANY = <<>>
TESTIMONIAL_2_PHOTO   = <<NONE>>

TESTIMONIAL_3_QUOTE   = <<NONE>>
TESTIMONIAL_3_NAME    = <<>>
TESTIMONIAL_3_ROLE    = <<>>
TESTIMONIAL_3_COMPANY = <<>>
TESTIMONIAL_3_PHOTO   = <<NONE>>
```

## A6. Client logo strip
```
LOGO_STRIP_LABEL = <<Worked with>>
CLIENT_LOGO_1    = <<Name  -  public/logos/name.svg, or "Name only" if no file, or NONE>>
CLIENT_LOGO_2    = <<>>
CLIENT_LOGO_3    = <<>>
CLIENT_LOGO_4    = <<>>
CLIENT_LOGO_5    = <<>>
LOGO_PERMISSION  = <<YES  -  we have permission to show these | NO>>
```

## A7. Outcome stats (replace the 4 / 6 / 4 catalogue counts on the home page)
```
STAT_1_NUMBER = <<40+>>   STAT_1_LABEL = <<systems shipped>>
STAT_2_NUMBER = <<12>>    STAT_2_LABEL = <<branches running Vecta POS>>
STAT_3_NUMBER = <<100%>>  STAT_3_LABEL = <<of releases security-tested before launch>>
STAT_4_NUMBER = <<NONE>>  STAT_4_LABEL = <<>>
```

## A8. Pricing  -  real numbers
```
CURRENCY                = <<TZS>>
BILLING_TOGGLE          = <<YES  -  show monthly/annual toggle | NO>>
ANNUAL_DISCOUNT_PERCENT = <<15>>

STARTER_MONTHLY     = <<150,000>>
STARTER_ANNUAL      = <<1,530,000>>   (or AUTO to compute from the discount)
STARTER_SUBTITLE    = <<One product for a single shop or office>>

BUSINESS_MONTHLY    = <<450,000>>
BUSINESS_ANNUAL     = <<AUTO>>
BUSINESS_SUBTITLE   = <<Several products for a growing business>>

ENTERPRISE_PRICE    = <<Custom>>
ENTERPRISE_SUBTITLE = <<All products, integrations and an annual security review>>

SETUP_FEE           = <<One-off setup from TZS ... | NONE>>
FREE_TRIAL          = <<14-day free trial | NONE>>
PRICE_NOTE          = <<Prices exclude VAT | NONE>>

SERVICE_DAY_RATE    = <<TZS ... per engineer per day | NONE>>
PENTEST_FROM_PRICE  = <<Penetration tests from TZS ... | NONE>>
```

## A9. Comparison table rows (feature → Starter / Business / Enterprise)
```
COMPARE_ROW_1 = <<Products included | 1 | 3 | All>>
COMPARE_ROW_2 = <<Branches | 1 | 5 | Unlimited>>
COMPARE_ROW_3 = <<Users | 3 | 25 | Unlimited>>
COMPARE_ROW_4 = <<Offline mode | yes | yes | yes>>
COMPARE_ROW_5 = <<Mobile money payments | yes | yes | yes>>
COMPARE_ROW_6 = <<Custom integrations | no | no | yes>>
COMPARE_ROW_7 = <<Annual security assessment | no | no | yes>>
COMPARE_ROW_8 = <<Support channel | Email + WhatsApp | Priority | Dedicated manager>>
```

## A10. Integrations strip
```
INTEGRATIONS = <<M-Pesa, Airtel Money, Mixx by Yas, HaloPesa, CRDB, NMB, Beem SMS, WhatsApp Business, TRA EFD>>
INTEGRATION_NOTE = <<Mark any that are planned rather than live, e.g. "TRA EFD (planned)">>
```

## A11. Lead handling (the contact form must actually deliver)
```
FORM_PROVIDER     = <<Resend | Formspree | Web3Forms | Brevo | NONE>>
FORM_TO_ADDRESS   = <<leads@vectatech.co.tz>>
FORM_FROM_ADDRESS = <<website@vectatech.co.tz>>
ENV_VAR_NAME      = <<RESEND_API_KEY>>
API_KEY_NOTE      = <<I will add the key to .env.local myself  -  do not ask for it>>
BOOKING_URL       = <<https://cal.com/vectatech/30min or NONE>>
BOOKING_CTA_TEXT  = <<Book a free 30-minute scoping call>>
```

## A12. Analytics
```
ANALYTICS_TOOL    = <<Plausible | Umami | Vercel Analytics | NONE>>
ANALYTICS_DOMAIN  = <<vectatech.co.tz>>
ANALYTICS_SCRIPT  = <<self-hosted URL, or DEFAULT>>
```

## A13. Legal pages
```
PRIVACY_CONTACT_EMAIL = <<privacy@vectatech.co.tz>>
DATA_CONTROLLER_NAME  = <<Vecta Tech Ltd>>
GOVERNING_LAW         = <<Laws of the United Republic of Tanzania>>
RETENTION_PERIOD      = <<We keep enquiry data for 24 months>>
SUBPROCESSORS         = <<Vercel (hosting), Resend (email), Plausible (analytics)>>
VDP_EMAIL             = <<security@vectatech.co.tz>>
VDP_RESPONSE_SLA      = <<We acknowledge reports within 3 working days>>
LEGAL_REVIEWED        = <<NO  -  mark the pages as drafts for my lawyer to review | YES>>
```

## A14. Brand / SEO assets
```
OG_TAGLINE      = <<Software that runs your business. Security that keeps it running.>>
OG_IMAGE_SOURCE = <<GENERATE with next/og from brand colours | public/og.png exists>>
BRAND_COLOR_HEX = <<pull from globals.css>>
SITE_DESCRIPTION = <<under 155 chars, for meta description>>
GOOGLE_VERIFY    = <<token or NONE>>
```

## A15. Localisation
```
SWAHILI = <<YES  -  add a /sw landing page | LINK ONLY | NO>>
SWAHILI_HERO_H1   = <<Swahili headline, or TRANSLATE>>
SWAHILI_HERO_TEXT = <<Swahili subhead, or TRANSLATE>>
```

## A16. Blog seed posts (titles only  -  leave bodies to me)
```
BLOG = <<YES | NO>>
BLOG_POST_1 = <<PAYE and NSSF payroll guide for Tanzanian employers>>
BLOG_POST_2 = <<Choosing a POS for a pharmacy in Tanzania>>
BLOG_POST_3 = <<PDPA compliance checklist for SMEs>>
```

---

# SECTION B  -  SCOPE TOGGLES
Set each to DO or SKIP. The AI must do every DO item and nothing marked SKIP.

```
P0  Replace all placeholders in lib/site.ts from Section A ............. DO
P0  Add /privacy and /terms, link them in the footer ................... DO
P0  Replace mailto form with a real route handler + honeypot ........... DO
P0  metadataBase, OpenGraph + Twitter images, sitemap.ts, robots.ts .... DO
P0  Add analytics + track CTA, form submit, WhatsApp clicks ............ DO
P1  Case studies with outcomes ......................................... DO
P1  Testimonials (hero + pricing placement) ............................ DO
P1  Client logo strip under the hero ................................... DO
P1  Replace catalogue stats with outcome stats ......................... DO
P1  WhatsApp float + click-to-call + sticky mobile action bar .......... DO
P1  Booking embed as primary CTA, form as secondary ................... DO
P1  "Sign in" in the nav ............................................... DO
P1  Product screenshots / demo link placeholders ....................... DO
P2  Real prices + monthly/annual toggle + comparison table ............. DO
P2  Integrations strip ................................................. DO
P2  Security trust page + security.txt + responsible disclosure ........ DO
P2  Swahili page ....................................................... SKIP
P2  Blog / content hub ................................................. SKIP
P2  Changelog + status page ............................................ SKIP
P3  Fix footer heading order (h4 -> h3) ................................ DO
P3  Raise mobile tap targets to 44px ................................... DO
P3  Make the "New" hero pill a link to /products ....................... DO
P3  Drop "Home" from the nav; one filled CTA ........................... DO
P3  Tighten hero subhead to ~20 words .................................. DO
P3  JSON-LD: Organization, LocalBusiness, Product+Offer, FAQ, Breadcrumb DO
P3  Vary section rhythm (alternate dark/light on the home page) ........ DO
P3  Lazy-load GSAP / Motion.tsx after first paint ..................... DO
```

---

# SECTION C  -  THE CHANGES

Project: Next.js 16 App Router + TypeScript, in `./site`. No CSS framework  - 
styles live in `app/globals.css` and use existing class names. No raster images
today; keep the site image-light. All copy lives in `lib/site.ts`  -  keep it that way:
add new content as exported consts there, not inline in components.

## C0. Ground rules
- Do not invent facts. Any value still written as `<<...>>` in Section A: leave the
  existing placeholder text in place and add a `// TODO(owner): ...` comment above it.
  At the end, list every unfilled placeholder and the file it is in.
- Never fabricate a client name, logo, testimonial, metric, certification or
  compliance claim. If `LOGO_PERMISSION = NO`, skip the logo strip entirely.
- If `LEGAL_REVIEWED = NO`, add a visible note at the top of /privacy and /terms:
  "Draft  -  pending legal review."
- Do not write secrets into the repo. Add names to `.env.example` only.
- Keep Lighthouse Accessibility, Best Practices and SEO at 100; do not add
  render-blocking scripts, web fonts or raster hero images.
- Respect `prefers-reduced-motion` in anything you animate (see `components/Motion.tsx`).
- TypeScript must compile: run `npx tsc --noEmit` and `npm run build` at the end.

## C1. Content substitution  -  `lib/site.ts`
- `site.email` ← EMAIL, `site.phone` ← PHONE, add `whatsapp`, `address`, `hours`,
  `responsePromise`, `url` (PRIMARY_DOMAIN), `legalName`, `loginUrl`, `demoUrl`.
- `site.social`: replace every `href: "#"` with the real URL; remove entries set to NONE.
- `projects[]`: replace the four `[Project name]` cards with PROJECT_1..4. A card
  marked `DELETE THIS CARD` is removed. Each `text` reads: problem, what we built,
  then the result sentence with the number.
- Add `export const caseStudies` from CASE_1..3, `export const testimonials` from
  TESTIMONIAL_1..3 (omit NONE), `export const clientLogos` from A6,
  `export const outcomeStats` from A7, `export const integrations` from A10.
- `plans[]`: real prices from A8, with `monthly` and `annual` fields when
  BILLING_TOGGLE = YES; AUTO means monthly × 12 × (1 − discount), rounded to the
  nearest 1,000. Add `export const compareRows` from A9.
- `servicePricing`: add SERVICE_DAY_RATE and PENTEST_FROM_PRICE where given.

## C2. Working contact form  -  `components/ContactForm.tsx`
- Remove the `window.location.href = mailto:` submit. POST JSON to a new
  `app/api/contact/route.ts` (runtime nodejs) that validates fields, rejects
  submissions where the honeypot is filled, and sends via FORM_PROVIDER to
  FORM_TO_ADDRESS from FORM_FROM_ADDRESS using `process.env.<ENV_VAR_NAME>`.
- Add: a hidden honeypot input (`name="company_website"`, `tabIndex={-1}`,
  `aria-hidden`, off-screen), a simple time-trap (reject under 3 seconds), pending
  and error states, and a real success state that replaces the form with a
  confirmation naming RESPONSE_PROMISE.
- Keep labels, `autoComplete` and `role="status"` as they are; the form must stay
  usable without JavaScript as far as possible (progressive enhancement).
- Add `.env.example` with `<ENV_VAR_NAME>=` and a one-line comment.
- If FORM_PROVIDER = NONE: keep the mailto fallback but add the honeypot, the
  pending/success states, and a `// TODO(owner): wire to a mail provider` comment.

## C3. Legal, trust and discovery pages
- `app/privacy/page.tsx`  -  what is collected (form fields, analytics), why, legal
  basis, retention (RETENTION_PERIOD), subprocessors (SUBPROCESSORS), data-subject
  rights under Tanzania's Personal Data Protection Act, contact
  (PRIVACY_CONTACT_EMAIL), controller (DATA_CONTROLLER_NAME), last-updated date.
- `app/terms/page.tsx`  -  services, quotes and payment, IP and code ownership
  (matches the existing FAQ answer), warranties, liability cap, termination,
  governing law (GOVERNING_LAW).
- `app/security/page.tsx`  -  testing methodology (mirror `assessmentSteps`), CVSS
  scoring, retest policy, reporting format, and a responsible-disclosure section
  (VDP_EMAIL, VDP_RESPONSE_SLA, safe-harbour wording, what is out of scope).
- `public/.well-known/security.txt` with Contact, Expires (12 months out),
  Preferred-Languages, Canonical.
- Link Privacy, Terms and Security from the footer in a new "Legal" column.

## C4. SEO and share assets
- `app/layout.tsx`: add `metadataBase: new URL(PRIMARY_DOMAIN)`, `openGraph`,
  `twitter: { card: "summary_large_image" }`, `alternates.canonical`,
  `description` ← SITE_DESCRIPTION, and GOOGLE_VERIFY when given.
- `app/opengraph-image.tsx` (and `twitter-image.tsx` re-exporting it) using
  `next/og` ImageResponse at 1200×630: brand name, OG_TAGLINE, BRAND_COLOR_HEX
  background  -  unless OG_IMAGE_SOURCE names an existing file.
- `app/apple-icon.tsx` or `public/apple-icon.png`, matching `app/icon.svg`.
- `app/sitemap.ts`  -  every static route plus `products/[slug]`, case studies and
  blog posts if those exist.
- `app/robots.ts`  -  allow all, point to `<PRIMARY_DOMAIN>/sitemap.xml`.
- Per-page `metadata` exports with unique titles and descriptions on every route
  that lacks one, including each product page.
- JSON-LD via `<script type="application/ld+json">` in a small
  `components/JsonLd.tsx`: Organization + LocalBusiness (STREET_ADDRESS,
  CITY_REGION, POSTAL_CODE, PHONE, OFFICE_HOURS) in the layout; Product + Offer on
  each product page using the real plan prices; FAQPage on pages rendering `faqs`;
  BreadcrumbList wherever breadcrumbs already render.

## C5. Analytics
- Add ANALYTICS_TOOL with `next/script` `strategy="afterInteractive"`, cookie-free,
  no consent banner. Domain ANALYTICS_DOMAIN.
- Add a tiny `track(event)` helper and fire: `cta_click` (hero CTAs, nav CTA, final
  CTA, with a label), `form_submit`, `form_error`, `whatsapp_click`, `call_click`,
  `booking_open`, `pricing_toggle`, `demo_click`. No personal data in event props.

## C6. Trust layer on the home page
Order the home page: hero → logo strip → outcome stats → statement → product tour →
case studies → testimonials → services → process → pricing teaser → FAQ → final CTA.
- Logo strip directly under the hero: LOGO_STRIP_LABEL plus the entries from A6,
  greyscale wordmarks, no shadow. Text-only names where there is no logo file.
- Outcome stats from A7 reusing the existing `.stats` / `.count` markup and the
  count-up animation.
- A `components/Testimonial.tsx` quote block  -  quote, name, role, company, and the
  photo when given (otherwise initials in a circle). Place one under the hero CTAs
  and one beside pricing on `/pricing`.
- A case-study section reading `caseStudies`, each with the metric set large and a
  link to `/work`.
- Under the hero CTAs, one microcopy line: BOOKING_CTA_TEXT · RESPONSE_PROMISE.

## C7. Product tour and demos  -  `app/products/[slug]/page.tsx`
- Replace the six text cards with 3 - 4 alternating feature blocks (text one side,
  visual the other), reusing the CSS-only `components/Console.tsx` approach for
  the visual: a till screen for POS, an invoice for ERP, a QR check-in for Events,
  a payslip for HR & Payroll. Label stylised visuals "Illustration  -  sample data".
- Add a `screenshot?: string` field per product in `lib/site.ts` with
  `// TODO(owner): add public/products/<slug>.png`  -  render the image when present
  and fall back to the CSS visual when not.
- Primary CTA "Try the demo" → DEMO_SANDBOX_URL when it is not NONE, otherwise
  "Request a demo" → booking or contact.

## C8. Conversion paths
- `components/WhatsAppButton.tsx`: floating button, `https://wa.me/<WHATSAPP_NUMBER>`
  with a prefilled message, `aria-label`, hidden when WHATSAPP_NUMBER is unfilled.
- Sticky bottom bar on mobile only (max-width 720px): Call · WhatsApp · Get a quote,
  each at least 44px tall, not overlapping the footer.
- Booking: when BOOKING_URL is set, embed it on `/contact` as the primary path
  (lazy iframe, loaded on click, with a plain link fallback) and keep the form
  below it under "Prefer to write?".
- Nav: add "Sign in" → APP_LOGIN_URL as a quiet text link before the CTA; omit it
  entirely when APP_LOGIN_URL is NONE.

## C9. Pricing page
- Real amounts from A8, formatted with CURRENCY and thousands separators.
- Monthly/annual toggle when BILLING_TOGGLE = YES: a two-button radio group,
  `aria-pressed`, announcing the saving; no layout shift between states.
- A comparison table from A9 below the cards: `<table>` with a proper `<caption>`,
  `<th scope>`, tick/cross as inline SVG with text alternatives, horizontally
  scrollable on mobile.
- Show SETUP_FEE, FREE_TRIAL and PRICE_NOTE where given; drop silently when NONE.
- A testimonial beside the cards.

## C10. Integrations
- An integrations strip on the home page and `/products`: the names from A10 as
  styled chips or CSS/SVG wordmarks, with "(planned)" suffixes preserved exactly.

## C11. Polish
- `components/Footer.tsx:29`  -  change the column `<h4>` to `<h3>` with identical
  styling, so heading order never skips a level. Verify no other page skips one.
- Tap targets: every link and button at least 44×44px on viewports under 768px  - 
  including footer links (currently 19px) and buttons (currently 35px). Prefer
  padding over font-size changes; keep desktop appearance unchanged.
- `app/page.tsx:15`  -  make the "New" pill a `Link` to `/products` with a focus ring.
- `components/Nav.tsx`  -  remove the "Home" link from the desktop nav (keep it in the
  mobile sheet), and leave "Start a project" as the only filled button.
- Tighten the hero subhead to about 20 words; move what you cut into the statement
  section below.
- Alternate section backgrounds on the home page so it reads light → dark → light
  rather than four light sections in a row, using existing dark-section styles.
- `components/Motion.tsx`  -  load GSAP after first paint via
  `dynamic(() => import(...), { ssr: false })` or a dynamic `import()` in an effect,
  so hero text never waits on animation code. Keep the reduced-motion guard.

## C12. Finish
1. `npx tsc --noEmit`
2. `npm run build`
3. `npm run dev` and check `/`, `/pricing`, `/contact`, `/products/pos`, `/privacy`,
   `/terms`, `/security`, `/sitemap.xml`, `/robots.txt` all render without console errors.
4. Submit the contact form once in dev and report what happened.
5. Report back: (a) files added, (b) files changed, (c) every `<<...>>` left unfilled
   and where, (d) anything in Section B you could not do and why, (e) the env vars
   I still need to set.

Do not commit or push. Do not deploy.
