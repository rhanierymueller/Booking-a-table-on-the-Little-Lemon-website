import { useState } from 'react'
import SpecialCard from '../../components/SpecialCard/SpecialCard.js'
import './MenuPage.css'
import { menuItems } from '../../data.js'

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
