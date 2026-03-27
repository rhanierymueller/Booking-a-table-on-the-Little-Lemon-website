import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { BookingProvider } from '../../context/BookingContext.js'
import BookingPage from './BookingPage.js'

function renderBookingPage() {
  return render(
    <MemoryRouter>
      <BookingProvider>
        <BookingPage />
      </BookingProvider>
    </MemoryRouter>
  )
}

describe('BookingPage', () => {
  test('renders the reservation heading', () => {
    renderBookingPage()
    expect(screen.getByRole('heading', { name: /reserve a table/i })).toBeInTheDocument()
  })

  test('renders the booking form', () => {
    renderBookingPage()
    expect(screen.getByRole('form', { name: /reservation booking form/i })).toBeInTheDocument()
  })

  test('renders opening hours info', () => {
    renderBookingPage()
    expect(screen.getByText(/opening hours/i)).toBeInTheDocument()
  })

  test('renders location info', () => {
    renderBookingPage()
    expect(screen.getByText(/Michigan Ave/i)).toBeInTheDocument()
  })
})
