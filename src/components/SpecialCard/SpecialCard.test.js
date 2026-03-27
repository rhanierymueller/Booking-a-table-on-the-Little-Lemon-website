import { render, screen } from '@testing-library/react'
import SpecialCard from './SpecialCard.js'

const mockSpecial = {
  id: 1,
  name: 'Greek salad',
  price: '$12.99',
  description: 'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese.',
  image: 'greek-salad.jpg',
  category: 'starters',
}

describe('SpecialCard', () => {
  test('renders the dish name', () => {
    render(<SpecialCard special={mockSpecial} />)
    expect(screen.getByText('Greek salad')).toBeInTheDocument()
  })

  test('renders the dish price', () => {
    render(<SpecialCard special={mockSpecial} />)
    expect(screen.getByText('$12.99')).toBeInTheDocument()
  })

  test('renders the dish description', () => {
    render(<SpecialCard special={mockSpecial} />)
    expect(screen.getByText(/famous greek salad/i)).toBeInTheDocument()
  })

  test('renders the order delivery button', () => {
    render(<SpecialCard special={mockSpecial} />)
    expect(screen.getByRole('button', { name: /order greek salad delivery/i })).toBeInTheDocument()
  })
})
