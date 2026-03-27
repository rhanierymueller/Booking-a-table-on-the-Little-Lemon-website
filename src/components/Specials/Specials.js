import { Link } from 'react-router-dom'
import SpecialCard from '../SpecialCard/SpecialCard.js'
import './Specials.css'

const specialsData = [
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
    name: 'Lemon Dessert',
    price: '$5.00',
    description: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
    image: 'lemon-dessert.jpg',
    category: 'desserts',
  },
]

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
