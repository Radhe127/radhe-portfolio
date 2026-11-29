import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { config } from '../config';
import './Navbar.css';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-container glass-card">
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-mark" aria-hidden="true">RV</span>
          <span className="logo-text">{config.developer.name}</span>
        </a>

        <ul className="navbar-links">
          {navLinks.map((link) => (
            <li key={link.name}><a href={link.href}>{link.name}</a></li>
          ))}
        </ul>

        <a href={`mailto:${config.contact.email}`} className="navbar-cta">Let&apos;s Talk</a>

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

      <div id="mobile-nav" className="mobile-menu glass-card" hidden={!isMobileMenuOpen}>
        <ul className="mobile-nav-links">
          {navLinks.map((link) => (
            <li key={link.name}><a href={link.href} onClick={closeMenu}>{link.name}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
