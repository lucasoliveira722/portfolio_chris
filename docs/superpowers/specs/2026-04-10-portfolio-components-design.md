# Portfolio Components Design

**Date:** 2026-04-10
**Project:** Chris Imasato — Marketing & SEO Portfolio
**Scope:** Component architecture for the single-page portfolio

---

## Overview

A single-page portfolio for Chris Imasato, a Marketing professional focused on SEO and organic growth. The page is composed of modular sections assembled in `Main.tsx`. The design language is bold and dark with high-contrast green accents.

**Visual style:** Dark background (`#0f0f0f`), white text, green accent (`#6ee7b7`), strong sans-serif typography.

---

## File Structure

```
src/
  app/
    page.tsx                        ← unchanged: assembles Header + Main + Footer
  components/
    header/Header.tsx               ← unchanged
    footer/Footer.tsx               ← unchanged
    main/Main.tsx                   ← updated: stacks the three page sections
    about/
      AboutSection.tsx              ← photo, bio, skill tags, contact CTA
    experiences/
      ExperiencesSection.tsx        ← section wrapper + hardcoded data array
      TimelineItem.tsx              ← single experience entry
    substack/
      SubstackCTA.tsx               ← dedicated CTA block linking to Substack
    ui/
      SectionTitle.tsx              ← reusable section heading with green accent
      AccentTag.tsx                 ← small pill tag (skills, labels)
      CTAButton.tsx                 ← reusable bold CTA button
```

---

## Section Order (page top to bottom)

1. `<Header />` — sticky top bar (existing)
2. `<AboutSection />` — hero/intro
3. `<ExperiencesSection />` — career timeline
4. `<SubstackCTA />` — writing CTA
5. `<Footer />` — fixed bottom bar (existing)

---

## Shared UI Primitives (`src/components/ui/`)

### `SectionTitle`
- **Props:** `title: string`
- Renders: the `title` string as a small green uppercase label (e.g., `"About Me"` → `"ABOUT ME"`). This is the section label only — not a large heading. Each section adds its own bold content heading as needed.
- Used at the top of every section for consistent visual hierarchy

### `AccentTag`
- **Props:** `label: string`
- Renders: small dark pill with green border and green text
- Used for skill tags in `AboutSection`; reusable elsewhere

### `CTAButton`
- **Props:** `label: string`, `href: string`, `target?: string`
- Renders: solid green button with dark bold uppercase text
- Used in `AboutSection` ("Get in touch") and `SubstackCTA` ("Read on Substack")

---

## `AboutSection` (`src/components/about/AboutSection.tsx`)

**Layout:** Side-by-side (photo left, content right), full-width, dark background, generous padding.

**Left column:**
- Square image — black cat placeholder (`https://cataas.com/cat/black`) until real photo is provided
- Subtle green accent on one edge

**Right column (top to bottom):**
1. `<SectionTitle title="About Me" />`
2. Short bio paragraph (placeholder lorem ipsum — real copy to be provided by Chris)
3. Row of `<AccentTag />` skill tags — placeholders: "SEO", "Content Strategy", "Organic Growth", "Data Analytics"
4. `<CTAButton label="Get in touch" href="mailto:placeholder@email.com" />` — real email to be filled in later

**Props:** None — all content hardcoded. Update the single file when real copy arrives.

---

## `ExperiencesSection` (`src/components/experiences/`)

### `ExperiencesSection.tsx`
- Renders `<SectionTitle title="Experience" />` followed by a list of `<TimelineItem />` components
- Holds experience data as a hardcoded typed array:

```ts
interface Experience {
  role: string
  company: string
  period: string
  description: string
}
```

- Placeholder entries until Chris provides real data
- Passes `isLast` boolean to `TimelineItem` so the last entry omits the connecting line

### `TimelineItem.tsx`
- **Props:** `experience: Experience`, `isLast: boolean`
- Layout: two-column — left is the dot + vertical line, right is the content
- Dot: green circle (`#6ee7b7`)
- Connecting line: CSS left-border on the dot column; hidden when `isLast` is true
- Content: role in bold white, company + period in green/muted, description in small gray text

---

## `SubstackCTA` (`src/components/substack/SubstackCTA.tsx`)

Full-width section signaling a shift in purpose — slightly different treatment from other sections (e.g., green top border or subtle background tint).

**Content:**
1. `<SectionTitle title="Writing" />` — title to be confirmed with Chris
2. Short teaser line: *"I write about SEO, content strategy, and organic growth."* (placeholder)
3. `<CTAButton label="Read on Substack" href="#" target="_blank" />` — `href` is `#` until real URL is provided

**Props:** None — fully self-contained. Update when Substack URL and real copy are ready.

---

## Placeholders to Replace Later

| Location | Placeholder | Replaces with |
|---|---|---|
| `AboutSection` | Black cat image from cataas.com | Chris's real photo |
| `AboutSection` | Lorem ipsum bio | Real bio copy |
| `AboutSection` | `mailto:placeholder@email.com` | Real email address |
| `AboutSection` | Skill tags | Confirmed skills from Chris |
| `ExperiencesSection` | Sample experience entries | Real career history from Chris |
| `SubstackCTA` | Section title "Writing" | Confirmed title |
| `SubstackCTA` | Teaser copy | Real copy from Chris |
| `SubstackCTA` | `href="#"` | Real Substack URL |
| `Header` | Social link `href="#"` | Real Instagram, LinkedIn, WhatsApp URLs |

---

## Out of Scope

- Multiple pages (single-page only, unless Chris requests otherwise)
- CMS or data-fetching layer (all content hardcoded for now)
- Animations or scroll effects (can be added later)
- Substack embed or preview (just a link for now)
