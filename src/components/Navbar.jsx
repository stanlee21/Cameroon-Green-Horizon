import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen(!menuOpen)

  const closeMenu = () => setMenuOpen(false)

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About us' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/services', label: 'Services' },
  ]

  return (
    <nav className="navbar">
      {menuOpen && (
        <div
          className="nav-overlay"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
      <div className="nav-container">
        <div className="nav-logo">
          <a href="/" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={closeMenu}>
            <span className="logo-icon">🌿</span>
            <span className="logo-text">CGH</span>
          </a>
        </div>

        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault()
                  navigate(link.href)
                  closeMenu()
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="nav-menu-contact">
            <button className="contact-btn" onClick={() => { navigate('/contact'); closeMenu(); }}>
              Contact Us
            </button>
          </li>
        </ul>

        <button className="contact-btn nav-desktop-btn" onClick={() => navigate('/contact')}>
          Contact Us
        </button>
      </div>
    </nav>
  )
}

export default Navbar
