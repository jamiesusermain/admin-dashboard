# NovaOps Admin Dashboard

A modern operations dashboard built with **Next.js 16**, **Vite 5**, **Tailwind CSS v4**, and **TypeScript**. It showcases a responsive admin UI with KPI cards, revenue analytics, live activity feed, and operational insights. The same React component tree powers both the Next.js app and a Vite playground for rapid UI exploration.

## Features

- ✨ App Router + client components for interactive charts and filters
- 🎨 Tailwind CSS v4 theming with glassmorphism cards and gradients
- 📈 Recharts-powered revenue trend visualization and channel mix
- 📋 Rich entity widgets (orders, goals, activity, team health)
- ⚡️ Vite playground that hot-reloads the dashboard shell in isolation
- ✅ Vitest unit tests covering shared formatter utilities

## Getting Started

Install dependencies once:

```bash
npm install
```

### Next.js app

```bash
npm run dev          # http://localhost:3000
npm run build        # production bundle
npm start            # serve the production build
```

### Vite playground

```bash
npm run dev:vite     # http://localhost:5174
npm run build:vite   # ships the playground to dist-playground/
npm run preview:vite # preview the Vite build
```

The playground imports the same `DashboardShell` component used by Next.js, making it ideal for UI tinkering without touching the app router.

### Testing & linting

```bash
npm run test         # vitest (watch mode)
npm run test:run     # single vitest run for CI
npm run lint         # eslint core-web-vitals baseline
```

## Project Structure

```
src/
  app/                # Next.js App Router entrypoints
  components/         # Dashboard + layout building blocks
  lib/                # Typed data models, fixtures, formatters
playground/           # Vite-powered component playground
```

## Deployment

- Deploy the Next.js app as usual (Vercel, Netlify, Fly.io, etc.)
- The optional Vite playground can be deployed to any static host or omitted entirely in production workflows

## Notes

- Tailwind CSS v4 is enabled through the new `@tailwindcss/postcss` plugin.
- No database is required; the dashboard uses local fixtures under `src/lib/data` that you can replace with live data sources.
