import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getCategoryIcon } from '../utils/categoryIcons.js';
import { getServicesByCategory } from '../data/services.js';
import { formatINR } from '../utils/locale.js';

export default function CategoryCard({ category, large = false }) {
  const Icon = getCategoryIcon(category.icon);
  const serviceNames = getServicesByCategory(category.slug)
    .slice(0, 2)
    .map((service) => service.title);

  return (
    <Link
      to={`/services?category=${category.slug}`}
      className={`category-card${large ? ' category-card--large' : ''}`}
      aria-label={`Explore ${category.name} services from ${formatINR(category.startingAt)} per hour`}
    >
      <img
        className="category-card__img"
        src={category.image}
        alt={`${category.name} professional at work`}
        loading="lazy"
        width="900"
        height="650"
      />
      <span className="category-card__shade" aria-hidden="true" />

      <span className="category-card__top">
        <span className="category-card__icon">
          <Icon size={18} strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="category-card__arrow" aria-hidden="true">
          <ArrowUpRight size={19} strokeWidth={2.2} />
        </span>
      </span>

      <span className="category-card__content">
        <span className="category-card__kicker">
          {category.providers.toLocaleString('en-IN')} workers · From {formatINR(category.startingAt)}/hr
        </span>
        <span className="category-card__title">{category.name}</span>
        <span className="category-card__desc">{category.description}</span>
        {large && serviceNames.length > 0 && (
          <span className="category-card__tags">
            {serviceNames.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </span>
        )}
        <span className="category-card__explore">
          Explore category
          <ArrowRight size={15} strokeWidth={2.3} aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
