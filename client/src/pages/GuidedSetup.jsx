import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { contactForm, phoneCodes } from '../data/contactPage.js';
import { api } from '../lib/api.js';
import { saveSession, useSession } from '../lib/session.js';

const SALESFORCE_CLOUD_LOGO =
  'https://a.sfdcstatic.com/digital/@sfdc-www-emu/idx-assets/v1-stable/images/salesforce_logo.svg';
const SALESFORCE_CLOUD_ICON =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/05/logo-salesforce-no-type.svg?w=256';
const ASTRO_MASCOT =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/astro.png?w=232';
const CRM_TOUR_WEBM =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-customer360-smb-tour.webm';
const CRM_TOUR_MP4 =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-customer360-smb-tour.mp4';
const CRM_TOUR_POSTER =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agenticphp__customer360-poster.jpg?w=1024';

const ONBOARDING_STORAGE_KEY = 'sf-clone-onboarding-state';

const GOAL_OPTIONS = [
  {
    id: 'sell',
    title: 'Sell to my customers more effectively',
    description: 'I want to organize my leads, track open deals, pull revenue reports',
    iconBg: 'bg-[#066afe] text-white',
    icon: 'crown',
  },
  {
    id: 'support',
    title: 'Support my customers more efficiently',
    description: 'I want to route customer cases, manage case progress, track customer satisfaction',
    iconBg: 'bg-[#d8f3ef] text-[#056761]',
    icon: 'briefcase',
  },
  {
    id: 'market',
    title: 'Market to my leads and existing customers',
    description:
      'I want to send emails to customer contacts about company updates, product sales or events',
    iconBg: 'bg-[#eaf5fe] text-[#032d60]',
    icon: 'campaign',
  },
  {
    id: 'explore',
    title: 'I’m just exploring for now',
    description: 'I want to see what Salesforce can do and how to use it.',
    iconBg: 'bg-[#eceefe] text-[#3949ab]',
    icon: 'trending',
  },
];

const TOUR_CHAPTERS = [
  {
    id: 'navigate',
    title: 'How to navigate your Salesforce org',
    caption: 'Use the App Launcher, global search, and tabs to move quickly across Sales, Service, and Marketing.',
  },
  {
    id: 'categorize',
    title: 'How data is categorized',
    caption: 'Keep Accounts, Contacts, Leads, and Opportunities structured in one shared Customer 360 record.',
  },
  {
    id: 'related',
    title: 'How related data lists work',
    caption: 'See every email, activity, case, and deal linked automatically to each customer record.',
  },
];

function isoToFlag(iso = 'PK') {
  const code = String(iso || 'PK').toUpperCase();
  if (code.length !== 2) return '🌐';
  return String.fromCodePoint(...[...code].map((ch) => 127397 + ch.charCodeAt(0)));
}

function GreenCheck({ visible }) {
  if (!visible) return null;
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 shrink-0 text-[#2e844a]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 10.5l3.5 3.5 7.5-8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GuidedBotBadge() {
  return (
    <div
      className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#066afe] text-white shadow-sm sm:flex"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <circle cx="12" cy="13" r="6.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 6.5L6.5 4M16 6.5L17.5 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="9.8" cy="12.5" r="1.2" fill="currentColor" />
        <circle cx="14.2" cy="12.5" r="1.2" fill="currentColor" />
        <path d="M9.5 15.8c.7.7 1.5 1 2.5 1s1.8-.3 2.5-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function GoalIcon({ type }) {
  switch (type) {
    case 'crown':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M4 17l1.5-8.5L9.5 12 12 7l2.5 5 4-3.5L20 17H4zm1 2h14v1.5H5V19z" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M9 4h6a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3V6a2 2 0 0 1 2-2zm0 3h6V6H9v1z" />
        </svg>
      );
    case 'campaign':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" strokeLinejoin="round" />
          <path d="M9 4v14M15 6v14" />
        </svg>
      );
    case 'trending':
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M4 16l5-5 4 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 7h5v5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

function GuidedShell({ onExit, children }) {
  return (
    <div
      className="min-h-screen w-full"
      style={{
        background:
          'radial-gradient(circle at 12% 18%, #d7e8ff 0%, transparent 45%), radial-gradient(circle at 88% 12%, #d4e4ff 0%, transparent 48%), radial-gradient(circle at 18% 88%, #ebd9ff 0%, transparent 50%), radial-gradient(circle at 86% 86%, #f9dce8 0%, transparent 52%), linear-gradient(135deg, #e7f0ff 0%, #eef3ff 48%, #f4e6f7 100%)',
      }}
    >
      <header className="flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2.5">
          <img
            src={SALESFORCE_CLOUD_ICON}
            alt="Salesforce"
            className="h-6 w-auto object-contain"
          />
          <span className="font-display text-lg font-semibold tracking-[-0.01em] text-[#032d60]">
            Salesforce Guided Setup
          </span>
        </div>
        <button
          type="button"
          onClick={onExit}
          className="cursor-pointer rounded-full border border-[#0176d3]/35 bg-white/95 px-5 py-1.5 text-sm font-semibold text-[#0176d3] shadow-xs transition-all hover:border-[#0176d3] hover:bg-[#eaf5fe]"
        >
          Exit
        </button>
      </header>

      <main className="mx-auto max-w-[820px] px-4 pt-6 pb-16 sm:px-6 md:pt-10">
        {children}
      </main>
    </div>
  );
}

export default function GuidedSetup() {
  const navigate = useNavigate();
  const session = useSession();
  const videoRef = useRef(null);
  const stageRef = useRef(null);

  const [step, setStep] = useState(1);

  // Step 1: Location & Agreements
  const [country, setCountry] = useState('Pakistan');
  const [agreed, setAgreed] = useState(true);
  const [step1Error, setStep1Error] = useState('');

  // Step 2: Trial Profile Details
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState(session?.company || '');
  const [companySize, setCompanySize] = useState('501-3500 employees');
  const [phoneCountryIso, setPhoneCountryIso] = useState('PK');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [step2Error, setStep2Error] = useState('');
  const [submittingTrial, setSubmittingTrial] = useState(false);

  // Step 4: Goals
  const [selectedGoals, setSelectedGoals] = useState(['sell']);

  // Step 5: Tour Video
  const [tourStarted, setTourStarted] = useState(false);
  const [tourMuted, setTourMuted] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  const activePhoneEntry =
    phoneCodes.find((entry) => entry.iso === phoneCountryIso) ||
    phoneCodes.find((entry) => entry.country === 'Pakistan') ||
    phoneCodes[0];

  const isJobValid = jobTitle.trim().length >= 2;
  const isCompanyValid = company.trim().length >= 2;
  const isSizeValid = Boolean(companySize);
  const isPhoneValid = phoneNumber.replace(/\D/g, '').length >= 7;

  function handleCountryChange(nextCountry) {
    setCountry(nextCountry);
    const match = phoneCodes.find((entry) => entry.country === nextCountry);
    if (match) {
      setPhoneCountryIso(match.iso);
    }
  }

  function handleStep1Next(event) {
    event.preventDefault();
    if (!agreed) {
      setStep1Error('Please agree to the Salesforce service agreements to continue.');
      return;
    }
    setStep1Error('');
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleStep2Submit(event) {
    event.preventDefault();
    if (!isJobValid) {
      setStep2Error('Please enter your job title.');
      return;
    }
    if (!isCompanyValid) {
      setStep2Error('Please enter your company name.');
      return;
    }
    if (!isSizeValid) {
      setStep2Error('Please select your company size.');
      return;
    }
    if (!isPhoneValid) {
      setStep2Error('Please enter a valid phone number (at least 7 digits).');
      return;
    }

    setStep2Error('');
    setSubmittingTrial(true);

    try {
      if (session?.token) {
        const prof = await api
          .patch('/api/auth/profile', {
            company: company.trim(),
          })
          .catch(() => null);
        if (prof?.data?.user) {
          saveSession({ ...prof.data.user, token: session.token }, true);
        }
      }

      if (session?.email) {
        await api
          .post('/api/leads', {
            source: 'starter-trial',
            firstName: session.firstName || session.name?.split(' ')[0] || 'Trailblazer',
            lastName: session.lastName || session.name?.split(' ').slice(1).join(' ') || 'User',
            jobTitle: jobTitle.trim(),
            company: company.trim(),
            companySize,
            country,
            email: session.email,
            phoneCode: activePhoneEntry.dial,
            phone: phoneNumber.trim(),
            productInterest: 'Starter Suite',
            agreedToTerms: agreed,
          })
          .catch(() => {});
      }
    } finally {
      setSubmittingTrial(false);
      setStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function toggleGoal(goalId) {
    setSelectedGoals((prev) =>
      prev.includes(goalId) ? prev.filter((id) => id !== goalId) : [...prev, goalId],
    );
  }

  function startTourVideo() {
    setTourStarted(true);
    setTimeout(() => {
      const video = videoRef.current;
      if (video) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    }, 60);
  }

  function restartTour() {
    setActiveChapter(0);
    if (!tourStarted) {
      startTourVideo();
      return;
    }
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }

  function toggleFullscreen() {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  }

  function finishOnboarding() {
    try {
      localStorage.setItem(
        ONBOARDING_STORAGE_KEY,
        JSON.stringify({
          completed: true,
          country,
          jobTitle: jobTitle.trim(),
          company: company.trim(),
          companySize,
          phone: `${activePhoneEntry.dial} ${phoneNumber.trim()}`.trim(),
          goals: selectedGoals.map(
            (id) => GOAL_OPTIONS.find((g) => g.id === id)?.title || id,
          ),
          touredCrm: tourStarted,
          completedAt: new Date().toISOString(),
        }),
      );
    } catch {
      // Ignore storage quota errors
    }
    navigate('/account');
  }

  // STEP 1: Where are you located?
  if (step === 1) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#edf5ff] px-4 py-12">
        <form
          onSubmit={handleStep1Next}
          noValidate
          className="w-full max-w-[420px] rounded-2xl bg-white px-7 py-9 shadow-[0_12px_36px_rgba(3,45,96,0.08)] transition-all duration-300 sm:px-9 sm:py-10"
        >
          <div className="flex justify-center">
            <img src={SALESFORCE_CLOUD_LOGO} alt="Salesforce" className="h-14 w-auto" />
          </div>

          <h1
            className="mt-5 text-center font-display text-[26px] leading-tight font-bold tracking-[-0.02em]"
            style={{ color: '#032d60' }}
          >
            Where are you located?
          </h1>
          <p className="mt-2 text-center text-[14px] leading-5 text-[#2b2b2b]">
            We want to make sure you see the account terms for your area.
          </p>

          <div className="mt-7">
            <label htmlFor="onb-country" className="block text-[13px] font-medium text-[#2b2b2b]">
              Country/region
            </label>
            <div className="relative mt-1.5">
              <select
                id="onb-country"
                value={country}
                onChange={(e) => handleCountryChange(e.target.value)}
                className="block h-11 w-full appearance-none rounded-md border border-[#747474] bg-white pr-9 pl-3.5 text-[15px] text-[#181818] outline-none transition-colors focus:border-[#0176d3] focus:ring-2 focus:ring-[#0176d3]/25"
              >
                {phoneCodes.map((entry) => (
                  <option key={`${entry.iso}-${entry.country}`} value={entry.country}>
                    {entry.country}
                  </option>
                ))}
              </select>
              <svg
                viewBox="0 0 20 20"
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#444]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M5.5 7.5L10 12.5l4.5-5H5.5z" />
              </svg>
            </div>
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#2b2b2b]">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (step1Error) setStep1Error('');
              }}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-[#066afe]"
            />
            <span>
              I agree to the{' '}
              <Link to="/company/terms" className="text-[#0176d3] underline hover:text-[#032d60]">
                Developer Main Service Agreement
              </Link>
              ,{' '}
              <Link to="/company/legal" className="text-[#0176d3] underline hover:text-[#032d60]">
                Salesforce Program Agreement
              </Link>
              ,{' '}
              <Link to="/company/terms" className="text-[#0176d3] underline hover:text-[#032d60]">
                Salesforce Main Service Agreement
              </Link>
              , and{' '}
              <Link to="/company/terms" className="text-[#0176d3] underline hover:text-[#032d60]">
                Slack User Terms of Service
              </Link>
              .
            </span>
          </label>

          <p className="mt-4 text-[12.5px] leading-[1.45] text-[#2b2b2b]">
            We value your privacy. To learn more, visit our{' '}
            <Link to="/company/privacy" className="text-[#0176d3] underline hover:text-[#032d60]">
              Privacy Statement
            </Link>
            .
          </p>

          {step1Error ? (
            <p role="alert" className="mt-3 text-xs font-semibold text-[#ba0517]">
              {step1Error}
            </p>
          ) : null}

          <button
            type="submit"
            className="mt-6 flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-[#066afe] text-[15px] font-semibold text-white shadow-xs transition-all hover:bg-[#022ac0] active:scale-[0.99]"
          >
            Next
          </button>
        </form>
      </div>
    );
  }

  // STEP 2: One last thing to set-up your free trial.
  if (step === 2) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#edf5ff] px-4 py-12">
        <form
          onSubmit={handleStep2Submit}
          noValidate
          className="w-full max-w-[660px] rounded-2xl bg-white px-7 py-9 shadow-[0_12px_36px_rgba(3,45,96,0.08)] transition-all duration-300 sm:px-11 sm:py-11"
        >
          <h1
            className="text-center font-display text-[26px] leading-tight font-bold tracking-[-0.02em] sm:text-[28px]"
            style={{ color: '#032d60' }}
          >
            One last thing to set-up your free trial.
          </h1>
          <p className="mt-2.5 text-center text-[14px] text-[#2b2b2b]">
            No credit card required, no software to install. Just takes a few minutes.
          </p>
          <p className="mt-1.5 text-center text-[14px] text-[#2b2b2b]">
            Our team will be in touch to help you make the most of your trial.
          </p>

          <div className="mt-7 grid gap-x-5 gap-y-4 sm:grid-cols-2">
            <div>
              <label htmlFor="onb-job" className="block text-[12px] font-medium text-[#2b2b2b]">
                Job title
              </label>
              <div className="relative mt-1 flex items-center">
                <input
                  id="onb-job"
                  type="text"
                  value={jobTitle}
                  onChange={(e) => {
                    setJobTitle(e.target.value);
                    if (step2Error) setStep2Error('');
                  }}
                  placeholder="e.g. Sales Manager"
                  className="block h-11 w-full rounded-md border border-[#747474] bg-white pr-9 pl-3 text-[15px] text-[#181818] outline-none transition-all focus:border-[#0176d3] focus:ring-2 focus:ring-[#0176d3]/25"
                />
                <span className="pointer-events-none absolute right-3">
                  <GreenCheck visible={isJobValid} />
                </span>
              </div>
            </div>

            <div>
              <label htmlFor="onb-company" className="block text-[12px] font-medium text-[#2b2b2b]">
                Company
              </label>
              <div className="relative mt-1 flex items-center">
                <input
                  id="onb-company"
                  type="text"
                  value={company}
                  onChange={(e) => {
                    setCompany(e.target.value);
                    if (step2Error) setStep2Error('');
                  }}
                  placeholder="Your company name"
                  className="block h-11 w-full rounded-md border border-[#747474] bg-white pr-9 pl-3 text-[15px] text-[#181818] outline-none transition-all focus:border-[#0176d3] focus:ring-2 focus:ring-[#0176d3]/25"
                />
                <span className="pointer-events-none absolute right-3">
                  <GreenCheck visible={isCompanyValid} />
                </span>
              </div>
            </div>

            <div>
              <label htmlFor="onb-size" className="block text-[12px] font-medium text-[#2b2b2b]">
                Company size
              </label>
              <div className="relative mt-1 flex items-center">
                <select
                  id="onb-size"
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                  className="block h-11 w-full appearance-none rounded-md border border-[#747474] bg-white pr-14 pl-3 text-[15px] text-[#181818] outline-none transition-all focus:border-[#0176d3] focus:ring-2 focus:ring-[#0176d3]/25"
                >
                  {contactForm.defaultCompanySizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-8">
                  <GreenCheck visible={isSizeValid} />
                </span>
                <svg
                  viewBox="0 0 20 20"
                  className="pointer-events-none absolute right-2.5 h-4 w-4 text-[#444]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M5.5 7.5L10 12.5l4.5-5H5.5z" />
                </svg>
              </div>
            </div>

            <div>
              <label htmlFor="onb-phone" className="block text-[12px] font-medium text-[#2b2b2b]">
                Phone
              </label>
              <div className="mt-1 flex h-11 items-center rounded-md border border-[#747474] bg-white px-2 transition-all focus-within:border-[#0176d3] focus-within:ring-2 focus-within:ring-[#0176d3]/30">
                <div className="relative flex shrink-0 items-center">
                  <span className="pointer-events-none text-base leading-none" aria-hidden="true">
                    {isoToFlag(activePhoneEntry.iso)}
                  </span>
                  <select
                    aria-label="Country dial code"
                    value={phoneCountryIso}
                    onChange={(e) => setPhoneCountryIso(e.target.value)}
                    className="h-9 max-w-[74px] cursor-pointer appearance-none bg-transparent pr-4 pl-1.5 text-[14px] font-medium text-[#181818] outline-none"
                  >
                    {phoneCodes.map((entry) => (
                      <option key={`${entry.iso}-${entry.country}`} value={entry.iso}>
                        {entry.dial} ({entry.country})
                      </option>
                    ))}
                  </select>
                  <svg
                    viewBox="0 0 16 16"
                    className="pointer-events-none -ml-3.5 h-3.5 w-3.5 text-[#555]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M4 6l4 4 4-4H4z" />
                  </svg>
                </div>

                <input
                  id="onb-phone"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => {
                    setPhoneNumber(e.target.value);
                    if (step2Error) setStep2Error('');
                  }}
                  placeholder="308 3225884"
                  className="min-w-0 flex-1 bg-transparent px-2 text-[15px] text-[#181818] outline-none"
                />

                <span className="pr-1">
                  <GreenCheck visible={isPhoneValid} />
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 text-[11.5px] leading-[1.45] text-[#444]">
            <p>
              Your free trial may be provisioned on or migrated to Hyperforce, Salesforce&apos;s
              public cloud infrastructure.
            </p>
            <p>
              Salesforce may establish general practices and limits concerning use of the Salesforce
              Starter service, including, without limitation the maximum number of combined Leads
              and Contacts, which is limited to 2,000 leads and/or contacts and 10 emails per day
              for the Salesforce Starter Trial Edition.
            </p>
            <p>
              We value your privacy. To learn more, visit our{' '}
              <Link to="/company/privacy" className="text-[#0176d3] underline hover:text-[#032d60]">
                Privacy Statement
              </Link>
              .
            </p>
          </div>

          {step2Error ? (
            <p role="alert" className="mt-3 text-xs font-semibold text-[#ba0517]">
              {step2Error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submittingTrial}
            className="mt-6 flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-[#066afe] text-[15px] font-semibold text-white shadow-xs transition-all hover:bg-[#022ac0] active:scale-[0.99] disabled:opacity-65"
          >
            {submittingTrial ? 'Setting up your free trial…' : 'Set up my free trial'}
          </button>
        </form>
      </div>
    );
  }

  // STEP 3: Guided Setup Welcome
  if (step === 3) {
    return (
      <GuidedShell onExit={finishOnboarding}>
        <div className="flex items-start gap-3">
          <GuidedBotBadge />
          <div className="min-w-0 flex-1 space-y-5">
            <section className="rounded-xl bg-white px-7 py-6 shadow-[0_6px_24px_rgba(3,45,96,0.07)]">
              <h1 className="font-display text-[22px] font-normal text-[#181818]">
                Welcome to Salesforce
              </h1>
              <p className="mt-2 text-[13.5px] leading-6 text-[#3e3e3c]">
                Let&apos;s set up Salesforce and customize it to fit your flow of work. I&apos;ll
                guide you through some steps to get your account up and running faster.
              </p>
            </section>

            <section className="rounded-xl bg-white px-7 py-6 shadow-[0_6px_24px_rgba(3,45,96,0.07)]">
              <p className="text-[11px] font-bold tracking-wider text-[#032d60] uppercase">
                GUIDED SETUP IN 3 STEPS
              </p>

              <ul className="mt-5 space-y-5">
                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dbeafe] text-[#0176d3]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
                    </svg>
                  </span>
                  <div>
                    <h2 className="text-[15px] font-bold text-[#032d60]">Establish Your Goals</h2>
                    <p className="mt-0.5 text-[13px] text-[#444]">
                      Select the objectives you&apos;d like to accomplish with Salesforce
                    </p>
                  </div>
                </li>

                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dbeafe] text-[#0176d3]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                      <path d="M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.07 7.07 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96a.5.5 0 0 0-.6.22L2.74 8.87a.5.5 0 0 0 .12.64l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96c.49.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.09.47 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.01-1.58zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z" />
                    </svg>
                  </span>
                  <div>
                    <h2 className="text-[15px] font-bold text-[#032d60]">Take a Tour of Salesforce</h2>
                    <p className="mt-0.5 text-[13px] text-[#444]">
                      Get familiar with the Salesforce interface and customer data basics
                    </p>
                  </div>
                </li>

                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dbeafe] text-[#0176d3]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.2 14.2L6.8 12.2l1.4-1.4 2.6 2.6 5.4-5.4 1.4 1.4-6.8 6.8z" />
                    </svg>
                  </span>
                  <div>
                    <h2 className="text-[15px] font-bold text-[#032d60]">Start Using Your CRM</h2>
                    <p className="mt-0.5 text-[13px] text-[#444]">
                      Your Salesforce org will be ready to use with options to learn more as you go
                    </p>
                  </div>
                </li>
              </ul>
            </section>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => {
                  setStep(4);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="cursor-pointer rounded-full bg-[#066afe] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#022ac0] active:scale-[0.98]"
              >
                Let&apos;s Get Started
              </button>
            </div>
          </div>
        </div>
      </GuidedShell>
    );
  }

  // STEP 4: Establish Your Goals
  if (step === 4) {
    return (
      <GuidedShell onExit={finishOnboarding}>
        <div className="flex items-start gap-3">
          <GuidedBotBadge />
          <div className="min-w-0 flex-1 space-y-6">
            <section className="rounded-xl bg-white px-7 py-6 shadow-[0_6px_24px_rgba(3,45,96,0.07)]">
              <h1 className="font-display text-[22px] font-normal text-[#181818]">
                What business goal(s) do you want to accomplish with Salesforce?
              </h1>
              <p className="mt-2 text-[13.5px] text-[#444]">
                Select all that apply. I&apos;ll focus your setup around your response.
              </p>
            </section>

            <div className="grid gap-4 sm:grid-cols-2">
              {GOAL_OPTIONS.map((goal) => {
                const isSelected = selectedGoals.includes(goal.id);
                return (
                  <button
                    key={goal.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleGoal(goal.id)}
                    className={`group flex cursor-pointer items-start gap-3.5 rounded-xl bg-white p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(3,45,96,0.12)] ${
                      isSelected
                        ? 'border-2 border-[#066afe] shadow-[0_8px_24px_rgba(6,106,254,0.16)]'
                        : 'border border-[#d8dee6] shadow-[0_4px_16px_rgba(3,45,96,0.06)]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${goal.iconBg}`}
                    >
                      <GoalIcon type={goal.icon} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] leading-snug font-bold text-[#032d60]">
                        {goal.title}
                      </span>
                      <span className="mt-1.5 block text-[12.5px] leading-5 text-[#444]">
                        {goal.description}
                      </span>
                    </span>

                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        isSelected
                          ? 'border-[#066afe] bg-[#066afe] text-white'
                          : 'border-[#747474] bg-white'
                      }`}
                      aria-hidden="true"
                    >
                      {isSelected ? (
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                          <path
                            d="M3.5 8.5l3 3 6-6.5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => {
                  setStep(5);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="cursor-pointer rounded-full bg-[#066afe] px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#022ac0] active:scale-[0.98]"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </GuidedShell>
    );
  }

  // STEP 5: Take a tour of your CRM
  if (step === 5) {
    const chapter = TOUR_CHAPTERS[activeChapter] || TOUR_CHAPTERS[0];
    return (
      <GuidedShell onExit={finishOnboarding}>
        <div className="flex items-start gap-3">
          <GuidedBotBadge />
          <div className="min-w-0 flex-1 space-y-5">
            <section className="rounded-xl bg-white px-7 py-6 shadow-[0_6px_24px_rgba(3,45,96,0.07)]">
              <h1 className="font-display text-[22px] font-normal text-[#181818]">
                Take a tour of your CRM
              </h1>
              <p className="mt-2 text-[13.5px] leading-6 text-[#3e3e3c]">
                Before we start your setup, watch this 5 minute video tour to see how your customer
                data gets organized. Watching the video tour makes things easier to navigate when
                you start doing tasks in Salesforce.
              </p>
              <p className="mt-3 text-[13.5px] font-bold text-[#181818]">
                Click the &ldquo;Welcome to Salesforce&rdquo; button below to start the video.
              </p>
            </section>

            <section className="rounded-2xl bg-white p-5 shadow-[0_8px_28px_rgba(3,45,96,0.08)] sm:p-6">
              <div
                ref={stageRef}
                className="rounded-2xl p-3 sm:p-5"
                style={{
                  background:
                    'linear-gradient(135deg, #dbeafe 0%, #e0e7ff 50%, #e9d5ff 100%)',
                }}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#00289e] via-[#002185] to-[#001459] shadow-lg">
                  {/* Top subtle stage toolbar */}
                  <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-3 text-white/65">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={restartTour}
                        title="Replay tour"
                        aria-label="Replay tour"
                        className="cursor-pointer rounded p-1 transition-colors hover:bg-white/15 hover:text-white"
                      >
                        ↺
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveChapter((c) => (c - 1 + TOUR_CHAPTERS.length) % TOUR_CHAPTERS.length)
                        }
                        title="Previous chapter"
                        aria-label="Previous chapter"
                        className="cursor-pointer rounded p-1 transition-colors hover:bg-white/15 hover:text-white"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveChapter((c) => (c + 1) % TOUR_CHAPTERS.length)}
                        title="Next chapter"
                        aria-label="Next chapter"
                        className="cursor-pointer rounded p-1 transition-colors hover:bg-white/15 hover:text-white"
                      >
                        →
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setTourMuted((m) => !m);
                          if (videoRef.current) videoRef.current.muted = !tourMuted;
                        }}
                        title={tourMuted ? 'Unmute' : 'Mute'}
                        aria-label={tourMuted ? 'Unmute video' : 'Mute video'}
                        className="cursor-pointer rounded p-1 text-xs transition-colors hover:bg-white/15 hover:text-white"
                      >
                        {tourMuted ? '🔇' : '🔊'}
                      </button>
                      <button
                        type="button"
                        onClick={toggleFullscreen}
                        title="Fullscreen"
                        aria-label="Toggle fullscreen"
                        className="cursor-pointer rounded p-1 text-xs transition-colors hover:bg-white/15 hover:text-white"
                      >
                        ⛶
                      </button>
                    </div>
                  </div>

                  {tourStarted && !videoFailed ? (
                    <div className="relative h-full w-full bg-[#00164a]">
                      <video
                        ref={videoRef}
                        className="h-full w-full object-contain"
                        poster={CRM_TOUR_POSTER}
                        controls
                        muted={tourMuted}
                        playsInline
                        onError={() => setVideoFailed(true)}
                      >
                        <source src={CRM_TOUR_WEBM} type="video/webm" />
                        <source src={CRM_TOUR_MP4} type="video/mp4" />
                      </video>
                      <div className="pointer-events-none absolute right-4 bottom-12 left-4 rounded-lg bg-[#001e5b]/85 px-4 py-2 text-xs text-white backdrop-blur-xs">
                        <span className="font-bold text-[#90d0fe]">
                          Chapter {activeChapter + 1}/{TOUR_CHAPTERS.length}: {chapter.title}
                        </span>{' '}
                        — {chapter.caption}
                      </div>
                    </div>
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-between overflow-hidden px-6 py-10 sm:px-10">
                      {/* Decorative concentric glow dots */}
                      <div
                        className="pointer-events-none absolute top-1/2 left-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-white/15"
                        aria-hidden="true"
                      />

                      {/* Left Welcome to Salesforce white pill button */}
                      <div className="relative z-10">
                        <button
                          type="button"
                          onClick={startTourVideo}
                          className="cursor-pointer rounded-lg bg-white px-6 py-3.5 font-display text-sm font-semibold text-[#032d60] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-all hover:scale-[1.03] hover:bg-[#eaf5fe] sm:text-base"
                        >
                          Welcome to Salesforce
                        </button>
                      </div>

                      {/* Right visual card matching screenshot with Astro & Salesforce Cloud */}
                      <div className="relative z-10 hidden h-[78%] w-[52%] overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#001d6e] to-[#0034ad] p-4 shadow-2xl sm:flex sm:flex-col sm:justify-between">
                        <div className="flex justify-end">
                          <img
                            src={SALESFORCE_CLOUD_LOGO}
                            alt="Salesforce"
                            className="h-9 w-auto drop-shadow"
                          />
                        </div>
                        <div className="flex items-end justify-between gap-2">
                          <div className="flex items-center gap-2 pb-2">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00a1e0] text-white shadow">
                              ✦
                            </span>
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#04e1cb] text-[#032d60] font-bold shadow">
                              ↗
                            </span>
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ff538a] text-white shadow">
                              ♥
                            </span>
                          </div>
                          <div className="relative flex h-32 w-32 items-end justify-center rounded-tl-3xl bg-[#f5c518] px-2 pt-2">
                            <img
                              src={ASTRO_MASCOT}
                              alt="Astro Salesforce mascot"
                              className="h-28 w-28 object-contain drop-shadow-md"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 px-1">
                <p className="text-[11px] font-bold tracking-wider text-[#032d60] uppercase">
                  WHAT YOU&apos;LL LEARN
                </p>
                <ul className="mt-3 space-y-2.5">
                  {TOUR_CHAPTERS.map((item, idx) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveChapter(idx);
                          if (!tourStarted) startTourVideo();
                        }}
                        className="flex cursor-pointer items-center gap-2.5 text-left text-[13.5px] text-[#181818] transition-colors hover:text-[#0176d3]"
                      >
                        <svg
                          viewBox="0 0 20 20"
                          className="h-4 w-4 shrink-0 text-[#0176d3]"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M4.5 10.5l3.5 3.5 7.5-8"
                            stroke="currentColor"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{item.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => {
                  setStep(6);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="cursor-pointer rounded-full bg-[#066afe] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#022ac0] active:scale-[0.98]"
              >
                Continue Setup
              </button>
            </div>
          </div>
        </div>
      </GuidedShell>
    );
  }

  // STEP 6: Your Salesforce Org is Ready to Go!
  return (
    <GuidedShell onExit={finishOnboarding}>
      <div className="flex items-start gap-3">
        <GuidedBotBadge />
        <div className="min-w-0 flex-1 space-y-5">
          <section className="rounded-xl bg-white px-7 py-6 shadow-[0_6px_24px_rgba(3,45,96,0.07)]">
            <h1 className="font-display text-[22px] font-normal text-[#181818]">
              Your Salesforce Org is Ready to Go!
            </h1>
            <p className="mt-2 text-[13.5px] text-[#3e3e3c]">
              Nice work! You&apos;ve completed the initial setup and can start using Salesforce your
              way.
            </p>
          </section>

          <section className="rounded-xl bg-white px-7 py-6 shadow-[0_6px_24px_rgba(3,45,96,0.07)]">
            <p className="text-[11px] font-bold tracking-wider text-[#032d60] uppercase">
              SETUP SUMMARY
            </p>

            <ul className="mt-5 space-y-5">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dbeafe] text-[#0176d3]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M9 6h11M9 12h11M9 18h11M4 6l1.5 1.5L7.5 5M4 12l1.5 1.5L7.5 11M4 18l1.5 1.5L7.5 17" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <h2 className="text-[15px] font-bold text-[#032d60]">Selected Goals</h2>
                  <p className="mt-0.5 text-[13px] text-[#444]">
                    We determined what you want to do with your Salesforce org.
                  </p>
                  {selectedGoals.length > 0 ? (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedGoals.map((id) => {
                        const match = GOAL_OPTIONS.find((g) => g.id === id);
                        return match ? (
                          <span
                            key={id}
                            className="rounded-full bg-[#eaf5fe] px-2.5 py-0.5 text-xs font-medium text-[#032d60]"
                          >
                            {match.title}
                          </span>
                        ) : null;
                      })}
                    </div>
                  ) : null}
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dbeafe] text-[#0176d3]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                    <path d="M15 8v8H5V8h10zm1-2H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3l4 3V7l-4 3V7a1 1 0 0 0-1-1z" />
                  </svg>
                </span>
                <div>
                  <h2 className="text-[15px] font-bold text-[#032d60]">Toured the CRM</h2>
                  <p className="mt-0.5 text-[13px] text-[#444]">
                    By watching the video, you got acquainted with Salesforce navigation and learned
                    how to organize customer data.
                  </p>
                </div>
              </li>
            </ul>
          </section>

          <section className="rounded-xl bg-white px-7 py-6 shadow-[0_6px_24px_rgba(3,45,96,0.07)]">
            <p className="text-[11px] font-bold tracking-wider text-[#032d60] uppercase">
              RECOMMENDED NEXT STEP
            </p>
            <div className="mt-4 flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e6f6ec] text-[#15803d]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3.5 12h17M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
                </svg>
              </span>
              <div>
                <h2 className="text-[15px] font-bold text-[#032d60]">Explore Core Features</h2>
                <p className="mt-0.5 text-[13px] text-[#444]">
                  Head to the Getting Started tab in your org to discover more Salesforce features
                  and how to use them.
                </p>
              </div>
            </div>
          </section>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={finishOnboarding}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#066afe] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#022ac0] active:scale-[0.98]"
            >
              <span>Step Inside Salesforce</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </GuidedShell>
  );
}
