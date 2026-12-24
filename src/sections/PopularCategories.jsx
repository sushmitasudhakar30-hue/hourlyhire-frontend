import { ArrowRight } from 'lucide-react';
import { categories } from '../data/services.js';
import SectionHeading from '../components/SectionHeading.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import { CategoryCardSkeleton } from '../components/Skeletons.jsx';
import useInitialLoading from '../hooks/useInitialLoading.js';

// Mirrors the real grid: 2 large feature cards + 6 standard cards.
const SKELETON_CARDS = [true, true, false, false, false, false, false, false];

export default function PopularCategories() {
  const loading = useInitialLoading(800, 'home-categories');
  const featured = categories.slice(0, 2);
  const rest = categories.slice(2);

  return (
    <section
      className="section categories-section"
      id="categories"
      aria-labelledby="categories-title"
      aria-busy={loading || undefined}
    >
      <div className="container">
        <div className="categories-section__head">
          <Reveal>
            <SectionHeading
              eyebrow="Popular categories"
              title={
                <>
                  Help for whatever is on <em>your list.</em>
                </>
              }
              description="From a one-off deep clean to a weekend of moving, explore the services people request most on HourlyHire — each with clear hourly pricing and vetted local pros."
            />
          </Reveal>
          <Reveal delay={120} className="categories-section__head-action">
            <Button to="/services" variant="outline" icon={ArrowRight}>
              View all services
            </Button>
          </Reveal>
        </div>

        {loading ? (
          <>
            <div className="categories-grid" aria-hidden="true">
              {SKELETON_CARDS.map((large, index) => (
                <div key={index} className={large ? 'categories-grid__feature' : undefined}>
                  <CategoryCardSkeleton large={large} />
                </div>
              ))}
            </div>
            <span className="sr-only" role="status">
              Loading popular categories…
            </span>
          </>
        ) : (
          <div className="categories-grid">
            {featured.map((category, index) => (
              <Reveal key={category.slug} className="categories-grid__feature" delay={index * 90}>
                <CategoryCard category={category} large />
              </Reveal>
            ))}
            {rest.map((category, index) => (
              <Reveal key={category.slug} delay={(index % 3) * 90}>
                <CategoryCard category={category} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
