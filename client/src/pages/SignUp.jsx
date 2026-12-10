import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLegalFooter from '../components/layout/AuthLegalFooter.jsx';
import { api } from '../lib/api.js';
import { saveSession } from '../lib/session.js';

const LOGO_SRC =
  'https://a.sfdcstatic.com/digital/@sfdc-www-emu/idx-assets/v1-stable/images/salesforce_logo.svg';

export default function SignUp() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function clearError(field) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setApiError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const firstName = String(data.get('firstName') ?? '').trim();
    const lastName = String(data.get('lastName') ?? '').trim();
    const company = String(data.get('company') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const password = String(data.get('password') ?? '');
    const confirmPassword = String(data.get('confirmPassword') ?? '');

    const nextErrors = {};
    if (!firstName) nextErrors.firstName = 'Enter first name.';
    if (!lastName) nextErrors.lastName = 'Enter last name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter valid email address.';
    }
    if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    setApiError('');
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await api.post('/api/auth/register', {
        name: `${firstName} ${lastName}`.trim(),
        firstName,
        lastName,
        company,
        email,
        password,
        confirmPassword,
      });
      const { token, user } = res.data;
      saveSession({ ...user, token }, true);
      navigate('/onboarding');
    } catch (err) {
      if (err?.errors) setErrors(err.errors);
      setApiError(err?.message || 'Unable to create your account right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#eef6fe]">
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-[30rem] rounded-2xl bg-white px-6 py-9 shadow-[0_10px_34px_rgba(3,45,96,0.09)] sm:px-10 sm:py-10">
          <Link to="/" className="mx-auto block w-fit" aria-label="Back to Salesforce home">
            <img src={LOGO_SRC} alt="Salesforce" className="mx-auto h-14 w-auto" />
          </Link>

          <h1
            className="mt-5 text-center font-display text-[26px] leading-[1.2] font-semibold tracking-[-0.015em]"
            style={{ color: '#032d60' }}
          >
            Sign up for your Salesforce account.
          </h1>
          <p className="mt-2.5 text-center text-sm text-[#444]">
            Create your account with email and password to launch your Guided Setup right away.
          </p>

          <form className="mt-6 space-y-4" noValidate onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="su-firstName" className="block text-sm font-medium text-[#181818]">
                  First name
                </label>
                <input
                  id="su-firstName"
                  name="firstName"
                  autoComplete="given-name"
                  onChange={() => clearError('firstName')}
                  className="mt-1.5 block h-11 w-full rounded border border-[#747474] px-3 text-sm text-[#181818] outline-none focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
                />
                {errors.firstName ? (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#ba0517]">
                    {errors.firstName}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="su-lastName" className="block text-sm font-medium text-[#181818]">
                  Last name
                </label>
                <input
                  id="su-lastName"
                  name="lastName"
                  autoComplete="family-name"
                  onChange={() => clearError('lastName')}
                  className="mt-1.5 block h-11 w-full rounded border border-[#747474] px-3 text-sm text-[#181818] outline-none focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
                />
                {errors.lastName ? (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#ba0517]">
                    {errors.lastName}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor="su-company" className="block text-sm font-medium text-[#181818]">
                Company (optional)
              </label>
              <input
                id="su-company"
                name="company"
                autoComplete="organization"
                className="mt-1.5 block h-11 w-full rounded border border-[#747474] px-3 text-sm text-[#181818] outline-none focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
              />
            </div>

            <div>
              <label htmlFor="su-email" className="block text-sm font-medium text-[#181818]">
                Business email
              </label>
              <input
                id="su-email"
                name="email"
                type="email"
                autoComplete="email"
                onChange={() => clearError('email')}
                className="mt-1.5 block h-11 w-full rounded border border-[#747474] px-3 text-sm text-[#181818] outline-none focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
              />
              {errors.email ? (
                <p role="alert" className="mt-1 text-xs font-medium text-[#ba0517]">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="su-password" className="block text-sm font-medium text-[#181818]">
                Password
              </label>
              <input
                id="su-password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                onChange={() => clearError('password')}
                className="mt-1.5 block h-11 w-full rounded border border-[#747474] px-3 text-sm text-[#181818] outline-none focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
              />
              {errors.password ? (
                <p role="alert" className="mt-1 text-xs font-medium text-[#ba0517]">
                  {errors.password}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="su-confirm" className="block text-sm font-medium text-[#181818]">
                Confirm password
              </label>
              <input
                id="su-confirm"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                onChange={() => clearError('confirmPassword')}
                className="mt-1.5 block h-11 w-full rounded border border-[#747474] px-3 text-sm text-[#181818] outline-none focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
              />
              {errors.confirmPassword ? (
                <p role="alert" className="mt-1 text-xs font-medium text-[#ba0517]">
                  {errors.confirmPassword}
                </p>
              ) : null}
            </div>

            {apiError ? (
              <p
                role="alert"
                className="rounded-lg border border-[#ba0517]/25 bg-[#fef1ee] px-3.5 py-2.5 text-xs font-medium text-[#ba0517]"
              >
                {apiError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-[#066afe] text-sm font-bold text-white transition-colors hover:bg-[#022ac0] disabled:opacity-65"
            >
              {submitting ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#181818]">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#0176d3] underline hover:text-[#032d60]">
              Log in
            </Link>
          </p>
        </div>
      </main>
      <AuthLegalFooter theme="light" />
    </div>
  );
}
