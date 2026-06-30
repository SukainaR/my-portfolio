import { useState } from 'react'
import logo from '../assets/Sukaina_Rizwan_Logo.svg'

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navItems = ['Work', 'About', 'Contact']

  return (
    <nav>
      <div className="nav-logo">
        <img src={logo} alt="Sukaina Rizwan Logo" className="logo-img" />
      </div>

      <button
        type="button"
        className="nav-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
      </button>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}