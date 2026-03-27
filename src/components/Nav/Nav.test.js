import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Nav from './Nav.js'

function renderNav() {
  return render(
    <MemoryRouter>
      <Nav />
    </MemoryRouter>
  )
}

describe('Nav', () => {
  test('renders the logo with Little Lemon text', () => {
    renderNav()
    expect(screen.getByText('Little Lemon')).toBeInTheDocument()
  })

  test('renders navigation links', () => {
    renderNav()
    expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /menu/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /reservations/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /order online/i })).toBeInTheDocument()
  })

  test('renders hamburger button for mobile', () => {
    renderNav()
    expect(screen.getByRole('button', { name: /toggle navigation menu/i })).toBeInTheDocument()
  })

  test('toggles mobile menu on hamburger click', () => {
    renderNav()
    const hamburger = screen.getByRole('button', { name: /toggle navigation menu/i })
    const navLinks = document.querySelector('.nav-links')

    expect(navLinks.classList.contains('nav-links--open')).toBe(false)
    fireEvent.click(hamburger)
    expect(navLinks.classList.contains('nav-links--open')).toBe(true)
    fireEvent.click(hamburger)
    expect(navLinks.classList.contains('nav-links--open')).toBe(false)
  })
})
