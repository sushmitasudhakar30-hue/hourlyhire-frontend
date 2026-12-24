import { Link } from 'react-router-dom';
import { ArrowRight, Compass, HelpCircle, Home, Search } from 'lucide-react';
import Button from '../components/Button.jsx';
import { categories } from '../data/services.js';
import { getCategoryIcon } from '../utils/categoryIcons.js';

const suggestions = [
  { label: 'Browse all services', to: '/services', icon: Search, text: 'Explore 14 services with clear hourly rates.' },
  { label: 'See how it works', to: '/how-it-works', icon: Compass, text: 'Three simple steps from request to booked.' },
  { label: 'Visit the help centre', to: '/faq', icon: HelpCircle, text: 'Answers to the questions we hear most.' },
];

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="not-found__bg" aria-hidden="true">
        <span className="hero__grid" />
        <span className="hero__orb hero__orb--one" />
        <span className="hero__orb hero__orb--two" />
      </div>

      <div className="container not-found__inner">
        <span className="not-found__code" aria-hidden="true">
          4<span>0</span>4
        </span>
        <span className="eyebrow eyebrow--light">Page not found</span>
        <h1 id="not-found-title">
          Looks like this page <em>took the day off.</em>
        </h1>
        <p className="not-found__desc">
          The link may be broken or the page may have moved. Let’s get you back to finding the right help —
          your to-do list is still waiting.
        </p>

        <div className="not-found__actions">
          <Button to="/" icon={Home} iconPosition="start" className="btn--lg">
            Back to homepage
          </Button>
          <Button to="/services" variant="outline-light" icon={ArrowRight} className="btn--lg">
            Browse services
          </Button>
        </div>

        <div className="not-found__suggestions">
          {suggestions.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.to} to={item.to} className="not-found__card">
                <span className="not-found__card-icon" aria-hidden="true">
                  <Icon size={19} strokeWidth={1.9} />
                </span>
                <span>
                  <strong>{item.label}</strong>
                  <small>{item.text}</small>
                </span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            );
          })}
        </div>

        <div className="not-found__cats">
          <span>Or jump straight to a category:</span>
          <div>
            {categories.map((category) => {
              const Icon = getCategoryIcon(category.icon);
              return (
                <Link key={category.slug} to={`/services?category=${category.slug}`} className="chip chip--light">
                  <Icon size={14} aria-hidden="true" /> {category.name}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
