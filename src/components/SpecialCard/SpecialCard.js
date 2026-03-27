import { IconBike } from '@tabler/icons-react'
import './SpecialCard.css'

function SpecialCard({ special }) {
  const { name, price, description, image } = special

  return (
    <article className="special-card">
      <div className="special-card-image">
        <img
          src={image}
          alt={name}
          className="special-card-img"
        />
      </div>

      <div className="special-card-body">
        <div className="special-card-header">
          <h3 className="special-card-name">{name}</h3>
          <span className="special-card-price">{price}</span>
        </div>

        <p className="special-card-description">{description}</p>

        <button className="special-card-button" aria-label={`Order ${name} delivery`}>
          <span>Order a delivery</span>
          <span aria-hidden="true" className="special-card-button-icon">
            <IconBike size={18} stroke={1.8} />
          </span>
        </button>
      </div>
    </article>
  )
}

export default SpecialCard