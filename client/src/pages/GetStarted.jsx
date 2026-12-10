import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLegalFooter from '../components/layout/AuthLegalFooter.jsx';
import { api } from '../lib/api.js';
import { saveSession } from '../lib/session.js';

const LOGO_SRC =
  'https://c.salesforce.com/digital/@sfdc-www-emu/idx-assets/v1-stable/images/salesforce_logo.svg';
const CLOUD_SRC =
  'https://c.salesforce.com/digital/@sfdc-www-emu/idx-assets/v1-stable/images/cloud.svg';

function SalesforceOrgSkeleton() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Dimmed Salesforce CRM Workspace Skeleton */}
      <div className="flex h-full w-full flex-col bg-[#eef3f8] opacity-75">
        {/* Global header bar skeleton */}
        <div className="flex h-14 items-center justify-between border-b border-[#d4dfec] bg-white/90 px-5">
          <div className="flex items-center gap-4">
            <img src={CLOUD_SRC} alt="" className="h-7 w-auto opacity-85" />
            <div className="h-7 w-64 rounded-md border border-[#d5e0ec] bg-[#f4f7fb]" />
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <div className="h-6 w-6 rounded-full bg-[#dce6f2]" />
            <div className="h-6 w-6 rounded-full bg-[#dce6f2]" />
            <div className="h-7 w-7 rounded-full bg-[#c9d8ea]" />
          </div>
        </div>

        {/* Workspace body skeleton */}
        <div className="flex min-h-0 flex-1">
          {/* Left vertical navigation rail */}
          <div className="hidden w-14 flex-col items-center gap-5 border-r border-[#d4dfec] bg-[#0b2e59]/10 py-5 sm:flex">
            {[0, 1, 2, 3, 4, 5].map((dot) => (
              <span key={dot} className="h-6 w-6 rounded-md bg-[#b6c7dc]" />
            ))}
          </div>

          {/* Dashboard cards skeleton */}
          <div className="grid flex-1 gap-5 p-6 lg:grid-cols-3">
            {[0, 1, 2].map((card) => (
              <div
                key={card}
                className="flex flex-col gap-3 rounded-xl border border-[#d6e0ec] bg-white/80 p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-[#d3e1f1]" />
                  <div className="space-y-2">
                    <div className="h-3 w-32 rounded bg-[#c8d8ea]" />
                    <div className="h-2.5 w-20 rounded bg-[#dde7f3]" />
                  </div>
                </div>
                <div className="mt-2 space-y-2.5">
                  <div className="h-3 w-full rounded bg-[#e1eaf5]" />
                  <div className="h-3 w-5/6 rounded bg-[#e1eaf5]" />
                  <div className="h-3 w-2/3 rounded bg-[#e1eaf5]" />
                </div>
              </div>
            ))}

            <div className="rounded-xl border border-[#d6e0ec] bg-white/80 p-6 lg:col-span-2">
              <div className="h-3.5 w-44 rounded bg-[#c8d8ea]" />
              <div className="mt-6 flex items-end gap-5">
                <div className="h-28 w-14 rounded-t-md bg-[#d2e2f4]" />
                <div className="h-40 w-14 rounded-t-md bg-[#bfd6f0]" />
                <div className="h-24 w-14 rounded-t-md bg-[#d2e2f4]" />
                <div className="h-44 w-14 rounded-t-md bg-[#b5d0ee]" />
                <div className="h-32 w-14 rounded-t-md bg-[#d2e2f4]" />
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-[#d6e0ec] bg-white/80 p-6">
              <div className="h-36 w-36 rounded-full border-[18px] border-[#c8dcf2] border-t-[#9bc1eb]" />
              <div className="mt-4 h-3 w-32 rounded bg-[#d5e2f0]" />
            </div>
          </div>
        </div>
      </div>

      {/* Cool translucent scrim matching tbid.digital.salesforce.com */}
      <div className="absolute inset-0 bg-[#b8c4d4]/60 backdrop-blur-[1.5px]" />
    </div>
  );
}

export default function GetStarted() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleNext(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const password = String(formData.get('password') ?? '');

    if (!name) {
      setError('Enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await api.post('/api/auth/register', {
        name,
        email,
        password,
      });
      const { token, user } = res.data;
      saveSession({ ...user, token }, true);

      await api
        .post('/api/leads', {
          source: 'starter-trial',
          email,
          productInterest: 'Starter Suite',
        })
        .catch(() => {});

      navigate('/onboarding');
    } catch (err) {
      setError(err?.message || 'Unable to start your free trial right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#eef3f8]">
      <main className="relative flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
        <SalesforceOrgSkeleton />

        <div className="relative z-10 w-full max-w-[29rem] rounded-2xl bg-white px-6 py-9 shadow-[0_14px_44px_rgba(3,45,96,0.18)] sm:px-10 sm:py-10">
          <Link
            to="/"
            className="mx-auto block w-fit"
            aria-label="Back to Salesforce home"
          >
            <img src={LOGO_SRC} alt="Salesforce" className="mx-auto h-14 w-auto" />
          </Link>

          <h1
            className="mt-5 text-center font-display text-[26px] leading-[1.2] font-semibold tracking-[-0.015em]"
            style={{ color: '#032d60' }}
          >
            Let’s get you into your Starter free trial.
          </h1>
          <p className="mt-3 text-center text-[15px] leading-6 text-[#181818]">
            No credit card required, no software to install. Just takes a few minutes.
          </p>

          <form className="mt-6 space-y-4" noValidate onSubmit={handleNext}>
            <div>
              <label htmlFor="trial-name" className="block text-sm font-medium text-[#181818]">
                Full name
              </label>
              <input
                id="trial-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Jane Doe"
                onChange={() => error && setError('')}
                className="mt-1.5 block h-11 w-full rounded border border-[#747474] bg-white px-3 text-[15px] text-[#181818] outline-none transition-colors placeholder:text-[#706e6b] hover:border-[#032d60] focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
              />
            </div>

            <div>
              <label htmlFor="trial-email" className="block text-sm font-medium text-[#181818]">
                Business email
              </label>
              <input
                id="trial-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@business-email.com"
                onChange={() => error && setError('')}
                className="mt-1.5 block h-11 w-full rounded border border-[#747474] bg-white px-3 text-[15px] text-[#181818] outline-none transition-colors placeholder:text-[#706e6b] hover:border-[#032d60] focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
              />
            </div>

            <div>
              <label htmlFor="trial-password" className="block text-sm font-medium text-[#181818]">
                Password
              </label>
              <input
                id="trial-password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                onChange={() => error && setError('')}
                className="mt-1.5 block h-11 w-full rounded border border-[#747474] bg-white px-3 text-[15px] text-[#181818] outline-none transition-colors placeholder:text-[#706e6b] hover:border-[#032d60] focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
              />
            </div>

            {error ? (
              <p role="alert" className="rounded-lg border border-[#ba0517]/25 bg-[#fef1ee] px-3 py-2 text-xs font-medium text-[#ba0517]">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full cursor-pointer rounded-full bg-[#066afe] py-3 font-display text-[15px] font-semibold text-white transition-colors hover:bg-[#0155cc] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {submitting ? 'Creating your trial...' : 'Next'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm leading-6 text-[#181818]">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#0b5fff] underline underline-offset-2 hover:text-[#032d60]"
            >
              Log in
            </Link>
          </p>

          <p className="mt-3 text-center text-xs text-[#555555]">
            Looking for Enterprise Edition?{' '}
            <Link
              to="/free-trial/sales"
              className="font-medium text-[#0b5fff] underline underline-offset-2 hover:text-[#032d60]"
            >
              Start a 30-day Sales trial
            </Link>
          </p>
        </div>
      </main>

      <AuthLegalFooter theme="light" includeAddress />
    </div>
  );
}
