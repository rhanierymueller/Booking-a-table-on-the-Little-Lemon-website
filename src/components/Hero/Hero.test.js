import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Hero from './Hero.js'

function renderHero() {
  return render(
    <MemoryRouter>
      <Hero />
    </MemoryRouter>
  )
}

describe('Hero', () => {
  test('renders the restaurant name', () => {
    renderHero()
    expect(screen.getByRole('heading', { name: /little lemon/i })).toBeInTheDocument()
  })

  test('renders Chicago subtitle', () => {
    renderHero()
    expect(screen.getByText('Chicago')).toBeInTheDocument()
  })

  test('renders the Reserve a Table CTA button', () => {
    renderHero()
    const cta = screen.getByRole('link', { name: /reserve a table/i })
    expect(cta).toBeInTheDocument()
    expect(cta).toHaveAttribute('href', '/reservations')
  })

  test('renders the restaurant description', () => {
    renderHero()
    expect(screen.getByText(/family owned Mediterranean restaurant/i)).toBeInTheDocument()
  })
})
