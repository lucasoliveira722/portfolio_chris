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
