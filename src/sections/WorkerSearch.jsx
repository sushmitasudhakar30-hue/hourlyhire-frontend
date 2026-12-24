import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Clock3, Search, ShieldCheck, Sparkles } from 'lucide-react';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import { quickSearches } from '../data/content.js';

export default function WorkerSearch() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const goToResults = (term) => {
    const cleaned = term.trim();
    navigate(cleaned ? `/services?q=${encodeURIComponent(cleaned)}` : '/services');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    goToResults(query);
  };

  return (
    <section className="worker-search" id="find-workers" aria-labelledby="worker-search-title">
      <div className="container">
        <Reveal className="worker-search__card">
          <div className="worker-search__head">
            <span className="eyebrow eyebrow--center">Start here</span>
            <h2 id="worker-search-title">What do you need a hand with?</h2>
            <p>
              Search 14 services across 8 categories, or describe the task in your own words. We will point
              you to the right local pros.
            </p>
          </div>

          <form className="worker-search__form" role="search" onSubmit={handleSubmit}>
            <Search className="worker-search__form-icon" size={21} aria-hidden="true" />
            <label htmlFor="worker-search-input" className="sr-only">
              Search for a service or task
            </label>
            <input
              id="worker-search-input"
              type="search"
              name="q"
              placeholder="Try “deep clean”, “electrician” or “dog walker”"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <Button type="submit" icon={ArrowRight} className="worker-search__submit">
              Find workers
            </Button>
          </form>

          <div className="worker-search__chips">
            <span className="worker-search__chips-label">
              <Sparkles size={14} aria-hidden="true" /> Popular right now
            </span>
            <div className="worker-search__chip-list">
              {quickSearches.map((term) => (
                <button key={term} type="button" className="chip" onClick={() => goToResults(term)}>
                  {term}
                </button>
              ))}
            </div>
          </div>

          <ul className="worker-search__meta">
            <li>
              <ShieldCheck size={15} aria-hidden="true" /> Every pro is ID verified
            </li>
            <li>
              <Clock3 size={15} aria-hidden="true" /> Typical first reply in 15 minutes
            </li>
            <li>
              <Sparkles size={15} aria-hidden="true" /> Free to search, no account needed
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
