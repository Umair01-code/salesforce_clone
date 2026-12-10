import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { saveSession } from '../lib/session.js';

const MC_LOGO =
  'https://mc.login.exacttarget.com/hub-cas/images/MarketingCloud_Logo-0e8fbaa6b7ead84e6ce02a6c96a869df.svg';
const CHECK_ICON = 'https://a.sfdcstatic.com/shared/images/pbc/icons/check.svg';
const PROMO_BG =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/12/php-login-free-trial-bg.jpg?resize=768,960';
const PROMO_FG =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/04/PHP-ELF-Trial-fg.png?resize=768,489';

const freeCrmBenefits = [
  'Up to 2 users with no time limits',
  'Quick and easy set-up with guided onboarding',
  'Sales, service, and email marketing together in one place',
  'A free Slack workspace for collaborating with partners',
];

export default function MarketingCloudLogin() {
  const navigate = useNavigate();
  const [remember, setRemember] = useState(false);
  const [step, setStep] = useState('username');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleNext(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const trimmed = username.trim();

    if (!trimmed) {
      setError('Please enter your username.');
      return;
    }

    if (step === 'username') {
      setStep('password');
      setError('');
      return;
    }

    const password = String(data.get('password') ?? '');
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await api.post('/api/auth/login', {
        username: trimmed,
        password,
        method: 'Marketing Cloud',
      });
      const { token, user } = res.data;
      saveSession({ ...user, token, method: 'Marketing Cloud' }, remember);
      navigate('/account');
    } catch (err) {
      setError(err?.message || 'Unable to log in right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left 50% Marketing Cloud CAS Login Column */}
      <section className="flex flex-col items-center justify-between bg-[#f4f6f9] px-6 py-10">
        <div className="flex w-full flex-1 flex-col items-center justify-center">
          <div className="w-full max-w-[23.75rem]">
            <Link
              to="/"
              className="mx-auto mb-7 block w-fit no-underline"
              aria-label="Back to Salesforce home"
            >
              <img src={MC_LOGO} alt="Salesforce Marketing Cloud" className="mx-auto h-14 w-auto" />
            </Link>

            <form
              className="rounded border border-[#d8dde6] bg-white p-6 shadow-[0_2px_6px_rgba(0,0,0,0.06)]"
              noValidate
              onSubmit={handleNext}
            >
              <label htmlFor="mc-username" className="block text-xs font-medium text-[#54698d]">
                Username
              </label>
              <input
                id="mc-username"
                name="username"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  if (error) setError('');
                }}
                autoComplete="username"
                aria-invalid={error && step === 'username' ? 'true' : undefined}
                className={[
                  'mt-1.5 block h-10 w-full rounded border bg-white px-3 text-sm text-[#181818] outline-none transition-colors',
                  error && step === 'username'
                    ? 'border-[#ba0517] focus-visible:border-[#ba0517] focus-visible:ring-2 focus-visible:ring-[#ba0517]/25'
                    : 'border-[#c9c9c9] focus-visible:border-[#1589ee] focus-visible:ring-2 focus-visible:ring-[#1589ee]/25',
                ].join(' ')}
              />

              {step === 'password' ? (
                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="mc-password"
                      className="block text-xs font-medium text-[#54698d]"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setStep('username');
                        setError('');
                      }}
                      className="text-xs text-[#0070d2] hover:underline"
                    >
                      Change username
                    </button>
                  </div>
                  <input
                    id="mc-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    onChange={() => error && setError('')}
                    className="mt-1.5 block h-10 w-full rounded border border-[#c9c9c9] bg-white px-3 text-sm text-[#181818] outline-none transition-colors focus-visible:border-[#1589ee] focus-visible:ring-2 focus-visible:ring-[#1589ee]/25"
                  />
                </div>
              ) : null}

              {error ? (
                <p role="alert" className="mt-2.5 text-xs font-medium text-[#ba0517]">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="mt-4 w-full rounded bg-[#0070d2] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005fb2] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? 'Logging in...' : step === 'username' ? 'Next' : 'Log In'}
              </button>

              <label className="mt-4 flex items-center gap-2 text-xs text-[#54698d]">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                  className="h-4 w-4 rounded border-[#c9c9c9] accent-[#0070d2]"
                />
                <span>Remember me</span>
              </label>
            </form>

            <p className="mt-5 text-center text-xs">
              <Link to="/login" className="text-[#0070d2] hover:underline">
                Salesforce login
              </Link>
              <span className="mx-2 text-[#706e6b]">·</span>
              <Link to="/login/trailblazer" className="text-[#0070d2] hover:underline">
                Trailblazer account
              </Link>
            </p>
          </div>
        </div>

        <footer className="mt-8 text-center text-[11px] text-[#706e6b]">
          © 2026 salesforce.com, inc. All rights reserved. |{' '}
          <a
            href="https://www.marketingcloud.com/privacy-policy"
            target="_blank"
            rel="noreferrer"
            className="text-[#0070d2] underline"
          >
            Privacy
          </a>
        </footer>
      </section>

      {/* Right 50% Live Marketing Cloud Promo Column */}
      <section className="relative flex flex-col justify-between overflow-hidden bg-white">
        <img
          src={PROMO_BG}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[33rem] flex-1 flex-col justify-center px-6 py-12 sm:px-10 lg:py-14">
          <h1
            className="font-display text-3xl leading-[1.16] font-semibold tracking-[-0.02em] sm:text-[38px]"
            style={{ color: '#032d60' }}
          >
            Get Salesforce for free. No credit card required, no software to install.
          </h1>
          <p className="mt-5 text-base font-medium text-[#181818]">With your free CRM, you get:</p>

          <ul className="mt-4 space-y-3">
            {freeCrmBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-[15px] leading-6 text-[#181818]">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#eaf5fe]">
                  <img src={CHECK_ICON} alt="" className="h-3.5 w-3.5" />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/get-started"
            className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-[#066afe] px-6 py-3.5 font-display text-base font-semibold text-white no-underline transition-colors hover:bg-[#0155cc]"
            style={{ color: '#ffffff' }}
          >
            Get free CRM
          </Link>

          <div className="mt-8">
            <img
              src={PROMO_FG}
              alt="Salesforce Free CRM product showcase"
              className="mx-auto h-auto w-full max-w-[460px] object-contain drop-shadow-[0_12px_28px_rgba(3,45,96,0.16)]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
