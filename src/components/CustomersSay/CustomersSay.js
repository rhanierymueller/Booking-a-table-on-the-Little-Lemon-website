import './CustomersSay.css'

const testimonials = [
  {
    id: 1,
    name: 'Maria G.',
    rating: 5,
    review: 'Absolutely wonderful experience! The Greek salad was fresh and delicious. The service was impeccable and the atmosphere is warm and inviting.',
    avatar: 'M',
  },
  {
    id: 2,
    name: 'James T.',
    rating: 5,
    review: 'Best Mediterranean food in Chicago. The lemon dessert is a must-try. Highly recommend this restaurant to anyone visiting the area.',
    avatar: 'J',
  },
  {
    id: 3,
    name: 'Sofia P.',
    rating: 4,
    review: 'Great food and friendly staff. The bruschetta was amazing. Will definitely come back again. A gem in the heart of the city!',
    avatar: 'S',
  },
  {
    id: 4,
    name: 'David L.',
    rating: 5,
    review: 'A truly memorable dining experience. The portions are generous and the flavors are authentic. Little Lemon never disappoints.',
    avatar: 'D',
  },
]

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
