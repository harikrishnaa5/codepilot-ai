# CodePilot AI

Production-ready AI SaaS marketing landing page for **CodePilot AI** - an AI-powered development assistant for engineering teams.

Built with Next.js 15 App Router, TypeScript, Tailwind CSS 4, Shadcn-style UI, Framer Motion, Recharts, and Lucide React.

## Live preview

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Landing page sections

The homepage is assembled in `src/app/page.tsx` in this order:

| Section | Description |
|---------|-------------|
| **Hero** | Animated headline, CTA buttons, floating metric cards, dashboard preview |
| **Features** | Bento grid — AI Code Reviews, Documentation Generator, Team Insights, Smart Search |
| **Interactive Demo** | Fake AI assistant with prompt tabs, Generate button, and typewriter response |
| **Dashboard Preview** | SaaS dashboard mockup with sidebar, analytics widgets, and Recharts charts |
| **Pricing** | Starter / Pro / Enterprise plans with monthly–yearly toggle and recommended highlight |
| **Testimonials** | Responsive grid of customer quotes with avatars and company names |
| **FAQ** | Shadcn accordion, data-driven from constants |
| **CTA** | Final conversion block — “Ready to Build Faster?” with trial and demo buttons |

Layout chrome: sticky **Navbar** (dark/light toggle), enhanced **Footer** (newsletter, social links, back-to-top).

## Tech stack

- **Framework** — Next.js 15 (App Router), React 19
- **Language** — TypeScript (strict)
- **Styling** — Tailwind CSS 4, CSS variables, glass/gradient utilities
- **UI** — Radix UI (Accordion, Slot), Shadcn-style components
- **Animation** — Framer Motion scroll reveals, stagger, typewriter hook
- **Charts** — Recharts (bar + area charts in dashboard preview)
- **Theming** — `next-themes` (light / dark)
- **Icons** — Lucide React

## Project structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout, SEO metadata, skip link
│   ├── page.tsx         # Homepage — composes all sections
│   └── loading.tsx      # Route-level loading skeleton
├── components/
│   ├── common/          # Container, Section, SectionHeader, Animate, SectionSkeleton
│   ├── layout/          # Navbar, Footer, ThemeProvider, ThemeToggle
│   ├── sections/        # Page sections (hero, features, demo, dashboard, pricing, …)
│   ├── features/        # FeatureCard (bento grid item)
│   ├── pricing/         # PricingCard, BillingToggle
│   ├── testimonials/    # TestimonialCard
│   ├── dashboard/       # DashboardShell, WidgetCard, ChartWrapper, analytics charts
│   └── ui/              # Button, Card, Accordion, Avatar
├── constants/           # Data-driven content (features, pricing, FAQ, testimonials, SEO, …)
├── hooks/               # useTypewriter, useMounted, useMediaQuery, useScrollPosition
├── lib/                 # cn utility, Framer Motion animation presets
├── types/               # Shared TypeScript interfaces
└── styles/
    └── globals.css      # Theme tokens, utilities, accordion keyframes
```

## Architecture

- **Data-driven sections** — Copy, pricing, FAQ, and testimonials live in `src/constants/` and are typed in `src/types/`.
- **Reusable primitives** — `Section`, `Container`, `SectionHeader`, and `Animate` keep layout and motion consistent.
- **Performance** — Heavy client sections (Interactive Demo, Dashboard Preview) are dynamically imported with skeleton fallbacks.
- **Accessibility** — Skip-to-content link, semantic landmarks, accordion keyboard support, `aria-*` on interactive controls, reduced-motion respect.
- **SEO** — OpenGraph, Twitter cards, keywords, and canonical URL configured in `src/app/layout.tsx` via `src/constants/seo.ts`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Customization

- **Site copy & config** — `src/constants/site.ts`, section files in `src/constants/`
- **Navigation links** — `src/constants/index.ts` (`NAV_LINKS`, `FOOTER_LINKS`)
- **Theme colors** — CSS variables in `src/styles/globals.css`
- **New section** — Add under `src/components/sections/`, export from `src/components/sections/index.ts`, import in `src/app/page.tsx`

## Environment

No environment variables are required for the landing page. The interactive demo and newsletter form are client-side only (no backend).
