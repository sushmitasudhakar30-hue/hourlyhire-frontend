import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Headset,
  Lock,
  Search,
  ShieldCheck,
  Star,
  UserRoundCheck,
} from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Button from '../components/Button.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import CTABand from '../components/CTABand.jsx';
import { advantages, howItWorksEmployers, howItWorksWorkers, trustPoints } from '../data/content.js';

const trustIcons = {
  id: BadgeCheck,
  star: Star,
  lock: Lock,
  headset: Headset,
};

const stepIcons = [Search, UserRoundCheck, CalendarCheck];

export default function HowItWorksPage() {
  const [audience, setAudience] = useState('employer');
  const steps = audience === 'employer' ? howItWorksEmployers : howItWorksWorkers;

  return (
    <>
      <PageHero
        eyebrow="How HourlyHire works"
        title={
          <>
            From “I need a hand” to <em>“it’s done.”</em>
          </>
        }
        description="Booking trusted local help should feel as easy as ordering dinner. Here is exactly what happens at every step — whether you are hiring or offering your skills."
        breadcrumbs={[{ label: 'How It Works' }]}
      />

      <section className="section hiw" aria-labelledby="hiw-steps-title">
        <div className="container">
          <Reveal className="hiw__toggle-wrap">
            <div className="hiw-toggle" role="group" aria-label="Choose your guide">
              <button
                type="button"
                className={`hiw-toggle__btn${audience === 'employer' ? ' is-active' : ''}`}
                aria-pressed={audience === 'employer'}
                onClick={() => setAudience('employer')}
              >
                I need help
                <small>Hiring someone</small>
              </button>
              <button
                type="button"
                className={`hiw-toggle__btn${audience === 'worker' ? ' is-active' : ''}`}
                aria-pressed={audience === 'worker'}
                onClick={() => setAudience('worker')}
              >
                I want to work
                <small>Joining as a pro</small>
              </button>
            </div>
          </Reveal>

          <div className="hiw__head">
            <SectionHeading
              align="center"
              eyebrow={audience === 'employer' ? 'For homes & businesses' : 'For professionals'}
              title={
                audience === 'employer' ? (
                  <>
                    Three simple steps to <em>help, booked.</em>
                  </>
                ) : (
                  <>
                    Three simple steps to <em>paid work, your way.</em>
                  </>
                )
              }
              description={
                audience === 'employer'
                  ? 'No quotes to chase, no phone tag, no awkward negotiations. Search, compare and book the hours you need.'
                  : 'Bring your skills, set your rate and let the right clients find you. You stay in control of your calendar.'
              }
            />
          </div>

          <ol className="hiw-steps" key={audience}>
            {steps.map((step, index) => {
              const Icon = stepIcons[index] || Search;
              return (
                <Reveal as="li" key={step.step} className="hiw-step" delay={index * 100}>
                  <div className="hiw-step__rail">
                    <span className="hiw-step__num">{step.step}</span>
                    <span className="hiw-step__icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.9} />
                    </span>
                  </div>
                  <div className="hiw-step__body">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    <ul className="hiw-step__bullets">
                      {step.bullets.map((bullet) => (
                        <li key={bullet}>
                          <BadgeCheck size={16} aria-hidden="true" /> {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </ol>

          <Reveal className="hiw__callout">
            <div>
              <strong>
                {audience === 'employer'
                  ? 'Everything below is included every time you book.'
                  : 'Every HourlyHire pro is verified before their first job.'}
              </strong>
              <span>Real people, fair rates, no surprises — that is the deal.</span>
            </div>
            {audience === 'employer' ? (
              <Button to="/services" icon={ArrowRight}>
                Find help now
              </Button>
            ) : (
              <Button to="/contact?topic=worker" icon={ArrowRight}>
                Apply to join
              </Button>
            )}
          </Reveal>

          <ul className="hiw-perks">
            {advantages.map((advantage, index) => (
              <Reveal as="li" key={advantage} delay={(index % 3) * 70}>
                <ShieldCheck size={16} aria-hidden="true" /> {advantage}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section hiw-trust" aria-labelledby="hiw-trust-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Built on trust"
              title={
                <>
                  Safety is not an add-on. <em>It is the foundation.</em>
                </>
              }
              description="From the first ID check to the final payout, four safeguards sit behind every booking made on HourlyHire."
            />
          </Reveal>

          <div className="trust-grid">
            {trustPoints.map((point, index) => {
              const Icon = trustIcons[point.icon] || ShieldCheck;
              return (
                <Reveal key={point.title} className="trust-card" delay={index * 80}>
                  <span className="trust-card__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.9} />
                  </span>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Ready when you are"
        title={
          <>
            Your to-do list called. <br />
            It is taking the day off.
          </>
        }
        description="Tell us what needs doing and we will connect you with trusted local pros who are ready to help — by the hour, on your schedule."
        primaryLabel="Explore services"
        secondaryLabel="Become a pro"
        secondaryTo="/contact?topic=worker"
      />
    </>
  );
}
