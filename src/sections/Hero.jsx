import {
  ArrowRight,
  ArrowUpRight,
  Star,
} from 'lucide-react';
import Button from '../components/Button.jsx';
import HeroTestimonials from '../components/ui/hero-testimonials.jsx';
import { heroStats } from '../data/content.js';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__grid" />
        <span className="hero__orb hero__orb--one" />
        <span className="hero__orb hero__orb--two" />
        <span className="hero__ring hero__ring--one" />
        <span className="hero__ring hero__ring--two" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <h1 id="hero-title" className="hero__title hero-anim hero-anim--1">
            <span className="hero__title-line">Find the Right Help.</span>
            <span className="hero__title-line">Right When</span>
            <span className="hero__title-line hero__title-line--accent">
              <em>You Need It.</em>
            </span>
          </h1>

          <p className="hero__desc hero-anim hero-anim--2">
            Discover reliable people for everyday work. Explore services, connect with workers and book
            flexible hourly support.
          </p>

          <div className="hero__actions hero-anim hero-anim--3">
            <Button to="/services" icon={ArrowRight} className="btn--lg">
              Explore Services
            </Button>
            <Button href="#find-workers" variant="outline-light" icon={ArrowUpRight} className="btn--lg">
              Find Workers
            </Button>
          </div>

          <div className="hero__trust hero-anim hero-anim--4">
            <div className="hero__avatars" aria-hidden="true">
              <img src="/images/avatars/av1.webp" alt="" width="44" height="44" />
              <img src="/images/avatars/av9.webp" alt="" width="44" height="44" />
              <img src="/images/avatars/av6.webp" alt="" width="44" height="44" />
              <span className="hero__avatars-more">2.4k+</span>
            </div>
            <div className="hero__trust-copy">
              <span className="hero__stars" aria-label="Rated 4.9 out of 5">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                ))}
                <strong>4.9/5</strong>
              </span>
              <p>Loved by 2,400+ homes and businesses</p>
            </div>
          </div>
        </div>

        <div className="hero__visual hero-anim hero-anim--5">
          <div className="hero__stage">
            <span className="hero__stage-glow" aria-hidden="true" />

            <HeroTestimonials />

          </div>
        </div>
      </div>

      <div className="container">
        <dl className="hero__stats hero-anim hero-anim--5">
          {heroStats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
