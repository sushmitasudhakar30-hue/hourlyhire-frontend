import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Sparkles,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import Logo from './Logo.jsx';
import Button from './Button.jsx';
import { categories } from '../data/services.js';
import { getCategoryIcon } from '../utils/categoryIcons.js';
import { formatINR } from '../utils/locale.js';

const navItems = [
  { label: 'Home', to: '/', end: true },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Add a shadow + tighter feel once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  // Lock page scrolling while the mobile menu is open.
  useEffect(() => {
    document.body.classList.toggle('menu-locked', mobileOpen);
    return () => document.body.classList.remove('menu-locked');
  }, [mobileOpen]);

  // Escape closes the menu; resizing up to desktop also closes it.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const navClass = ({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`;
  const mobileNavClass = ({ isActive }) => `mobile-nav__link${isActive ? ' is-active' : ''}`;

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${mobileOpen ? ' is-open' : ''}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <p className="topbar__item topbar__item--left">
            <MapPin size={14} aria-hidden="true" />
            Trusted hourly help in 38 cities
          </p>
          <p className="topbar__item topbar__promo">
            <Sparkles size={14} aria-hidden="true" />
            <span>
              Get <strong>₹500 off</strong> your first booking with code <strong>HIRE500</strong>
            </span>
          </p>
          <a className="topbar__item topbar__item--right" href="tel:+919876543210">
            <Phone size={13} aria-hidden="true" />
            +91 98765 43210
          </a>
        </div>
      </div>

      <div className="container header__inner">
        <Logo onClick={() => setMobileOpen(false)} />

        <nav className="primary-nav" aria-label="Primary navigation">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>

          <div className="nav-dropdown">
            <NavLink to="/services" className={navClass}>
              Services
              <ChevronDown size={14} strokeWidth={2.4} aria-hidden="true" />
            </NavLink>
            <div className="nav-dropdown__panel">
              <div className="nav-dropdown__head">
                <span className="eyebrow eyebrow--plain">Browse by category</span>
                <Link to="/services" className="nav-dropdown__all">
                  View all services <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <div className="nav-dropdown__grid">
                {categories.map((category) => {
                  const Icon = getCategoryIcon(category.icon);
                  return (
                    <Link
                      key={category.slug}
                      to={`/services?category=${category.slug}`}
                      className="nav-dropdown__item"
                    >
                      <span className="nav-dropdown__icon">
                        <Icon size={16} strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span>
                        <strong>{category.name}</strong>
                        <small>From {formatINR(category.startingAt)}/hr</small>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {navItems.slice(1).map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header__actions">
          <Button to="/signin" size="sm" icon={ArrowUpRight} className="header__cta">
            Sign in
          </Button>
          <button
            type="button"
            className="menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu${mobileOpen ? ' is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <NavLink to="/" end className={mobileNavClass} onClick={() => setMobileOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/services" className={mobileNavClass} onClick={() => setMobileOpen(false)}>
            Browse Services
          </NavLink>
          <NavLink to="/how-it-works" className={mobileNavClass} onClick={() => setMobileOpen(false)}>
            How It Works
          </NavLink>
          <NavLink to="/about" className={mobileNavClass} onClick={() => setMobileOpen(false)}>
            About Us
          </NavLink>
          <NavLink to="/faq" className={mobileNavClass} onClick={() => setMobileOpen(false)}>
            FAQ
          </NavLink>
          <NavLink to="/contact" className={mobileNavClass} onClick={() => setMobileOpen(false)}>
            Contact Us
          </NavLink>
        </nav>

        <div className="mobile-menu__section">
          <span className="eyebrow eyebrow--plain">Popular categories</span>
          <div className="mobile-menu__chips">
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.slug}
                to={`/services?category=${category.slug}`}
                className="chip chip--light"
                onClick={() => setMobileOpen(false)}
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mobile-menu__actions">
          <Button to="/signin" icon={ArrowUpRight} onClick={() => setMobileOpen(false)}>
            Sign in
          </Button>
        </div>

        <div className="mobile-menu__contact">
          <a href="mailto:hello@hourlyhire.com">
            <Mail size={15} aria-hidden="true" /> hello@hourlyhire.com
          </a>
          <a href="tel:+919876543210">
            <Phone size={15} aria-hidden="true" /> +91 98765 43210
          </a>
        </div>
      </div>

      {mobileOpen && (
        <button
          type="button"
          className="mobile-backdrop"
          aria-label="Close navigation menu"
          tabIndex={-1}
          onClick={() => setMobileOpen(false)}
        />
      )}
    </header>
  );
}
