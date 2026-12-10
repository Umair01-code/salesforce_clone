import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CoworkerAgentPanel from '../components/org/CoworkerAgentPanel.jsx';
import { api } from '../lib/api.js';
import { clearSession, saveSession, useSession } from '../lib/session.js';

const SALESFORCE_CLOUD_ICON =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/05/logo-salesforce-no-type.svg?w=256';
const CRM_TOUR_WEBM =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-customer360-smb-tour.webm';
const CRM_TOUR_MP4 =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-customer360-smb-tour.mp4';
const CRM_TOUR_POSTER =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agenticphp__customer360-poster.jpg?w=1024';

const NAV_MODULES = [
  { id: 'home', label: 'Home' },
  { id: 'contacts', label: 'Contacts' },
  { id: 'accounts', label: 'Accounts' },
  { id: 'sales', label: 'Sales' },
  { id: 'service', label: 'Service' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'commerce', label: 'Commerce' },
  { id: 'account', label: 'Your Account' },
  { id: 'automation', label: 'Automation' },
];

const GUIDED_WORKFLOWS = [
  {
    id: 'lead',
    module: 'sales',
    title: 'Sales: Process Your First Lead',
    description: 'Manage a lead from start to conversion',
    iconBg: 'bg-[#d8f3ef] text-[#056761]',
    icon: 'star',
  },
  {
    id: 'deal',
    module: 'sales',
    title: 'Sales: Close Your First Deal',
    description: 'Work an opportunity from qualification through close',
    iconBg: 'bg-[#d4f5ee] text-[#047857]',
    icon: 'crown',
  },
  {
    id: 'marketing',
    module: 'marketing',
    title: 'Marketing: Send Your First Marketing Email',
    description: 'Design and deploy a promotional email in minutes',
    iconBg: 'bg-[#fef3c7] text-[#b45309]',
    icon: 'mail',
  },
  {
    id: 'service',
    module: 'service',
    title: 'Service: Resolve Your First Case',
    description: 'Track and close a customer support ticket',
    iconBg: 'bg-[#dbeafe] text-[#0176d3]',
    icon: 'support',
  },
];

const DEAL_STAGES = ['Qualification', 'Proposal / Quote', 'Negotiation', 'Closed Won'];

function readOnboarding() {
  try {
    const raw = localStorage.getItem('sf-clone-onboarding-state');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function RailIcon({ id }) {
  const cls = 'h-5 w-5';
  switch (id) {
    case 'home':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
          <path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z" />
        </svg>
      );
    case 'contacts':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
          <path d="M16 11a3.5 3.5 0 1 0-3.5-3.5A3.5 3.5 0 0 0 16 11zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.67 0-6 1.34-6 4v2h10v-2c0-1.5.75-2.67 1.88-3.44A10.7 10.7 0 0 0 8 13zm8 0c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      );
    case 'accounts':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
          <path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v4h3a2 2 0 0 1 2 2v10h-6v-4h-4v4H4zm4-14v2h2V7H8zm0 4v2h2v-2H8zm4-4v2h2V7h-2zm4 6v2h2v-2h-2z" />
        </svg>
      );
    case 'sales':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M7 13l3-3 3 2 4-5M8 21h8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'service':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M12 20.5s-7.5-4.7-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.9c0 5.5-7.5 10.2-7.5 10.2z" />
        </svg>
      );
    case 'marketing':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5M11 8v6M8 11h6" strokeLinecap="round" />
        </svg>
      );
    case 'commerce':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M3 4h2.5l2.2 10.5h10.8l2-7.5H6.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9.5" cy="19" r="1.5" fill="currentColor" />
          <circle cx="17.5" cy="19" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'account':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <circle cx="12" cy="9.5" r="2.5" />
          <path d="M8 17c.8-2 2.2-3 4-3s3.2 1 4 3" strokeLinecap="round" />
        </svg>
      );
    case 'automation':
    default:
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M4 8c3-3 5-3 8 0s5 3 8 0M4 13c3-3 5-3 8 0s5 3 8 0M4 18c3-3 5-3 8 0s5 3 8 0" strokeLinecap="round" />
        </svg>
      );
  }
}

function WorkflowIcon({ type }) {
  switch (type) {
    case 'star':
      return (
        <svg viewBox="0 0 20 20" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
          <path d="M10 2.5l2.3 4.7 5.2.8-3.8 3.6.9 5.2-4.6-2.4-4.6 2.4.9-5.2-3.8-3.6 5.2-.8L10 2.5z" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 20 20" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
          <path d="M3 14.5l1.2-7L8 10.5 10 6l2 4.5 3.8-3 1.2 7H3zm1 1.5h12v1.5H4V16z" />
        </svg>
      );
    case 'mail':
      return (
        <svg viewBox="0 0 20 20" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
          <path d="M3 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5zm2.2.8L10 9.4l4.8-3.6H5.2z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
          <path d="M10 3a7 7 0 1 0 7 7 7 7 0 0 0-7-7zm0 11a1.2 1.2 0 1 1 1.2-1.2A1.2 1.2 0 0 1 10 14zm1-3.5H9V6.5h2v4z" />
        </svg>
      );
  }
}

export default function SalesforceOrg() {
  const navigate = useNavigate();
  const session = useSession();

  const [activeModule, setActiveModule] = useState('home');
  const [homeTab, setHomeTab] = useState('getting-started');
  const [agentOpen, setAgentOpen] = useState(true);
  const [queuedPrompt, setQueuedPrompt] = useState('');
  const [globalSearch, setGlobalSearch] = useState('');
  const [tourPlaying, setTourPlaying] = useState(false);
  const [tourSlide, setTourSlide] = useState(1);

  const [records, setRecords] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  // Utility popovers
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [todoOpen, setTodoOpen] = useState(false);

  // Add record modal/inline form
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newPriority, setNewPriority] = useState('Medium');
  const [newTodoText, setNewTodoText] = useState('');

  // Profile editor state
  const [profile, setProfile] = useState(session);
  const [savingProfile, setSavingProfile] = useState(false);
  const [onboarding] = useState(() => readOnboarding());

  const sessionToken = session?.token || '';
  const hasSession = Boolean(session);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 3200);
  }

  useEffect(() => {
    if (!hasSession) {
      navigate('/login', { replace: true });
      return undefined;
    }

    let active = true;
    Promise.all([
      api.get('/api/auth/me').catch(() => null),
      api.get('/api/crm').catch(() => null),
      api.get('/api/leads/mine').catch(() => null),
    ])
      .then(([meRes, crmRes, leadsRes]) => {
        if (!active) return;
        if (meRes?.data?.user) {
          setProfile(meRes.data.user);
          saveSession({ ...meRes.data.user, token: sessionToken }, true);
        }
        if (Array.isArray(crmRes?.data?.items)) {
          setRecords(crmRes.data.items);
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

  const byType = useMemo(() => {
    const term = globalSearch.trim().toLowerCase();
    const filtered = term
      ? records.filter((r) =>
          `${r.title} ${r.subtitle} ${r.company} ${r.email} ${r.status} ${r.stage}`
            .toLowerCase()
            .includes(term),
        )
      : records;

    return {
      contact: filtered.filter((r) => r.type === 'contact'),
      account: filtered.filter((r) => r.type === 'account'),
      deal: filtered.filter((r) => r.type === 'deal'),
      case: filtered.filter((r) => r.type === 'case'),
      campaign: filtered.filter((r) => r.type === 'campaign'),
      order: filtered.filter((r) => r.type === 'order'),
      automation: filtered.filter((r) => r.type === 'automation'),
      todo: records.filter((r) => r.type === 'todo'),
    };
  }, [records, globalSearch]);

  if (!session) return null;

  const displayName = profile?.name || session.name || session.email || 'Trailblazer';
  const firstName = profile?.firstName || displayName.split(/\s+/)[0] || 'Trailblazer';
  const openPipeline = byType.deal
    .filter((d) => d.status !== 'Closed Won')
    .reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
  const closedWon = byType.deal
    .filter((d) => d.status === 'Closed Won')
    .reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
  const openCasesCount = byType.case.filter((c) => c.status !== 'Closed').length;
  const activeFlowsCount = byType.automation.filter((a) => a.active).length;

  function handleAskFromSearch(event) {
    event?.preventDefault?.();
    const q = globalSearch.trim();
    setAgentOpen(true);
    if (q) {
      setQueuedPrompt(q);
      setGlobalSearch('');
    }
  }

  function handleLogout() {
    api.post('/api/auth/logout').catch(() => {});
    clearSession();
    navigate('/');
  }

  async function handleCreateRecord(event, type) {
    event.preventDefault();
    if (!newTitle.trim()) return;
    const payload = {
      type,
      title: newTitle.trim(),
      subtitle: newSubtitle.trim(),
      email: newEmail.trim(),
      phone: newPhone.trim(),
      company: newCompany.trim(),
      amount: Number(newAmount) || 0,
      priority: newPriority,
      stage: type === 'deal' ? 'Qualification' : '',
      status:
        type === 'case'
          ? 'New'
          : type === 'deal'
            ? 'Open'
            : type === 'order'
              ? 'Processing'
              : 'Active',
      active: true,
    };

    try {
      const res = await api.post('/api/crm', payload);
      if (res?.data) {
        setRecords((prev) => [res.data, ...prev]);
        showToast(`Created new ${type}: ${res.data.title}`);
      }
    } catch {
      const localItem = { ...payload, _id: `local_${Date.now()}`, createdAt: new Date().toISOString() };
      setRecords((prev) => [localItem, ...prev]);
      showToast(`Saved ${type} locally.`);
    }

    setNewTitle('');
    setNewSubtitle('');
    setNewEmail('');
    setNewPhone('');
    setNewCompany('');
    setNewAmount('');
    setCreateOpen(false);
  }

  async function handlePatchRecord(id, updates, message) {
    setRecords((prev) => prev.map((r) => (r._id === id ? { ...r, ...updates } : r)));
    try {
      await api.patch(`/api/crm/${id}`, updates);
      if (message) showToast(message);
    } catch {
      if (message) showToast(message);
    }
  }

  async function handleDeleteRecord(id) {
    setRecords((prev) => prev.filter((r) => r._id !== id));
    api.delete(`/api/crm/${id}`).catch(() => {});
    showToast('Record deleted.');
  }

  async function handleAddTodo(event) {
    event.preventDefault();
    const title = newTodoText.trim();
    if (!title) return;
    setNewTodoText('');
    try {
      const res = await api.post('/api/crm', {
        type: 'todo',
        title,
        subtitle: `${activeModule.toUpperCase()} • Just added`,
        completed: false,
      });
      if (res?.data) setRecords((prev) => [res.data, ...prev]);
    } catch {
      setRecords((prev) => [
        { _id: `todo_${Date.now()}`, type: 'todo', title, subtitle: 'Personal task', completed: false },
        ...prev,
      ]);
    }
  }

  async function handleSaveProfile(event) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    setSavingProfile(true);
    try {
      const res = await api.patch('/api/auth/profile', {
        name: String(fd.get('name') ?? '').trim(),
        company: String(fd.get('company') ?? '').trim(),
      });
      if (res?.data?.user) {
        setProfile(res.data.user);
        saveSession({ ...res.data.user, token: session.token }, true);
        showToast('Account profile updated.');
      }
    } catch (err) {
      showToast(err?.message || 'Unable to update profile.');
    } finally {
      setSavingProfile(false);
    }
  }

  const currentNav = NAV_MODULES.find((m) => m.id === activeModule) || NAV_MODULES[0];

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#f3f5f8] text-[#181818]">
      {/* Top Mint Trial Banner matching screenshot */}
      <div
        className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6"
        style={{
          background: 'linear-gradient(90deg, #b8f3df 0%, #caf7e8 50%, #c8f3f8 100%)',
        }}
      >
        <div className="mx-auto flex flex-wrap items-center gap-3 text-[#032d60]">
          <span>
            Don&apos;t wait: <strong>Save 60%</strong> now with code <strong>GETSTARTER60</strong> |{' '}
            <Link to="/company/terms" className="underline hover:text-[#0176d3]">
              Terms apply.
            </Link>
          </span>
          <Link
            to="/pricing"
            className="rounded-full bg-[#066064] px-3.5 py-1 text-[11px] font-bold text-white no-underline transition-colors hover:bg-[#032d60]"
            style={{ color: '#ffffff' }}
          >
            Buy Now
          </Link>
        </div>
        <div className="hidden items-center gap-1.5 text-[11.5px] font-medium text-[#032d60] md:flex">
          <span>Days left in your Trial:</span>
          <span className="rounded bg-white px-2 py-0.5 font-bold text-[#032d60] shadow-xs">30</span>
        </div>
      </div>

      {/* Main Lightning Shell: Left Navy Rail + Center Content + Right Coworker Agent */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left Deep Navy Navigation Rail */}
        <aside
          aria-label="Salesforce Org Navigation"
          className="flex w-[64px] shrink-0 flex-col items-center gap-1 overflow-y-auto bg-[#032d60] py-2.5 text-white sm:w-[70px]"
        >
          {NAV_MODULES.map((item) => {
            const active = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveModule(item.id);
                  setCreateOpen(false);
                }}
                aria-current={active ? 'page' : undefined}
                className={`flex w-[56px] cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-center transition-all ${
                  active
                    ? 'border border-white/60 bg-white/15 text-white shadow-xs'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-md ${
                    active ? 'bg-white text-[#032d60]' : ''
                  }`}
                >
                  <RailIcon id={item.id} />
                </span>
                <span className="text-[10px] leading-tight font-medium">{item.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Workspace Area (Global Header + Module Tab Bar + Body + Docked Agent) */}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {/* Global Lightning Header */}
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#e5ebf2] bg-white px-4 py-2">
            <Link to="/" title="Back to Salesforce.com" className="flex shrink-0 items-center gap-2">
              <img src={SALESFORCE_CLOUD_ICON} alt="Salesforce" className="h-7 w-auto" />
            </Link>

            {/* Centered Global Search + Inline Ask Pill */}
            <form
              onSubmit={handleAskFromSearch}
              className="mx-auto flex w-full max-w-[460px] items-center rounded-full border border-[#747474]/60 bg-white py-1 pr-1.5 pl-3.5 transition-all focus-within:border-[#0176d3] focus-within:ring-2 focus-within:ring-[#0176d3]/25"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-[#5c6b73]" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <circle cx="9" cy="9" r="6" />
                <path d="M13.5 13.5L17 17" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search..."
                className="min-w-0 flex-1 bg-transparent px-2.5 text-sm text-[#181818] outline-none placeholder:text-[#5c6b73]"
              />
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#0176d3]/35 bg-[#f4f8fe] px-3 py-1 text-xs font-bold text-[#0176d3] transition-colors hover:bg-[#0176d3] hover:text-white"
              >
                <span aria-hidden="true">✦</span>
                <span>Ask</span>
              </button>
            </form>

            {/* Right Utility Toolbar Icons */}
            <div className="relative flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setAgentOpen((o) => !o)}
                title="Toggle Coworker Agent"
                aria-label="Toggle Coworker Agent"
                className={`grid h-8 w-8 cursor-pointer place-items-center rounded-full transition-colors ${
                  agentOpen ? 'bg-[#dbeafe] text-[#0176d3]' : 'text-[#5c6b73] hover:bg-[#f3f5f8]'
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <circle cx="12" cy="13" r="6.5" />
                  <path d="M8.5 6.5L7 4.5M15.5 6.5L17 4.5" strokeLinecap="round" />
                  <circle cx="9.8" cy="12.5" r="1.1" fill="currentColor" />
                  <circle cx="14.2" cy="12.5" r="1.1" fill="currentColor" />
                </svg>
              </button>

              <Link
                to="/learning/trailhead"
                title="Trailhead Learning"
                className="hidden h-8 w-8 place-items-center rounded-full text-[#5c6b73] hover:bg-[#f3f5f8] sm:grid"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                  <path d="M12 4l9 15H3L12 4zm0 5.5L8.2 16h7.6L12 9.5z" />
                </svg>
              </Link>

              <Link
                to="/support"
                title="Salesforce Help"
                className="hidden h-8 w-8 place-items-center rounded-full text-sm font-bold text-[#5c6b73] no-underline hover:bg-[#f3f5f8] sm:grid"
              >
                ?
              </Link>

              <Link
                to="/onboarding"
                title="Guided Setup"
                className="grid h-8 w-8 place-items-center rounded-full text-[#5c6b73] hover:bg-[#f3f5f8]"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                  <path d="M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.07 7.07 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96a.5.5 0 0 0-.6.22L2.74 8.87a.5.5 0 0 0 .12.64l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96c.49.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.09.47 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.01-1.58zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z" />
                </svg>
              </Link>

              {/* Notifications Bell */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((o) => !o);
                    setUserMenuOpen(false);
                  }}
                  aria-label="Notifications"
                  className="relative grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[#5c6b73] hover:bg-[#f3f5f8]"
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                    <path d="M12 22a2.2 2.2 0 0 0 2.2-2.2H9.8A2.2 2.2 0 0 0 12 22zm6.5-6v-5a6.5 6.5 0 1 0-13 0v5l-2 2v1h17v-1l-2-2z" />
                  </svg>
                  <span className="absolute top-0.5 right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#ba0517] px-1 text-[10px] font-bold text-white">
                    2
                  </span>
                </button>
                {notifOpen ? (
                  <div className="absolute top-full right-0 z-50 mt-2 w-72 rounded-xl border border-[#d8dee6] bg-white p-3 shadow-xl">
                    <p className="text-xs font-bold text-[#032d60]">Notifications</p>
                    <ul className="mt-2 space-y-2 text-xs">
                      <li className="rounded-lg bg-[#f4f8fe] p-2.5">
                        <p className="font-semibold text-[#032d60]">Welcome to Starter Suite, {firstName}!</p>
                        <p className="mt-0.5 text-[#5c6b73]">Your 30-day Salesforce Org is provisioned and ready.</p>
                      </li>
                      <li className="rounded-lg bg-[#f4f8fe] p-2.5">
                        <p className="font-semibold text-[#032d60]">Coworker Agent Active</p>
                        <p className="mt-0.5 text-[#5c6b73]">Ask Agentforce to summarize deals or draft emails anytime.</p>
                      </li>
                    </ul>
                  </div>
                ) : null}
              </div>

              {/* User Avatar Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setUserMenuOpen((o) => !o);
                    setNotifOpen(false);
                  }}
                  aria-label="User profile menu"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#5c6b73] text-xs font-bold text-white ring-2 ring-[#dbeafe] hover:bg-[#032d60]"
                >
                  {firstName.slice(0, 1).toUpperCase()}
                </button>
                {userMenuOpen ? (
                  <div className="absolute top-full right-0 z-50 mt-2 w-56 rounded-xl border border-[#d8dee6] bg-white p-2 shadow-xl">
                    <div className="border-b border-[#e5ebf2] px-3 py-2">
                      <p className="text-sm font-bold text-[#032d60]">{displayName}</p>
                      <p className="truncate text-xs text-[#5c6b73]">{profile?.email || session.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModule('account');
                        setUserMenuOpen(false);
                      }}
                      className="mt-1 block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-xs font-semibold text-[#032d60] hover:bg-[#eaf5fe]"
                    >
                      Your Account &amp; Settings
                    </button>
                    <Link
                      to="/onboarding"
                      className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#032d60] no-underline hover:bg-[#eaf5fe]"
                    >
                      Revisit Guided Setup
                    </Link>
                    <Link
                      to="/"
                      className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#032d60] no-underline hover:bg-[#eaf5fe]"
                    >
                      Public Website Home
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="mt-1 block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-xs font-semibold text-[#ba0517] hover:bg-[#fef1ee]"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </header>

          {/* Module Sub-Header Tab Bar */}
          <div className="flex shrink-0 items-center justify-between border-b border-[#d8dee6] bg-white px-5">
            <div className="flex items-center gap-6">
              <span className="py-2.5 font-display text-base font-semibold text-[#181818]">
                {currentNav.label}
              </span>
              {activeModule === 'home' ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setHomeTab('overview')}
                    className={`cursor-pointer border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors ${
                      homeTab === 'overview'
                        ? 'border-[#0176d3] text-[#0176d3]'
                        : 'border-transparent text-[#444] hover:text-[#032d60]'
                    }`}
                  >
                    Home
                  </button>
                  <button
                    type="button"
                    onClick={() => setHomeTab('getting-started')}
                    className={`cursor-pointer border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors ${
                      homeTab === 'getting-started'
                        ? 'border-[#0176d3] text-[#0176d3]'
                        : 'border-transparent text-[#444] hover:text-[#032d60]'
                    }`}
                  >
                    Getting Started
                  </button>
                </div>
              ) : (
                <span className="border-b-2 border-[#0176d3] px-2 py-2.5 text-xs font-semibold text-[#0176d3]">
                  All {currentNav.label}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setAgentOpen(true);
                setQueuedPrompt(`Help me get the most out of the ${currentNav.label} tab in Salesforce.`);
              }}
              title="Ask Coworker Agent about this page"
              className="cursor-pointer rounded p-1.5 text-[#0176d3] hover:bg-[#eaf5fe]"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M14.8 3.2l2 2-9.8 9.8H5v-2l9.8-9.8zM3 16.5h14V18H3v-1.5z" />
              </svg>
            </button>
          </div>

          {/* Center Canvas + Right Docked Coworker Agent */}
          <div className="flex min-h-0 flex-1 overflow-hidden">
            <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6">
              {toast ? (
                <div
                  role="status"
                  className="mb-4 flex items-center justify-between rounded-xl bg-[#032d60] px-4 py-2.5 text-xs font-semibold text-white shadow"
                >
                  <span>{toast}</span>
                  <button type="button" onClick={() => setToast('')} className="cursor-pointer text-white/75 hover:text-white">
                    ✕
                  </button>
                </div>
              ) : null}

              {/* MODULE: HOME -> GETTING STARTED (EXACT MATCH TO SCREENSHOT 1) */}
              {activeModule === 'home' && homeTab === 'getting-started' ? (
                <div className="mx-auto max-w-5xl space-y-6">
                  {/* Soft Pastel Header Banner */}
                  <section
                    className="rounded-2xl px-6 pt-8 pb-24 text-center"
                    style={{
                      background:
                        'linear-gradient(180deg, #dce8ff 0%, #e9efff 55%, #f4f6fc 100%)',
                    }}
                  >
                    <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-[#19235c] sm:text-4xl">
                      Let&apos;s get started,{' '}
                      <span className="text-[#5a6ee6]">{firstName}</span>
                    </h1>
                    <p className="mt-2 text-sm text-[#444]">
                      There&apos;s so much to discover! Learn and explore Salesforce in action.
                    </p>
                  </section>

                  {/* 2-Column Overlapping Cards matching Screenshot 1 */}
                  <div className="-mt-20 grid gap-5 lg:grid-cols-2">
                    {/* Left Card: Get to Know Salesforce */}
                    <article className="flex flex-col rounded-2xl border border-[#e5ebf2] bg-white p-5 shadow-[0_8px_28px_rgba(3,45,96,0.08)]">
                      <h2 className="font-display text-lg font-medium text-[#181818]">
                        Get to Know Salesforce
                      </h2>

                      <div
                        className="mt-4 overflow-hidden rounded-xl p-2"
                        style={{
                          background: 'linear-gradient(135deg, #d7e5ff 0%, #ede9fe 100%)',
                        }}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-gradient-to-br from-[#00289e] via-[#002287] to-[#00165c]">
                          {tourPlaying ? (
                            <video
                              className="h-full w-full object-contain"
                              poster={CRM_TOUR_POSTER}
                              controls
                              autoPlay
                              playsInline
                            >
                              <source src={CRM_TOUR_WEBM} type="video/webm" />
                              <source src={CRM_TOUR_MP4} type="video/mp4" />
                            </video>
                          ) : (
                            <div className="relative flex h-full w-full items-center px-6">
                              <div
                                className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-dotted border-white/20"
                                aria-hidden="true"
                              />
                              <button
                                type="button"
                                onClick={() => setTourPlaying(true)}
                                className="relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#032d60] shadow-md transition-transform hover:scale-105 hover:bg-[#eaf5fe]"
                              >
                                <span aria-hidden="true">▶</span>
                                <span>Welcome to Salesforce</span>
                              </button>
                            </div>
                          )}
                        </div>
                        <div className="mt-2 flex items-center justify-between px-2 text-xs text-[#3e3e3c]">
                          <span>{tourSlide}/33</span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setTourSlide((s) => Math.max(1, s - 1))}
                              aria-label="Previous slide"
                              className="cursor-pointer rounded px-1 hover:bg-white/70"
                            >
                              ←
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setTourSlide((s) => Math.min(33, s + 1));
                                setTourPlaying(true);
                              }}
                              aria-label="Play next"
                              className="cursor-pointer rounded px-1 text-[#032d60] hover:bg-white/70"
                            >
                              ▶
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setTourPlaying(true)}
                        className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-[#e5ebf2] p-3 text-left transition-colors hover:border-[#0176d3] hover:bg-[#f4f8fe]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf5fe] text-[#0176d3]">
                          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                            <path d="M15 8v8H5V8h10zm1-2H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3l4 3V7l-4 3V7a1 1 0 0 0-1-1z" />
                          </svg>
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#032d60]">Take a Tour of Your CRM</p>
                          <p className="text-xs text-[#5c6b73]">
                            Get familiar with the Salesforce interface and customer data basics
                          </p>
                        </div>
                      </button>
                    </article>

                    {/* Right Card: Guided Workflows */}
                    <article className="flex flex-col rounded-2xl border border-[#e5ebf2] bg-white p-5 shadow-[0_8px_28px_rgba(3,45,96,0.08)]">
                      <h2 className="font-display text-lg font-medium text-[#181818]">
                        Guided Workflows
                      </h2>

                      <div
                        className="mt-4 flex items-center justify-between gap-3 rounded-xl px-4 py-5"
                        style={{
                          background: 'linear-gradient(135deg, #f3e8ff 0%, #fce7f3 100%)',
                        }}
                      >
                        <div className="h-10 flex-1 rounded-lg bg-white/75" />
                        <div className="rounded-xl bg-[#6d28d9] px-4 py-2.5 text-xs font-semibold text-white shadow">
                          👋 We&apos;ll help you get work done faster
                        </div>
                      </div>

                      <div className="mt-4 space-y-3">
                        {GUIDED_WORKFLOWS.map((wf) => (
                          <button
                            key={wf.id}
                            type="button"
                            onClick={() => {
                              setActiveModule(wf.module);
                              showToast(`Opened ${wf.title}`);
                            }}
                            className="flex w-full cursor-pointer items-center gap-3.5 rounded-xl border border-[#e5ebf2] bg-white p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-[#0176d3] hover:shadow-sm"
                          >
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${wf.iconBg}`}
                            >
                              <WorkflowIcon type={wf.icon} />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-bold text-[#032d60]">{wf.title}</p>
                              <p className="truncate text-xs text-[#5c6b73]">{wf.description}</p>
                            </div>
                            <span className="text-xs font-bold text-[#0176d3]">→</span>
                          </button>
                        ))}
                      </div>
                    </article>
                  </div>
                </div>
              ) : null}

              {/* MODULE: HOME -> OVERVIEW DASHBOARD */}
              {activeModule === 'home' && homeTab === 'overview' ? (
                <div className="mx-auto max-w-5xl space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border border-[#e5ebf2] bg-white p-5 shadow-xs">
                      <p className="text-xs font-semibold text-[#5c6b73] uppercase">Open Pipeline</p>
                      <p className="mt-2 font-display text-2xl font-bold text-[#032d60]">
                        ${openPipeline.toLocaleString()}
                      </p>
                      <p className="mt-1 text-xs text-[#2e844a]">
                        Closed Won: ${closedWon.toLocaleString()}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#e5ebf2] bg-white p-5 shadow-xs">
                      <p className="text-xs font-semibold text-[#5c6b73] uppercase">Total Contacts</p>
                      <p className="mt-2 font-display text-2xl font-bold text-[#032d60]">
                        {byType.contact.length}
                      </p>
                      <p className="mt-1 text-xs text-[#0176d3]">
                        {byType.account.length} Active Accounts
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#e5ebf2] bg-white p-5 shadow-xs">
                      <p className="text-xs font-semibold text-[#5c6b73] uppercase">Open Cases</p>
                      <p className="mt-2 font-display text-2xl font-bold text-[#032d60]">
                        {openCasesCount}
                      </p>
                      <p className="mt-1 text-xs text-[#5c6b73]">
                        {byType.case.length} total support tickets
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#e5ebf2] bg-white p-5 shadow-xs">
                      <p className="text-xs font-semibold text-[#5c6b73] uppercase">Active Flows</p>
                      <p className="mt-2 font-display text-2xl font-bold text-[#032d60]">
                        {activeFlowsCount}
                      </p>
                      <p className="mt-1 text-xs text-[#5c6b73]">
                        {byType.automation.length} total automations
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-5 lg:grid-cols-2">
                    <section className="rounded-xl border border-[#e5ebf2] bg-white p-5 shadow-xs">
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-base font-bold text-[#032d60]">Key Deals</h2>
                        <button
                          type="button"
                          onClick={() => setActiveModule('sales')}
                          className="cursor-pointer text-xs font-semibold text-[#0176d3] hover:underline"
                        >
                          View all →
                        </button>
                      </div>
                      <ul className="mt-3 divide-y divide-[#eef2f6]">
                        {byType.deal.map((deal) => (
                          <li key={deal._id} className="flex items-center justify-between py-2.5 text-sm">
                            <div>
                              <p className="font-semibold text-[#032d60]">{deal.title}</p>
                              <p className="text-xs text-[#5c6b73]">{deal.stage || deal.status}</p>
                            </div>
                            <span className="font-bold text-[#032d60]">
                              ${Number(deal.amount || 0).toLocaleString()}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="rounded-xl border border-[#e5ebf2] bg-white p-5 shadow-xs">
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-base font-bold text-[#032d60]">Open Cases</h2>
                        <button
                          type="button"
                          onClick={() => setActiveModule('service')}
                          className="cursor-pointer text-xs font-semibold text-[#0176d3] hover:underline"
                        >
                          View all →
                        </button>
                      </div>
                      <ul className="mt-3 divide-y divide-[#eef2f6]">
                        {byType.case.map((c) => (
                          <li key={c._id} className="flex items-center justify-between py-2.5 text-sm">
                            <div className="min-w-0 pr-3">
                              <p className="truncate font-semibold text-[#032d60]">{c.title}</p>
                              <p className="text-xs text-[#5c6b73]">{c.subtitle || c.company}</p>
                            </div>
                            <span className="shrink-0 rounded-full bg-[#eaf5fe] px-2.5 py-0.5 text-xs font-semibold text-[#032d60]">
                              {c.status}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>
                </div>
              ) : null}

              {/* CRUD MODULES: CONTACTS, ACCOUNTS, SALES, SERVICE, MARKETING, COMMERCE, AUTOMATION */}
              {['contacts', 'accounts', 'sales', 'service', 'marketing', 'commerce', 'automation'].includes(
                activeModule,
              ) ? (
                <div className="mx-auto max-w-5xl space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e5ebf2] bg-white px-5 py-4 shadow-xs">
                    <div>
                      <h1 className="font-display text-xl font-bold text-[#032d60]">
                        {currentNav.label}
                      </h1>
                      <p className="text-xs text-[#5c6b73]">
                        {loading
                          ? 'Syncing with your Salesforce Org database…'
                          : 'Live workspace records synced to your MongoDB account.'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setAgentOpen(true);
                          setQueuedPrompt(`Give me insights and next best actions for my ${currentNav.label}.`);
                        }}
                        className="cursor-pointer rounded-full border border-[#0176d3] px-4 py-1.5 text-xs font-semibold text-[#0176d3] hover:bg-[#eaf5fe]"
                      >
                        ✦ Ask Coworker
                      </button>
                      <button
                        type="button"
                        onClick={() => setCreateOpen((o) => !o)}
                        className="cursor-pointer rounded-full bg-[#066afe] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#022ac0]"
                      >
                        {createOpen ? 'Cancel' : `+ New ${currentNav.label.replace(/s$/, '')}`}
                      </button>
                    </div>
                  </div>

                  {/* Quick Create Form */}
                  {createOpen ? (
                    <form
                      onSubmit={(e) =>
                        handleCreateRecord(
                          e,
                          {
                            contacts: 'contact',
                            accounts: 'account',
                            sales: 'deal',
                            service: 'case',
                            marketing: 'campaign',
                            commerce: 'order',
                            automation: 'automation',
                          }[activeModule],
                        )
                      }
                      className="grid gap-3 rounded-xl border border-[#0176d3]/30 bg-white p-5 shadow-sm sm:grid-cols-2"
                    >
                      <input
                        required
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder={
                          activeModule === 'contacts'
                            ? 'Full name'
                            : activeModule === 'sales'
                              ? 'Opportunity / Deal name'
                              : activeModule === 'service'
                                ? 'Case subject'
                                : activeModule === 'automation'
                                  ? 'Flow name'
                                  : 'Name / Title'
                        }
                        className="h-10 rounded border border-[#c9c9c9] px-3 text-sm outline-none focus:border-[#0176d3]"
                      />
                      <input
                        value={newSubtitle}
                        onChange={(e) => setNewSubtitle(e.target.value)}
                        placeholder={
                          activeModule === 'contacts'
                            ? 'Job title'
                            : activeModule === 'automation'
                              ? 'Trigger & action description'
                              : 'Details / Industry'
                        }
                        className="h-10 rounded border border-[#c9c9c9] px-3 text-sm outline-none focus:border-[#0176d3]"
                      />
                      {['contacts', 'accounts', 'sales', 'service', 'commerce'].includes(activeModule) ? (
                        <input
                          value={newCompany}
                          onChange={(e) => setNewCompany(e.target.value)}
                          placeholder="Account / Company name"
                          className="h-10 rounded border border-[#c9c9c9] px-3 text-sm outline-none focus:border-[#0176d3]"
                        />
                      ) : null}
                      {activeModule === 'contacts' ? (
                        <>
                          <input
                            type="email"
                            value={newEmail}
                            onChange={(e) => setNewEmail(e.target.value)}
                            placeholder="Email address"
                            className="h-10 rounded border border-[#c9c9c9] px-3 text-sm outline-none focus:border-[#0176d3]"
                          />
                          <input
                            value={newPhone}
                            onChange={(e) => setNewPhone(e.target.value)}
                            placeholder="Phone (+92 ...)"
                            className="h-10 rounded border border-[#c9c9c9] px-3 text-sm outline-none focus:border-[#0176d3]"
                          />
                        </>
                      ) : null}
                      {['accounts', 'sales', 'commerce', 'marketing'].includes(activeModule) ? (
                        <input
                          type="number"
                          value={newAmount}
                          onChange={(e) => setNewAmount(e.target.value)}
                          placeholder={activeModule === 'marketing' ? 'Target open rate %' : 'Amount (USD)'}
                          className="h-10 rounded border border-[#c9c9c9] px-3 text-sm outline-none focus:border-[#0176d3]"
                        />
                      ) : null}
                      {activeModule === 'service' ? (
                        <select
                          value={newPriority}
                          onChange={(e) => setNewPriority(e.target.value)}
                          className="h-10 rounded border border-[#c9c9c9] px-3 text-sm outline-none focus:border-[#0176d3]"
                        >
                          <option value="High">High Priority</option>
                          <option value="Medium">Medium Priority</option>
                          <option value="Low">Low Priority</option>
                        </select>
                      ) : null}
                      <div className="flex items-center justify-end sm:col-span-2">
                        <button
                          type="submit"
                          className="cursor-pointer rounded-full bg-[#066afe] px-5 py-2 text-xs font-bold text-white hover:bg-[#022ac0]"
                        >
                          Save Record
                        </button>
                      </div>
                    </form>
                  ) : null}

                  {/* Records List Table / Cards */}
                  <div className="overflow-hidden rounded-xl border border-[#e5ebf2] bg-white shadow-xs">
                    {(() => {
                      const typeKey = {
                        contacts: 'contact',
                        accounts: 'account',
                        sales: 'deal',
                        service: 'case',
                        marketing: 'campaign',
                        commerce: 'order',
                        automation: 'automation',
                      }[activeModule];
                      const list = byType[typeKey] || [];

                      if (list.length === 0) {
                        return (
                          <div className="p-8 text-center text-sm text-[#5c6b73]">
                            No {currentNav.label.toLowerCase()} match your filter yet. Click &ldquo;+ New&rdquo; to create one.
                          </div>
                        );
                      }

                      return (
                        <div className="divide-y divide-[#eef2f6]">
                          {list.map((item) => (
                            <div
                              key={item._id}
                              className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#f9fbfe]"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="font-semibold text-[#032d60]">{item.title}</p>
                                <p className="mt-0.5 text-xs text-[#5c6b73]">
                                  {[item.subtitle, item.company, item.email, item.phone]
                                    .filter(Boolean)
                                    .join(' • ')}
                                </p>
                              </div>

                              <div className="flex flex-wrap items-center gap-2.5">
                                {['account', 'deal', 'order'].includes(typeKey) ? (
                                  <span className="font-display text-sm font-bold text-[#032d60]">
                                    ${Number(item.amount || 0).toLocaleString()}
                                  </span>
                                ) : null}

                                {typeKey === 'campaign' ? (
                                  <span className="rounded-full bg-[#eef9f2] px-2.5 py-0.5 text-xs font-bold text-[#15803d]">
                                    {item.amount || 35}% Open Rate
                                  </span>
                                ) : null}

                                {typeKey === 'deal' ? (
                                  <select
                                    aria-label="Deal stage"
                                    value={item.stage || 'Qualification'}
                                    onChange={(e) => {
                                      const nextStage = e.target.value;
                                      handlePatchRecord(
                                        item._id,
                                        {
                                          stage: nextStage,
                                          status: nextStage === 'Closed Won' ? 'Closed Won' : 'Open',
                                        },
                                        `Updated stage to ${nextStage}`,
                                      );
                                    }}
                                    className="rounded-full border border-[#c9c9c9] bg-white px-3 py-1 text-xs font-semibold text-[#032d60]"
                                  >
                                    {DEAL_STAGES.map((st) => (
                                      <option key={st} value={st}>
                                        {st}
                                      </option>
                                    ))}
                                  </select>
                                ) : null}

                                {typeKey === 'case' ? (
                                  <>
                                    <span
                                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                        item.priority === 'High'
                                          ? 'bg-[#fef1ee] text-[#ba0517]'
                                          : 'bg-[#eaf5fe] text-[#032d60]'
                                      }`}
                                    >
                                      {item.priority || 'Medium'}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const nextStatus = item.status === 'Closed' ? 'In Progress' : 'Closed';
                                        handlePatchRecord(
                                          item._id,
                                          { status: nextStatus },
                                          `Case marked ${nextStatus}`,
                                        );
                                      }}
                                      className="cursor-pointer rounded-full border border-[#0176d3] px-3 py-1 text-xs font-semibold text-[#0176d3] hover:bg-[#eaf5fe]"
                                    >
                                      {item.status === 'Closed' ? 'Reopen' : 'Resolve'}
                                    </button>
                                  </>
                                ) : null}

                                {typeKey === 'automation' ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handlePatchRecord(
                                        item._id,
                                        {
                                          active: !item.active,
                                          status: !item.active ? 'Active' : 'Paused',
                                        },
                                        `Flow ${!item.active ? 'activated' : 'paused'}`,
                                      )
                                    }
                                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold text-white ${
                                      item.active ? 'bg-[#2e844a]' : 'bg-[#706e6b]'
                                    }`}
                                  >
                                    {item.active ? 'Active' : 'Paused'}
                                  </button>
                                ) : null}

                                {typeKey === 'order' ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handlePatchRecord(
                                        item._id,
                                        { status: item.status === 'Fulfilled' ? 'Processing' : 'Fulfilled' },
                                        'Order status updated',
                                      )
                                    }
                                    className="cursor-pointer rounded-full bg-[#eaf5fe] px-3 py-1 text-xs font-semibold text-[#032d60]"
                                  >
                                    {item.status}
                                  </button>
                                ) : null}

                                <button
                                  type="button"
                                  onClick={() => handleDeleteRecord(item._id)}
                                  aria-label={`Delete ${item.title}`}
                                  className="cursor-pointer rounded px-2 py-1 text-xs font-semibold text-[#706e6b] hover:bg-[#fef1ee] hover:text-[#ba0517]"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              ) : null}

              {/* MODULE: YOUR ACCOUNT */}
              {activeModule === 'account' ? (
                <div className="mx-auto max-w-5xl space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#032d60] p-6 text-white">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#90d0fe] uppercase">
                        Salesforce Starter Suite Trial
                      </p>
                      <h1 className="mt-1 font-display text-2xl font-bold" style={{ color: '#ffffff' }}>
                        {displayName}
                      </h1>
                      <p className="text-sm text-white/80">{profile?.email || session.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to="/onboarding"
                        className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white no-underline hover:bg-white/25"
                        style={{ color: '#ffffff' }}
                      >
                        Revisit Guided Setup
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="cursor-pointer rounded-full border border-white/40 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>

                  {onboarding?.goals?.length ? (
                    <section className="rounded-xl border border-[#e5ebf2] bg-white p-5 shadow-xs">
                      <p className="text-xs font-bold tracking-wider text-[#0176d3] uppercase">
                        Your Selected Guided Setup Goals
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {onboarding.goals.map((g) => (
                          <span
                            key={g}
                            className="rounded-full bg-[#eaf5fe] px-3 py-1 text-xs font-semibold text-[#032d60]"
                          >
                            ✓ {g}
                          </span>
                        ))}
                      </div>
                    </section>
                  ) : null}

                  <div className="grid gap-6 lg:grid-cols-2">
                    <form
                      onSubmit={handleSaveProfile}
                      className="space-y-4 rounded-xl border border-[#e5ebf2] bg-white p-6 shadow-xs"
                    >
                      <h2 className="font-display text-lg font-bold text-[#032d60]">Profile Settings</h2>
                      <div>
                        <label htmlFor="org-name" className="block text-xs font-semibold text-[#181818]">
                          Full name
                        </label>
                        <input
                          id="org-name"
                          name="name"
                          defaultValue={profile?.name || displayName}
                          key={`n-${profile?.name || ''}`}
                          className="mt-1.5 h-10 w-full rounded border border-[#c9c9c9] px-3 text-sm outline-none focus:border-[#0176d3]"
                        />
                      </div>
                      <div>
                        <label htmlFor="org-company" className="block text-xs font-semibold text-[#181818]">
                          Company
                        </label>
                        <input
                          id="org-company"
                          name="company"
                          defaultValue={profile?.company || onboarding?.company || ''}
                          key={`c-${profile?.company || ''}`}
                          className="mt-1.5 h-10 w-full rounded border border-[#c9c9c9] px-3 text-sm outline-none focus:border-[#0176d3]"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={savingProfile}
                        className="cursor-pointer rounded-full bg-[#066afe] px-5 py-2 text-xs font-bold text-white hover:bg-[#022ac0]"
                      >
                        {savingProfile ? 'Saving…' : 'Save Profile'}
                      </button>
                    </form>

                    <section className="rounded-xl border border-[#e5ebf2] bg-white p-6 shadow-xs">
                      <h2 className="font-display text-lg font-bold text-[#032d60]">
                        Your Submitted Inquiries &amp; Trials
                      </h2>
                      {leads.length === 0 ? (
                        <p className="mt-4 text-xs text-[#5c6b73]">
                          No web form inquiries recorded under {profile?.email || session.email} yet.
                        </p>
                      ) : (
                        <ul className="mt-4 space-y-2.5">
                          {leads.map((lead) => (
                            <li key={lead._id} className="rounded-lg border border-[#e5ebf2] bg-[#f9fbfe] p-3 text-xs">
                              <p className="font-bold text-[#032d60]">
                                {lead.productInterest || lead.source}
                              </p>
                              <p className="text-[#5c6b73]">
                                {lead.company || lead.country} • {new Date(lead.createdAt).toLocaleDateString()}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  </div>
                </div>
              ) : null}
            </main>

            {/* Right-Side Docked Coworker Agent AI Panel (Gemini-Powered) */}
            <CoworkerAgentPanel
              open={agentOpen}
              onClose={() => setAgentOpen(false)}
              activeModule={currentNav.label}
              externalPrompt={queuedPrompt}
              onExternalPromptConsumed={() => setQueuedPrompt('')}
              userName={displayName}
            />
          </div>
        </div>
      </div>

      {/* Bottom Utility Bar with Interactive To Do List Drawer */}
      <footer className="relative flex h-8 shrink-0 items-center justify-between border-t border-[#d8dee6] bg-white px-4 text-xs text-[#032d60]">
        <button
          type="button"
          onClick={() => setTodoOpen((o) => !o)}
          className="inline-flex cursor-pointer items-center gap-1.5 font-semibold hover:text-[#0176d3]"
        >
          <span aria-hidden="true">☑</span>
          <span>To Do List</span>
          <span className="rounded-full bg-[#eaf5fe] px-1.5 text-[10px] font-bold text-[#0176d3]">
            {byType.todo.filter((t) => !t.completed).length}
          </span>
        </button>

        <span className="hidden text-[11px] text-[#5c6b73] sm:inline">
          Salesforce Starter Org • Powered by Agentforce &amp; Google Gemini
        </span>

        {todoOpen ? (
          <div className="absolute bottom-full left-3 z-50 mb-1 w-80 rounded-t-xl border border-[#d8dee6] bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#eef2f6] pb-2">
              <p className="font-display text-sm font-bold text-[#032d60]">To Do List</p>
              <button
                type="button"
                onClick={() => setTodoOpen(false)}
                className="cursor-pointer text-xs text-[#5c6b73] hover:text-[#032d60]"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleAddTodo} className="mt-2.5 flex gap-1.5">
              <input
                value={newTodoText}
                onChange={(e) => setNewTodoText(e.target.value)}
                placeholder="Add a task..."
                className="min-w-0 flex-1 rounded border border-[#c9c9c9] px-2.5 py-1 text-xs outline-none focus:border-[#0176d3]"
              />
              <button
                type="submit"
                className="cursor-pointer rounded bg-[#066afe] px-3 py-1 text-xs font-semibold text-white hover:bg-[#022ac0]"
              >
                Add
              </button>
            </form>
            <ul className="mt-3 max-h-56 space-y-2 overflow-y-auto">
              {byType.todo.map((item) => (
                <li key={item._id} className="flex items-start justify-between gap-2 text-xs">
                  <label className="flex cursor-pointer items-start gap-2">
                    <input
                      type="checkbox"
                      checked={Boolean(item.completed)}
                      onChange={() =>
                        handlePatchRecord(item._id, { completed: !item.completed })
                      }
                      className="mt-0.5 accent-[#066afe]"
                    />
                    <span className={item.completed ? 'text-[#8c96a4] line-through' : 'text-[#181818]'}>
                      {item.title}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => handleDeleteRecord(item._id)}
                    className="cursor-pointer text-[#8c96a4] hover:text-[#ba0517]"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </footer>
    </div>
  );
}
