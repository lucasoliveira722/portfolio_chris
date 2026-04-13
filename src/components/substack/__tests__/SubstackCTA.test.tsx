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
