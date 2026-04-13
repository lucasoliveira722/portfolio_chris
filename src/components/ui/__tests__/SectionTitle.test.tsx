import { render, screen } from '@testing-library/react'
import SectionTitle from '../SectionTitle'

test('renders the title text', () => {
  render(<SectionTitle title="About Me" />)
  expect(screen.getByText('About Me')).toBeInTheDocument()
})
