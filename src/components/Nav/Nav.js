import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Nav.css'

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function toggleMenu() {
    setIsMenuOpen(prev => !prev)
  }

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="nav-header">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu} aria-label="Little Lemon Home">
          <div className="nav-logo-icon">
            <span className="nav-logo-lemon">🍋</span>
          </div>
          <div className="nav-logo-text">
            <span className="nav-logo-name">Little Lemon</span>
            <span className="nav-logo-tagline">Chicago</span>
          </div>
        </Link>

        <button
          className="nav-hamburger"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <span className={`nav-hamburger-bar ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`nav-hamburger-bar ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`nav-hamburger-bar ${isMenuOpen ? 'open' : ''}`}></span>
        </button>

        <nav className={`nav-links ${isMenuOpen ? 'nav-links--open' : ''}`} aria-label="Main navigation">
          <ul>
            <li>
              <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/menu" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
                Menu
              </NavLink>
            </li>
            <li>
              <NavLink to="/reservations" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
                Reservations
              </NavLink>
            </li>
            <li>
              <NavLink to="/order-online" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
                Order Online
              </NavLink>
            </li>
            <li>
              <NavLink to="/login" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
                Login
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Nav
