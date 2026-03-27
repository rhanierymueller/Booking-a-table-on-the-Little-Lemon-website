import './SpecialCard.css'

function SpecialCard({ special }) {
  const { name, price, description, category } = special

  return (
    <article className="special-card">
      <div className="special-card-image" aria-hidden="true">
        <div className="special-card-image-placeholder">
          <span className="special-card-category-icon">
            {category === 'desserts' ? '🍮' : '🥗'}
          </span>
        </div>
      </div>
      <div className="special-card-body">
        <div className="special-card-header">
          <h3 className="special-card-name">{name}</h3>
          <span className="special-card-price">{price}</span>
        </div>
        <p className="special-card-description">{description}</p>
        <button className="special-card-button" aria-label={`Order ${name} delivery`}>
          Order a delivery
          <span aria-hidden="true"> 🛵</span>
        </button>
      </div>
    </article>
  )
}

export default SpecialCard
