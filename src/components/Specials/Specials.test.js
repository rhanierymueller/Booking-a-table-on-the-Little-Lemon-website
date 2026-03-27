import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Specials from './Specials.js'

function renderSpecials() {
  return render(
    <MemoryRouter>
      <Specials />
    </MemoryRouter>
  )
}

describe('Specials', () => {
  test('renders the specials section heading', () => {
    renderSpecials()
    expect(screen.getByText(/this week's specials/i)).toBeInTheDocument()
  })

  test('renders the Online Menu button', () => {
    renderSpecials()
    expect(screen.getByRole('link', { name: /online menu/i })).toBeInTheDocument()
  })

  test('renders all three special dishes', () => {
    renderSpecials()
    expect(screen.getByText('Greek salad')).toBeInTheDocument()
    expect(screen.getByText('Bruschetta')).toBeInTheDocument()
    expect(screen.getByText('Lemon Dessert')).toBeInTheDocument()
  })

  test('renders three SpecialCard items', () => {
    renderSpecials()
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(3)
  })
})
