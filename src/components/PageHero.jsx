import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Shared inner-page hero.
 * `breadcrumbs` lists the trail after "Home"; the final item is the current page.
 */
export default function PageHero({ eyebrow, title, description, breadcrumbs = [], children }) {
  return (
    <section className="page-hero">
      <div className="page-hero__bg" aria-hidden="true">
        <span className="page-hero__orb page-hero__orb--one" />
        <span className="page-hero__orb page-hero__orb--two" />
        <span className="page-hero__grid" />
      </div>

      <div className="container page-hero__inner">
        {breadcrumbs.length > 0 && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <span key={`${crumb.label}-${index}`} className="breadcrumbs__item">
                  <ChevronRight size={14} aria-hidden="true" />
                  {crumb.to && !isLast ? (
                    <Link to={crumb.to}>{crumb.label}</Link>
                  ) : (
                    <span aria-current={isLast ? 'page' : undefined}>{crumb.label}</span>
                  )}
                </span>
              );
            })}
          </nav>
        )}

        <div className="page-hero__content">
          {eyebrow && <span className="eyebrow eyebrow--light">{eyebrow}</span>}
          <h1>{title}</h1>
          {description && <p className="page-hero__desc">{description}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
