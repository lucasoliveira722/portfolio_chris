import { render, screen } from '@testing-library/react'
import TimelineItem, { type Experience } from '../TimelineItem'

const mockExp: Experience = {
  role: 'SEO Strategist',
  company: 'Agency XYZ',
  period: '2022–present',
  description: [
    'Led organic growth for 12 clients.',
    'Managed cross-functional teams.',
  ],
}

test('renders role, company, period, and description bullets', () => {
  render(<TimelineItem experience={mockExp} isLast={false} />)
  expect(screen.getByText('SEO Strategist')).toBeInTheDocument()
  expect(screen.getByText(/Agency XYZ/)).toBeInTheDocument()
  expect(screen.getByText(/2022–present/)).toBeInTheDocument()
  expect(screen.getByText('Led organic growth for 12 clients.')).toBeInTheDocument()
  expect(screen.getByText('Managed cross-functional teams.')).toBeInTheDocument()
})
