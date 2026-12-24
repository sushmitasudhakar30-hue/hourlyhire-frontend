import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock3,
  Headset,
  HelpCircle,
  LoaderCircle,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Button from '../components/Button.jsx';
import { faqs } from '../data/content.js';
import { getService } from '../data/services.js';
import { formatINR } from '../utils/locale.js';

const TOPICS = [
  { value: 'general', label: 'General question', phrase: 'a general question' },
  { value: 'booking', label: 'Help with a booking', phrase: 'help with a booking' },
  { value: 'worker', label: 'I want to work on HourlyHire', phrase: 'joining HourlyHire as a pro' },
  { value: 'partnership', label: 'Partnership or press', phrase: 'a partnership or press enquiry' },
  { value: 'support', label: 'Something is not right', phrase: 'a trust and safety concern' },
];

const TOPIC_CARDS = [
  {
    topic: 'booking',
    icon: MessageSquareText,
    title: 'Booking help',
    text: 'Questions about a service, hours, rescheduling or what is included.',
  },
  {
    topic: 'worker',
    icon: Briefcase,
    title: 'Become a pro',
    text: 'Apply to join, set your rates and start taking bookings that suit you.',
  },
  {
    topic: 'partnership',
    icon: Sparkles,
    title: 'Partnerships & press',
    text: 'Work with us, feature HourlyHire or bring the marketplace to your city.',
  },
  {
    topic: 'support',
    icon: ShieldCheck,
    title: 'Trust & safety',
    text: 'Report a concern or tell us about a booking that did not go to plan.',
  },
];

const contactMethods = [
  {
    icon: Mail,
    label: 'Email us',
    value: 'hello@hourlyhire.com',
    helper: 'Replies within one business day',
    href: 'mailto:hello@hourlyhire.com',
  },
  {
    icon: Phone,
    label: 'Call us',
    value: '+91 98765 43210',
    helper: 'Mon–Sun · 7:00 AM – 10:00 PM PT',
    href: 'tel:+919876543210',
  },
  {
    icon: HelpCircle,
    label: 'Help centre',
    value: 'Browse FAQs',
    helper: 'Instant answers to common questions',
    to: '/faq',
  },
];

const initialForm = {
  name: '',
  email: '',
  topic: 'general',
  message: '',
  consent: false,
};

function FieldError({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} className="field__error" role="alert">
      {children}
    </p>
  );
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const topicParam = searchParams.get('topic');
  const serviceParam = searchParams.get('service');
  const service = serviceParam ? getService(serviceParam) : null;

  const validTopic = TOPICS.some((item) => item.value === topicParam) ? topicParam : 'general';

  const prefillMessage = useMemo(() => {
    if (!service) return '';
    return `Hi HourlyHire team,\n\nI have a question about “${service.title}” before I book. `;
  }, [service]);

  const [form, setForm] = useState({
    ...initialForm,
    topic: validTopic,
    message: prefillMessage,
  });
  const [errors, setErrors] = useState({});
  const [formMessage, setFormMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [submittedName, setSubmittedName] = useState('');
  const [submittedTopic, setSubmittedTopic] = useState('general');

  const formRef = useRef(null);
  const timerRef = useRef(null);
  const successRef = useRef(null);

  // Sync when arriving from a link with a different ?topic= or ?service=.
  useEffect(() => {
    setForm((previous) => ({
      ...previous,
      topic: validTopic,
      message: previous.message && !previous.message.startsWith('Hi HourlyHire team,') ? previous.message : prefillMessage,
    }));
  }, [validTopic, prefillMessage]);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  useEffect(() => {
    if (status === 'success') {
      successRef.current?.focus({ preventScroll: false });
    }
  }, [status]);

  const updateField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }
    if (formMessage) setFormMessage('');
    if (status === 'success') setStatus('idle');
  };

  const validate = () => {
    const next = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name) {
      next.name = 'Please tell us your name.';
    } else if (name.length < 2) {
      next.name = 'Your name should be at least 2 characters.';
    }

    if (!email) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      next.email = 'Enter a valid email, for example name@example.com.';
    }

    if (!form.topic) {
      next.topic = 'Choose a topic so we can route your message.';
    }

    if (!message) {
      next.message = 'Please write a short message so we can help.';
    } else if (message.length < 15) {
      next.message = 'Add a little more detail — at least 15 characters helps us help you faster.';
    } else if (message.length > 1200) {
      next.message = 'Please keep your message under 1,200 characters.';
    }

    if (!form.consent) {
      next.consent = 'Please confirm you understand this demo form does not send a real message.';
    }

    return next;
  };

  const focusField = (field) => {
    const node = formRef.current?.querySelector(`[name="${field}"]`);
    if (node instanceof HTMLElement) node.focus();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    const errorCount = Object.keys(nextErrors).length;
    if (errorCount > 0) {
      setFormMessage(
        `Please fix ${errorCount} ${errorCount === 1 ? 'field' : 'fields'} below and try again.`,
      );
      focusField(Object.keys(nextErrors)[0]);
      return;
    }

    setFormMessage('');
    setStatus('submitting');
    setSubmittedName(form.name.trim().split(/\s+/)[0]);
    setSubmittedTopic(form.topic);

    timerRef.current = window.setTimeout(() => {
      setStatus('success');
    }, 700);
  };

  const handleReset = () => {
    setForm({ ...initialForm });
    setErrors({});
    setFormMessage('');
    setStatus('idle');
    window.setTimeout(() => focusField('name'), 40);
  };

  const selectedTopic = TOPICS.find((item) => item.value === submittedTopic);
  const messageLength = form.message.trim().length;
  const isSubmitting = status === 'submitting';

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Real people. <em>Real answers.</em>
          </>
        }
        description="Questions about a service, a booking or joining as a pro? Send us a note and our support team will get back to you — usually within a few hours."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="section contact-page" aria-labelledby="contact-form-title">
        <div className="container">
          <div className="contact-methods">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              const inner = (
                <>
                  <span className="contact-method__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <span className="contact-method__text">
                    <small>{method.label}</small>
                    <strong>{method.value}</strong>
                    <em>{method.helper}</em>
                  </span>
                  <ArrowRight className="contact-method__arrow" size={18} aria-hidden="true" />
                </>
              );
              return (
                <Reveal key={method.label} delay={index * 80}>
                  {method.to ? (
                    <Link to={method.to} className="contact-method">
                      {inner}
                    </Link>
                  ) : (
                    <a href={method.href} className="contact-method">
                      {inner}
                    </a>
                  )}
                </Reveal>
              );
            })}
          </div>

          <div className="contact-layout">
            {/* ------------------------------- Form ------------------------------- */}
            <Reveal className="contact-card">
              {status === 'success' ? (
                <div className="contact-success" ref={successRef} tabIndex={-1} role="status" aria-live="polite">
                  <span className="contact-success__icon" aria-hidden="true">
                    <CheckCircle2 size={36} strokeWidth={1.9} />
                  </span>
                  <span className="eyebrow eyebrow--plain">Message prepared</span>
                  <h2 id="contact-form-title">Thanks, {submittedName || 'friend'} — your note is ready.</h2>
                  <p className="contact-success__lead">
                    In the live product, your message about <strong>{selectedTopic?.phrase || 'your question'}</strong>{' '}
                    would now be on its way to the right team, and we would reply to{' '}
                    <strong>{form.email.trim() || 'your inbox'}</strong> within one business day.
                  </p>

                  <div className="contact-success__demo">
                    <ShieldCheck size={18} aria-hidden="true" />
                    <p>
                      <strong>This is a frontend demo.</strong> No message was sent and nothing left your
                      browser. To reach us for real, email{' '}
                      <a href="mailto:hello@hourlyhire.com">hello@hourlyhire.com</a> or call{' '}
                      <a href="tel:+919876543210">+91 98765 43210</a>.
                    </p>
                  </div>

                  <div className="contact-success__actions">
                    <Button type="button" variant="dark" icon={Send} onClick={handleReset}>
                      Write another message
                    </Button>
                    <Button to="/faq" variant="outline" icon={HelpCircle} iconPosition="start">
                      Browse the help centre
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="contact-card__head">
                    <span className="eyebrow">Send a message</span>
                    <h2 id="contact-form-title">
                      How can we <em>help?</em>
                    </h2>
                    <p>
                      Fill in the form below and we will point you to the right person. Fields marked with{' '}
                      <span aria-hidden="true">*</span> are required.
                    </p>
                  </div>

                  {service && (
                    <div className="contact-service-note">
                      <Sparkles size={16} aria-hidden="true" />
                      <span>
                        Asking about <strong>{service.title}</strong> — {formatINR(service.price)}/hr.{' '}
                        <Link to={`/services/${service.slug}`}>View service</Link>
                      </span>
                    </div>
                  )}

                  <form className="contact-form" ref={formRef} onSubmit={handleSubmit} noValidate>
                    {formMessage && (
                      <div className="form-alert form-alert--error" role="alert">
                        <strong>Almost there.</strong> {formMessage}
                      </div>
                    )}

                    <div className="contact-form__grid">
                      <div className="field">
                        <label htmlFor="contact-name">
                          Full name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Alex Morgan"
                          value={form.name}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          onChange={(event) => updateField('name', event.target.value)}
                        />
                        <FieldError id="contact-name-error">{errors.name}</FieldError>
                      </div>

                      <div className="field">
                        <label htmlFor="contact-email">
                          Email address <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="alex@example.com"
                          value={form.email}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          onChange={(event) => updateField('email', event.target.value)}
                        />
                        <FieldError id="contact-email-error">{errors.email}</FieldError>
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="contact-topic">
                        What is this about? <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="contact-topic"
                        name="topic"
                        value={form.topic}
                        aria-invalid={Boolean(errors.topic)}
                        aria-describedby={errors.topic ? 'contact-topic-error' : undefined}
                        onChange={(event) => updateField('topic', event.target.value)}
                      >
                        {TOPICS.map((topic) => (
                          <option key={topic.value} value={topic.value}>
                            {topic.label}
                          </option>
                        ))}
                      </select>
                      <FieldError id="contact-topic-error">{errors.topic}</FieldError>
                    </div>

                    <div className="field">
                      <div className="field__label-row">
                        <label htmlFor="contact-message">
                          Your message <span aria-hidden="true">*</span>
                        </label>
                        <span className={`field__counter${messageLength > 1200 ? ' is-over' : ''}`}>
                          {messageLength} / 1200
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows="6"
                        placeholder="Tell us what you need help with. If it is about a booking, include the service and preferred date."
                        value={form.message}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
                        onChange={(event) => updateField('message', event.target.value)}
                      />
                      {errors.message ? (
                        <FieldError id="contact-message-error">{errors.message}</FieldError>
                      ) : (
                        <p id="contact-message-hint" className="field__hint">
                          A few sentences is plenty — the more context, the faster we can help.
                        </p>
                      )}
                    </div>

                    <div className="field field--check">
                      <label className="checkbox">
                        <input
                          name="consent"
                          type="checkbox"
                          checked={form.consent}
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                          onChange={(event) => updateField('consent', event.target.checked)}
                        />
                        <span>
                          I understand this is a demo preview. My message will not be sent and no personal
                          data will be stored or transmitted.
                        </span>
                      </label>
                      <FieldError id="contact-consent-error">{errors.consent}</FieldError>
                    </div>

                    <div className="contact-form__submit">
                      <button type="submit" className="btn btn--primary btn--lg" disabled={isSubmitting}>
                        {isSubmitting ? (
                          <>
                            <LoaderCircle className="spin" size={19} aria-hidden="true" />
                            <span>Preparing your message…</span>
                          </>
                        ) : (
                          <>
                            <span>Send message</span>
                            <ArrowRight className="btn__icon btn__icon--end" size={18} strokeWidth={2.2} aria-hidden="true" />
                          </>
                        )}
                      </button>
                      <p className="contact-form__note">
                        <ShieldCheck size={15} aria-hidden="true" />
                        Demo form — submissions are simulated locally and never leave your browser.
                      </p>
                    </div>
                  </form>
                </>
              )}
            </Reveal>

            {/* ------------------------------- Side info ------------------------------- */}
            <aside className="contact-aside">
              <Reveal className="contact-panel">
                <span className="eyebrow eyebrow--plain">I’m reaching out about…</span>
                <div className="contact-topics">
                  {TOPIC_CARDS.map((card) => {
                    const Icon = card.icon;
                    return (
                      <button
                        key={card.topic}
                        type="button"
                        className={`contact-topic${form.topic === card.topic ? ' is-active' : ''}`}
                        aria-pressed={form.topic === card.topic}
                        onClick={() => {
                          updateField('topic', card.topic);
                          if (status === 'success') setStatus('idle');
                        }}
                      >
                        <span className="contact-topic__icon" aria-hidden="true">
                          <Icon size={18} strokeWidth={1.9} />
                        </span>
                        <span>
                          <strong>{card.title}</strong>
                          <small>{card.text}</small>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </Reveal>

              <Reveal className="contact-panel contact-panel--hours" delay={100}>
                <span className="contact-panel__icon" aria-hidden="true">
                  <Clock3 size={20} />
                </span>
                <h3>Support hours</h3>
                <dl className="contact-hours">
                  <div>
                    <dt>Monday – Friday</dt>
                    <dd>7:00 AM – 10:00 PM PT</dd>
                  </div>
                  <div>
                    <dt>Saturday – Sunday</dt>
                    <dd>8:00 AM – 8:00 PM PT</dd>
                  </div>
                  <div>
                    <dt>Average email reply</dt>
                    <dd>Under 4 business hours</dd>
                  </div>
                </dl>
                <p className="contact-panel__fine">
                  <Headset size={15} aria-hidden="true" /> Urgent booking issue? Call us and mention your
                  booking reference.
                </p>
              </Reveal>

              <Reveal className="contact-panel contact-panel--office" delay={160}>
                <span className="eyebrow eyebrow--plain">Head office</span>
                <p className="contact-office">
                  <MapPin size={18} aria-hidden="true" />
                  <span>
                    <strong>HourlyHire, Inc.</strong>
                    412 Alder Street, Suite 210
                    <br />
                    Bengaluru, Karnataka 560001
                  </span>
                </p>
                <p className="contact-panel__fine">
                  Serving 38 cities across the U.S. — and adding new ones every month.
                </p>
              </Reveal>
            </aside>
          </div>

          {/* ------------------------------- Quick FAQ ------------------------------- */}
          <Reveal className="contact-quick">
            <div className="contact-quick__intro">
              <span className="eyebrow eyebrow--light">Before you write</span>
              <h2>
                Maybe we have <em>already answered.</em>
              </h2>
              <p>
                These are the questions our support team hears most often. Browse all {faqs.length} answers
                in the help centre.
              </p>
              <Button to="/faq" variant="primary" icon={ArrowRight}>
                Visit the help centre
              </Button>
            </div>
            <ul className="contact-quick__list">
              {faqs.slice(0, 4).map((faq) => (
                <li key={faq.id}>
                  <Link to={`/faq?category=${encodeURIComponent(faq.category)}`}>
                    <span>
                      <small>{faq.category}</small>
                      <strong>{faq.question}</strong>
                    </span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
