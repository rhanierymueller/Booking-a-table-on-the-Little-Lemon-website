import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import OrderPage from './OrderPage.js'

function renderOrderPage() {
  return render(
    <MemoryRouter>
      <OrderPage />
    </MemoryRouter>
  )
}

describe('OrderPage', () => {
  test('renders the order page heading', () => {
    renderOrderPage()
    expect(screen.getByRole('heading', { name: /order online/i })).toBeInTheDocument()
  })

  test('renders the delivery information section', () => {
    renderOrderPage()
    expect(screen.getByText(/delivery information/i)).toBeInTheDocument()
  })

  test('renders the address input', () => {
    renderOrderPage()
    expect(screen.getByRole('textbox', { name: /delivery address/i })).toBeInTheDocument()
  })

  test('renders the place order button', () => {
    renderOrderPage()
    expect(screen.getByRole('button', { name: /place order/i })).toBeInTheDocument()
  })

  test('shows success message after order submission', () => {
    renderOrderPage()
    const addressInput = screen.getByRole('textbox', { name: /delivery address/i })
    fireEvent.change(addressInput, { target: { value: '123 Main St' } })
    const submitBtn = screen.getByRole('button', { name: /place order/i })
    fireEvent.click(submitBtn)
    expect(screen.getByText(/order placed/i)).toBeInTheDocument()
  })
})
