# Header, Footer & Accent Color Rebrand Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the green accent color with lilac across all components, redesign the Header to match the dark/bold site identity, and build a proper styled Footer.

**Architecture:** Three sequential tasks — color swap first (no risk of breaking tests), then Header redesign (purely visual, adding test coverage), then Footer redesign (new content, proper TDD). All changes are isolated to individual component files; no shared interfaces or data structures change.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS v4, TypeScript, Jest + React Testing Library

---

## File Map

| File | Action | What changes |
|---|---|---|
| `src/components/ui/SectionTitle.tsx` | Modify | `text-[#6ee7b7]` → `text-[#a78bfa]` |
| `src/components/ui/AccentTag.tsx` | Modify | `border-[#6ee7b7] text-[#6ee7b7]` → `border-[#a78bfa] text-[#a78bfa]` |
| `src/components/ui/CTAButton.tsx` | Modify | `bg-[#6ee7b7]` → `bg-[#a78bfa]` |
| `src/components/experiences/TimelineItem.tsx` | Modify | `bg-[#6ee7b7]` and `text-[#6ee7b7]` → `bg-[#a78bfa]` and `text-[#a78bfa]` |
| `src/components/substack/SubstackCTA.tsx` | Modify | `border-[#6ee7b7]` → `border-[#a78bfa]` |
| `src/components/about/AboutSection.tsx` | Modify | `border-[#6ee7b7]` → `border-[#a78bfa]` |
| `src/components/header/Header.tsx` | Modify | Full visual redesign — dark bg, lilac border, unified icon colors |
| `src/components/header/__tests__/Header.test.tsx` | Create | Test name and all three social links render |
| `src/components/footer/Footer.tsx` | Modify | Full redesign — dark bg, copyright + tagline, dev credit link |
| `src/components/footer/__tests__/Footer.test.tsx` | Create | Test copyright text and dev credit link |

---

## Task 1: Accent Color Swap

**Files:**
- Modify: `src/components/ui/SectionTitle.tsx`
- Modify: `src/components/ui/AccentTag.tsx`
- Modify: `src/components/ui/CTAButton.tsx`
- Modify: `src/components/experiences/TimelineItem.tsx`
- Modify: `src/components/substack/SubstackCTA.tsx`
- Modify: `src/components/about/AboutSection.tsx`

The existing tests do not assert color class names — they test rendered text and roles — so they will pass before and after this change. No new tests needed for this task; the test suite acts as a regression guard.

- [ ] **Step 1: Update SectionTitle.tsx**

Replace full file contents of `src/components/ui/SectionTitle.tsx`:
```tsx
interface SectionTitleProps {
  title: string
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <p className="text-xs tracking-widest uppercase text-[#a78bfa]">
      {title}
    </p>
  )
}
```

- [ ] **Step 2: Update AccentTag.tsx**

Replace full file contents of `src/components/ui/AccentTag.tsx`:
```tsx
interface AccentTagProps {
  label: string
}

export default function AccentTag({ label }: AccentTagProps) {
  return (
    <span className="border border-[#a78bfa] text-[#a78bfa] text-xs px-3 py-1 rounded-full">
      {label}
    </span>
  )
}
```

- [ ] **Step 3: Update CTAButton.tsx**

Replace full file contents of `src/components/ui/CTAButton.tsx`:
```tsx
interface CTAButtonProps {
  label: string
  href: string
  target?: string
}

export default function CTAButton({ label, href, target }: CTAButtonProps) {
  return (
    <a
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      className="inline-block bg-[#a78bfa] text-[#0f0f0f] text-xs font-bold uppercase tracking-widest px-6 py-3"
    >
      {label}
    </a>
  )
}
```

- [ ] **Step 4: Update TimelineItem.tsx**

Replace full file contents of `src/components/experiences/TimelineItem.tsx`:
```tsx
export interface Experience {
  role: string
  company: string
  period: string
  description: string
}

interface TimelineItemProps {
  experience: Experience
  isLast: boolean
}

export default function TimelineItem({ experience, isLast }: TimelineItemProps) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-[#a78bfa] flex-shrink-0 mt-1" />
        {!isLast && (
          <div className="w-px bg-[#333] flex-1 min-h-8 mt-1" />
        )}
      </div>
      <div className="pb-8">
        <p className="text-white font-bold text-sm">{experience.role}</p>
        <p className="text-[#a78bfa] text-xs">
          {experience.company} · {experience.period}
        </p>
        <p className="text-[#777] text-xs mt-1">{experience.description}</p>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Update SubstackCTA.tsx**

Replace full file contents of `src/components/substack/SubstackCTA.tsx`:
```tsx
import SectionTitle from '@/components/ui/SectionTitle'
import CTAButton from '@/components/ui/CTAButton'

export default function SubstackCTA() {
  return (
    <section className="bg-[#0f0f0f] border-t border-[#a78bfa] px-8 py-16">
      <SectionTitle title="Writing" />
      <p className="text-[#aaa] text-sm mt-2 mb-6 max-w-md">
        I write about SEO, content strategy, and organic growth.
      </p>
      <CTAButton label="Read on Substack" href="#" target="_blank" />
    </section>
  )
}
```

- [ ] **Step 6: Update AboutSection.tsx**

Replace full file contents of `src/components/about/AboutSection.tsx`:
```tsx
import SectionTitle from '@/components/ui/SectionTitle'
import AccentTag from '@/components/ui/AccentTag'
import CTAButton from '@/components/ui/CTAButton'

const SKILLS = ['SEO', 'Content Strategy', 'Organic Growth', 'Data Analytics']

export default function AboutSection() {
  return (
    <section className="bg-[#0f0f0f] px-8 py-16">
      <div className="flex flex-col md:flex-row gap-10 items-start">
        {/* Left: photo placeholder — replace src with next/image + real photo when available */}
        <div className="flex-shrink-0 border-l-2 border-[#a78bfa] pl-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://cataas.com/cat/black"
            alt="Profile photo"
            className="object-cover w-[220px] h-[220px]"
          />
        </div>
        {/* Right: bio content */}
        <div className="flex flex-col gap-4">
          <SectionTitle title="About Me" />
          <p className="text-[#aaa] text-sm leading-relaxed max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <AccentTag key={skill} label={skill} />
            ))}
          </div>
          <CTAButton label="Get in touch" href="mailto:placeholder@email.com" />
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 7: Run tests to confirm nothing broke**

```bash
npm test
```

Expected: 8 suites, 14 tests, all passing.

- [ ] **Step 8: Commit**

```bash
git add src/components/ui/SectionTitle.tsx src/components/ui/AccentTag.tsx src/components/ui/CTAButton.tsx src/components/experiences/TimelineItem.tsx src/components/substack/SubstackCTA.tsx src/components/about/AboutSection.tsx
git commit -m "style: replace green accent with lilac (#a78bfa) across all components"
```

---

## Task 2: Header Redesign

**Files:**
- Modify: `src/components/header/Header.tsx`
- Create: `src/components/header/__tests__/Header.test.tsx`

This is a purely visual change — the rendered name and social links remain. The test adds regression coverage; it passes both before and after the redesign since the component already renders the right content.

- [ ] **Step 1: Write the Header test**

Create `src/components/header/__tests__/Header.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import Header from '../Header'

test('renders the name', () => {
  render(<Header />)
  expect(screen.getByText('Chris Imasato')).toBeInTheDocument()
})

test('renders all three social links', () => {
  render(<Header />)
  expect(screen.getByRole('link', { name: 'Instagram' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'WhatsApp' })).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it passes against the current Header**

```bash
npm test -- Header
```

Expected: PASS — 2 tests passed (the current Header already renders this content)

- [ ] **Step 3: Implement redesigned Header**

Replace full file contents of `src/components/header/Header.tsx`:
```tsx
import { Instagram, Linkedin, MessageCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-8 p-6 bg-[#0f0f0f] border-b border-[#a78bfa] w-full">
      <h1 className="text-xl font-bold text-white">Chris Imasato</h1>
      <nav className="flex gap-6">
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#a78bfa] hover:text-white transition-colors"
          aria-label="Instagram"
        >
          <Instagram size={24} />
        </a>
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#a78bfa] hover:text-white transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin size={24} />
        </a>
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#a78bfa] hover:text-white transition-colors"
          aria-label="WhatsApp"
        >
          <MessageCircle size={24} />
        </a>
      </nav>
    </header>
  );
}
```

- [ ] **Step 4: Run test to verify it still passes**

```bash
npm test -- Header
```

Expected: PASS — 2 tests passed

- [ ] **Step 5: Commit**

```bash
git add src/components/header/Header.tsx src/components/header/__tests__/Header.test.tsx
git commit -m "feat: redesign Header with dark bg, lilac border, and unified icon colors"
```

---

## Task 3: Footer Redesign

**Files:**
- Modify: `src/components/footer/Footer.tsx`
- Create: `src/components/footer/__tests__/Footer.test.tsx`

The current Footer has no "Developed by Lucas Oliveira" link — the test for it will fail until the new Footer is implemented. This is proper TDD.

- [ ] **Step 1: Write the failing Footer test**

Create `src/components/footer/__tests__/Footer.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import Footer from '../Footer'

test('renders the copyright text', () => {
  render(<Footer />)
  expect(screen.getByText(/Chris Imasato/)).toBeInTheDocument()
})

test('renders the developer credit link', () => {
  render(<Footer />)
  expect(screen.getByRole('link', { name: 'Developed by Lucas Oliveira' })).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- Footer
```

Expected: FAIL — "Unable to find an accessible element with the role 'link' and name 'Developed by Lucas Oliveira'"

- [ ] **Step 3: Implement redesigned Footer**

Replace full file contents of `src/components/footer/Footer.tsx`:
```tsx
export default function Footer() {
  return (
    <footer className="fixed bottom-0 w-full bg-[#0f0f0f] border-t border-[#a78bfa] flex items-center justify-between px-8 py-4">
      <span className="text-[#aaa] text-xs">© 2026 Chris Imasato · Marketing & SEO</span>
      <a
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#a78bfa] text-xs hover:text-white transition-colors"
      >
        Developed by Lucas Oliveira
      </a>
    </footer>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- Footer
```

Expected: PASS — 2 tests passed

- [ ] **Step 5: Run all tests**

```bash
npm test
```

Expected: 10 suites, 18 tests, all passing.

- [ ] **Step 6: Verify build**

```bash
npm run build
```

Expected: build completes with no errors.

- [ ] **Step 7: Commit**

```bash
git add src/components/footer/Footer.tsx src/components/footer/__tests__/Footer.test.tsx
git commit -m "feat: redesign Footer with dark bg, copyright, and dev credit link"
```
