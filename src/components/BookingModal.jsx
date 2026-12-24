import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  Lock,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { formatINR, INR_RATE } from '../utils/locale.js';

function toInputDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDateTime(dateValue, timeValue) {
  if (!dateValue || !timeValue) return 'Choose a date and time';
  const parsed = new Date(`${dateValue}T${timeValue}:00`);
  if (Number.isNaN(parsed.getTime())) return `${dateValue} at ${timeValue}`;
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(parsed);
}

const HOUR_OPTIONS = [2, 3, 4, 6, 8];
const SERVICE_FEE_RATE = 0.05;

export default function BookingModal({ service, open, onClose }) {
  const today = useMemo(() => new Date(), []);
  const tomorrow = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date;
  }, []);

  const [form, setForm] = useState({
    date: toInputDate(tomorrow),
    time: '14:00',
    hours: 3,
    name: '',
    email: '',
    notes: '',
    agree: false,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [formMessage, setFormMessage] = useState('');

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const timerRef = useRef(null);
  const triggerRef = useRef(null);

  // Reset the form each time the modal opens; restore focus + scroll on close.
  useEffect(() => {
    if (!open) return undefined;

    triggerRef.current = document.activeElement;
    document.body.classList.add('modal-open');

    setForm({
      date: toInputDate(tomorrow),
      time: '14:00',
      hours: 3,
      name: '',
      email: '',
      notes: '',
      agree: false,
    });
    setErrors({});
    setStatus('idle');
    setFormMessage('');

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);

    return () => {
      window.clearTimeout(focusTimer);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      document.body.classList.remove('modal-open');
      if (triggerRef.current instanceof HTMLElement) triggerRef.current.focus();
    };
  }, [open, tomorrow]);

  // Escape to close, Tab kept inside the dialog.
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || !service) return null;

  const hours = Number(form.hours);
  const subtotal = service.price * INR_RATE * hours;
  const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE * 100) / 100;
  const total = Math.round((subtotal + serviceFee) * 100) / 100;

  const updateField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }
    if (formMessage) setFormMessage('');
  };

  const validate = () => {
    const next = {};
    if (!form.date) {
      next.date = 'Choose a date for your booking.';
    } else if (form.date < toInputDate(today)) {
      next.date = 'Please pick today or a later date.';
    }
    if (!form.time) next.time = 'Choose a start time.';
    if (!form.name.trim()) {
      next.name = 'Enter your full name.';
    } else if (form.name.trim().length < 2) {
      next.name = 'Your name should be at least 2 characters.';
    }
    if (!form.email.trim()) {
      next.email = 'Enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Enter a valid email, for example name@example.com.';
    }
    if (!form.agree) next.agree = 'Please confirm you understand this is a demo preview.';
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    const errorCount = Object.keys(nextErrors).length;
    if (errorCount > 0) {
      setFormMessage(`Please fix ${errorCount} ${errorCount === 1 ? 'field' : 'fields'} below and try again.`);
      const firstField = Object.keys(nextErrors)[0];
      dialogRef.current?.querySelector(`[name="${firstField}"]`)?.focus();
      return;
    }

    setFormMessage('');
    setStatus('submitting');
    timerRef.current = window.setTimeout(() => {
      setStatus('success');
    }, 700);
  };

  const firstName = form.name.trim().split(/\s+/)[0] || 'there';

  return (
    <div
      className="booking-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="booking-modal__close"
          aria-label="Close booking dialog"
          onClick={onClose}
        >
          <X size={20} aria-hidden="true" />
        </button>

        {status === 'success' ? (
          <div className="booking-success">
            <span className="booking-success__icon" aria-hidden="true">
              <CheckCircle2 size={34} strokeWidth={2} />
            </span>
            <span className="eyebrow eyebrow--plain">Request received</span>
            <h2 id="booking-title">You are all set, {firstName}.</h2>
            <p className="booking-success__lead">
              Your request has been prepared for {service.topPro.name} and two other top-rated pros. In the live
              product, they would reply within {service.response}.
            </p>

            <dl className="booking-success__summary">
              <div>
                <dt>Service</dt>
                <dd>{service.title}</dd>
              </div>
              <div>
                <dt>When</dt>
                <dd>{formatDateTime(form.date, form.time)}</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{hours} hours</dd>
              </div>
              <div>
                <dt>Estimated total</dt>
                <dd>₹{total.toLocaleString('en-IN')}</dd>
              </div>
            </dl>

            <p className="booking-success__demo">
              <ShieldCheck size={17} aria-hidden="true" />
              This is a frontend demo. No booking was made, no payment was taken and no data was sent anywhere.
            </p>

            <button type="button" className="btn btn--dark" onClick={onClose}>
              <span>Back to service</span>
            </button>
          </div>
        ) : (
          <>
            <div className="booking-modal__head">
              <span className="eyebrow eyebrow--plain">Book by the hour</span>
              <h2 id="booking-title">Request {service.title}</h2>
              <p>Pick a time that suits you. Your card is only charged after the work is complete.</p>
            </div>

            <div className="booking-modal__body">
              <form className="booking-form" onSubmit={handleSubmit} noValidate>
                {formMessage && (
                  <div className="form-alert form-alert--error" role="alert">
                    {formMessage}
                  </div>
                )}

                <div className="booking-form__grid">
                  <div className="field">
                    <label htmlFor="booking-date">Date</label>
                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      min={toInputDate(today)}
                      value={form.date}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'booking-date-error' : undefined}
                      onChange={(event) => updateField('date', event.target.value)}
                    />
                    {errors.date && (
                      <p id="booking-date-error" className="field__error">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="booking-time">Start time</label>
                    <input
                      id="booking-time"
                      name="time"
                      type="time"
                      value={form.time}
                      aria-invalid={Boolean(errors.time)}
                      aria-describedby={errors.time ? 'booking-time-error' : undefined}
                      onChange={(event) => updateField('time', event.target.value)}
                    />
                    {errors.time && (
                      <p id="booking-time-error" className="field__error">
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>

                <fieldset className="field field--hours">
                  <legend>How many hours?</legend>
                  <div className="hour-options">
                    {HOUR_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`hour-option${hours === option ? ' is-selected' : ''}`}
                        aria-pressed={hours === option}
                        onClick={() => updateField('hours', option)}
                      >
                        {option} hrs
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="booking-form__grid">
                  <div className="field">
                    <label htmlFor="booking-name">Full name</label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Alex Morgan"
                      value={form.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'booking-name-error' : undefined}
                      onChange={(event) => updateField('name', event.target.value)}
                    />
                    {errors.name && (
                      <p id="booking-name-error" className="field__error">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="booking-email">Email address</label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="alex@example.com"
                      value={form.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'booking-email-error' : undefined}
                      onChange={(event) => updateField('email', event.target.value)}
                    />
                    {errors.email && (
                      <p id="booking-email-error" className="field__error">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="booking-notes">
                    Anything your pro should know? <span className="field__optional">Optional</span>
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows="3"
                    placeholder="Parking, pets, areas to focus on, access notes…"
                    value={form.notes}
                    onChange={(event) => updateField('notes', event.target.value)}
                  />
                </div>

                <div className="field field--check">
                  <label className="checkbox">
                    <input
                      name="agree"
                      type="checkbox"
                      checked={form.agree}
                      aria-invalid={Boolean(errors.agree)}
                      aria-describedby={errors.agree ? 'booking-agree-error' : undefined}
                      onChange={(event) => updateField('agree', event.target.checked)}
                    />
                    <span>
                      I understand this is a demo preview. No real booking will be made and no payment will be taken.
                    </span>
                  </label>
                  {errors.agree && (
                    <p id="booking-agree-error" className="field__error">
                      {errors.agree}
                    </p>
                  )}
                </div>

                <div className="booking-form__submit">
                  <button
                    type="submit"
                    className="btn btn--primary booking-form__submit-btn"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? (
                      <>
                        <LoaderCircle className="spin" size={18} aria-hidden="true" />
                        <span>Sending request…</span>
                      </>
                    ) : (
                      <>
                        <span>Send booking request</span>
                        <Lock size={16} aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="booking-form__fineprint">
                    <ShieldCheck size={15} aria-hidden="true" /> Free rescheduling up to 24 hours before
                  </p>
                </div>
              </form>

              <aside className="booking-summary" aria-label="Booking summary">
                <div className="booking-summary__top">
                  <img src={service.image} alt="" width="160" height="120" loading="lazy" />
                  <div>
                    <span className="booking-summary__cat">{service.title}</span>
                    <span className="booking-summary__rate">
                      {formatINR(service.price)}
                      <small>/hr</small>
                    </span>
                  </div>
                </div>

                <div className="booking-summary__pro">
                  <img src={service.topPro.avatar} alt="" width="44" height="44" loading="lazy" />
                  <div>
                    <strong>{service.topPro.name}</strong>
                    <small>
                      <Star size={12} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                      {service.topPro.rating.toFixed(2)} · {service.topPro.role}
                    </small>
                  </div>
                </div>

                <div className="booking-summary__line">
                  <CalendarDays size={16} aria-hidden="true" />
                  <span>{formatDateTime(form.date, form.time)}</span>
                </div>
                <div className="booking-summary__line">
                  <Clock3 size={16} aria-hidden="true" />
                  <span>{hours} hours on site</span>
                </div>

                <div className="booking-summary__breakdown">
                  <div>
                    <span>
                      {formatINR(service.price)} × {hours} hours
                    </span>
                    <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
                  </div>
                  <div>
                    <span>Trust &amp; support fee (5%)</span>
                    <strong>₹{serviceFee.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <div className="booking-summary__total">
                  <span>Estimated total</span>
                  <strong>₹{total.toLocaleString('en-IN')}</strong>
                </div>
                <p className="booking-summary__note">
                  You are only charged for hours actually worked. Any extra time needs your approval first.
                </p>
              </aside>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
