# Header, Footer & Accent Color Rebrand Design

**Date:** 2026-04-10
**Project:** Chris Imasato — Marketing & SEO Portfolio
**Scope:** Redesign Header and Footer to match the site's visual identity; replace green accent with lilac throughout

---

## Overview

Three coordinated changes:

1. **Accent color swap** — replace `#6ee7b7` (green) with `#a78bfa` (mid lavender/lilac) across all components
2. **Header redesign** — adopt the dark/bold identity with a lilac bottom border and lilac social icons
3. **Footer redesign** — replace the placeholder text with a real dark footer containing copyright info and a dev credit link

---

## 1. Accent Color Swap

**Method:** Find-and-replace `#6ee7b7` → `#a78bfa` in all component files.

**Files affected:**

| File | What changes |
|---|---|
| `src/components/ui/SectionTitle.tsx` | `text-[#6ee7b7]` → `text-[#a78bfa]` |
| `src/components/ui/AccentTag.tsx` | `border-[#6ee7b7]` and `text-[#6ee7b7]` → `border-[#a78bfa]` and `text-[#a78bfa]` |
| `src/components/ui/CTAButton.tsx` | `bg-[#6ee7b7]` → `bg-[#a78bfa]` (text remains `text-[#0f0f0f]` — dark text is readable on `#a78bfa`) |
| `src/components/experiences/TimelineItem.tsx` | `bg-[#6ee7b7]` (dot) and `text-[#6ee7b7]` (company/period) → `bg-[#a78bfa]` and `text-[#a78bfa]` |
| `src/components/substack/SubstackCTA.tsx` | `border-[#6ee7b7]` → `border-[#a78bfa]` |
| `src/components/about/AboutSection.tsx` | `border-[#6ee7b7]` (image left accent) → `border-[#a78bfa]` |

---

## 2. Header Redesign (`src/components/header/Header.tsx`)

**Changes from current:**

| Property | Before | After |
|---|---|---|
| Background | transparent + `backdrop-blur-md shadow-sm` | `bg-[#0f0f0f]` (solid dark) |
| Bottom border | none | `border-b border-[#a78bfa]` |
| Shadow | `shadow-sm` | removed (border replaces it) |
| Icon colors | `hover:text-pink-600`, `hover:text-blue-700`, `hover:text-green-500` | `text-[#a78bfa] hover:text-white transition-colors` (unified) |

**Preserved:** `sticky top-0 z-50`, `flex items-center justify-between`, `gap-8 p-6 w-full`, name `text-xl font-bold`, all `aria-label` attributes, all `href` and `rel` attributes.

---

## 3. Footer Redesign (`src/components/footer/Footer.tsx`)

**Layout:** `fixed bottom-0 w-full bg-[#0f0f0f] border-t border-[#a78bfa] flex items-center justify-between px-8 py-4`

**Left side:** Copyright and tagline
```
© 2026 Chris Imasato · Marketing & SEO
```
Styled: `text-[#aaa] text-xs`

**Right side:** Developer credit link
```
Developed by Lucas Oliveira
```
Styled: `text-[#a78bfa] text-xs hover:text-white transition-colors`, `href="#"` (placeholder), `target="_blank" rel="noopener noreferrer"`

---

## Tests to Update

The existing tests do not assert specific color classes (they test rendered text and roles), so **no test changes are required** for the accent color swap or the Header redesign.

The Footer test does not exist — a new test should be added:

- `src/components/footer/__tests__/Footer.test.tsx`
  - Renders "© 2025 Chris Imasato" text
  - Renders the developer credit link

---

## Placeholders to Replace Later

| Location | Placeholder | Replaces with |
|---|---|---|
| `Footer` | `href="#"` on dev credit | Lucas's real portfolio URL |
| `Footer` | "© 2026" | Update year as needed |

---

## Out of Scope

- Changing the font or typography scale
- Adding navigation links to the header
- Any changes to page layout or section components beyond the color swap
