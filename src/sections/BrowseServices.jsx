import { ArrowRight } from 'lucide-react';
import { services } from '../data/services.js';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import { ServiceCardSkeleton } from '../components/Skeletons.jsx';
import useInitialLoading from '../hooks/useInitialLoading.js';

const FEATURED_SLUGS = [
  'home-reset-deep-clean',
  'electrical-repairs-installs',
  'local-moving-help',
  'garden-rescue-upkeep',
  'private-event-staff',
  'dog-walking-pet-sitting',
];

export default function BrowseServices() {
  const loading = useInitialLoading(950, 'home-services');
  const featured = FEATURED_SLUGS.map((slug) => services.find((service) => service.slug === slug)).filter(Boolean);

  return (
    <section
      className="section browse-section"
      id="browse-services"
      aria-labelledby="browse-services-title"
      aria-busy={loading || undefined}
    >
      <div className="container">
        <div className="browse-section__head">
          <Reveal>
            <SectionHeading
              eyebrow="Browse services"
              title={
                <>
                  Trusted help, <em>ready when you are.</em>
                </>
              }
              description="Transparent hourly rates, real reviews and availability you can count on. Pick a service to see exactly what is included."
            />
          </Reveal>
          <Reveal delay={120} className="browse-section__head-action">
            <Button to="/services" variant="dark" icon={ArrowRight}>
              Browse all 14 services
            </Button>
          </Reveal>
        </div>

        {loading ? (
          <>
            <div className="services-grid" aria-hidden="true">
              {Array.from({ length: featured.length || 6 }).map((_, index) => (
                <ServiceCardSkeleton key={index} />
              ))}
            </div>
            <span className="sr-only" role="status">
              Loading services…
            </span>
          </>
        ) : (
          <div className="services-grid">
            {featured.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 80}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
