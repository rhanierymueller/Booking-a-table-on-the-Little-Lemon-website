import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useBooking } from '../../context/BookingContext.js'
import './ConfirmationPage.css'

function ConfirmationPage() {
  const { state } = useBooking()
  const navigate = useNavigate()
  const booking = state.confirmedBooking

  useEffect(() => {
    if (!booking) {
      navigate('/')
    }
  }, [booking, navigate])

  if (!booking) {
    return null
  }

  function formatDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  function getOccasionLabel(occasion) {
    const labels = {
      birthday: 'Birthday',
      anniversary: 'Anniversary',
      engagement: 'Engagement',
      business: 'Business Meal',
      other: 'Other',
    }
    return labels[occasion] || 'No special occasion'
  }

  return (
    <section className="confirmation-page" aria-labelledby="confirmation-heading">
      <div className="confirmation-container">
        <div className="confirmation-icon" aria-hidden="true">✅</div>
        <h1 id="confirmation-heading" className="confirmation-title">Reservation Confirmed!</h1>
        <p className="confirmation-subtitle">
          Thank you, <strong>{booking.name}</strong>! Your table has been successfully reserved at Little Lemon.
        </p>
        <article className="confirmation-details" aria-label="Booking details">
          <h2 className="confirmation-details-title">Booking Details</h2>
          <dl className="confirmation-details-list">
            <div className="confirmation-detail-row">
              <dt>Guest Name</dt>
              <dd>{booking.name}</dd>
            </div>
            <div className="confirmation-detail-row">
              <dt>Email</dt>
              <dd>{booking.email}</dd>
            </div>
            <div className="confirmation-detail-row">
              <dt>Date</dt>
              <dd>{formatDate(booking.date)}</dd>
            </div>
            <div className="confirmation-detail-row">
              <dt>Time</dt>
              <dd>{booking.time}</dd>
            </div>
            <div className="confirmation-detail-row">
              <dt>Guests</dt>
              <dd>{booking.guests} {Number(booking.guests) === 1 ? 'guest' : 'guests'}</dd>
            </div>
            {booking.occasion && (
              <div className="confirmation-detail-row">
                <dt>Occasion</dt>
                <dd>{getOccasionLabel(booking.occasion)}</dd>
              </div>
            )}
          </dl>
        </article>
        <p className="confirmation-note">
          A confirmation email has been sent to <strong>{booking.email}</strong>. Please arrive 10 minutes before your reservation time.
        </p>
        <div className="confirmation-actions">
          <Link to="/" className="confirmation-btn confirmation-btn--primary">
            Back to Home
          </Link>
          <Link to="/reservations" className="confirmation-btn confirmation-btn--secondary">
            Make Another Reservation
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ConfirmationPage
