import { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-glow navbar-glow-1"></div>
      <div className="navbar-glow navbar-glow-2"></div>
      <div className="container navbar-inner">
        <a href="#" className="navbar-logo">
          <span className="logo-dot"></span>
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
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#home"><span data-hover="Home">Home</span></a></li>
          <li><a href="#about"><span data-hover="About">About</span></a></li>
          <li><a href="#services"><span data-hover="Services">Services</span></a></li>
          <li><a href="#testimonials"><span data-hover="Testimonials">Testimonials</span></a></li>
          <li><a href="#contact" className="nav-cta"><span data-hover="Contact Us">Contact Us</span></a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
