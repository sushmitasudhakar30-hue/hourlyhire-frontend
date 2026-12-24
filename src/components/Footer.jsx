import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin } from 'lucide-react';
import Logo from './Logo.jsx';

const exploreLinks = [
  { label: 'Browse services', to: '/services' },
  { label: 'How it works', to: '/how-it-works' },
  { label: 'About HourlyHire', to: '/about' },
  { label: 'FAQs', to: '/faq' },
  { label: 'Contact us', to: '/contact' },
];

const popularServices = [
  { label: 'Home Reset Deep Clean', to: '/services/home-reset-deep-clean' },
  { label: 'Electrical Repairs & Installs', to: '/services/electrical-repairs-installs' },
  { label: 'Local Moving Help', to: '/services/local-moving-help' },
  { label: 'Garden Rescue & Upkeep', to: '/services/garden-rescue-upkeep' },
  { label: 'Private Event Staff', to: '/services/private-event-staff' },
];

const supportLinks = [
  { label: 'Help centre', to: '/faq' },
  { label: 'Contact support', to: '/contact' },
  { label: 'Become a pro', to: '/contact?topic=worker' },
  { label: 'Partner with us', to: '/contact?topic=partnership' },
  { label: 'Terms & Conditions', to: '/terms' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo light />
            <p className="footer__tagline">
              The friendly way to find trusted local workers — by the hour, on your schedule.
            </p>
          </div>

          <div className="footer__col">
            <h3>Explore</h3>
            <ul>
              {exploreLinks.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3>Popular services</h3>
            <ul>
              {popularServices.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3>Company &amp; support</h3>
            <ul>
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__copy">
            <p>© {new Date().getFullYear()} HourlyHire, Inc. All rights reserved.</p>
            <p className="footer__credit">Public Website &amp; Service Browsing · Built by Kumarswamy</p>
          </div>
          <div className="footer__legal">
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/terms#privacy">Privacy</Link>
            <Link to="/faq">Help</Link>
          </div>
          <div className="footer__socials">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer noopener" aria-label="HourlyHire on Instagram">
              <Instagram size={17} aria-hidden="true" />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer noopener" aria-label="HourlyHire on Facebook">
              <Facebook size={17} aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer noopener" aria-label="HourlyHire on LinkedIn">
              <Linkedin size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
