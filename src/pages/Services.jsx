import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, Search, SlidersHorizontal, X } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import { ServicesCatalogSkeleton, Skeleton } from '../components/Skeletons.jsx';
import useInitialLoading from '../hooks/useInitialLoading.js';
import { categories, getCategory, services } from '../data/services.js';
import { getCategoryIcon } from '../utils/categoryIcons.js';

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
  { value: 'reviews', label: 'Most reviewed' },
];

function matchesQuery(service, category, query) {
  if (!query) return true;
  const haystack = [
    service.title,
    service.tagline,
    service.description.join(' '),
    service.badge || '',
    service.goodFor.join(' '),
    service.includes.join(' '),
    category?.name || '',
    service.category,
  ]
    .join(' ')
    .toLowerCase();

  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word) || (word.length > 4 && haystack.includes(word.replace(/s$/, ''))));
}

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || 'all';
  const sortParam = searchParams.get('sort') || 'recommended';
  const focusSearch = searchParams.get('focus') === 'search';

  const activeCategory = getCategory(categoryParam) ? categoryParam : 'all';
  const validSort = SORT_OPTIONS.some((option) => option.value === sortParam) ? sortParam : 'recommended';

  const [input, setInput] = useState(queryParam);
  const [category, setCategory] = useState(activeCategory);
  const [sort, setSort] = useState(validSort);
  const inputRef = useRef(null);
  const loading = useInitialLoading(650, 'services-catalog');

  // Keep local controls in sync when the URL changes (header links, back button).
  useEffect(() => setInput(queryParam), [queryParam]);
  useEffect(() => setCategory(activeCategory), [activeCategory]);
  useEffect(() => setSort(validSort), [validSort]);

  useEffect(() => {
    if (focusSearch) inputRef.current?.focus();
  }, [focusSearch]);

  const updateParams = (next, { replace = false } = {}) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(next).forEach(([key, value]) => {
      if (!value || value === 'all' || (key === 'sort' && value === 'recommended')) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    params.delete('focus');
    setSearchParams(params, { replace });
  };

  const results = useMemo(() => {
    const list = services.filter((service) => {
      const serviceCategory = getCategory(service.category);
      if (category !== 'all' && service.category !== category) return false;
      return matchesQuery(service, serviceCategory, queryParam.trim());
    });

    const sorted = [...list];
    switch (sort) {
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'reviews':
        sorted.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        sorted.sort(
          (a, b) =>
            Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
            Number(Boolean(b.popular)) - Number(Boolean(a.popular)) ||
            b.rating - a.rating,
        );
    }
    return sorted;
  }, [category, queryParam, sort]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    updateParams({ q: input.trim() });
  };

  const handleCategory = (slug) => {
    setCategory(slug);
    updateParams({ category: slug });
  };

  const handleSort = (event) => {
    setSort(event.target.value);
    updateParams({ sort: event.target.value });
  };

  const clearFilters = () => {
    setInput('');
    setCategory('all');
    setSort('recommended');
    setSearchParams({}, { replace: true });
  };

  // Count services per category regardless of current search, so the pills stay informative.
  const categoryCounts = useMemo(() => {
    const counts = { all: services.length };
    categories.forEach((item) => {
      counts[item.slug] = services.filter((service) => service.category === item.slug).length;
    });
    return counts;
  }, []);

  const activeCategoryObj = activeCategory !== 'all' ? getCategory(activeCategory) : null;
  const ActiveIcon = activeCategoryObj ? getCategoryIcon(activeCategoryObj.icon) : LayoutGrid;
  const hasFilters = Boolean(queryParam.trim()) || activeCategory !== 'all' || sort !== 'recommended';

  return (
    <>
      <PageHero
        eyebrow="Browse services"
        title={
          <>
            Find the right help, <em>by the hour.</em>
          </>
        }
        description="Explore 14 services across 8 categories. Every listing shows clear hourly pricing, verified pros and real reviews — so you can choose with confidence."
        breadcrumbs={[{ label: 'Browse Services' }]}
      />

      <section
        className="section services-page"
        aria-labelledby="services-results-title"
        aria-busy={loading || undefined}
      >
        <div className="container">
          {/* Search bar */}
          <Reveal className="services-toolbar">
            <form className="services-search" role="search" onSubmit={handleSearchSubmit}>
              <Search size={20} aria-hidden="true" />
              <label htmlFor="services-search-input" className="sr-only">
                Search services
              </label>
              <input
                ref={inputRef}
                id="services-search-input"
                type="search"
                name="q"
                placeholder="Search services, tasks or categories — try “clean”, “drill” or “wedding”"
                autoComplete="off"
                value={input}
                onChange={(event) => setInput(event.target.value)}
              />
              {input && (
                <button
                  type="button"
                  className="services-search__clear"
                  aria-label="Clear search text"
                  onClick={() => {
                    setInput('');
                    updateParams({ q: '' });
                    inputRef.current?.focus();
                  }}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
              <Button type="submit" icon={Search} iconPosition="start" className="services-search__submit">
                Search
              </Button>
            </form>

            <div className="category-pills" role="group" aria-label="Filter by category">
              <button
                type="button"
                className={`category-pill${category === 'all' ? ' is-active' : ''}`}
                aria-pressed={category === 'all'}
                onClick={() => handleCategory('all')}
              >
                All services
                <span>{categoryCounts.all}</span>
              </button>
              {categories.map((item) => {
                const Icon = getCategoryIcon(item.icon);
                return (
                  <button
                    key={item.slug}
                    type="button"
                    className={`category-pill${category === item.slug ? ' is-active' : ''}`}
                    aria-pressed={category === item.slug}
                    onClick={() => handleCategory(item.slug)}
                  >
                    <Icon size={15} strokeWidth={2} aria-hidden="true" />
                    {item.name}
                    <span>{categoryCounts[item.slug]}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Results header */}
          <div className="services-results__head">
            <div className="services-results__title">
              <span className="services-results__icon" aria-hidden="true">
                <ActiveIcon size={20} strokeWidth={1.9} />
              </span>
              <div>
                <h2 id="services-results-title">
                  {activeCategoryObj ? activeCategoryObj.name : 'All services'}
                  {queryParam.trim() && (
                    <>
                      {' '}
                      for <em>“{queryParam.trim()}”</em>
                    </>
                  )}
                </h2>
                {loading ? (
                  <Skeleton className="skeleton--text services-results__loading" />
                ) : (
                  <p aria-live="polite">
                    {results.length} {results.length === 1 ? 'service' : 'services'} found
                    {activeCategoryObj ? ` · ${activeCategoryObj.description}` : ' · Transparent hourly pricing on every listing'}
                  </p>
                )}
              </div>
            </div>

            <div className="services-results__controls">
              <label htmlFor="services-sort" className="services-sort">
                <SlidersHorizontal size={15} aria-hidden="true" />
                <span>Sort by</span>
                <select id="services-sort" value={sort} onChange={handleSort}>
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Active filter chips */}
          {hasFilters && (
            <div className="active-filters">
              <span className="active-filters__label">Active filters</span>
              {queryParam.trim() && (
                <button type="button" className="filter-chip" onClick={() => updateParams({ q: '' })}>
                  Search: “{queryParam.trim()}” <X size={14} aria-hidden="true" />
                </button>
              )}
              {activeCategoryObj && (
                <button
                  type="button"
                  className="filter-chip"
                  onClick={() => {
                    setCategory('all');
                    updateParams({ category: 'all' });
                  }}
                >
                  Category: {activeCategoryObj.name} <X size={14} aria-hidden="true" />
                </button>
              )}
              {validSort !== 'recommended' && (
                <button
                  type="button"
                  className="filter-chip"
                  onClick={() => {
                    setSort('recommended');
                    updateParams({ sort: 'recommended' });
                  }}
                >
                  Sort: {SORT_OPTIONS.find((option) => option.value === validSort)?.label}{' '}
                  <X size={14} aria-hidden="true" />
                </button>
              )}
              <button type="button" className="active-filters__clear" onClick={clearFilters}>
                Clear all
              </button>
            </div>
          )}

          {/* Results grid */}
          {loading ? (
            <>
              <ServicesCatalogSkeleton count={6} />
              <span className="sr-only" role="status">
                Loading services…
              </span>
            </>
          ) : results.length > 0 ? (
            <div className="services-grid services-grid--catalog">
              {results.map((service, index) => (
                <Reveal key={service.slug} delay={(index % 3) * 70}>
                  <ServiceCard service={service} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="empty-state">
              <span className="empty-state__icon" aria-hidden="true">
                <Search size={26} strokeWidth={1.8} />
              </span>
              <h3>No services match those filters yet</h3>
              <p>
                We could not find anything for “{queryParam.trim() || activeCategoryObj?.name}”. Try a broader
                search, explore all categories, or tell us what you need and we will help you find the right
                pro.
              </p>
              <div className="empty-state__actions">
                <Button type="button" onClick={clearFilters} icon={X}>
                  Clear filters
                </Button>
                <Button to="/contact" variant="outline" icon={Search}>
                  Ask our team
                </Button>
              </div>
            </Reveal>
          )}

          {/* Popular suggestion strip under results */}
          {!loading && results.length > 0 && results.length <= 6 && (
            <Reveal className="services-more">
              <div>
                <strong>Looking for something a little different?</strong>
                <span>Browse the full catalogue or start from a popular category.</span>
              </div>
              <div className="services-more__chips">
                {categories.slice(0, 5).map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    className="chip"
                    onClick={() => handleCategory(item.slug)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
