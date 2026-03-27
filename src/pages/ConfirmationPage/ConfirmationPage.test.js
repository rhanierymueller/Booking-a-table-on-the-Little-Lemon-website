import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { BookingContext } from '../../context/BookingContext.js'
import ConfirmationPage from './ConfirmationPage.js'

const mockBooking = {
  name: 'John Doe',
  email: 'john@example.com',
  date: '2026-04-15',
  time: '19:00',
  guests: '2',
  occasion: 'birthday',
}

function renderConfirmationPage(confirmedBooking = mockBooking) {
  const mockContextValue = {
    state: { availableTimes: [], confirmedBooking },
    updateTimes: vi.fn(),
    confirmBooking: vi.fn(),
  }

  return render(
    <MemoryRouter>
      <BookingContext.Provider value={mockContextValue}>
        <ConfirmationPage />
      </BookingContext.Provider>
    </MemoryRouter>
  )
}

describe('ConfirmationPage', () => {
  test('renders confirmation heading', () => {
    renderConfirmationPage()
    expect(screen.getByRole('heading', { name: /reservation confirmed/i })).toBeInTheDocument()
  })

  test('renders guest name', () => {
    renderConfirmationPage()
    const matches = screen.getAllByText(/John Doe/)
    expect(matches.length).toBeGreaterThan(0)
  })

  test('renders booking time', () => {
    renderConfirmationPage()
    expect(screen.getByText('19:00')).toBeInTheDocument()
  })

  test('renders back to home link', () => {
    renderConfirmationPage()
    expect(screen.getByRole('link', { name: /back to home/i })).toBeInTheDocument()
  })

  test('renders make another reservation link', () => {
    renderConfirmationPage()
    expect(screen.getByRole('link', { name: /make another reservation/i })).toBeInTheDocument()
  })
})
