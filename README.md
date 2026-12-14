# Vecta Tech website

Next.js (App Router) + GSAP. Palette #190B2E · #4A1D78 · #8B4AE3 · #C2A4F4 · #F0E8FF. Type: Inter Tight, the same stack the template uses,
loaded through next/font so it resolves everywhere.
Layout and motion follow the teal-treasury-landing template (MIT, Kedhareswer Naidu).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Deploy: push to GitHub and import the repo on Vercel (no settings needed).

## Pages

| Tab | Route |
|---|---|
| Home | `/` |
| About | `/about` |
| Services | `/services`, `/services/software-engineering`, `/services/cybersecurity` |
| Products | `/products`, `/products/pos`, `/products/erp`, `/products/events`, `/products/hr-payroll` |
| Work | `/work` |
| Pricing | `/pricing` |
| Contact | `/contact` (the "Start a project" button) |

## Editing content

Almost everything is in **`lib/site.ts`**:

- `site`: company name, email, phone, location, social links. Replace `[YOUR EMAIL]` and `[YOUR PHONE]`.
- `softwareServices`, `securityServices`: the services and what clients receive.
- `products`: add a product here and it gets its own page, nav entry and footer link.
- `projects`: your portfolio for the Work page. `category` is `"Software"` or `"Security"`.
  To show a screenshot, put it in `public/work/` and swap the icon panel in `components/ProjectCard.tsx` for an `<img>`.
- `plans`: replace `TZS [PRICE]`.
- `faqs`: questions on the home and service pages.

Colours and type are CSS variables at the top of `app/globals.css`.
`--ts` is a type multiplier: every `font-size` is `calc(size * var(--ts))`, so a scope can shrink all of its
type at once. The home page sets `--ts: 0.75` on its `.home` wrapper, which is why its words are 25% smaller
than the rest of the site. The dashboard mock resets it to 1.

## Motion

`components/Motion.tsx` sets up all scroll animation with GSAP ScrollTrigger and re-runs on each page.
Headlines rise out of masks, statements ink in word by word, stats count up, cards rise in batches,
the call-to-action grows into its frame and the footer wordmark rises letter by letter.
Everything is switched off for visitors who prefer reduced motion.

## Contact form

The form opens the visitor's email app with the message filled in. To receive messages directly,
connect it to Formspree, Resend or a Next.js route handler in `components/ContactForm.tsx`.
