import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { BookingProvider } from './context/BookingContext.js'
import Nav from './components/Nav/Nav.js'
import Footer from './components/Footer/Footer.js'
import HomePage from './pages/HomePage/HomePage.js'
import AboutPage from './pages/AboutPage/AboutPage.js'
import MenuPage from './pages/MenuPage/MenuPage.js'
import BookingPage from './pages/BookingPage/BookingPage.js'
import OrderPage from './pages/OrderPage/OrderPage.js'
import ConfirmationPage from './pages/ConfirmationPage/ConfirmationPage.js'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <BookingProvider>
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/reservations" element={<BookingPage />} />
            <Route path="/order-online" element={<OrderPage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
          </Routes>
        </main>
        <Footer />
      </BookingProvider>
    </BrowserRouter>
  )
}

export default App
