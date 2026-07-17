import { useState, useEffect, useCallback, useRef } from 'react';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    document.body.classList.remove('menu-open');
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add('menu-open');
      } else {
        document.body.classList.remove('menu-open');
      }
      return next;
    });
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        closeMenu();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, closeMenu]);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuOpen && navRef.current && !navRef.current.contains(e.target)) {
        closeMenu();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen, closeMenu]);

  return (
    <nav
      ref={navRef}
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="navbar-glow navbar-glow-1" aria-hidden="true" />
      <div className="navbar-glow navbar-glow-2" aria-hidden="true" />

      <div className="container navbar-inner">
        <a href="#" className="navbar-logo" aria-label="StatusQuo - Home">
          <span className="logo-dot" aria-hidden="true" />
          <span className="logo-text">
            {"StatusQuo".split("").map((char, index) => (
              <span key={index} className="logo-letter" style={{ '--index': index }}>
                {char}
              </span>
            ))}
          </span>
        </a>

        <div className="navbar-right">
          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <ul
          id="nav-menu"
          className={`navbar-links ${menuOpen ? 'open' : ''}`}
          role="menubar"
        >
          <li role="none"><a href="#home" role="menuitem" onClick={closeMenu}><span data-hover="Home">Home</span></a></li>
          <li role="none"><a href="#about" role="menuitem" onClick={closeMenu}><span data-hover="About">About</span></a></li>
          <li role="none"><a href="#services" role="menuitem" onClick={closeMenu}><span data-hover="Services">Services</span></a></li>
          <li role="none"><a href="#testimonials" role="menuitem" onClick={closeMenu}><span data-hover="Testimonials">Testimonials</span></a></li>
          <li role="none"><a href="#contact" role="menuitem" className="nav-cta" onClick={closeMenu}><span data-hover="Contact Us">Contact Us</span></a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
