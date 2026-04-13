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
