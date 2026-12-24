import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock3, Star } from 'lucide-react';
import { formatCount, getCategory } from '../data/services.js';
import { formatINR } from '../utils/locale.js';

export default function ServiceCard({ service, compact = false }) {
  const category = getCategory(service.category);

  return (
    <article className={`service-card${compact ? ' service-card--compact' : ''}`}>
      <Link to={`/services/${service.slug}`} className="service-card__link">
        <div className="service-card__media">
          <img
            src={service.image}
            alt={`${service.title} — ${category?.name || 'HourlyHire'} service`}
            loading="lazy"
            width="900"
            height="650"
          />
          {service.badge && <span className="service-card__badge">{service.badge}</span>}
          <span className="service-card__price">
            <span className="service-card__price-from">From</span>{' '}
            <strong>{formatINR(service.price)}</strong>{' '}
            <span>/hr</span>
          </span>
        </div>

        <div className="service-card__body">
          <div className="service-card__meta">
            <span className="service-card__category">{category?.name}</span>
            <span className="service-card__rating" aria-label={`Rated ${service.rating} out of 5 from ${service.reviews} reviews`}>
              <Star size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              {service.rating.toFixed(1)}
              <em>({service.reviews.toLocaleString('en-US')})</em>
            </span>
          </div>

          <h3 className="service-card__title">{service.title}</h3>
          <p className="service-card__desc">{service.tagline}</p>

          <div className="service-card__footer">
            <span className="service-card__foot-meta">
              <span>{formatCount(service.pros)}+ pros</span>
              <span className="service-card__dot" aria-hidden="true" />
              <span className="service-card__response">
                <Clock3 size={13} aria-hidden="true" /> {service.response}
              </span>
            </span>
            <span className="service-card__arrow" aria-hidden="true">
              <ArrowUpRight size={18} strokeWidth={2.3} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
