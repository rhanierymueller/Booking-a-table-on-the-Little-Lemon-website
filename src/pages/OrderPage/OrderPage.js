import { useState } from 'react'
import {
  IconBike,
  IconClockHour4,
  IconTruckDelivery,
  IconMapPin,
} from '@tabler/icons-react'
import SpecialCard from '../../components/SpecialCard/SpecialCard.js'
import './OrderPage.css'
import { menuItems } from '../../data.js'

function OrderPage() {
  const [orderSubmitted, setOrderSubmitted] = useState(false)

  function handleOrderSubmit(e) {
    e.preventDefault()
    setOrderSubmitted(true)
  }

  return (
    <>
      <section className="order-hero" aria-label="Order online hero">
        <div className="order-hero-container">
          <h1 className="order-hero-title">Order Online</h1>
          <p className="order-hero-text">
            Enjoy Little Lemon&apos;s Mediterranean flavors delivered right to your door.
          </p>
        </div>
      </section>

      {orderSubmitted ? (
        <section className="order-success" aria-live="polite">
          <div className="order-success-container">
            <div className="order-success-icon" aria-hidden="true">
              <IconBike size={42} stroke={1.8} />
            </div>
            <h2 className="order-success-title">Order Placed!</h2>
            <p className="order-success-text">
              Your order is on its way. Estimated delivery time: 30–45 minutes.
            </p>
            <button
              className="order-success-btn"
              onClick={() => setOrderSubmitted(false)}
            >
              Order Again
            </button>
          </div>
        </section>
      ) : (
        <section className="order-content" aria-labelledby="order-heading">
          <div className="order-container">
            <h2 id="order-heading" className="order-section-title">
              Choose Your Dishes
            </h2>

            <ul className="order-grid" role="list">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <SpecialCard special={item} />
                </li>
              ))}
            </ul>

            <aside className="order-info" aria-label="Delivery information">
              <h3 className="order-info-title">Delivery Information</h3>

              <ul className="order-info-list">
                <li>
                  <span aria-hidden="true" className="order-info-icon">
                    <IconClockHour4 size={18} stroke={1.8} />
                  </span>
                  <span>30–45 minute delivery</span>
                </li>
                <li>
                  <span aria-hidden="true" className="order-info-icon">
                    <IconTruckDelivery size={18} stroke={1.8} />
                  </span>
                  <span>Free delivery on orders over $30</span>
                </li>
                <li>
                  <span aria-hidden="true" className="order-info-icon">
                    <IconMapPin size={18} stroke={1.8} />
                  </span>
                  <span>Delivery within 5 miles of the restaurant</span>
                </li>
              </ul>

              <form
                className="order-form"
                onSubmit={handleOrderSubmit}
                aria-label="Place your order"
              >
                <input
                  type="text"
                  className="order-form-input"
                  placeholder="Your delivery address"
                  required
                  aria-label="Delivery address"
                />
                <button type="submit" className="order-form-btn">
                  Place Order
                </button>
              </form>
            </aside>
          </div>
        </section>
      )}
    </>
  )
}

export default OrderPage