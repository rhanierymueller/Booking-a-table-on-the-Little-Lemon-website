import { Link } from 'react-router-dom'
import SpecialCard from '../SpecialCard/SpecialCard.js'
import './Specials.css'
import { specialsData } from '../../data.js'

function Specials() {
  return (
    <section className="specials" aria-labelledby="specials-heading">
      <div className="specials-container">
        <div className="specials-header">
          <h2 id="specials-heading" className="specials-title">This week's specials!</h2>
          <Link to="/menu" className="specials-menu-btn">Online Menu</Link>
        </div>
        <ul className="specials-grid" role="list">
          {specialsData.map(special => (
            <li key={special.id}>
              <SpecialCard special={special} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Specials
