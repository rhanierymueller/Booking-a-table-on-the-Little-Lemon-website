import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AboutPage from './AboutPage.js'

function renderAboutPage() {
  return render(
    <MemoryRouter>
      <AboutPage />
    </MemoryRouter>
  )
}

describe('AboutPage', () => {
  test('renders the about page heading', () => {
    renderAboutPage()
    expect(screen.getByRole('heading', { name: /about little lemon/i })).toBeInTheDocument()
  })

  test('renders the values section', () => {
    renderAboutPage()
    expect(screen.getByText(/our values/i)).toBeInTheDocument()
  })

  test('renders the three value cards', () => {
    renderAboutPage()
    expect(screen.getByText('Fresh Ingredients')).toBeInTheDocument()
    expect(screen.getByText('Family Spirit')).toBeInTheDocument()
    expect(screen.getByText('Culinary Excellence')).toBeInTheDocument()
  })
})
