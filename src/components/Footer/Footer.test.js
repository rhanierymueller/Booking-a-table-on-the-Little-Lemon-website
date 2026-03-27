import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Footer from './Footer.js'

function renderFooter() {
  return render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>
  )
}

describe('Footer', () => {
  test('renders the footer element', () => {
    renderFooter()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  test('renders the restaurant brand name', () => {
    renderFooter()
    expect(screen.getByText('Little Lemon')).toBeInTheDocument()
  })

  test('renders navigation section', () => {
    renderFooter()
    expect(screen.getByRole('navigation', { name: /footer navigation/i })).toBeInTheDocument()
  })

  test('renders contact information', () => {
    renderFooter()
    expect(screen.getByText(/Michigan Ave/i)).toBeInTheDocument()
  })

  test('renders social media links', () => {
    renderFooter()
    expect(screen.getByRole('link', { name: /facebook/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /instagram/i })).toBeInTheDocument()
  })
})
