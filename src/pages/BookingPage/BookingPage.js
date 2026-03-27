import {
  IconClockHour4,
  IconMapPin,
  IconPhone,
} from '@tabler/icons-react'
import BookingForm from '../../components/BookingForm/BookingForm.js'
import './BookingPage.css'

function BookingPage() {
  return (
    <>
      <section className="booking-hero" aria-label="Reservations hero">
        <div className="booking-hero-container">
          <h1 className="booking-hero-title">Reserve a Table</h1>
          <p className="booking-hero-text">
            Book your table at Little Lemon and enjoy an unforgettable Mediterranean dining experience.
          </p>
        </div>
      </section>

      <section className="booking-section" aria-labelledby="booking-form-heading">
        <div className="booking-section-container">
          <div className="booking-section-info">
            <h2 id="booking-form-heading" className="booking-section-title">
              Make a Reservation
            </h2>

            <p className="booking-section-text">
              Fill in the details below to book your table. We&apos;ll confirm your reservation promptly.
            </p>

            <ul className="booking-details-list" role="list">
              <li className="booking-detail-item">
                <span aria-hidden="true" className="booking-detail-icon">
                  <IconClockHour4 size={20} stroke={1.8} />
                </span>
                <div>
                  <strong>Opening Hours</strong>
                  <p>Monday – Sunday: 5:00 PM – 10:00 PM</p>
                </div>
              </li>

              <li className="booking-detail-item">
                <span aria-hidden="true" className="booking-detail-icon">
                  <IconMapPin size={20} stroke={1.8} />
                </span>
                <div>
                  <strong>Location</strong>
                  <p>123 W Michigan Ave, Chicago, IL 60601</p>
                </div>
              </li>

              <li className="booking-detail-item">
                <span aria-hidden="true" className="booking-detail-icon">
                  <IconPhone size={20} stroke={1.8} />
                </span>
                <div>
                  <strong>Phone</strong>
                  <p>(312) 555-1234</p>
                </div>
              </li>
            </ul>
          </div>

          <BookingForm />
        </div>
      </section>
    </>
  )
}

export default BookingPage