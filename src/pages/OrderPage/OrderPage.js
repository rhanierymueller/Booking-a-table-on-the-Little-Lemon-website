import { useState } from 'react'
import SpecialCard from '../../components/SpecialCard/SpecialCard.js'
import './OrderPage.css'

const menuItems = [
  {
    id: 1,
    name: 'Greek salad',
    price: '$12.99',
    description: 'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    image: 'greek-salad.jpg',
    category: 'starters',
  },
  {
    id: 2,
    name: 'Bruschetta',
    price: '$5.99',
    description: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    image: 'bruschetta.jpg',
    category: 'starters',
  },
  {
    id: 3,
    name: 'Grilled Fish',
    price: '$20.00',
    description: 'Freshly caught Mediterranean sea bass, grilled to perfection with lemon, herbs, and olive oil.',
    image: 'grilled-fish.jpg',
    category: 'mains',
  },
  {
    id: 4,
    name: 'Pasta Primavera',
    price: '$16.50',
    description: 'Handmade pasta tossed with seasonal vegetables, fresh herbs, and a light lemon-butter sauce.',
    image: 'pasta.jpg',
    category: 'mains',
  },
  {
    id: 5,
    name: 'Lemon Dessert',
    price: '$5.00',
    description: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
    image: 'lemon-dessert.jpg',
    category: 'desserts',
  },
  {
    id: 6,
    name: 'Baklava',
    price: '$6.50',
    description: 'Traditional flaky pastry filled with chopped nuts and sweetened with honey syrup, a Mediterranean classic.',
    image: 'baklava.jpg',
    category: 'desserts',
  },
]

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
            Enjoy Little Lemon's Mediterranean flavors delivered right to your door.
          </p>
        </div>
      </section>
      {orderSubmitted ? (
        <section className="order-success" aria-live="polite">
          <div className="order-success-container">
            <div className="order-success-icon" aria-hidden="true">🛵</div>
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
            <h2 id="order-heading" className="order-section-title">Choose Your Dishes</h2>
            <ul className="order-grid" role="list">
              {menuItems.map(item => (
                <li key={item.id}>
                  <SpecialCard special={item} />
                </li>
              ))}
            </ul>
            <aside className="order-info" aria-label="Delivery information">
              <h3 className="order-info-title">Delivery Information</h3>
              <ul className="order-info-list">
                <li>
                  <span aria-hidden="true">⏱️</span>
                  <span>30–45 minute delivery</span>
                </li>
                <li>
                  <span aria-hidden="true">🚚</span>
                  <span>Free delivery on orders over $30</span>
                </li>
                <li>
                  <span aria-hidden="true">📍</span>
                  <span>Delivery within 5 miles of the restaurant</span>
                </li>
              </ul>
              <form className="order-form" onSubmit={handleOrderSubmit} aria-label="Place your order">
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
