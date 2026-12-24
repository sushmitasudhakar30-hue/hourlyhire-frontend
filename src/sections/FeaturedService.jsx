import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { featuredServiceSlug } from '../data/content.js';
import { getCategory, getService } from '../data/services.js';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import { FeaturedServiceSkeleton } from '../components/Skeletons.jsx';
import useInitialLoading from '../hooks/useInitialLoading.js';
import { formatINR } from '../utils/locale.js';

export default function FeaturedService() {
  const loading = useInitialLoading(1050, 'home-featured');
  const service = getService(featuredServiceSlug);
  const category = getCategory(service.category);

  return (
    <section
      className="section featured-section"
      id="featured-service"
      aria-labelledby="featured-service-title"
      aria-busy={loading || undefined}
    >
      <div className="container">
        {loading ? (
          <>
            <FeaturedServiceSkeleton />
            <span className="sr-only" role="status">
              Loading featured service…
            </span>
          </>
        ) : (
          <Reveal className="featured-panel">
            <div className="featured-media">
              <div className="featured-media__main">
                <img
                  src="/images/library/clean-kitchen.jpg"
                  alt="A professional cleaner wiping down a modern kitchen worktop"
                  loading="lazy"
                  width="900"
                  height="650"
                />
              </div>
              <div className="featured-media__sub">
                <img
                  src="/images/library/clean-wipe.jpg"
                  alt="Close-up of a gloved hand wiping a wooden surface"
                  loading="lazy"
                  width="900"
                  height="650"
                />
              </div>
              <div className="featured-media__badge">
                <span className="featured-media__badge-rating">
                  <Star size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  {service.rating.toFixed(1)}
                </span>
                <small>{service.reviews.toLocaleString('en-US')} reviews</small>
              </div>
              <div className="featured-media__float">
                <span className="featured-media__float-icon" aria-hidden="true">
                  <CalendarCheck size={18} />
                </span>
                <span>
                  <strong>Next availability</strong>
                  <small>Tomorrow · 9:00 AM</small>
                </span>
              </div>
            </div>

            <div className="featured-copy">
              <span className="eyebrow">Featured service</span>
              <div className="featured-copy__tags">
                <span className="tag tag--brand">{service.badge}</span>
                <span className="tag tag--plain">{category.name}</span>
              </div>

              <h2 id="featured-service-title">{service.title}</h2>
              <p className="featured-copy__desc">{service.description[0]}</p>

              <ul className="featured-checks">
                {service.includes.slice(0, 4).map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="featured-pro">
                <img src={service.topPro.avatar} alt="" width="48" height="48" loading="lazy" />
                <div>
                  <strong>{service.topPro.name}</strong>
                  <small>
                    {service.topPro.role} · {service.topPro.rating.toFixed(2)}{' '}
                    <Star size={11} fill="currentColor" strokeWidth={0} aria-hidden="true" /> ·{' '}
                    {service.topPro.jobs} jobs
                  </small>
                </div>
                <span className="featured-pro__reply">Replies in {service.topPro.response}</span>
              </div>

              <div className="featured-copy__footer">
                <div className="featured-price">
                  <span>From</span>
                  <strong>{formatINR(service.price)}</strong>
                  <em>/hour</em>
                </div>
                <div className="featured-actions">
                  <Button to={`/services/${service.slug}`} icon={ArrowRight}>
                    View service details
                  </Button>
                  <Link to={`/services?category=${service.category}`} className="text-link">
                    More cleaning services <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
