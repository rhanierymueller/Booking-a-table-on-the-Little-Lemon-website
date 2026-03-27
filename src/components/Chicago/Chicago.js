import './Chicago.css'
import chef from '../../assets/cheff.jpg'
import restaurant from '../../assets/restaurant.jpg'

function Chicago() {
  return (
    <section className="chicago" aria-labelledby="chicago-heading">
      <div className="chicago-container">
        <div className="chicago-content">
          <h2 id="chicago-heading" className="chicago-title">Little Lemon</h2>
          <h3 className="chicago-subtitle">Chicago</h3>
          <p className="chicago-text">
            Little Lemon opened in 1995 by two Italian brothers, Adrian and Mario. Inspired by their grandmother's recipes and a passion for Mediterranean cooking, they transformed a small corner of Chicago into a beloved culinary destination. The restaurant blends the vibrant flavors of the Mediterranean with Chicago's rich food culture.
          </p>
          <p className="chicago-text">
            Today, Little Lemon is a celebrated landmark in the city. Our chefs continue to innovate while honoring the original recipes that made us famous. Every dish is crafted with locally sourced ingredients and cooked with the same love and dedication that Adrian and Mario brought on day one.
          </p>
        </div>

        <div className="chicago-images">
          <div className="chicago-image chicago-image--main">
            <img
              src={chef}
              alt="Little Lemon chefs preparing food"
              className="chicago-img"
            />
          </div>

          <div className="chicago-image chicago-image--secondary">
            <img
              src={restaurant}
              alt="Interior of the Little Lemon restaurant"
              className="chicago-img"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Chicago