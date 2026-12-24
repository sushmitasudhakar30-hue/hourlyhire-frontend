import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock3,
  HeartHandshake,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import {
  formatCount,
  getCategory,
  getRelatedServices,
  getService,
} from '../data/services.js';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { ServiceDetailsSkeleton } from '../components/Skeletons.jsx';
import useInitialLoading from '../hooks/useInitialLoading.js';
import { getCategoryIcon } from '../utils/categoryIcons.js';
import { formatINR } from '../utils/locale.js';

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = getService(slug);
  const [activeImage, setActiveImage] = useState(0);
  const loading = useInitialLoading(650, slug || 'missing');

  useEffect(() => {
    setActiveImage(0);
  }, [slug]);

  const gallery = useMemo(() => {
    if (!service) return [];
    return Array.from(new Set([service.image, ...(service.gallery || [])]));
  }, [service]);

  if (loading) {
    return (
      <>
        <span className="sr-only" role="status">
          Loading service details…
        </span>
        <ServiceDetailsSkeleton />
      </>
    );
  }

  if (!service) {
    return (
      <section className="section missing-service">
        <div className="container">
          <Reveal className="empty-state">
            <span className="empty-state__icon" aria-hidden="true">
              <Search size={26} strokeWidth={1.8} />
            </span>
            <span className="eyebrow eyebrow--plain">Service not found</span>
            <h1>We could not find that service</h1>
            <p>
              The link may be out of date, or the service may have moved. Browse the full catalogue to find
              the help you need — or ask our team and we will point you in the right direction.
            </p>
            <div className="empty-state__actions">
              <Button to="/services" icon={ArrowRight}>
                Browse all services
              </Button>
              <Button to="/contact" variant="outline" icon={MessageCircle}>
                Ask our team
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  const category = getCategory(service.category);
  const CategoryIcon = getCategoryIcon(category?.icon);
  const related = getRelatedServices(service, 3);
  const serviceFacts = [
    {
      title: 'Starting price',
      text: `From ${formatINR(service.price)} per hour, with clear hourly pricing and no hidden call-out fees.`,
    },
    {
      title: 'Availability',
      text: `Next availability is tomorrow at 9:00 AM. Pros typically reply within ${service.response}.`,
    },
    {
      title: 'Verified professionals',
      text: `${formatCount(service.pros)}+ vetted pros in this category, ID-checked and reviewed by real customers.`,
    },
  ];

  return (
    <>
      <article className="service-detail">
        <div className="service-detail__top">
          <div className="service-detail__top-bg" aria-hidden="true">
            <span className="page-hero__orb page-hero__orb--one" />
            <span className="page-hero__orb page-hero__orb--two" />
          </div>
          <div className="container">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span className="breadcrumbs__item">
                <ChevronRight size={14} aria-hidden="true" />
                <Link to="/services">Services</Link>
              </span>
              <span className="breadcrumbs__item">
                <ChevronRight size={14} aria-hidden="true" />
                <Link to={`/services?category=${service.category}`}>{category?.name}</Link>
              </span>
              <span className="breadcrumbs__item">
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">{service.title}</span>
              </span>
            </nav>

            <div className="service-detail__intro">
              <div className="service-detail__intro-main">
                <div className="service-detail__tags">
                  <Link to={`/services?category=${service.category}`} className="tag tag--light">
                    <CategoryIcon size={14} aria-hidden="true" /> {category?.name}
                  </Link>
                  {service.badge && <span className="tag tag--brand">{service.badge}</span>}
                  {service.featured && (
                    <span className="tag tag--mint">
                      <Sparkles size={13} aria-hidden="true" /> Featured
                    </span>
                  )}
                </div>
                <h1>{service.title}</h1>
                <p className="service-detail__tagline">{service.tagline}</p>
                <div className="service-detail__meta">
                  <span className="service-detail__rating">
                    <Star size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    <strong>{service.rating.toFixed(1)}</strong>
                    <em>({service.reviews.toLocaleString('en-US')} reviews)</em>
                  </span>
                  <span>
                    <Users size={15} aria-hidden="true" /> {formatCount(service.pros)}+ verified pros
                  </span>
                  <span>
                    <Clock3 size={15} aria-hidden="true" /> Replies in {service.response}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container service-detail__layout">
          {/* ------------------------------- Main column ------------------------------- */}
          <div className="service-detail__main">
            <Reveal className="service-gallery">
              <div className="service-gallery__main">
                <img
                  key={gallery[activeImage]}
                  src={gallery[activeImage]}
                  alt={`${service.title} — view ${activeImage + 1} of ${gallery.length}`}
                  width="1200"
                  height="800"
                />
                <span className="service-gallery__count" aria-live="polite">
                  {activeImage + 1} / {gallery.length}
                </span>
                {service.badge && <span className="service-gallery__badge">{service.badge}</span>}
              </div>
              {gallery.length > 1 && (
                <div className="service-gallery__thumbs" role="group" aria-label="Service photos">
                  {gallery.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      className={`service-gallery__thumb${index === activeImage ? ' is-active' : ''}`}
                      aria-label={`Show photo ${index + 1} of ${gallery.length}`}
                      aria-pressed={index === activeImage}
                      onClick={() => setActiveImage(index)}
                    >
                      <img src={image} alt="" width="240" height="160" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </Reveal>

            <Reveal className="service-block">
              <span className="eyebrow">About this service</span>
              <h2>
                What you get with <em>{service.title}.</em>
              </h2>
              {service.description.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="service-block__para">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal className="service-block service-includes">
              <div className="service-block__head">
                <div>
                  <span className="eyebrow">What’s included</span>
                  <h2>
                    Every visit <em>covers.</em>
                  </h2>
                </div>
                <span className="service-includes__note">
                  <ShieldCheck size={15} aria-hidden="true" /> Happiness Promise included
                </span>
              </div>
              <ul className="service-includes__list">
                {service.includes.map((item) => (
                  <li key={item}>
                    <span className="service-includes__check" aria-hidden="true">
                      <CheckCircle2 size={18} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="service-block service-goodfor">
              <div className="service-block__head">
                <div>
                  <span className="eyebrow">Good to know</span>
                  <h2>
                    A great fit for <em>these moments.</em>
                  </h2>
                </div>
              </div>
              <div className="service-goodfor__grid">
                {service.goodFor.map((item, index) => (
                  <div key={item} className="service-goodfor__item">
                    <span className="service-goodfor__num" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <strong>{item}</strong>
                  </div>
                ))}
              </div>
              <div className="service-note">
                <CalendarCheck size={18} aria-hidden="true" />
                <p>
                  <strong>Flexible by design.</strong> Most services are arranged in two-hour blocks, with
                  clear hourly pricing — you only pay for the hours worked.
                </p>
              </div>
            </Reveal>

            {/* Meet your pro */}
            <Reveal className="service-block service-pro">
              <div className="service-block__head">
                <div>
                  <span className="eyebrow">Meet your pro</span>
                  <h2>
                    Top-rated <em>this month.</em>
                  </h2>
                </div>
                <span className="service-pro__verified">
                  <BadgeCheck size={16} aria-hidden="true" /> ID &amp; references verified
                </span>
              </div>

              <div className="service-pro__card">
                <div className="service-pro__identity">
                  <span className="service-pro__avatar">
                    <img src={service.topPro.avatar} alt={`${service.topPro.name}, ${service.topPro.role}`} width="88" height="88" loading="lazy" />
                    <span className="service-pro__online" aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{service.topPro.name}</h3>
                    <p>{service.topPro.role}</p>
                    <span className="service-pro__badges">
                      <span>
                        <ShieldCheck size={13} aria-hidden="true" /> Identity verified
                      </span>
                      <span>
                        <HeartHandshake size={13} aria-hidden="true" /> Happiness Promise
                      </span>
                    </span>
                  </div>
                </div>
                <dl className="service-pro__stats">
                  <div>
                    <dt>Rating</dt>
                    <dd>
                      <Star size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                      {service.topPro.rating.toFixed(2)}
                    </dd>
                  </div>
                  <div>
                    <dt>Jobs completed</dt>
                    <dd>{service.topPro.jobs}</dd>
                  </div>
                  <div>
                    <dt>Typical reply</dt>
                    <dd>{service.topPro.response}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            {/* Service facts */}
            <Reveal className="service-block service-facts">
              <span className="eyebrow">Service details</span>
              <h2>
                Know before <em>you choose.</em>
              </h2>
              <ol className="service-facts__list">
                {serviceFacts.map((fact, index) => (
                  <li key={fact.title}>
                    <span className="service-facts__num">0{index + 1}</span>
                    <div>
                      <h3>{fact.title}</h3>
                      <p>{fact.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="service-facts__assurance">
                <span>
                  <ShieldCheck size={15} aria-hidden="true" /> Vetted professionals only
                </span>
                <span>
                  <CheckCircle2 size={15} aria-hidden="true" /> Clear inclusions on every service
                </span>
                <span>
                  <HeartHandshake size={15} aria-hidden="true" /> Covered by the Happiness Promise
                </span>
              </div>
            </Reveal>
          </div>

          {/* ------------------------------- Service summary ------------------------------- */}
          <aside className="service-detail__aside" aria-label="Service summary">
            <div className="service-summary">
              <div className="service-summary__price">
                <div>
                  <span>Starting from</span>{' '}
                  <strong>
                    {formatINR(service.price)}{' '}
                    <em>/hour</em>
                  </strong>
                </div>
                <span className="service-summary__status">
                  <span className="pulse-dot" aria-hidden="true" /> Hourly rate
                </span>
              </div>
              <p className="service-summary__hint">
                <Clock3 size={15} aria-hidden="true" /> Next availability: <strong>tomorrow, 9:00 AM</strong>
              </p>

              <div className="service-summary__pro">
                <img src={service.topPro.avatar} alt="" width="48" height="48" loading="lazy" />
                <div>
                  <strong>{service.topPro.name}</strong>
                  <small>
                    {service.topPro.role} · <Star size={11} fill="currentColor" strokeWidth={0} aria-hidden="true" />{' '}
                    {service.topPro.rating.toFixed(2)}
                  </small>
                </div>
              </div>

              <ul className="service-summary__list">
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" /> Clear inclusions and good-to-know notes
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" /> Vetted, ID-checked professionals
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" /> Transparent hourly pricing, no hidden fees
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" /> Covered by the Happiness Promise
                </li>
              </ul>

              <p className="service-summary__note">
                <ShieldCheck size={14} aria-hidden="true" />
                Demo catalogue: sample pricing and availability for browsing only.
              </p>
            </div>
          </aside>
        </div>
      </article>

      {/* ------------------------------- Related services ------------------------------- */}
      <section className="section related-services" aria-labelledby="related-services-title">
        <div className="container">
          <div className="related-services__head">
            <Reveal>
              <SectionHeading
                eyebrow="You might also need"
                title={
                  <>
                    More help, <em>one click away.</em>
                  </>
                }
                description="Pair this service with another trusted pro and tick off more of your list in one go."
              />
            </Reveal>
            <Reveal delay={120}>
              <Button to="/services" variant="outline" icon={ArrowRight}>
                View all services
              </Button>
            </Reveal>
          </div>

          <div className="services-grid">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <ServiceCard service={item} />
              </Reveal>
            ))}
          </div>

          <Reveal className="related-services__back">
            <Link to="/services" className="text-link">
              <ArrowLeft size={15} aria-hidden="true" /> Back to all services
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
