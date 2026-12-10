import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { saveSession } from '../lib/session.js';

const IDENTITY_LOGO = 'https://login.salesforce.com/img/identity/logo.svg';
const CLASSIC_LOGO = 'https://login.salesforce.com/img/logo214.svg';
const EMAIL_ICON = 'https://login.salesforce.com/img/gidr/email.svg';
const CHECK_ICON = 'https://a.sfdcstatic.com/shared/images/pbc/icons/check.svg';
const PROMO_BG =
  'https://wp.sfdcdigital.com/en-gb/wp-content/uploads/sites/16/2025/12/php-login-free-trial-bg-m.webp?resize=768,960';
const PROMO_FG =
  'https://wp.sfdcdigital.com/en-gb/wp-content/uploads/sites/16/2025/12/free-crm-lp.webp?resize=768,489';

const freeCrmBenefits = [
  'Up to 2 users with no time limits',
  'Quick and easy set-up with guided onboarding',
  'Sales, service, and email marketing together in one place',
  'A free Slack workspace for collaborating with partners',
];

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('username'); // 'username' | 'email' | 'domain' | 'forgot'
  const [rememberEmail, setRememberEmail] = useState(true);
  const [rememberUser, setRememberUser] = useState(false);
  const [customDomain, setCustomDomain] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function switchMode(nextMode) {
    setMode(nextMode);
    setNotice('');
  }

  async function handleEmailLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') ?? '').trim();
    const password = String(formData.get('password') ?? '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNotice('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setNotice('Please enter your password.');
      return;
    }
    setSubmitting(true);
    setNotice('');
    try {
      const res = await api.post('/api/auth/login', {
        email,
        password,
      });
      const { token, user } = res.data;
      saveSession({ ...user, token, method: 'Salesforce' }, rememberEmail);
      navigate('/account');
    } catch (err) {
      setNotice(err?.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUsernameLogin(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const username = String(data.get('username') ?? '').trim();
    const password = String(data.get('password') ?? '');
    if (!username || !password) {
      setNotice('Please enter your username and password.');
      return;
    }
    setSubmitting(true);
    setNotice('');
    try {
      const res = await api.post('/api/auth/login', {
        username,
        password,
        method: 'Salesforce',
      });
      const { token, user } = res.data;
      saveSession({ ...user, token, method: 'Salesforce' }, rememberUser);
      navigate('/account');
    } catch (err) {
      setNotice(err?.message || 'Unable to log in right now.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCustomDomain(event) {
    event.preventDefault();
    const clean = customDomain
      .trim()
      .replace(/^https?:\/\//i, '')
      .replace(/\.my\.salesforce\.com.*$/i, '');
    if (!clean) {
      setNotice('Enter your custom domain name.');
      return;
    }
    setNotice(
      `Custom domain "${clean}.my.salesforce.com" uses your Salesforce email and password. Sign in below.`,
    );
    setMode('username');
  }

  async function handleForgot(event) {
    event.preventDefault();
    const username = String(new FormData(event.currentTarget).get('forgotUsername') ?? '').trim();
    if (!username) {
      setNotice('Enter your email address.');
      return;
    }
    setNotice(
      'Password reset emails are disabled. Please sign in with your registered password or create a new account.',
    );
  }

  const sanitizedDomain =
    customDomain
      .trim()
      .replace(/^https?:\/\//i, '')
      .replace(/\.my\.salesforce\.com.*$/i, '') || 'domain';

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left 50% Login Column */}
      <section className="flex flex-col items-center justify-between bg-[#f4f6f9] px-4 py-10 sm:px-6">
        <div className="flex w-full flex-1 flex-col items-center justify-center">
          {mode === 'email' ? (
            <div className="w-full max-w-[23.75rem] overflow-hidden rounded-md border border-[#d8dde6] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.06)]">
              <div className="px-7 pt-8 pb-6">
                <Link to="/" className="mx-auto block w-fit" aria-label="Back to Salesforce home">
                  <img src={IDENTITY_LOGO} alt="Salesforce" className="mx-auto h-14 w-auto" />
                </Link>

                <h1 className="mt-5 text-center font-display text-[22px] font-normal text-[#16325c]">
                  Log In with Email
                </h1>

                <form className="mt-6" noValidate onSubmit={handleEmailLogin}>
                  <label htmlFor="sf-email" className="block text-xs font-semibold text-[#3e3e3c]">
                    Email
                  </label>
                  <input
                    id="sf-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address..."
                    onChange={() => notice && setNotice('')}
                    className="mt-1.5 block h-10 w-full rounded border border-[#c9c9c9] bg-white px-3 text-sm text-[#181818] outline-none transition-colors placeholder:text-[#706e6b] focus-visible:border-[#005fb2] focus-visible:ring-2 focus-visible:ring-[#005fb2]/25"
                  />

                  <label htmlFor="sf-email-password" className="mt-3.5 block text-xs font-semibold text-[#3e3e3c]">
                    Password
                  </label>
                  <input
                    id="sf-email-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter your password..."
                    onChange={() => notice && setNotice('')}
                    className="mt-1.5 block h-10 w-full rounded border border-[#c9c9c9] bg-white px-3 text-sm text-[#181818] outline-none transition-colors placeholder:text-[#706e6b] focus-visible:border-[#005fb2] focus-visible:ring-2 focus-visible:ring-[#005fb2]/25"
                  />

                  <label className="mt-3.5 flex items-center gap-2 text-xs text-[#3e3e3c]">
                    <input
                      type="checkbox"
                      checked={rememberEmail}
                      onChange={(event) => setRememberEmail(event.target.checked)}
                      className="h-4 w-4 rounded border-[#c9c9c9] accent-[#0070d2]"
                    />
                    <span>Remember Me</span>
                  </label>

                  {notice ? (
                    <p role="alert" className="mt-3 text-xs font-medium text-[#ba0517]">
                      {notice}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-4 w-full rounded bg-[#0070d2] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005fb2] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submitting ? 'Signing in...' : 'Continue'}
                  </button>
                </form>

                <div className="my-5 flex items-center gap-3 text-xs text-[#706e6b]">
                  <span className="h-px flex-1 bg-[#d8dde6]" />
                  <span>or</span>
                  <span className="h-px flex-1 bg-[#d8dde6]" />
                </div>

                <button
                  type="button"
                  onClick={() => switchMode('username')}
                  className="flex w-full items-center justify-center gap-2 rounded bg-[#0070d2] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005fb2]"
                >
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M10 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm0 1.75c-3.4 0-6.25 1.82-6.25 4.25 0 .55.45 1 1 1h10.5c.55 0 1-.45 1-1 0-2.43-2.85-4.25-6.25-4.25Z" />
                  </svg>
                  <span>Log In with Username</span>
                </button>
              </div>

              <div className="border-t border-[#e5e8ee] bg-[#f4f6f9] px-7 py-5 text-center">
                <div className="flex items-center justify-center gap-3 text-xs text-[#3e3e3c]">
                  <span>Not a customer?</span>
                  <Link
                    to="/get-started"
                    className="rounded border border-[#c9c9c9] bg-white px-3.5 py-1.5 font-medium text-[#0070d2] no-underline transition-colors hover:bg-[#f8f9fb]"
                  >
                    Try for Free
                  </Link>
                </div>

                <p className="mt-4 text-[11px] text-[#706e6b]">
                  © 2026 Salesforce, Inc. All rights reserved.{' '}
                  <a
                    href="/company/privacy"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#0070d2] underline"
                  >
                    Privacy
                  </a>
                </p>

                <p className="mt-2.5 text-xs">
                  <Link to="/signup" className="text-[#0070d2] hover:underline">
                    Create account
                  </Link>
                  <span className="mx-2 text-[#706e6b]">·</span>
                  <Link to="/login/marketing-cloud" className="text-[#0070d2] hover:underline">
                    Marketing Cloud login
                  </Link>
                  <span className="mx-2 text-[#706e6b]">·</span>
                  <Link to="/login/trailblazer" className="text-[#0070d2] hover:underline">
                    Trailblazer account
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-[23.75rem]">
              <Link to="/" className="mx-auto mb-5 block w-fit" aria-label="Back to Salesforce home">
                <img src={CLASSIC_LOGO} alt="Salesforce" className="mx-auto h-16 w-auto" />
              </Link>

              <div className="rounded border border-[#d8dde6] bg-white p-6 shadow-[0_2px_6px_rgba(0,0,0,0.06)]">
                {mode === 'username' ? (
                  <>
                    <h1
                      className="text-center font-display text-xl font-semibold"
                      style={{ color: '#032d60' }}
                    >
                      Salesforce login
                    </h1>

                    <form className="mt-5" noValidate onSubmit={handleUsernameLogin}>
                      <label htmlFor="sf-username" className="block text-xs text-[#54698d]">
                        Username
                      </label>
                      <input
                        id="sf-username"
                        name="username"
                        autoComplete="username"
                        onChange={() => notice && setNotice('')}
                        className="mt-1 mb-4 block h-10 w-full rounded border border-[#c9c9c9] bg-white px-3 text-sm text-[#181818] outline-none transition-colors focus-visible:border-[#005fb2] focus-visible:ring-2 focus-visible:ring-[#005fb2]/25"
                      />

                      <label htmlFor="sf-password" className="block text-xs text-[#54698d]">
                        Password
                      </label>
                      <input
                        id="sf-password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        onChange={() => notice && setNotice('')}
                        className="mt-1 block h-10 w-full rounded border border-[#c9c9c9] bg-white px-3 text-sm text-[#181818] outline-none transition-colors focus-visible:border-[#005fb2] focus-visible:ring-2 focus-visible:ring-[#005fb2]/25"
                      />

                      {notice ? (
                        <p role="alert" className="mt-3 text-xs font-medium text-[#ba0517]">
                          {notice}
                        </p>
                      ) : null}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="mt-4 w-full rounded bg-[#0070d2] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005fb2] disabled:cursor-not-allowed disabled:opacity-65"
                      >
                        {submitting ? 'Logging in...' : 'Log In'}
                      </button>

                      <label className="mt-3.5 flex items-center gap-2 text-xs text-[#3e3e3c]">
                        <input
                          type="checkbox"
                          checked={rememberUser}
                          onChange={(event) => setRememberUser(event.target.checked)}
                          className="h-4 w-4 rounded border-[#c9c9c9] accent-[#0070d2]"
                        />
                        <span>Remember me</span>
                      </label>
                    </form>

                    <div className="mt-4 flex items-center justify-between border-t border-[#e5e8ee] pt-4 text-xs">
                      <button
                        type="button"
                        onClick={() => switchMode('forgot')}
                        className="text-[#0070d2] hover:underline"
                      >
                        Forgot Your Password?
                      </button>
                      <button
                        type="button"
                        onClick={() => switchMode('domain')}
                        className="text-[#0070d2] hover:underline"
                      >
                        Use Custom Domain
                      </button>
                    </div>

                    <div className="my-4 flex items-center gap-3 text-xs text-[#706e6b]">
                      <span className="h-px flex-1 bg-[#d8dde6]" />
                      <span>or</span>
                      <span className="h-px flex-1 bg-[#d8dde6]" />
                    </div>

                    <button
                      type="button"
                      onClick={() => switchMode('email')}
                      className="flex w-full items-center justify-center gap-2 rounded bg-[#0070d2] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005fb2]"
                    >
                      <img src={EMAIL_ICON} alt="" className="h-4 w-4 brightness-0 invert" />
                      <span>Log In with Email</span>
                    </button>
                  </>
                ) : null}

                {mode === 'domain' ? (
                  <form noValidate onSubmit={handleCustomDomain}>
                    <h1
                      className="font-display text-xl font-semibold"
                      style={{ color: '#032d60' }}
                    >
                      Use Custom Domain
                    </h1>
                    <p className="mt-2 text-xs leading-5 text-[#3e3e3c]">
                      To go to your company&apos;s login page, enter the custom domain name.
                    </p>

                    <label
                      htmlFor="sf-custom-domain"
                      className="mt-4 block text-xs font-medium text-[#54698d]"
                    >
                      Custom Domain
                    </label>
                    <input
                      id="sf-custom-domain"
                      value={customDomain}
                      onChange={(event) => {
                        setCustomDomain(event.target.value);
                        if (notice) setNotice('');
                      }}
                      placeholder="your-company"
                      className="mt-1 block h-10 w-full rounded border border-[#c9c9c9] bg-white px-3 text-sm text-[#181818] outline-none focus-visible:border-[#005fb2] focus-visible:ring-2 focus-visible:ring-[#005fb2]/25"
                    />
                    <p className="mt-2 truncate text-xs text-[#54698d]">
                      https://<span className="font-semibold text-[#032d60]">{sanitizedDomain}</span>
                      .my.salesforce.com
                    </p>

                    {notice ? (
                      <p role="alert" className="mt-2.5 text-xs font-medium text-[#ba0517]">
                        {notice}
                      </p>
                    ) : null}

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => switchMode('username')}
                        className="rounded border border-[#c9c9c9] bg-white py-2 text-sm font-medium text-[#0070d2] transition-colors hover:bg-[#f8f9fb]"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="rounded bg-[#0070d2] py-2 text-sm font-semibold text-white transition-colors hover:bg-[#005fb2]"
                      >
                        Continue
                      </button>
                    </div>
                  </form>
                ) : null}

                {mode === 'forgot' ? (
                  <form noValidate onSubmit={handleForgot}>
                    <h1
                      className="font-display text-xl font-semibold"
                      style={{ color: '#032d60' }}
                    >
                      Forgot Your Password
                    </h1>
                    <p className="mt-2 text-xs leading-5 text-[#3e3e3c]">
                      Having trouble logging in? Enter your Salesforce username and we&apos;ll send
                      you a reset link.
                    </p>

                    <label
                      htmlFor="sf-forgot-username"
                      className="mt-4 block text-xs font-medium text-[#54698d]"
                    >
                      Username
                    </label>
                    <input
                      id="sf-forgot-username"
                      name="forgotUsername"
                      className="mt-1 block h-10 w-full rounded border border-[#c9c9c9] bg-white px-3 text-sm text-[#181818] outline-none focus-visible:border-[#005fb2] focus-visible:ring-2 focus-visible:ring-[#005fb2]/25"
                    />

                    {notice ? (
                      <p role="status" className="mt-3 text-xs text-[#032d60]">
                        {notice}
                      </p>
                    ) : null}

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => switchMode('username')}
                        className="rounded border border-[#c9c9c9] bg-white py-2 text-sm font-medium text-[#0070d2] transition-colors hover:bg-[#f8f9fb]"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="rounded bg-[#0070d2] py-2 text-sm font-semibold text-white transition-colors hover:bg-[#005fb2]"
                      >
                        Continue
                      </button>
                    </div>
                  </form>
                ) : null}
              </div>

              <div className="mt-5 flex items-center justify-center gap-3 text-xs text-[#3e3e3c]">
                <span>Not a customer?</span>
                <Link
                  to="/get-started"
                  className="rounded border border-[#d8dde6] bg-white px-4 py-2 font-medium text-[#0070d2] no-underline transition-colors hover:bg-[#f8f9fb]"
                >
                  Try for Free
                </Link>
              </div>
            </div>
          )}
        </div>

        {mode !== 'email' ? (
          <footer className="mt-8 text-center text-[11px] text-[#706e6b]">
            <p>
              © 2026 Salesforce, Inc. All rights reserved. |{' '}
              <a
                href="/company/privacy"
                target="_blank"
                rel="noreferrer"
                className="text-[#0070d2] underline"
              >
                Privacy
              </a>
            </p>
            <p className="mt-2 text-xs">
              <Link to="/login/marketing-cloud" className="text-[#0070d2] hover:underline">
                Marketing Cloud login
              </Link>
              <span className="mx-2 text-[#706e6b]">·</span>
              <Link to="/login/trailblazer" className="text-[#0070d2] hover:underline">
                Trailblazer account
              </Link>
            </p>
          </footer>
        ) : null}
      </section>

      {/* Right 50% Live Salesforce Promo Column */}
      <section className="relative flex flex-col justify-between overflow-hidden bg-white">
        <img
          src={PROMO_BG}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[33rem] flex-1 flex-col justify-center px-6 py-12 sm:px-10 lg:py-14">
          <h2
            className="font-display text-3xl leading-[1.16] font-semibold tracking-[-0.02em] sm:text-[38px]"
            style={{ color: '#032d60' }}
          >
            Get Salesforce for free. No credit card required, no software to install.
          </h2>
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
              alt="Salesforce Free CRM product interface preview"
              className="mx-auto h-auto w-full max-w-[460px] object-contain drop-shadow-[0_12px_28px_rgba(3,45,96,0.16)]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
