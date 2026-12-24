import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Button from '../components/Button.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import CTABand from '../components/CTABand.jsx';
import { aboutStats, aboutValues, testimonials } from '../data/content.js';

const valueIcons = {
  heart: HeartHandshake,
  eye: Eye,
  users: Users,
  check: BadgeCheck,
};

const vettingSteps = [
  {
    title: 'Identity check',
    text: 'A government-issued ID and a quick selfie match confirm that the person behind the profile is who they say they are.',
  },
  {
    title: 'Skills & experience review',
    text: 'We review experience, certifications where relevant and examples of past work before a single service goes live.',
  },
  {
    title: 'Reference checks',
    text: 'Two recent references help us understand how someone works, communicates and handles the unexpected.',
  },
  {
    title: 'Ongoing review monitoring',
    text: 'After every booking, clients rate and review their pro. We step in quickly if standards ever slip.',
  },
];

export default function About() {
  const workerQuote = testimonials[2];

  return (
    <>
      <PageHero
        eyebrow="About HourlyHire"
        title={
          <>
            Good help should be <em>one click away.</em>
          </>
        }
        description="We are building a more human way to work: flexible hours for skilled local people, and dependable help for the homes and businesses that need them."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      <section className="about-stats" aria-label="HourlyHire at a glance">
        <div className="container">
          <dl className="about-stats__grid">
            {aboutStats.map((stat, index) => (
              <Reveal key={stat.label} className="about-stats__item" delay={index * 70}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------ Story ------------------------------ */}
      <section className="section about-story" aria-labelledby="about-story-title">
        <div className="container about-story__grid">
          <Reveal className="about-story__media">
            <div className="about-story__image about-story__image--main">
              <img
                src="/images/library/team-cleaners.jpg"
                alt="Three HourlyHire cleaning professionals standing together in a bright home"
                width="900"
                height="650"
                loading="lazy"
              />
            </div>
            <div className="about-story__image about-story__image--sub">
              <img
                src="/images/library/woman-package.jpg"
                alt="A small business owner preparing orders at her work table"
                width="900"
                height="650"
                loading="lazy"
              />
            </div>
            <div className="about-story__badge">
              <strong>Since 2019</strong>
              <span>46,000+ bookings completed</span>
            </div>
          </Reveal>

          <Reveal className="about-story__copy" delay={120}>
            <span className="eyebrow">Our story</span>
            <h2 id="about-story-title">
              It started with a leaky tap and a <em>very busy week.</em>
            </h2>
            <p>
              In 2019, our founders were juggling full-time jobs, a toddler and a kitchen tap that had been
              dripping for a month. Every plumber they called was booked out for weeks, wanted a full-day
              call-out fee, or simply did not call back.
            </p>
            <p>
              Eventually a neighbour recommended a retired tradesman down the street. He fixed the tap in
              forty minutes, refused a cup of tea and charged a fair hourly rate. It was a small moment that
              sparked a big question: how many brilliant local people have a few free hours each week, and
              how many of us need exactly that?
            </p>
            <p>
              HourlyHire is our answer. We give skilled people a simple way to offer their time, set their
              own rate and build a reputation. And we give everyone else a trustworthy place to find them —
              with clear hourly pricing, verified profiles and real reviews.
            </p>

            <div className="about-story__mission">
              <span className="about-story__mission-icon" aria-hidden="true">
                <Sparkles size={20} />
              </span>
              <p>
                <strong>Our mission</strong>
                Make hourly work fair, flexible and genuinely reliable — for the people doing it and the
                people booking it.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------ Values ------------------------------ */}
      <section className="section about-values" aria-labelledby="about-values-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="What we stand for"
              title={
                <>
                  The values behind every <em>booking.</em>
                </>
              }
              description="They shape who we invite onto the platform, how we build the product and how we show up when something does not go to plan."
            />
          </Reveal>

          <div className="about-values__grid">
            {aboutValues.map((value, index) => {
              const Icon = valueIcons[value.icon] || HeartHandshake;
              return (
                <Reveal key={value.title} className="value-card" delay={index * 80}>
                  <span className="value-card__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.9} />
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------ Vetting + worker voice ------------------------------ */}
      <section className="section about-pros" aria-labelledby="about-pros-title">
        <div className="container about-pros__grid">
          <Reveal className="about-pros__copy">
            <span className="eyebrow">The people behind the profile</span>
            <h2 id="about-pros-title">
              Trusted doesn’t happen by accident. <em>We check.</em>
            </h2>
            <p className="about-pros__lead">
              Anyone can say they are reliable. Our job is to make sure they actually are. Every professional
              completes a four-stage review before joining HourlyHire and stays accountable to the clients
              they serve.
            </p>

            <ol className="vetting-list">
              {vettingSteps.map((step, index) => (
                <Reveal as="li" key={step.title} className="vetting-list__item" delay={index * 70}>
                  <span className="vetting-list__number">0{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <div className="about-pros__actions">
              <Button to="/contact?topic=worker" icon={ArrowRight}>
                Become a pro
              </Button>
              <Link to="/how-it-works" className="text-link">
                See how HourlyHire works <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal className="about-pros__aside" delay={140}>
            <div className="about-pros__image">
              <img
                src="/images/library/electrician.jpg"
                alt="A licensed HourlyHire electrician carefully working on a wall panel"
                width="900"
                height="650"
                loading="lazy"
              />
              <span className="about-pros__verified">
                <ShieldCheck size={16} aria-hidden="true" /> Verified professional
              </span>
            </div>

            <figure className="about-pros__quote">
              <blockquote>“{workerQuote.quote}”</blockquote>
              <figcaption>
                <img src={workerQuote.avatar} alt="" width="48" height="48" loading="lazy" />
                <span>
                  <strong>{workerQuote.name}</strong>
                  <small>{workerQuote.role}</small>
                </span>
              </figcaption>
            </figure>

            <ul className="about-pros__perks">
              {[
                'Set your own hourly rate',
                'Choose your own hours',
                'Free, automatic weekly payouts',
                'No monthly fees or lock-in',
              ].map((perk) => (
                <li key={perk}>
                  <Check size={15} aria-hidden="true" /> {perk}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTABand
        eyebrow="Join the marketplace"
        title={
          <>
            Need a hand? Or handy <em>with your hands?</em>
          </>
        }
        description="Whether you are booking two hours of help or offering your own skills, there is a place for you on HourlyHire."
        primaryLabel="Explore services"
        secondaryLabel="Become a pro"
        secondaryTo="/contact?topic=worker"
      />
    </>
  );
}
