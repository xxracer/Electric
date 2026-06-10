# Electric Bill Review — Landing Page

A Next.js 16 + React 19 + Tailwind v4 landing page for an **electricity bill review service for businesses**, structured after the Tony Robbins Business Accelerator layout.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Section order (matches the brief)

1. **Hero** — full-bleed photo + headline + "Get My Personalized Bill Review" CTA
2. **About** — copy + 57-second credibility video + 3 explainer cards
3. **Services** — "Everything you need to protect your business from energy price volatility" + 4 service cards
4. **Closing narrative** — "Put an end to uncertainty around your electricity costs"
5. **Photo gallery** — 4 trust-building photos on a deep blue background
6. **Final CTA** — "Electricity Bill Review" + lead form
7. **Footer**

## Swapping the placeholder photos

The 4 hero/gallery photos live in `public/images/`. Just drop your real images in with the same filenames and they will replace the placeholders:

| File | Purpose |
| --- | --- |
| `public/images/hero-meeting.jpg` | Hero background (1600w recommended) |
| `public/images/reviewing-bill.jpg` | About section video poster + gallery image |
| `public/images/booth-meeting.jpg` | Gallery: meeting business owners |
| `public/images/helping-client.jpg` | Gallery: helping a business owner understand their bill |

## Adding the real "About" video

The About section already includes a `<video>` element pointing at:

```
public/videos/about.mp4
```

Drop your real 57-second video in at that path and it will play. If you don't have a video yet, the styled player + poster image still renders cleanly.

## Wiring the lead form to a real destination

The form posts JSON to `/api/lead` (defined in `app/api/lead/route.ts`). Right now it just logs submissions to the server console.

To send submissions somewhere real, edit the marked block in that file:

```ts
// app/api/lead/route.ts
// --- Placeholder side effects ---
//   - Resend: resend.emails.send(...)
//   - SendGrid: sgMail.send(...)
//   - HubSpot: hubspotClient.crm.contacts.basicApi.create(...)
```

Add the SDK of your choice, install it, and call it where indicated. Add any API keys to `.env.local` (which is git-ignored).

## Design tokens

All brand colors are defined once in `app/globals.css` under `@theme`:

| Token | Hex | Use |
| --- | --- | --- |
| `brand-deep` | `#0A2540` | Dark section backgrounds, headings |
| `brand-cyan` | `#00C2FF` | Primary CTA, accents |
| `brand-cyan-dark` | `#0095C4` | Hover state for CTAs |
| `brand-offwhite` | `#F5F7FA` | Light section backgrounds |
| `brand-charcoal` | `#111827` | Body text |

Use them in Tailwind classes: `bg-brand-deep`, `text-brand-cyan`, etc.

## Project structure

```
app/
├── layout.tsx           metadata, font
├── globals.css          theme tokens, base styles
├── page.tsx             assembles all sections
├── api/lead/route.ts    POST handler for the form
└── components/
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── AboutVideo.tsx
    ├── Services.tsx
    ├── ClosingNarrative.tsx
    ├── PhotoGallery.tsx
    ├── FinalCTA.tsx
    ├── LeadForm.tsx
    └── Footer.tsx

content/
└── services.tsx         4 service card data + icons

public/
└── images/              4 placeholder photos
```
