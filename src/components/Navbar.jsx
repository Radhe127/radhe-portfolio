import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { config } from '../config';
import './Navbar.css';

const navLinks = [
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-container section-container">
        <a href="#home" className="navbar-logo display-accent" onClick={closeMenu}>
          Radheshyam<span>.</span>
        </a>

        <ul className="navbar-links">
          {navLinks.map(({ name, href }) => (
            <li key={href}><a href={href}>{name}</a></li>
          ))}
        </ul>

        <a href={`mailto:${config.contact.email}`} className="btn btn-outline navbar-cta">Get in touch</a>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen((value) => !value)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-controls="mobile-nav"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </div>

      <ul id="mobile-nav" className="mobile-menu" hidden={!isMobileMenuOpen}>
        {navLinks.map(({ name, href }) => (
          <li key={href}><a href={href} onClick={closeMenu}>{name}</a></li>
        ))}
      </ul>
    </nav>
  );
}
