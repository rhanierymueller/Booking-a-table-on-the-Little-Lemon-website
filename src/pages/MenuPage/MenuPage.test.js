import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import MenuPage from './MenuPage.js'

function renderMenuPage() {
  return render(
    <MemoryRouter>
      <MenuPage />
    </MemoryRouter>
  )
}

describe('MenuPage', () => {
  test('renders the menu page heading', () => {
    renderMenuPage()
    expect(screen.getByRole('heading', { name: /our menu/i })).toBeInTheDocument()
  })

  test('renders category filter buttons', () => {
    renderMenuPage()
    expect(screen.getByRole('button', { name: /all/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /starters/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /mains/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /desserts/i })).toBeInTheDocument()
  })

  test('renders all 6 menu items by default', () => {
    renderMenuPage()
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(6)
  })

  test('filters items when starters category is selected', () => {
    renderMenuPage()
    const startersBtn = screen.getByRole('button', { name: /starters/i })
    fireEvent.click(startersBtn)
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(2)
  })

  test('filters items when desserts category is selected', () => {
    renderMenuPage()
    const dessertsBtn = screen.getByRole('button', { name: /desserts/i })
    fireEvent.click(dessertsBtn)
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(2)
  })
})
