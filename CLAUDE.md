# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Build for production
npm run lint     # Run ESLint
```

## Stack

- **Next.js 16** with App Router and React 19
- **Tailwind CSS v4** (configured via `@tailwindcss/postcss` in `postcss.config.mjs`)
- **TypeScript**
- **lucide-react** for icons
- React Compiler enabled (`reactCompiler: true` in `next.config.ts`)

## Architecture

Single-page portfolio (`src/app/page.tsx`) composed of three layout components:

- `src/components/header/Header.tsx` — sticky top bar with name and social links (Instagram, LinkedIn, WhatsApp via lucide-react icons)
- `src/components/main/Main.tsx` — page body content
- `src/components/footer/Footer.tsx` — fixed bottom bar

The `<main>` in `page.tsx` uses `pb-20` to prevent content from being hidden behind the fixed footer.

Global styles are minimal: `globals.css` only imports Tailwind (`@import "tailwindcss"`). The default Next.js CSS theme/variables are commented out intentionally. Fonts are Geist Sans and Geist Mono loaded via `next/font/google` in `layout.tsx`.

## Notes

- Social link `href` values in `Header.tsx` are currently placeholder `#` — replace with real URLs when available.
- `Main.tsx` contains placeholder lorem ipsum content — this is the primary area to build out.
