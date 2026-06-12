# CodePilot AI

Modern AI SaaS landing page built with Next.js App Router, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion, and Lucide React.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/              # Next.js App Router pages & layout
├── components/
│   ├── common/       # Reusable layout primitives (Container, Section, Animate)
│   ├── layout/       # Navbar, Footer, ThemeProvider
│   ├── sections/     # Landing page sections (extend here)
│   └── ui/           # Shadcn-style UI components
├── hooks/            # Custom React hooks
├── lib/              # Utilities & animation configs
├── constants/        # Site config & static data
├── types/            # Shared TypeScript interfaces
└── styles/           # Global CSS & Tailwind theme
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
