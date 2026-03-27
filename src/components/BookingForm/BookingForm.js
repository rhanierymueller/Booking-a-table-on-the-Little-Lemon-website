import { useReducer, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBooking } from '../../context/BookingContext.js'
import './BookingForm.css'

const formInitialState = {
  date: '',
  time: '',
  guests: 1,
  occasion: '',
  name: '',
  email: '',
}

function formReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value }
    case 'RESET':
      return formInitialState
    default:
      return state
  }
}

function BookingForm() {
  const [formState, formDispatch] = useReducer(formReducer, formInitialState)
  const { state, updateTimes, confirmBooking } = useBooking()
  const navigate = useNavigate()

  useEffect(() => {
    if (formState.date) {
      updateTimes(formState.date)
    }
  }, [formState.date])

  function handleChange(e) {
    formDispatch({ type: 'SET_FIELD', field: e.target.name, value: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const success = confirmBooking(formState)
    if (success) {
      formDispatch({ type: 'RESET' })
      navigate('/confirmation')
    }
  }

  const today = new Date().toISOString().split('T')[0]

  const isFormValid =
    formState.date &&
    formState.time &&
    formState.guests >= 1 &&
    formState.name.trim() &&
    formState.email.trim()

  return (
    <form className="booking-form" onSubmit={handleSubmit} aria-label="Reservation booking form" noValidate>
      <div className="booking-form-group">
        <label htmlFor="name" className="booking-form-label">
          Full Name <span aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          className="booking-form-input"
          value={formState.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
          aria-required="true"
        />
      </div>

      <div className="booking-form-group">
        <label htmlFor="email" className="booking-form-label">
          Email Address <span aria-hidden="true">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          className="booking-form-input"
          value={formState.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
          aria-required="true"
        />
      </div>

      <div className="booking-form-row">
        <div className="booking-form-group">
          <label htmlFor="date" className="booking-form-label">
            Reservation Date <span aria-hidden="true">*</span>
          </label>
          <input
            type="date"
            id="date"
            name="date"
            className="booking-form-input"
            value={formState.date}
            onChange={handleChange}
            min={today}
            required
            aria-required="true"
          />
        </div>

        <div className="booking-form-group">
          <label htmlFor="time" className="booking-form-label">
            Reservation Time <span aria-hidden="true">*</span>
          </label>
          <select
            id="time"
            name="time"
            className="booking-form-input"
            value={formState.time}
            onChange={handleChange}
            required
            aria-required="true"
            disabled={!formState.date}
          >
            <option value="">Select a time</option>
            {state.availableTimes.map(time => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="booking-form-row">
        <div className="booking-form-group">
          <label htmlFor="guests" className="booking-form-label">
            Number of Guests <span aria-hidden="true">*</span>
          </label>
          <input
            type="number"
            id="guests"
            name="guests"
            className="booking-form-input"
            value={formState.guests}
            onChange={handleChange}
            min="1"
            max="10"
            required
            aria-required="true"
          />
        </div>

        <div className="booking-form-group">
          <label htmlFor="occasion" className="booking-form-label">
            Occasion
          </label>
          <select
            id="occasion"
            name="occasion"
            className="booking-form-input"
            value={formState.occasion}
            onChange={handleChange}
          >
            <option value="">No special occasion</option>
            <option value="birthday">Birthday</option>
            <option value="anniversary">Anniversary</option>
            <option value="engagement">Engagement</option>
            <option value="business">Business Meal</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="booking-form-submit"
        disabled={!isFormValid}
        aria-label="Submit reservation"
      >
        Confirm Reservation
      </button>
    </form>
  )
}

export default BookingForm
