import { Link } from 'react-router-dom'
import './Hero.css'
import heroImage from '../../assets/littleLemon.jpg'

function Hero() {
  return (
    <section className="hero" aria-label="Little Lemon hero section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Little Lemon</h1>
          <h2 className="hero-subtitle">Chicago</h2>
          <p className="hero-description">
            We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.
          </p>
          <Link to="/reservations" className="hero-cta">
            Reserve a Table
          </Link>
        </div>

        <div className="hero-image-wrapper">
          <img
            src={heroImage}
            alt="Little Lemon Mediterranean cuisine"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero