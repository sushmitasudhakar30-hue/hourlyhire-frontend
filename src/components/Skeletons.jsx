/**
 * Skeleton placeholders for the data-driven parts of the site.
 * Each variant mirrors the final layout closely so content swaps in
 * without noticeable jumps.
 */

export function Skeleton({ className = '', style }) {
  return (
    <span
      className={`skeleton${className ? ` ${className}` : ''}`}
      style={style}
      aria-hidden="true"
    />
  );
}

/* ------------------------------- Service card ----------------------------- */
export function ServiceCardSkeleton() {
  return (
    <article className="service-card service-card--skeleton" aria-hidden="true">
      <Skeleton className="service-card__media skeleton-card__media" />
      <div className="service-card__body">
        <div className="skeleton-card__row">
          <Skeleton className="skeleton--text" style={{ width: '30%' }} />
          <Skeleton className="skeleton--text" style={{ width: '22%' }} />
        </div>
        <Skeleton className="skeleton-card__title" />
        <div className="skeleton-card__desc">
          <Skeleton className="skeleton--text" style={{ width: '100%' }} />
          <Skeleton className="skeleton--text" style={{ width: '90%' }} />
          <Skeleton className="skeleton--text" style={{ width: '58%' }} />
        </div>
        <div className="skeleton-card__footer">
          <Skeleton className="skeleton--text" style={{ width: '54%' }} />
          <Skeleton className="skeleton--circle" style={{ width: 36, height: 36 }} />
        </div>
      </div>
    </article>
  );
}

export function ServicesCatalogSkeleton({ count = 6 }) {
  return (
    <div className="services-grid services-grid--catalog" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <ServiceCardSkeleton key={index} />
      ))}
    </div>
  );
}

/* ------------------------------ Category card ----------------------------- */
export function CategoryCardSkeleton({ large = false }) {
  return (
    <div
      className={`category-card category-card--skeleton${large ? ' category-card--large' : ''}`}
      aria-hidden="true"
    >
      <div className="skeleton-cat__top">
        <Skeleton className="skeleton--on-dark skeleton--tile" />
        <Skeleton className="skeleton--on-dark skeleton--circle" />
      </div>
      <div className="skeleton-cat__copy">
        <Skeleton className="skeleton--on-dark skeleton--text" style={{ width: '34%' }} />
        <Skeleton
          className="skeleton--on-dark skeleton-cat__title"
          style={{ width: large ? '62%' : '74%' }}
        />
        <Skeleton className="skeleton--on-dark skeleton--text" style={{ width: '92%' }} />
        {large && <Skeleton className="skeleton--on-dark skeleton--text" style={{ width: '68%' }} />}
      </div>
    </div>
  );
}

/* ----------------------------- Featured service --------------------------- */
export function FeaturedServiceSkeleton() {
  return (
    <div className="featured-panel featured-panel--skeleton" aria-hidden="true">
      <Skeleton className="skeleton-featured__media" />
      <div className="featured-copy skeleton-featured__copy">
        <Skeleton className="skeleton--text" style={{ width: 132 }} />
        <div className="skeleton-featured__pills">
          <Skeleton className="skeleton--pill" style={{ width: 112 }} />
          <Skeleton className="skeleton--pill" style={{ width: 86 }} />
        </div>
        <div className="skeleton-featured__heading">
          <Skeleton className="skeleton--heading" style={{ width: '88%' }} />
          <Skeleton className="skeleton--heading" style={{ width: '56%' }} />
        </div>
        <div className="skeleton-featured__lines">
          <Skeleton className="skeleton--text" />
          <Skeleton className="skeleton--text" style={{ width: '94%' }} />
          <Skeleton className="skeleton--text" style={{ width: '68%' }} />
        </div>
        <div className="skeleton-featured__checks">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="skeleton-featured__check">
              <Skeleton className="skeleton--dot" />
              <Skeleton className="skeleton--text" style={{ flex: 1 }} />
            </div>
          ))}
        </div>
        <div className="featured-pro skeleton-featured__pro">
          <Skeleton className="skeleton--circle" style={{ width: 46, height: 46 }} />
          <div className="skeleton-featured__pro-copy">
            <Skeleton className="skeleton--text" style={{ width: 116 }} />
            <Skeleton className="skeleton--text" style={{ width: 172 }} />
          </div>
          <Skeleton className="skeleton--pill skeleton-featured__reply" />
        </div>
        <div className="featured-copy__footer skeleton-featured__footer">
          <Skeleton className="skeleton--price" style={{ width: 118 }} />
          <div className="skeleton-featured__actions">
            <Skeleton className="skeleton--button" style={{ width: 196, maxWidth: '100%' }} />
            <Skeleton className="skeleton--text" style={{ width: 172 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Service detail page ------------------------- */
export function ServiceDetailsSkeleton() {
  return (
    <div className="service-detail-skeleton" aria-hidden="true">
      <div className="service-detail__top">
        <div className="service-detail__top-bg">
          <span className="page-hero__orb page-hero__orb--one" />
          <span className="page-hero__orb page-hero__orb--two" />
        </div>
        <div className="container">
          <div className="skeleton-detail__crumbs">
            <Skeleton className="skeleton--on-dark skeleton--text" style={{ width: 46 }} />
            <Skeleton className="skeleton--on-dark skeleton--text" style={{ width: 62 }} />
            <Skeleton className="skeleton--on-dark skeleton--text" style={{ width: 84 }} />
            <Skeleton className="skeleton--on-dark skeleton--text" style={{ width: 120 }} />
          </div>

          <div className="service-detail__intro">
            <div className="service-detail__intro-main">
              <div className="service-detail__tags">
                <Skeleton className="skeleton--on-dark skeleton--pill" style={{ width: 104 }} />
                <Skeleton className="skeleton--on-dark skeleton--pill" style={{ width: 88 }} />
              </div>
              <Skeleton
                className="skeleton--on-dark skeleton-detail__title"
                style={{ width: '82%' }}
              />
              <Skeleton
                className="skeleton--on-dark skeleton-detail__title skeleton-detail__title--short"
                style={{ width: '48%' }}
              />
              <div className="skeleton-detail__tagline">
                <Skeleton className="skeleton--on-dark skeleton--text" />
                <Skeleton
                  className="skeleton--on-dark skeleton--text"
                  style={{ width: '72%' }}
                />
              </div>
              <div className="skeleton-detail__meta">
                <Skeleton className="skeleton--on-dark skeleton--text" style={{ width: 128 }} />
                <Skeleton className="skeleton--on-dark skeleton--text" style={{ width: 156 }} />
                <Skeleton className="skeleton--on-dark skeleton--text" style={{ width: 138 }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container service-detail__layout">
        <div className="service-detail__main">
          <div className="service-gallery">
            <Skeleton className="skeleton-detail__hero-image" />
            <div className="service-gallery__thumbs">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="skeleton-detail__thumb" />
              ))}
            </div>
          </div>

          <div className="service-block skeleton-detail__block">
            <Skeleton className="skeleton--text" style={{ width: 118 }} />
            <Skeleton className="skeleton--heading" style={{ width: '58%' }} />
            <div className="skeleton-detail__lines">
              <Skeleton className="skeleton--text" />
              <Skeleton className="skeleton--text" style={{ width: '96%' }} />
              <Skeleton className="skeleton--text" style={{ width: '92%' }} />
              <Skeleton className="skeleton--text" style={{ width: '64%' }} />
            </div>
          </div>

          <div className="service-block skeleton-detail__block">
            <Skeleton className="skeleton--text" style={{ width: 136 }} />
            <Skeleton className="skeleton--heading" style={{ width: '44%' }} />
            <div className="skeleton-detail__includes">
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton key={index} className="skeleton-detail__include" />
              ))}
            </div>
          </div>
        </div>

        <aside className="service-detail__aside">
          <div className="service-summary skeleton-detail__summary">
            <div className="skeleton-detail__price">
              <div className="skeleton-lines">
                <Skeleton className="skeleton--text" style={{ width: 42 }} />
                <Skeleton className="skeleton--price" style={{ width: 132 }} />
              </div>
              <Skeleton className="skeleton--pill" style={{ width: 104 }} />
            </div>
            <Skeleton className="skeleton--text" style={{ width: '80%' }} />
            <div className="skeleton-detail__pro">
              <Skeleton className="skeleton--circle" style={{ width: 48, height: 48 }} />
              <div className="skeleton-lines">
                <Skeleton className="skeleton--text" style={{ width: 104 }} />
                <Skeleton className="skeleton--text" style={{ width: 150 }} />
              </div>
            </div>
            <div className="skeleton-detail__lines">
              {['88%', '76%', '82%', '64%'].map((width) => (
                <div key={width} className="skeleton-detail__check">
                  <Skeleton
                    className="skeleton--dot"
                    style={{ width: 16, height: 16 }}
                  />
                  <Skeleton className="skeleton--text" style={{ width }} />
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
