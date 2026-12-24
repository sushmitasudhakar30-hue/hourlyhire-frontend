import {
  Check,
  Clock3,
  HeartHandshake,
  ShieldCheck,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { advantages, testimonials, whyChooseUs } from '../data/content.js';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';

const icons = {
  shield: ShieldCheck,
  clock: Clock3,
  sliders: SlidersHorizontal,
  heart: HeartHandshake,
};

export default function WhyChoose() {
  const quote = testimonials[0];

  return (
    <section className="section why-section" id="why-hourlyhire" aria-labelledby="why-hourlyhire-title">
      <div className="container">
        <div className="why__head">
          <Reveal>
            <SectionHeading
              eyebrow="Why HourlyHire"
              title={
                <>
                  Built around the way you <em>actually need help.</em>
                </>
              }
              description="You do not need a fortnight of research to get a shelf fixed or a home refreshed. You need a clear price, a reliable person and a time that works. That is the whole idea."
            />
          </Reveal>
          <Reveal delay={120} className="why__score">
            <div className="why__score-number">
              4.8<span>/5</span>
            </div>
            <div>
              <span className="why__score-stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <p>Average rating across 46,000+ verified bookings</p>
            </div>
          </Reveal>
        </div>

        <div className="why__grid">
          {whyChooseUs.map((item, index) => {
            const Icon = icons[item.icon] || ShieldCheck;
            return (
              <Reveal
                key={item.title}
                className={`why-card${index === 0 ? ' why-card--ink' : ''}${index === 3 ? ' why-card--warm' : ''}`}
                delay={index * 80}
              >
                <span className="why-card__top">
                  <span className="why-card__icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={1.9} />
                  </span>
                  <span className="why-card__num" aria-hidden="true">
                    0{index + 1}
                  </span>
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="why__proof">
          <figure className="why__quote">
            <span className="why__quote-mark" aria-hidden="true">
              “
            </span>
            <span className="why__quote-stars" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              ))}
            </span>
            <blockquote>{quote.quote}</blockquote>
            <figcaption>
              <img src={quote.avatar} alt="" width="48" height="48" loading="lazy" />
              <span>
                <strong>{quote.name}</strong>
                <small>{quote.role}</small>
              </span>
            </figcaption>
          </figure>

          <div className="why__advantages">
            <span className="eyebrow eyebrow--plain">Every booking includes</span>
            <ul>
              {advantages.map((advantage) => (
                <li key={advantage}>
                  <span className="why__check" aria-hidden="true">
                    <Check size={13} strokeWidth={2.6} />
                  </span>
                  {advantage}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
