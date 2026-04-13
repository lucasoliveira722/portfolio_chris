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
