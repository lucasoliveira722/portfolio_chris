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
