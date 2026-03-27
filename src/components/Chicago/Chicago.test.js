import { render, screen } from '@testing-library/react'
import Chicago from './Chicago.js'

describe('Chicago', () => {
  test('renders the restaurant name heading', () => {
    render(<Chicago />)
    expect(screen.getByRole('heading', { name: /little lemon/i })).toBeInTheDocument()
  })

  test('renders Chicago subtitle', () => {
    render(<Chicago />)
    expect(screen.getByText('Chicago')).toBeInTheDocument()
  })

  test('renders backstory text about the restaurant', () => {
    render(<Chicago />)
    const matches = screen.getAllByText(/Adrian and Mario/i)
    expect(matches.length).toBeGreaterThan(0)
  })

  test('renders the section element', () => {
    render(<Chicago />)
    const section = document.querySelector('section.chicago')
    expect(section).toBeTruthy()
  })
})
