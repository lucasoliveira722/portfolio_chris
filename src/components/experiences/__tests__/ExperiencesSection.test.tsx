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
