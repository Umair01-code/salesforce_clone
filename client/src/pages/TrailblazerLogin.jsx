import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLegalFooter from '../components/layout/AuthLegalFooter.jsx';
import { api } from '../lib/api.js';
import { saveSession } from '../lib/session.js';

const LOGO_SRC =
  'https://a.sfdcstatic.com/digital/@sfdc-www-emu/idx-assets/v1-stable/images/salesforce_logo.svg';

export default function TrailblazerLogin() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') ?? '').trim();
    const password = String(formData.get('password') ?? '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Enter your password.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await api.post('/api/auth/login', {
        email,
        password,
      });
      const { token, user } = res.data;
      saveSession({ ...user, token }, true);
      navigate('/account');
    } catch (err) {
      setError(err?.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#eef6fe]">
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-[29rem] rounded-2xl bg-white px-6 py-9 shadow-[0_10px_34px_rgba(3,45,96,0.09)] sm:px-10 sm:py-10">
          <Link to="/" className="mx-auto block w-fit" aria-label="Back to Salesforce home">
            <img src={LOGO_SRC} alt="Salesforce" className="mx-auto h-14 w-auto" />
          </Link>

          <h1
            className="mt-5 text-center font-display text-[26px] leading-[1.2] font-semibold tracking-[-0.015em]"
            style={{ color: '#032d60' }}
          >
            Hello, Trailblazer! Log in to your account.
          </h1>
          <p className="mt-3 text-center text-[15px] text-[#181818]">
            Sign in with your registered email and password.
          </p>

          <form className="mt-6 space-y-4" noValidate onSubmit={handleSubmit}>
            <div>
              <label htmlFor="tb-email" className="block text-sm font-medium text-[#181818]">
                Email
              </label>
              <input
                id="tb-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@business-email.com"
                onChange={() => error && setError('')}
                className="mt-1.5 block h-11 w-full rounded border border-[#747474] px-3 text-[15px] text-[#181818] outline-none transition-colors focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
              />
            </div>

            <div>
              <label htmlFor="tb-password" className="block text-sm font-medium text-[#181818]">
                Password
              </label>
              <input
                id="tb-password"
                name="password"
                type="password"
                autoComplete="current-password"
                onChange={() => error && setError('')}
                className="mt-1.5 block h-11 w-full rounded border border-[#747474] px-3 text-[15px] text-[#181818] outline-none transition-colors focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
              />
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-lg border border-[#ba0517]/25 bg-[#fef1ee] px-3.5 py-2.5 text-xs font-medium text-[#ba0517]"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="w-full cursor-pointer rounded-full bg-[#066afe] py-3 font-display text-[15px] font-semibold text-white transition-colors hover:bg-[#022ac0] disabled:opacity-65"
            >
              {submitting ? 'Logging in…' : 'Log In'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#181818]">
            New to Salesforce?{' '}
            <Link to="/signup" className="font-semibold text-[#0176d3] underline hover:text-[#032d60]">
              Sign up
            </Link>{' '}
            or{' '}
            <Link to="/get-started" className="font-semibold text-[#0176d3] underline hover:text-[#032d60]">
              Start free trial
            </Link>
          </p>
        </div>
      </main>
      <AuthLegalFooter theme="light" />
    </div>
  );
}
