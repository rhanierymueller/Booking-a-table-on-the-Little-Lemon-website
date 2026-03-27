import Chicago from '../../components/Chicago/Chicago.js'
import './AboutPage.css'

function AboutPage() {
  return (
    <>
      <section className="about-hero" aria-label="About page hero">
        <div className="about-hero-container">
          <h1 className="about-hero-title">About Little Lemon</h1>
          <p className="about-hero-text">
            Discover the story behind Chicago's most beloved Mediterranean restaurant.
          </p>
        </div>
      </section>
      <Chicago />
      <section className="about-values" aria-labelledby="values-heading">
        <div className="about-values-container">
          <h2 id="values-heading" className="about-values-title">Our Values</h2>
          <ul className="about-values-grid" role="list">
            <li>
              <article className="about-value-card">
                <span className="about-value-icon" aria-hidden="true">🌿</span>
                <h3>Fresh Ingredients</h3>
                <p>We source locally grown, seasonal ingredients to ensure every dish bursts with natural flavor and goodness.</p>
              </article>
            </li>
            <li>
              <article className="about-value-card">
                <span className="about-value-icon" aria-hidden="true">👨‍👩‍👧‍👦</span>
                <h3>Family Spirit</h3>
                <p>Rooted in family traditions, we treat every guest like a member of our extended family with warmth and care.</p>
              </article>
            </li>
            <li>
              <article className="about-value-card">
                <span className="about-value-icon" aria-hidden="true">🍳</span>
                <h3>Culinary Excellence</h3>
                <p>Our chefs blend authentic Mediterranean techniques with modern creativity to deliver unforgettable dining experiences.</p>
              </article>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}

export default AboutPage
