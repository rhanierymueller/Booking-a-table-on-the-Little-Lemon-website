import { Link } from 'react-router-dom'
import {
  IconMapPin,
  IconPhone,
  IconMail,
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandX,
  IconLemon,
} from '@tabler/icons-react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <div className="footer-logo-icon" aria-hidden="true">
              <IconLemon size={28} stroke={1.8} />
            </div>
            <div>
              <p className="footer-logo-name">Little Lemon</p>
              <p className="footer-logo-tagline">Chicago</p>
            </div>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <h3 className="footer-nav-title">Doormat Navigation</h3>
          <ul>
            <li><Link to="/" className="footer-link">Home</Link></li>
            <li><Link to="/about" className="footer-link">About</Link></li>
            <li><Link to="/menu" className="footer-link">Menu</Link></li>
            <li><Link to="/reservations" className="footer-link">Reservations</Link></li>
            <li><Link to="/order-online" className="footer-link">Order Online</Link></li>
            <li><Link to="/login" className="footer-link">Login</Link></li>
          </ul>
        </nav>

        <address className="footer-contact">
          <h3 className="footer-nav-title">Contact</h3>
          <ul>
            <li className="footer-contact-item">
              <span aria-hidden="true" className="footer-contact-icon">
                <IconMapPin size={18} stroke={1.8} />
              </span>
              <span>123 W Michigan Ave, Chicago, IL 60601</span>
            </li>
            <li className="footer-contact-item">
              <span aria-hidden="true" className="footer-contact-icon">
                <IconPhone size={18} stroke={1.8} />
              </span>
              <a href="tel:+13125551234" className="footer-link">(312) 555-1234</a>
            </li>
            <li className="footer-contact-item">
              <span aria-hidden="true" className="footer-contact-icon">
                <IconMail size={18} stroke={1.8} />
              </span>
              <a href="mailto:hello@littlelemon.com" className="footer-link">hello@littlelemon.com</a>
            </li>
          </ul>
        </address>

        <div className="footer-social">
          <h3 className="footer-nav-title">Social Media Links</h3>
          <ul>
            <li>
              <a
                href="https://facebook.com"
                className="footer-link footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit us on Facebook"
              >
                <IconBrandFacebook size={18} stroke={1.8} />
                <span>Facebook</span>
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com"
                className="footer-link footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit us on Instagram"
              >
                <IconBrandInstagram size={18} stroke={1.8} />
                <span>Instagram</span>
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com"
                className="footer-link footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit us on Twitter"
              >
                <IconBrandX size={18} stroke={1.8} />
                <span>Twitter</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer