'use client';

import { useState } from 'react';
import { navLinks } from '@/data/navigation';

/**
 * Fixed top navigation bar with scroll-shrink effect,
 * desktop nav links, and mobile burger menu.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header id="header" role="banner">
        <div className="wrap nav">
          {/* Logo */}
          <a href="#home" className="logo">
            One5<span className="dot" />
            <b>ive7even</b>
          </a>

          {/* Desktop nav */}
          <nav className="navlinks" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={link.isCta ? 'nav-cta' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Burger button */}
          <button
            className="burger"
            id="burger"
            aria-label="Open menu"
            aria-controls="mobileMenu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={`mobile-menu${menuOpen ? ' open' : ''}`}
        id="mobileMenu"
        aria-label="Mobile navigation"
      >
        <button
          className="close"
          aria-label="Close menu"
          onClick={closeMenu}
        >
          &times;
        </button>

        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
