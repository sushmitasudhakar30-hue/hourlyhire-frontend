import { ArrowRight, CalendarCheck, Check, Search, UserRoundCheck } from 'lucide-react';
import { steps } from '../data/content.js';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';

const stepIcons = {
  search: Search,
  users: UserRoundCheck,
  calendar: CalendarCheck,
};

export default function HowItWorks() {
  return (
    <section className="section how-section" id="how-it-works" aria-labelledby="how-it-works-title">
      <span className="how-section__watermark" aria-hidden="true">
        3 steps
      </span>

      <div className="container how-section__inner">
        <div className="how-section__intro">
          <Reveal>
            <span className="eyebrow eyebrow--light">How it works</span>
            <h2 id="how-it-works-title">
              From “I need a hand” to <em>“it’s done.”</em>
            </h2>
            <p className="how-section__lead">
              No quotes to chase, no phone tag. HourlyHire keeps booking local help refreshingly simple — so
              you can get back to the things you would rather be doing.
            </p>
          </Reveal>

          <Reveal delay={140} className="how-section__visual">
            <div className="how-section__photo">
              <img
                src="/images/library/clean-window.jpg"
                alt="A friendly HourlyHire professional cleaning a window in a bright home"
                loading="lazy"
                width="900"
                height="650"
              />
              <span className="how-section__photo-shade" aria-hidden="true" />
              <div className="how-section__photo-card">
                <span className="how-section__photo-avatars" aria-hidden="true">
                  <img src="/images/avatars/av9.webp" alt="" loading="lazy" width="40" height="40" />
                  <img src="/images/avatars/av12.webp" alt="" loading="lazy" width="40" height="40" />
                  <img src="/images/avatars/av1.webp" alt="" loading="lazy" width="40" height="40" />
                </span>
                <span>
                  <strong>96% of requests matched same day</strong>
                  <small>Average first response: 15 minutes</small>
                </span>
              </div>
            </div>
            <div className="how-section__float">
              <span className="how-section__float-icon" aria-hidden="true">
                <Check size={16} />
              </span>
              <span>
                <strong>Happiness Promise</strong>
                <small>Covered on every booking</small>
              </span>
            </div>
          </Reveal>
        </div>

        <ol className="how-steps">
          {steps.map((step, index) => {
            const Icon = stepIcons[step.icon] || Search;
            return (
              <Reveal as="li" key={step.number} className="how-step" delay={index * 110}>
                <div className="how-step__top">
                  <span className="how-step__number">{step.number}</span>
                  <span className="how-step__icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={1.9} />
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="how-step__detail">
                  <Check size={15} aria-hidden="true" /> {step.detail}
                </span>
              </Reveal>
            );
          })}

          <Reveal as="li" className="how-steps__cta" delay={360}>
            <div>
              <strong>Ready to tick something off your list?</strong>
              <span>Browse services or see the full step-by-step guide.</span>
            </div>
            <div className="how-steps__cta-actions">
              <Button to="/services" icon={ArrowRight}>
                Explore services
              </Button>
              <Button to="/how-it-works" variant="outline-light" icon={ArrowRight}>
                Full guide
              </Button>
            </div>
          </Reveal>
        </ol>
      </div>
    </section>
  );
}
