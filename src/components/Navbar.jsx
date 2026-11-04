import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { m } from 'framer-motion';
import './Navbar.css';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Colecciones', href: '#colecciones' },
  { label: 'Sobre Mí', href: '#sobre-mi' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const prevMenuOpenRef = useRef(false);

  // Focus restoration to toggle button when menu closes (via Escape, link click, or toggle click)
  useEffect(() => {
    if (prevMenuOpenRef.current && !menuOpen) {
      toggleRef.current?.focus();
    }
    prevMenuOpenRef.current = menuOpen;
  }, [menuOpen]);

  // Mobile menu open lifecycle: focus trap, body scroll lock, inert background
  useEffect(() => {
    if (!menuOpen) return undefined;

    // Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Mark main content behind drawer as inert
    const contentEl = document.getElementById('contenido');
    const hadInert = contentEl?.hasAttribute('inert');
    if (contentEl && !hadInert) {
      contentEl.setAttribute('inert', '');
    }

    // Move focus to first mobile menu link
    const frame = requestAnimationFrame(() => {
      mobileMenuRef.current?.querySelector('a')?.focus();
    });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key === 'Tab') {
        const links = mobileMenuRef.current
          ? Array.from(mobileMenuRef.current.querySelectorAll('a'))
          : [];
        const focusables = [toggleRef.current, ...links].filter(Boolean);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === first || !focusables.includes(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !focusables.includes(document.activeElement)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    const onResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = originalOverflow;
      const currentContentEl = document.getElementById('contenido') || contentEl;
      if (currentContentEl && !hadInert) {
        currentContentEl.removeAttribute('inert');
      }
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);

    if (location.pathname === '/') {
      // On the homepage: smooth scroll to the section
      const el = document.querySelector(href);
      if (el) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      }
      return;
    }

    // From another page: navigate with the hash and let ScrollManager place the
    // view once the homepage is mounted (no timeout guesswork).
    navigate('/' + href);
  };

  const handleBrandClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="/" className="navbar__brand" onClick={handleBrandClick}>
          <img src="/logo-icon.png" alt="Perle Noire" className="navbar__logo" />
          <span className="navbar__name">Perle Noire</span>
        </a>

        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar__link"
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ThemeToggle />
          <button
            ref={toggleRef}
            className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="navbar-mobile-menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <div
          id="navbar-mobile-menu"
          ref={mobileMenuRef}
          aria-hidden={!menuOpen}
          className={`navbar__mobile-menu ${menuOpen ? 'navbar__mobile-menu--open' : ''}`}
        >
          {navLinks.map((link, i) => (
            <m.a
              key={link.href}
              href={link.href}
              className="navbar__mobile-link"
              onClick={(e) => handleLinkClick(e, link.href)}
              initial={{ opacity: 0, y: 20 }}
              animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              {link.label}
            </m.a>
          ))}
        </div>
      </div>
    </nav>
  );
}
