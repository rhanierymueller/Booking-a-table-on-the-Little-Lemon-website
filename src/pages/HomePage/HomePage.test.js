import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { BookingProvider } from '../../context/BookingContext.js'
import HomePage from './HomePage.js'

function renderHomePage() {
  return render(
    <MemoryRouter>
      <BookingProvider>
        <HomePage />
      </BookingProvider>
    </MemoryRouter>
  )
}

describe('HomePage', () => {
  test('renders the Hero section', () => {
    renderHomePage()
    expect(screen.getByRole('link', { name: /reserve a table/i })).toBeInTheDocument()
  })

  test('renders the Specials section', () => {
    renderHomePage()
    expect(screen.getByText(/this week's specials/i)).toBeInTheDocument()
  })

  test('renders the Testimonials section', () => {
    renderHomePage()
    expect(screen.getByText(/what our customers say/i)).toBeInTheDocument()
  })

  test('renders the Chicago section', () => {
    renderHomePage()
    const matches = screen.getAllByText(/Adrian and Mario/i)
    expect(matches.length).toBeGreaterThan(0)
  })
})
