import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { BookingProvider } from '../../context/BookingContext.js'
import BookingForm from './BookingForm.js'

function renderBookingForm() {
  return render(
    <MemoryRouter>
      <BookingProvider>
        <BookingForm />
      </BookingProvider>
    </MemoryRouter>
  )
}

describe('BookingForm', () => {
  test('renders the booking form', () => {
    renderBookingForm()
    expect(screen.getByRole('form', { name: /reservation booking form/i })).toBeInTheDocument()
  })

  test('renders date input', () => {
    renderBookingForm()
    expect(screen.getByLabelText(/reservation date/i)).toBeInTheDocument()
  })

  test('renders time select', () => {
    renderBookingForm()
    expect(screen.getByLabelText(/reservation time/i)).toBeInTheDocument()
  })

  test('renders guests input', () => {
    renderBookingForm()
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument()
  })

  test('renders occasion select', () => {
    renderBookingForm()
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument()
  })

  test('submit button is disabled when form is incomplete', () => {
    renderBookingForm()
    const submitButton = screen.getByRole('button', { name: /submit reservation/i })
    expect(submitButton).toBeDisabled()
  })

  test('updates guest count on change', () => {
    renderBookingForm()
    const guestsInput = screen.getByLabelText(/number of guests/i)
    fireEvent.change(guestsInput, { target: { value: '4' } })
    expect(guestsInput.value).toBe('4')
  })

  test('updates name field on change', () => {
    renderBookingForm()
    const nameInput = screen.getByLabelText(/full name/i)
    fireEvent.change(nameInput, { target: { value: 'John Doe' } })
    expect(nameInput.value).toBe('John Doe')
  })
})
