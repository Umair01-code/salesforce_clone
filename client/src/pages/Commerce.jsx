import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import {
  commerceFaq,
  commerceGroups,
  commerceHero,
  commerceLogos,
  commerceNextSteps,
  commerceQuote,
  commerceResources,
  commerceStats,
  commerceTrailhead,
} from '../data/commercePage.js';

const LOGOS_PER_PAGE = 4;

function ActionLink({ item, className = '' }) {
  const label = item.cta || item.label || item.title;
  const isExternal = item.external || /^https?:\/\//i.test(item.href || '');
  if (isExternal) {
    return (
      <a href={item.href} className={className} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }
  return (
    <Link to={item.href} className={className}>
      {label}
    </Link>
  );
}

const commerceSubnav = [
  { label: 'Overview', href: '/products/commerce' },
  { label: 'B2C Commerce', href: '/products/commerce/b2c' },
  { label: 'B2B Commerce', href: '/products/commerce/b2b' },
  { label: 'Agentic Search', href: '/products/commerce/agentic-search' },
  { label: 'Order Management', href: '/products/commerce/order-management' },
  { label: 'Commerce Agents', href: '/products/commerce/agents' },
  { label: 'Payments', href: '/products/commerce/payments' },
  { label: 'Commerce Innovations', href: '/products/commerce/innovations' },
  { label: 'Point of Sale', href: '/products/commerce/point-of-sale' },
  { label: 'Pricing', href: '/pricing/plans/commerce' },
];

function SafeImage({ src, alt, className }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return <img src={src} alt={alt} className={className} onError={() => setOk(false)} />;
}

export default function Commerce() {
  const pageCount = Math.ceil(commerceLogos.length / LOGOS_PER_PAGE);
  const [logoPage, setLogoPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState(
    commerceFaq.find((item) => item.defaultOpen)?.id ?? commerceFaq[0].id,
  );
  const visibleLogos = commerceLogos.slice(logoPage * LOGOS_PER_PAGE, logoPage * LOGOS_PER_PAGE + LOGOS_PER_PAGE);

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => {
      setLogoPage((current) => (current + 1) % pageCount);
    }, 4000);
    return () => window.clearInterval(id);
  }, [paused, pageCount]);

  function stepLogos(direction) {
    setLogoPage((current) => (current + direction + pageCount) % pageCount);
  }

  return (
    <div className="bg-white">
      <nav aria-label="Commerce" className="border-b border-[#d5dde8] bg-white">
        <div className="container-page flex gap-2 overflow-x-auto py-3">
          {commerceSubnav.map((link) => {
            const current = link.href === '/products/commerce';
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={current ? 'page' : undefined}
                className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold no-underline ${
                  current ? 'bg-[#032d60]' : 'text-[#032d60] hover:bg-[#eaf5fe]'
                }`}
                style={{ color: current ? '#ffffff' : '#032d60' }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
      <section className="bg-sf-wash">
        <div className="container-page grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{commerceHero.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-sf-navy md:text-5xl">
              {commerceHero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-sf-text/85 md:text-lg">{commerceHero.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={commerceHero.primary.href} target="_blank" rel="noreferrer" variant="primary">
                {commerceHero.primary.label}
              </Button>
              <Button as="a" href={commerceHero.secondary.href} target="_blank" rel="noreferrer" variant="outline">
                {commerceHero.secondary.label}
              </Button>
            </div>
          </div>
          <SafeImage
            src={commerceHero.image.src}
            alt={commerceHero.image.alt}
            className="h-auto w-full rounded-2xl border border-sf-navy/10 bg-white shadow-sm"
          />
        </div>
      </section>

      <section className="container-page py-14 md:py-20" aria-roledescription="carousel" aria-label="Customer logos">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          These leaders trust Salesforce to power their ecommerce success
        </h2>
        <ul className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-4">
          {visibleLogos.map((logo) => (
            <li key={logo.name} className="flex justify-center">
              <SafeImage src={logo.src} alt={`${logo.name} logo`} className="h-10 w-auto max-w-full" />
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="rounded-full border border-sf-navy/15 px-4 py-2 text-sm font-semibold text-sf-navy hover:bg-sf-wash"
            onClick={() => stepLogos(-1)}
          >
            Previous
          </button>
          <button
            type="button"
            className="rounded-full border border-sf-navy/15 px-4 py-2 text-sm font-semibold text-sf-navy hover:bg-sf-wash"
            onClick={() => stepLogos(1)}
          >
            Next
          </button>
          <button
            type="button"
            className="rounded-full bg-sf-navy px-4 py-2 text-sm font-semibold text-white"
            aria-pressed={paused}
            onClick={() => setPaused((current) => !current)}
          >
            {paused ? 'Play' : 'Pause'}
          </button>
          <p className="text-sm text-sf-text/70">
            {logoPage + 1} of {pageCount}
          </p>
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold md:text-4xl">
            Here’s what sets Commerce Cloud apart
          </h2>
          <dl className="mt-8 grid gap-4 md:grid-cols-3">
            {commerceStats.map((stat) => (
              <div key={stat.id} className="rounded-2xl bg-white/10 p-5">
                <dt className="font-display text-4xl font-semibold text-sf-teal">{stat.value}</dt>
                <dd className="mt-2 text-sm leading-6 text-white/85">{stat.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-3xl text-xs leading-5 text-white/60">
            Salesforce Commerce Platform Metrics, Salesforce Customer Success Metrics, and the 2026 Salesforce Success
            Metrics Global Highlights.
          </p>
        </div>
      </section>

      <section className="container-page space-y-14 py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Grow more. Worry less. Connect your business with Commerce Cloud
        </h2>
        {commerceGroups.map((group) => (
          <div key={group.id}>
            <h3 className="font-display text-2xl font-semibold text-sf-navy">{group.title}</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {group.items.map((item) => (
                <article key={item.id} className="overflow-hidden rounded-2xl border border-sf-navy/10">
                  {item.image && <SafeImage src={item.image.src} alt={item.image.alt} className="h-auto w-full" />}
                  <div className="p-5">
                    <h4 className="font-display text-lg font-semibold text-sf-navy">{item.name}</h4>
                    <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                    <Link
                      to={
                        {
                          b2c: '/products/commerce/b2c',
                          orders: '/products/commerce/order-management',
                          pos: '/products/commerce/point-of-sale',
                          'b2b-commerce': '/products/commerce/b2b',
                          'b2b-orders': '/products/commerce/order-management',
                          revenue: '/products/sales/revenue-lifecycle-management',
                          payments: '/products/commerce/payments',
                          guided: '/products/commerce/agents',
                          composable: '/products/commerce/innovations',
                        }[item.id] || '/products/commerce/innovations'
                      }
                      className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
                    >
                      Learn more
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-sf-wash">
        <div className="container-page grid gap-8 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">
              Stay up to date on all things commerce
            </h2>
            <p className="mt-4 text-base leading-7 text-sf-text/85">
              Sign up for the monthly commerce newsletter for research, industry insights, and product news.
            </p>
            <Link to="/learning/newsletter" className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline">
              Sign up now
            </Link>
          </div>
          <blockquote className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="font-display text-xl font-semibold text-sf-navy">“{commerceQuote.quote}”</p>
            <footer className="mt-4 text-sm text-sf-text/80">
              <p className="font-semibold text-sf-navy">{commerceQuote.name}</p>
              <p>{commerceQuote.role}</p>
              <ActionLink item={commerceQuote} className="mt-3 inline-flex font-semibold text-sf-blue-bright hover:underline" />
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">{commerceTrailhead.title}</h2>
        <ActionLink
          item={commerceTrailhead}
          className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
        />
        <h2 className="mt-14 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Keep up with the latest commerce trends, insights, and conversations
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {commerceResources.map((item) => (
            <article key={item.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{item.eyebrow}</p>
              <h3 className="mt-2 flex-1 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
              <ActionLink item={item} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Get in touch and stay connected</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {commerceNextSteps.map((item) => (
              <article key={item.id} className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <ActionLink item={item} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-sf-navy/10">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Salesforce Commerce FAQ</h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10 bg-white">
            {commerceFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `commerce-faq-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-sf-navy md:text-lg"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(open ? '' : item.id)}
                    >
                      {item.question}
                      <span aria-hidden="true" className="text-sf-blue-bright">
                        {open ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {open && (
                    <p id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85 md:text-base">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
