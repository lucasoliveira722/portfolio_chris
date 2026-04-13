import { render, screen } from '@testing-library/react'
import Main from '../Main'

test('renders all three sections', () => {
  render(<Main />)
  expect(screen.getByText('About Me')).toBeInTheDocument()
  expect(screen.getByText('Experience')).toBeInTheDocument()
  expect(screen.getByText('Writing')).toBeInTheDocument()
})
