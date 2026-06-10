# Electric Bill Audit — 3 Design Studies

A Next.js 16 + React 19 + Tailwind v4 project that ships **three completely different visual directions** for the same electricity-bill-review landing page. Built so you can show a client three options and let them pick.

**Live at:**
- `/` → redirects to `/gallery` (entry point)
- `/a` → **Model A** — Data dashboard / command-center (deep blue + cyan, live counters, sparklines, ticker)
- `/b` → **Model B** — Bold + bento grid (Space Grotesk, cream / ink / lime / coral, solid color blocks, duotone photo)
- `/c` → **Model C** — Swiss / brutalist (Inter Black, paper / ink / red / yellow, strict 12-col grid, thick rules, no shadows)
- `/gallery` → index page that previews all 3 models side-by-side
- `/api/lead` → shared form submission endpoint (used by all 3)

All three models share:
- The same copy (in `content/copy.ts`)
- The same form fields and validation
- The same `/api/lead` backend
- The same Unsplash placeholder photos in `public/images/`

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /gallery
npm run build    # production build
```

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial: 3 design studies for electric bill audit"
# create repo on github.com, then:
git branch -M main
git remote add origin https://github.com/YOUR_USER/electric-bill-audit.git
git push -u origin main
```

## Deploying to Vercel

1. Go to https://vercel.com/new
2. Import the GitHub repo
3. Vercel auto-detects Next.js — leave defaults
4. Click **Deploy**
5. Your site is live at `electric-bill-audit.vercel.app`

**To deploy each model as its own Vercel project (recommended for showing the client):**
1. Import the same repo 3 times as 3 different projects: `eba-model-a`, `eba-model-b`, `eba-model-c`
2. For each project, override the **Build & Development Settings** → set the **Root Directory** if needed (default `/`)
3. For each project, optionally add a rewrite in **Project Settings → Domains** to map a subdomain (when you have a custom domain)

**Once you have a custom domain**, the easiest setup is to map:
- `a.yourdomain.com` → `/a`
- `b.yourdomain.com` → `/b`
- `c.yourdomain.com` → `/c`
- `yourdomain.com` → `/gallery`

Vercel supports this with rewrites in `vercel.json` (already in the repo) plus domain configuration in the dashboard.

## Swapping the placeholder photos

The 4 hero/gallery photos live in `public/images/`. Replace them with the same filenames:

| File | Where it's used |
| --- | --- |
| `public/images/hero-meeting.jpg` | Model A hero background, Model B bento photo |
| `public/images/reviewing-bill.jpg` | (reserved for future) |
| `public/images/booth-meeting.jpg` | (reserved) |
| `public/images/helping-client.jpg` | (reserved) |

## Wiring the lead form to a real destination

The form posts JSON to `/api/lead` (defined in `app/api/lead/route.ts`). It currently just logs submissions to the server console.

To send submissions somewhere real, edit the marked block in that file:

```ts
// app/api/lead/route.ts
// --- Placeholder side effects ---
//   - Resend: resend.emails.send(...)
//   - SendGrid: sgMail.send(...)
//   - HubSpot: hubspotClient.crm.contacts.basicApi.create(...)
```

Add the SDK of your choice, install it, and call it where indicated. Add any API keys to `.env.local` (which is git-ignored).

## Editing the copy

All 3 models read from `content/copy.ts`. Change a string there and it updates across all three landing pages.

## Project structure

```
app/
├── layout.tsx              model-agnostic root (html/body only)
├── page.tsx                redirects / → /gallery
├── globals.css             reset + shared utilities
├── a/
│   ├── layout.tsx          Model A theme + Inter / JetBrains fonts
│   ├── a.css               Model A tokens + keyframes
│   ├── page.tsx            assembles Model A
│   └── components/         LiveRate, BillScanner, RiskBars, BillDrop, Navbar, Footer, LeadForm, GridBackground
├── b/
│   ├── layout.tsx          Model B theme + Space Grotesk
│   ├── b.css               Model B tokens + keyframes
│   ├── page.tsx            assembles Model B
│   └── components-b/       HeroB, ScanB, ServicesB, FinalB, NavB, FooterB, CTAFormB
├── c/
│   ├── layout.tsx          Model C theme + Inter + JetBrains Mono
│   ├── c.css               Model C tokens
│   ├── page.tsx            assembles Model C
│   └── components-c/       HeroC, ScanC, ServicesC, FinalC, NavC, FooterC, CTAFormC
├── gallery/
│   └── page.tsx            index page
└── api/lead/route.ts       shared POST handler

content/
├── copy.ts                 shared text content
└── services.tsx            (legacy — Model A only)

public/
└── images/                 4 placeholder photos

vercel.json                 rewrites for routing
```

## Why this structure is robust

- **3 layouts independent** — zero coupling, zero risk of theme bleeding
- **Copy shared** — change once, applies everywhere
- **API shared** — same `/api/lead` endpoint for all 3
- **Same repo** — 1 push, 3 deploys
- **Easy to extend** — add a `Model D` by creating `app/d/` + `components-d/`
