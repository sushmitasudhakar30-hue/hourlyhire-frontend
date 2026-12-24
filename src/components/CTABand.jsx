import { ArrowRight, CalendarDays, Clock3, MapPin, ShieldCheck } from 'lucide-react';
import Button from './Button.jsx';
import Reveal from './Reveal.jsx';

export default function CTABand({
  eyebrow = 'Ready when you are',
  title = (
    <>
      Your to-do list called.
      <br />
      It is taking the day off.
    </>
  ),
  description = 'Tell us what needs doing and we will connect you with trusted local pros who are ready to help — by the hour, on your schedule.',
  primaryLabel = 'Explore services',
  primaryTo = '/services',
  secondaryLabel = 'How it works',
  secondaryTo = '/how-it-works',
}) {
  return (
    <section className="cta-band">
      <div className="container">
        <Reveal className="cta-panel">
          <span className="cta-panel__glow" aria-hidden="true" />
          <span className="cta-panel__ring cta-panel__ring--one" aria-hidden="true" />
          <span className="cta-panel__ring cta-panel__ring--two" aria-hidden="true" />

          <div className="cta-panel__content">
            <span className="eyebrow eyebrow--light">{eyebrow}</span>
            <h2>{title}</h2>
            <p>{description}</p>
            <div className="cta-panel__actions">
              <Button to={primaryTo} icon={ArrowRight}>
                {primaryLabel}
              </Button>
              <Button to={secondaryTo} variant="outline-light" icon={ArrowRight}>
                {secondaryLabel}
              </Button>
            </div>
            <p className="cta-panel__note">
              <ShieldCheck size={16} aria-hidden="true" />
              Free to browse · Vetted pros · Secure payments
            </p>
          </div>

          <div className="cta-panel__visual" aria-hidden="true">
            <div className="cta-float cta-float--top">
              <span className="cta-float__icon">
                <ShieldCheck size={18} />
              </span>
              <span>
                <strong>Happiness Promise</strong>
                <small>Covered on every booking</small>
              </span>
            </div>

            <div className="cta-request">
              <div className="cta-request__head">
                <span className="cta-request__label">Quick request</span>
                <span className="cta-request__status">
                  <span className="pulse-dot" /> 3 pros matched
                </span>
              </div>
              <p className="cta-request__title">Home Reset Deep Clean</p>
              <div className="cta-request__rows">
                <span>
                  <CalendarDays size={16} /> Thursday, 2:00 PM
                </span>
                <span>
                  <Clock3 size={16} /> 3 hours
                </span>
                <span>
                  <MapPin size={16} /> Your saved address
                </span>
              </div>
              <div className="cta-request__total">
                <span>Estimated total</span>
                <strong>₹7,000</strong>
              </div>
              <div className="cta-request__button">
                See available pros <ArrowRight size={16} />
              </div>
            </div>

            <div className="cta-float cta-float--bottom">
              <span className="cta-float__avatars">
                <img src="/images/avatars/av9.webp" alt="" loading="lazy" width="64" height="64" />
                <img src="/images/avatars/av1.webp" alt="" loading="lazy" width="64" height="64" />
                <img src="/images/avatars/av7.webp" alt="" loading="lazy" width="64" height="64" />
              </span>
              <span>
                <strong>Available today</strong>
                <small>Top-rated pros near you</small>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
