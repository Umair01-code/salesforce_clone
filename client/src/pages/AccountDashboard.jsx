import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import { api } from '../lib/api.js';
import { clearSession, saveSession, useSession } from '../lib/session.js';

function readOnboarding() {
  try {
    const raw = localStorage.getItem('sf-clone-onboarding-state');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function AccountDashboard() {
  const navigate = useNavigate();
  const session = useSession();

  const [profile, setProfile] = useState(session);
  const [onboarding] = useState(() => readOnboarding());
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const sessionToken = session?.token || '';
  const hasSession = Boolean(session);

  useEffect(() => {
    if (!hasSession) {
      navigate('/login', { replace: true });
      return undefined;
    }

    let active = true;

    Promise.all([
      api.get('/api/auth/me').catch(() => null),
      api.get('/api/leads/mine').catch(() => null),
    ])
      .then(([meRes, leadsRes]) => {
        if (!active) return;
        if (meRes?.data?.user) {
          setProfile(meRes.data.user);
          saveSession({ ...meRes.data.user, token: sessionToken }, true);
        }
        if (Array.isArray(leadsRes?.data?.items)) {
          setLeads(leadsRes.data.items);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [navigate, hasSession, sessionToken]);

  if (!session) return null;

  async function handleSaveProfile(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const res = await api.patch('/api/auth/profile', {
        firstName: String(data.get('firstName') ?? '').trim(),
        lastName: String(data.get('lastName') ?? '').trim(),
        company: String(data.get('company') ?? '').trim(),
      });
      setProfile(res.data.user);
      saveSession({ ...res.data.user, token: session.token }, true);
      setMessage('Your Trailblazer profile has been updated.');
    } catch (err) {
      setError(err?.message || 'Unable to update profile.');
    } finally {
      setSaving(false);
    }
  }

  function handleLogout() {
    api.post('/api/auth/logout').catch(() => {});
    clearSession();
    navigate('/');
  }

  return (
    <div className="min-h-[70vh] bg-[#f4f8fe] py-12 md:py-16">
      <div className="container-page max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#032d60] p-7 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#90d0fe]">
              Trailblazer Account
            </p>
            <h1 className="mt-1 font-display text-3xl font-semibold" style={{ color: '#ffffff' }}>
              Welcome{profile?.firstName ? `, ${profile.firstName}` : ''}
            </h1>
            <p className="mt-1 text-sm text-white/85">{profile?.email || session.email}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-[#2e844a] px-3 py-0.5 text-xs font-bold text-white">
                Active Account
              </span>
              <Link
                to="/onboarding"
                className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-semibold text-white no-underline hover:bg-white/25"
                style={{ color: '#ffffff' }}
              >
                {onboarding?.completed ? 'Revisit Guided Setup' : 'Launch Guided Setup →'}
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-fit rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
          >
            Sign out
          </button>
        </div>

        {onboarding?.goals?.length ? (
          <section className="mt-6 rounded-2xl border border-[#0176d3]/15 bg-white p-6 shadow-[0_6px_24px_rgba(3,45,96,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#0176d3] uppercase">
                  Getting Started • Your Selected Org Goals
                </p>
                <p className="mt-1 text-sm text-[#444]">
                  {onboarding.jobTitle ? `${onboarding.jobTitle}` : 'Trailblazer'}
                  {onboarding.company ? ` • ${onboarding.company}` : ''}
                  {onboarding.country ? ` • ${onboarding.country}` : ''}
                </p>
              </div>
              <Link
                to="/onboarding"
                className="text-xs font-semibold text-[#0176d3] underline hover:text-[#032d60]"
              >
                Update setup preferences
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {onboarding.goals.map((goal) => (
                <span
                  key={goal}
                  className="rounded-full bg-[#eaf5fe] px-3 py-1 text-xs font-semibold text-[#032d60]"
                >
                  ✓ {goal}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Profile Editor */}
          <section className="rounded-2xl bg-white p-6 shadow-[0_6px_24px_rgba(3,45,96,0.08)] sm:p-8">
            <h2 className="font-display text-xl font-semibold" style={{ color: '#032d60' }}>
              Account Details
            </h2>
            <p className="mt-1 text-sm text-[#444]">
              Manage your saved Salesforce &amp; Trailblazer account preferences.
            </p>

            <form className="mt-5 space-y-4" onSubmit={handleSaveProfile}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="acc-firstName" className="block text-xs font-semibold text-[#181818]">
                    First name
                  </label>
                  <input
                    id="acc-firstName"
                    name="firstName"
                    defaultValue={profile?.firstName || ''}
                    key={`fn-${profile?.firstName || ''}`}
                    className="mt-1.5 block h-10 w-full rounded border border-[#c9c9c9] px-3 text-sm outline-none focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/25"
                  />
                </div>
                <div>
                  <label htmlFor="acc-lastName" className="block text-xs font-semibold text-[#181818]">
                    Last name
                  </label>
                  <input
                    id="acc-lastName"
                    name="lastName"
                    defaultValue={profile?.lastName || ''}
                    key={`ln-${profile?.lastName || ''}`}
                    className="mt-1.5 block h-10 w-full rounded border border-[#c9c9c9] px-3 text-sm outline-none focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/25"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="acc-company" className="block text-xs font-semibold text-[#181818]">
                  Company
                </label>
                <input
                  id="acc-company"
                  name="company"
                  defaultValue={profile?.company || ''}
                  key={`co-${profile?.company || ''}`}
                  className="mt-1.5 block h-10 w-full rounded border border-[#c9c9c9] px-3 text-sm outline-none focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/25"
                />
              </div>

              {message ? (
                <p role="status" className="rounded-lg bg-[#eef9f2] px-3 py-2 text-xs font-medium text-[#1b5e32]">
                  {message}
                </p>
              ) : null}
              {error ? (
                <p role="alert" className="rounded-lg bg-[#fef1f2] px-3 py-2 text-xs font-medium text-[#ba0517]">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-[#066afe] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0155cc] disabled:opacity-65"
              >
                {saving ? 'Saving...' : 'Save changes'}
              </button>
            </form>
          </section>

          {/* Submitted Inquiries & Trials */}
          <section className="rounded-2xl bg-white p-6 shadow-[0_6px_24px_rgba(3,45,96,0.08)] sm:p-8">
            <h2 className="font-display text-xl font-semibold" style={{ color: '#032d60' }}>
              Your Inquiries &amp; Trials
            </h2>
            <p className="mt-1 text-sm text-[#444]">
              Recent contact requests and free trial signups linked to your email.
            </p>

            {loading ? (
              <p className="mt-6 text-sm text-[#5c6b73]">Loading activity...</p>
            ) : leads.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-[#c9c9c9] p-6 text-center">
                <p className="text-sm text-[#444]">No inquiries or trial requests recorded yet.</p>
                <div className="mt-4 flex justify-center gap-3">
                  <Link
                    to="/contact"
                    className="rounded-full bg-[#066afe] px-4 py-2 text-xs font-semibold text-white no-underline hover:bg-[#0155cc]"
                    style={{ color: '#ffffff' }}
                  >
                    Contact Sales
                  </Link>
                  <Link
                    to="/free-trial/sales"
                    className="rounded-full border border-[#032d60] px-4 py-2 text-xs font-semibold text-[#032d60] no-underline hover:bg-[#eaf5fe]"
                  >
                    Start Sales Trial
                  </Link>
                </div>
              </div>
            ) : (
              <ul className="mt-5 space-y-3">
                {leads.map((lead) => (
                  <li
                    key={lead._id}
                    className="rounded-xl border border-[#e5ebf2] bg-[#f9fbfe] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#eaf5fe] px-2.5 py-0.5 text-xs font-bold text-[#032d60]">
                        {lead.source}
                      </span>
                      <span className="text-xs text-[#5c6b73]">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#032d60]">
                      {lead.productInterest || lead.company || 'Salesforce Inquiry'}
                    </p>
                    {lead.comments ? (
                      <p className="mt-1 text-xs text-[#444]">{lead.comments}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
      <AskPiper />
    </div>
  );
}
