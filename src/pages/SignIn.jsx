import { useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react';
import Button from '../components/Button.jsx';

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
};

export default function SignIn() {
  const [mode, setMode] = useState('signin');
  const [form, setForm] = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isRegistering = mode === 'register';

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setSubmitted(false);
    setShowPassword(false);
  };

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="auth-page" aria-labelledby="auth-title">
      <div className="auth-page__bg" aria-hidden="true">
        <span className="auth-page__orb auth-page__orb--one" />
        <span className="auth-page__orb auth-page__orb--two" />
      </div>

      <div className="container auth-page__layout">
        <div className="auth-page__intro">
          <span className="eyebrow">HourlyHire account</span>
          <h1 id="auth-title">
            Better help starts <em>here.</em>
          </h1>
          <p>
            Sign in to book trusted local professionals faster, or create your free account to get started.
          </p>

          <ul className="auth-page__benefits">
            <li>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Save your favourite services and pros</span>
            </li>
            <li>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Manage bookings from one simple place</span>
            </li>
            <li>
              <ShieldCheck size={18} aria-hidden="true" />
              <span>Keep every request clear and protected</span>
            </li>
          </ul>
        </div>

        <div className="auth-card">
          <div className="auth-card__tabs" role="tablist" aria-label="Account access">
            <button
              type="button"
              role="tab"
              aria-selected={!isRegistering}
              className={!isRegistering ? 'is-active' : ''}
              onClick={() => switchMode('signin')}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isRegistering}
              className={isRegistering ? 'is-active' : ''}
              onClick={() => switchMode('register')}
            >
              Create account
            </button>
          </div>

          <div className="auth-card__heading">
            <span className="auth-card__icon" aria-hidden="true">
              <LockKeyhole size={19} />
            </span>
            <div>
              <h2>{isRegistering ? 'Create your account' : 'Welcome back'}</h2>
              <p>
                {isRegistering
                  ? 'Join HourlyHire and make your next booking easier.'
                  : 'Enter your details to continue to HourlyHire.'}
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="auth-card__success" tabIndex="-1">
              <CheckCircle2 size={34} aria-hidden="true" />
              <h3>{isRegistering ? 'Account setup started' : 'Sign-in request received'}</h3>
              <p>
                This public-site demo is ready for the HourlyHire authentication service to be connected.
              </p>
              <button type="button" className="auth-card__reset" onClick={() => setSubmitted(false)}>
                Back to form
              </button>
            </div>
          ) : (
            <form className="auth-card__form" onSubmit={handleSubmit}>
              {isRegistering && (
                <div className="field">
                  <label htmlFor="auth-name">Full name</label>
                  <input
                    id="auth-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                  />
                </div>
              )}

              <div className="field">
                <label htmlFor="auth-email">Email address</label>
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="auth-password">Password</label>
                <div className="auth-card__password">
                  <input
                    id="auth-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={updateField}
                    placeholder="Enter your password"
                    autoComplete={isRegistering ? 'new-password' : 'current-password'}
                    minLength={8}
                    required
                  />
                  <button
                    type="button"
                    className="auth-card__password-toggle"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    {showPassword ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
                  </button>
                </div>
              </div>

              {!isRegistering && (
                <button type="button" className="auth-card__forgot">
                  Forgot password?
                </button>
              )}

              <Button type="submit" icon={ArrowRight} className="auth-card__submit">
                {isRegistering ? 'Create account' : 'Sign in'}
              </Button>

              <p className="auth-card__note">
                By continuing, you agree to HourlyHire&apos;s terms and privacy policy.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
