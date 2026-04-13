import { render, screen } from '@testing-library/react'
import AccentTag from '../AccentTag'

test('renders the label text', () => {
  render(<AccentTag label="SEO" />)
  expect(screen.getByText('SEO')).toBeInTheDocument()
})
