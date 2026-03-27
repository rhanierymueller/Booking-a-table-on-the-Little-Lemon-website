import { render, screen } from '@testing-library/react'
import CustomersSay from './CustomersSay.js'

describe('CustomersSay', () => {
  test('renders the section heading', () => {
    render(<CustomersSay />)
    expect(screen.getByText(/what our customers say/i)).toBeInTheDocument()
  })

  test('renders four testimonials', () => {
    render(<CustomersSay />)
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(4)
  })

  test('renders customer names', () => {
    render(<CustomersSay />)
    expect(screen.getByText('Maria G.')).toBeInTheDocument()
    expect(screen.getByText('James T.')).toBeInTheDocument()
    expect(screen.getByText('Sofia P.')).toBeInTheDocument()
    expect(screen.getByText('David L.')).toBeInTheDocument()
  })

  test('renders star ratings', () => {
    render(<CustomersSay />)
    const starRatings = screen.getAllByLabelText(/out of 5 stars/i)
    expect(starRatings.length).toBeGreaterThan(0)
  })
})
