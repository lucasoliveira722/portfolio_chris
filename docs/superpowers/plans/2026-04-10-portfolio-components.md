# Portfolio Components Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the modular section components for Chris Imasato's single-page marketing portfolio.

**Architecture:** Three shared UI primitives (`SectionTitle`, `AccentTag`, `CTAButton`) consumed by three page sections (`AboutSection`, `ExperiencesSection`, `SubstackCTA`), all assembled in `Main.tsx`. All content is hardcoded with placeholder data to be replaced when Chris provides real copy.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS v4, TypeScript, Jest + React Testing Library

---

## File Map

| File | Action | Purpose |
|---|---|---|
| `jest.config.ts` | Create | Jest config with Next.js preset |
| `jest.setup.ts` | Create | Import jest-dom matchers |
| `package.json` | Modify | Add `test` script |
| `src/components/ui/SectionTitle.tsx` | Create | Green uppercase section label |
| `src/components/ui/AccentTag.tsx` | Create | Skill pill tag |
| `src/components/ui/CTAButton.tsx` | Create | Bold CTA anchor button |
| `src/components/experiences/TimelineItem.tsx` | Create | Single experience entry (dot + line + content) |
| `src/components/experiences/ExperiencesSection.tsx` | Create | Timeline section with hardcoded data array |
| `src/components/about/AboutSection.tsx` | Create | Side-by-side photo + bio + skill tags + CTA |
| `src/components/substack/SubstackCTA.tsx` | Create | Full-width Substack CTA block |
| `src/components/main/Main.tsx` | Modify | Stack the three sections |

---

## Task 1: Testing Infrastructure

**Files:**
- Create: `jest.config.ts`
- Create: `jest.setup.ts`
- Modify: `package.json`

- [ ] **Step 1: Install test dependencies**

```bash
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @types/jest
```

Expected: packages added to `node_modules/`, no errors.

- [ ] **Step 2: Create jest.config.ts**

```ts
import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({ dir: './' })

const config: Config = {
  testEnvironment: 'jsdom',
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
}

export default createJestConfig(config)
```

- [ ] **Step 3: Create jest.setup.ts**

```ts
import '@testing-library/jest-dom'
```

- [ ] **Step 4: Add test script to package.json**

In `package.json`, add to `"scripts"`:
```json
"test": "jest"
```

- [ ] **Step 5: Verify setup with a smoke test**

Create `src/components/ui/__tests__/setup.test.ts`:
```ts
test('jest is configured', () => {
  expect(true).toBe(true)
})
```

Run: `npm test`
Expected: 1 test suite, 1 test passed.

- [ ] **Step 6: Delete the smoke test file**

```bash
rm src/components/ui/__tests__/setup.test.ts
```

- [ ] **Step 7: Commit**

```bash
git add jest.config.ts jest.setup.ts package.json package-lock.json
git commit -m "chore: add jest and react testing library"
```

---

## Task 2: SectionTitle

**Files:**
- Create: `src/components/ui/SectionTitle.tsx`
- Create: `src/components/ui/__tests__/SectionTitle.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/ui/__tests__/SectionTitle.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import SectionTitle from '../SectionTitle'

test('renders the title text', () => {
  render(<SectionTitle title="About Me" />)
  expect(screen.getByText('About Me')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- SectionTitle
```

Expected: FAIL — `Cannot find module '../SectionTitle'`

- [ ] **Step 3: Implement SectionTitle**

Create `src/components/ui/SectionTitle.tsx`:
```tsx
interface SectionTitleProps {
  title: string
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <p className="text-xs tracking-widest uppercase text-[#6ee7b7]">
      {title}
    </p>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- SectionTitle
```

Expected: PASS — 1 test passed

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/SectionTitle.tsx src/components/ui/__tests__/SectionTitle.test.tsx
git commit -m "feat: add SectionTitle UI primitive"
```

---

## Task 3: AccentTag

**Files:**
- Create: `src/components/ui/AccentTag.tsx`
- Create: `src/components/ui/__tests__/AccentTag.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/ui/__tests__/AccentTag.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import AccentTag from '../AccentTag'

test('renders the label text', () => {
  render(<AccentTag label="SEO" />)
  expect(screen.getByText('SEO')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- AccentTag
```

Expected: FAIL — `Cannot find module '../AccentTag'`

- [ ] **Step 3: Implement AccentTag**

Create `src/components/ui/AccentTag.tsx`:
```tsx
interface AccentTagProps {
  label: string
}

export default function AccentTag({ label }: AccentTagProps) {
  return (
    <span className="border border-[#6ee7b7] text-[#6ee7b7] text-xs px-3 py-1 rounded-full">
      {label}
    </span>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- AccentTag
```

Expected: PASS — 1 test passed

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/AccentTag.tsx src/components/ui/__tests__/AccentTag.test.tsx
git commit -m "feat: add AccentTag UI primitive"
```

---

## Task 4: CTAButton

**Files:**
- Create: `src/components/ui/CTAButton.tsx`
- Create: `src/components/ui/__tests__/CTAButton.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/ui/__tests__/CTAButton.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import CTAButton from '../CTAButton'

test('renders label and href', () => {
  render(<CTAButton label="Get in touch" href="mailto:test@example.com" />)
  const link = screen.getByRole('link', { name: 'Get in touch' })
  expect(link).toBeInTheDocument()
  expect(link).toHaveAttribute('href', 'mailto:test@example.com')
})

test('sets target and rel when target="_blank"', () => {
  render(<CTAButton label="Read on Substack" href="#" target="_blank" />)
  const link = screen.getByRole('link', { name: 'Read on Substack' })
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- CTAButton
```

Expected: FAIL — `Cannot find module '../CTAButton'`

- [ ] **Step 3: Implement CTAButton**

Create `src/components/ui/CTAButton.tsx`:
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
      className="inline-block bg-[#6ee7b7] text-[#0f0f0f] text-xs font-bold uppercase tracking-widest px-6 py-3"
    >
      {label}
    </a>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- CTAButton
```

Expected: PASS — 2 tests passed

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/CTAButton.tsx src/components/ui/__tests__/CTAButton.test.tsx
git commit -m "feat: add CTAButton UI primitive"
```

---

## Task 5: TimelineItem

**Files:**
- Create: `src/components/experiences/TimelineItem.tsx`
- Create: `src/components/experiences/__tests__/TimelineItem.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/experiences/__tests__/TimelineItem.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import TimelineItem, { type Experience } from '../TimelineItem'

const mockExp: Experience = {
  role: 'SEO Strategist',
  company: 'Agency XYZ',
  period: '2022–present',
  description: 'Led organic growth for 12 clients.',
}

test('renders role, company, period, and description', () => {
  render(<TimelineItem experience={mockExp} isLast={false} />)
  expect(screen.getByText('SEO Strategist')).toBeInTheDocument()
  expect(screen.getByText(/Agency XYZ/)).toBeInTheDocument()
  expect(screen.getByText(/2022–present/)).toBeInTheDocument()
  expect(screen.getByText('Led organic growth for 12 clients.')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- TimelineItem
```

Expected: FAIL — `Cannot find module '../TimelineItem'`

- [ ] **Step 3: Implement TimelineItem**

Create `src/components/experiences/TimelineItem.tsx`:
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
        <div className="w-3 h-3 rounded-full bg-[#6ee7b7] flex-shrink-0 mt-1" />
        {!isLast && (
          <div className="w-px bg-[#333] flex-1 min-h-8 mt-1" />
        )}
      </div>
      <div className="pb-8">
        <p className="text-white font-bold text-sm">{experience.role}</p>
        <p className="text-[#6ee7b7] text-xs">
          {experience.company} · {experience.period}
        </p>
        <p className="text-[#777] text-xs mt-1">{experience.description}</p>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- TimelineItem
```

Expected: PASS — 1 test passed

- [ ] **Step 5: Commit**

```bash
git add src/components/experiences/TimelineItem.tsx src/components/experiences/__tests__/TimelineItem.test.tsx
git commit -m "feat: add TimelineItem component"
```

---

## Task 6: ExperiencesSection

**Files:**
- Create: `src/components/experiences/ExperiencesSection.tsx`
- Create: `src/components/experiences/__tests__/ExperiencesSection.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/experiences/__tests__/ExperiencesSection.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import ExperiencesSection from '../ExperiencesSection'

test('renders the section title', () => {
  render(<ExperiencesSection />)
  expect(screen.getByText('Experience')).toBeInTheDocument()
})

test('renders the first hardcoded experience entry', () => {
  render(<ExperiencesSection />)
  expect(screen.getByText('Senior SEO Strategist')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- ExperiencesSection
```

Expected: FAIL — `Cannot find module '../ExperiencesSection'`

- [ ] **Step 3: Implement ExperiencesSection**

Create `src/components/experiences/ExperiencesSection.tsx`:
```tsx
import SectionTitle from '@/components/ui/SectionTitle'
import TimelineItem, { type Experience } from './TimelineItem'

const EXPERIENCES: Experience[] = [
  {
    role: 'Senior SEO Strategist',
    company: 'Agency XYZ',
    period: '2022–present',
    description: 'Led organic growth strategy for 12 clients, achieving an average +200% traffic increase.',
  },
  {
    role: 'Content Marketing Lead',
    company: 'Startup ABC',
    period: '2020–2022',
    description: 'Built and managed content strategy from scratch, growing the blog to 50k monthly readers.',
  },
  {
    role: 'SEO Analyst',
    company: 'Digital Agency DEF',
    period: '2018–2020',
    description: 'Conducted keyword research, on-page optimization, and link building for e-commerce clients.',
  },
]

export default function ExperiencesSection() {
  return (
    <section className="bg-[#0f0f0f] px-8 py-16">
      <SectionTitle title="Experience" />
      <div className="mt-6">
        {EXPERIENCES.map((exp, index) => (
          <TimelineItem
            key={index}
            experience={exp}
            isLast={index === EXPERIENCES.length - 1}
          />
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- ExperiencesSection
```

Expected: PASS — 2 tests passed

- [ ] **Step 5: Commit**

```bash
git add src/components/experiences/ExperiencesSection.tsx src/components/experiences/__tests__/ExperiencesSection.test.tsx
git commit -m "feat: add ExperiencesSection with vertical timeline"
```

---

## Task 7: AboutSection

**Files:**
- Create: `src/components/about/AboutSection.tsx`
- Create: `src/components/about/__tests__/AboutSection.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/about/__tests__/AboutSection.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import AboutSection from '../AboutSection'

test('renders the section title', () => {
  render(<AboutSection />)
  expect(screen.getByText('About Me')).toBeInTheDocument()
})

test('renders the profile image', () => {
  render(<AboutSection />)
  expect(screen.getByAltText('Profile photo')).toBeInTheDocument()
})

test('renders skill tags', () => {
  render(<AboutSection />)
  expect(screen.getByText('SEO')).toBeInTheDocument()
  expect(screen.getByText('Content Strategy')).toBeInTheDocument()
})

test('renders the get in touch link', () => {
  render(<AboutSection />)
  expect(screen.getByRole('link', { name: 'Get in touch' })).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- AboutSection
```

Expected: FAIL — `Cannot find module '../AboutSection'`

- [ ] **Step 3: Implement AboutSection**

Create `src/components/about/AboutSection.tsx`:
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
        <div className="flex-shrink-0 border-l-2 border-[#6ee7b7] pl-2">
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

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- AboutSection
```

Expected: PASS — 4 tests passed

- [ ] **Step 5: Commit**

```bash
git add src/components/about/AboutSection.tsx src/components/about/__tests__/AboutSection.test.tsx
git commit -m "feat: add AboutSection with photo placeholder, bio, skills, and CTA"
```

---

## Task 8: SubstackCTA

**Files:**
- Create: `src/components/substack/SubstackCTA.tsx`
- Create: `src/components/substack/__tests__/SubstackCTA.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/substack/__tests__/SubstackCTA.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import SubstackCTA from '../SubstackCTA'

test('renders the section title', () => {
  render(<SubstackCTA />)
  expect(screen.getByText('Writing')).toBeInTheDocument()
})

test('renders the Substack link', () => {
  render(<SubstackCTA />)
  expect(screen.getByRole('link', { name: 'Read on Substack' })).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- SubstackCTA
```

Expected: FAIL — `Cannot find module '../SubstackCTA'`

- [ ] **Step 3: Implement SubstackCTA**

Create `src/components/substack/SubstackCTA.tsx`:
```tsx
import SectionTitle from '@/components/ui/SectionTitle'
import CTAButton from '@/components/ui/CTAButton'

export default function SubstackCTA() {
  return (
    <section className="bg-[#0f0f0f] border-t border-[#6ee7b7] px-8 py-16">
      <SectionTitle title="Writing" />
      <p className="text-[#aaa] text-sm mt-2 mb-6 max-w-md">
        I write about SEO, content strategy, and organic growth.
      </p>
      <CTAButton label="Read on Substack" href="#" target="_blank" />
    </section>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- SubstackCTA
```

Expected: PASS — 2 tests passed

- [ ] **Step 5: Commit**

```bash
git add src/components/substack/SubstackCTA.tsx src/components/substack/__tests__/SubstackCTA.test.tsx
git commit -m "feat: add SubstackCTA section"
```

---

## Task 9: Wire up Main.tsx

**Files:**
- Modify: `src/components/main/Main.tsx`
- Create: `src/components/main/__tests__/Main.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/main/__tests__/Main.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import Main from '../Main'

test('renders all three sections', () => {
  render(<Main />)
  expect(screen.getByText('About Me')).toBeInTheDocument()
  expect(screen.getByText('Experience')).toBeInTheDocument()
  expect(screen.getByText('Writing')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- --testPathPattern="components/main"
```

Expected: FAIL — `About Me` not found (Main still renders lorem ipsum)

- [ ] **Step 3: Implement updated Main.tsx**

Replace the full contents of `src/components/main/Main.tsx`:
```tsx
import AboutSection from '@/components/about/AboutSection'
import ExperiencesSection from '@/components/experiences/ExperiencesSection'
import SubstackCTA from '@/components/substack/SubstackCTA'

export default function Main() {
  return (
    <>
      <AboutSection />
      <ExperiencesSection />
      <SubstackCTA />
    </>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- --testPathPattern="components/main"
```

Expected: PASS — 1 test passed

- [ ] **Step 5: Run all tests**

```bash
npm test
```

Expected: all test suites pass (8 suites, 14 tests total).

- [ ] **Step 6: Verify no TypeScript or build errors**

```bash
npm run build
```

Expected: build completes with no errors.

- [ ] **Step 7: Commit**

```bash
git add src/components/main/Main.tsx src/components/main/__tests__/Main.test.tsx
git commit -m "feat: wire up Main with AboutSection, ExperiencesSection, and SubstackCTA"
```
