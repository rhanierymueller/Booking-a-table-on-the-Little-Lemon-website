import './CustomersSay.css'

import { testimonials } from '../../data.js'

function StarRating({ rating }) {
  return (
    <div className="star-rating" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < rating ? 'star filled' : 'star'} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  )
}

function CustomersSay() {
  return (
    <section className="customers-say" aria-labelledby="testimonials-heading">
      <div className="customers-say-container">
        <h2 id="testimonials-heading" className="customers-say-title">What our customers say!</h2>
        <ul className="testimonials-grid" role="list">
          {testimonials.map(testimonial => (
            <li key={testimonial.id}>
              <article className="testimonial-card">
                <StarRating rating={testimonial.rating} />
                <div className="testimonial-author">
                  <div className="testimonial-avatar" aria-hidden="true">
                    {testimonial.avatar}
                  </div>
                  <span className="testimonial-name">{testimonial.name}</span>
                </div>
                <blockquote className="testimonial-text">
                  "{testimonial.review}"
                </blockquote>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default CustomersSay
