import { useState } from 'react'
import SpecialCard from '../../components/SpecialCard/SpecialCard.js'
import './MenuPage.css'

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

const categories = ['all', 'starters', 'mains', 'desserts']

function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredItems = activeCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory)

  return (
    <>
      <section className="menu-hero" aria-label="Menu page hero">
        <div className="menu-hero-container">
          <h1 className="menu-hero-title">Our Menu</h1>
          <p className="menu-hero-text">
            Explore our Mediterranean-inspired dishes crafted with fresh, local ingredients.
          </p>
        </div>
      </section>
      <section className="menu-content" aria-labelledby="menu-heading">
        <div className="menu-container">
          <h2 id="menu-heading" className="sr-only">Menu Items</h2>
          <nav className="menu-filter" aria-label="Menu category filter">
            <ul className="menu-filter-list">
              {categories.map(cat => (
                <li key={cat}>
                  <button
                    className={`menu-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={activeCategory === cat}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="menu-grid" role="list">
            {filteredItems.map(item => (
              <li key={item.id}>
                <SpecialCard special={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default MenuPage
