import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import {
  employeeCurrencies,
  employeeFaq,
  employeeGroups,
  employeeHelp,
  employeeHelpDemo,
  employeeHero,
  employeeIntro,
  employeeKeynote,
  employeeNextSteps,
  employeePartners,
  employeePlans,
  employeePricingLink,
  employeePricingNote,
  employeeQuotes,
  employeeRelated,
  employeeResourceFilters,
  employeeResources,
} from '../data/employeeServicePage.js';

function ActionLink({ item, className = '' }) {
  const label = item.label || item.title;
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

function SafeImage({ src, alt, className }) {
  const [ok, setOk] = useState(true);
  if (!src || !ok) return null;
  return <img src={src} alt={alt} className={className} onError={() => setOk(false)} />;
}

function FeatureBand({ group, selectedId, onSelect }) {
  const selected = group.items.find((item) => item.id === selectedId) ?? group.items[0];
  return (
    <section className="border-t border-sf-navy/10">
      <div className="container-page grid items-start gap-8 py-14 md:py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">{group.title}</h2>
          {group.links && (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {group.links.map((link) => (
                <ActionLink
                  key={link.href}
                  item={link}
                  className="text-sm font-semibold text-sf-blue-bright hover:underline"
                />
              ))}
            </div>
          )}
          <div className="mt-6 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {group.items.map((item) => {
              const open = item.id === selected.id;
              const panelId = `employee-${group.id}-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-sf-navy"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => onSelect(group.id, item.id)}
                    >
                      {item.name}
                      <span aria-hidden="true" className="text-sf-blue-bright">
                        {open ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {open && (
                    <p id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85">
                      {item.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <SafeImage
          src={selected.image?.src}
          alt={selected.image?.alt || ''}
          className="h-auto w-full rounded-2xl border border-sf-navy/10 bg-white"
        />
      </div>
    </section>
  );
}

export default function EmployeeService() {
  const [helpId, setHelpId] = useState(employeeHelp[0].id);
  const [selected, setSelected] = useState(() =>
    Object.fromEntries(employeeGroups.map((group) => [group.id, group.items[0].id])),
  );
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [currency, setCurrency] = useState('USD');
  const [resourceFilter, setResourceFilter] = useState('content');
  const [openFaq, setOpenFaq] = useState(employeeFaq[0].id);
  const help = employeeHelp.find((item) => item.id === helpId) ?? employeeHelp[0];
  const quote = employeeQuotes[quoteIndex];
  const visibleResources =
    resourceFilter === 'more'
      ? employeeResources
      : employeeResources.filter((item) => item.filter === resourceFilter);

  function showQuote(next) {
    setQuoteIndex((current) => (current + next + employeeQuotes.length) % employeeQuotes.length);
  }

  return (
    <div>
      <section className="bg-sf-wash">
        <div className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
              {employeeHero.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-sf-navy md:text-5xl">
              {employeeHero.title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-sf-text/85">{employeeHero.body}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={employeeHero.primary.href} target="_blank" rel="noreferrer">
                {employeeHero.primary.label}
              </Button>
              <Button
                as="a"
                variant="outline"
                href={employeeHero.secondary.href}
                target="_blank"
                rel="noreferrer"
              >
                {employeeHero.secondary.label}
              </Button>
            </div>
          </div>
          <SafeImage
            src={employeeHero.image.src}
            alt={employeeHero.image.alt}
            className="h-auto w-full rounded-2xl"
          />
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">{employeeIntro.title}</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/85">{employeeIntro.body}</p>
        <ActionLink
          item={employeeIntro.link}
          className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
        />
      </section>

      <section className="border-t border-sf-navy/10 bg-white">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            How can IT Service Cloud help your business?
          </h2>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="How IT Service Cloud helps">
            {employeeHelp.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === help.id}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  item.id === help.id ? 'bg-sf-navy text-white' : 'border border-sf-navy/15 text-sf-navy'
                }`}
                onClick={() => setHelpId(item.id)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div className="mt-6 grid items-center gap-6 lg:grid-cols-2">
            <SafeImage src={help.image.src} alt={help.image.alt} className="h-auto w-full rounded-2xl border border-sf-navy/10" />
            <div>
              <h3 className="font-display text-2xl font-semibold text-sf-navy">{help.title}</h3>
              <p className="mt-3 text-base leading-7 text-sf-text/85">{help.body}</p>
              <a
                href={employeeHelpDemo.href}
                className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                {employeeHelpDemo.label}
              </a>
            </div>
          </div>
          <ActionLink
            item={employeeKeynote}
            className="mt-6 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
          />
        </div>
      </section>

      {employeeGroups.map((group) => (
        <FeatureBand
          key={group.id}
          group={group}
          selectedId={selected[group.id]}
          onSelect={(groupId, itemId) => setSelected((current) => ({ ...current, [groupId]: itemId }))}
        />
      ))}

      <section className="bg-sf-wash" aria-roledescription="carousel" aria-label="Customer quotes">
        <div className="container-page py-14 md:py-20">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Customer quotes">
            {employeeQuotes.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === quoteIndex}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  index === quoteIndex ? 'bg-sf-navy text-white' : 'border border-sf-navy/15 bg-white text-sf-navy'
                }`}
                onClick={() => setQuoteIndex(index)}
              >
                {item.company}
              </button>
            ))}
          </div>
          <article className="mt-6 grid items-center gap-6 rounded-2xl bg-white p-6 md:grid-cols-[auto_1fr]">
            <SafeImage src={quote.image.src} alt={quote.image.alt} className="h-16 w-auto max-w-full" />
            <div>
              <blockquote>
                <p className="font-display text-xl font-semibold text-sf-navy">“{quote.quote}”</p>
              </blockquote>
              <p className="mt-4 font-semibold text-sf-navy">{quote.name}</p>
              <p className="text-sm text-sf-text/75">{quote.role}</p>
            </div>
          </article>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              className="rounded-full border border-sf-navy/15 bg-white px-4 py-2 text-sm font-semibold text-sf-navy"
              onClick={() => showQuote(-1)}
            >
              Previous
            </button>
            <button
              type="button"
              className="rounded-full border border-sf-navy/15 bg-white px-4 py-2 text-sm font-semibold text-sf-navy"
              onClick={() => showQuote(1)}
            >
              Next
            </button>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20" id="pricing">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">IT Service Cloud Pricing</h2>
            <p className="mt-3 text-base text-sf-text/85">Find the right IT Service option for your business needs.</p>
          </div>
          <label className="text-sm font-semibold text-sf-navy">
            Currency
            <select
              className="mt-1 block max-w-full rounded-full border border-sf-navy/20 bg-white px-4 py-2 text-sm"
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
            >
              {employeeCurrencies.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {employeePlans.map((plan) => (
            <article key={plan.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-5">
              <h3 className="font-display text-xl font-semibold text-sf-navy">{plan.name}</h3>
              <p className="mt-2 text-sm leading-6 text-sf-text/80">{plan.body}</p>
              <p className="mt-4 font-display text-2xl font-semibold text-sf-navy">{plan.prices[currency]}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm leading-6 text-sf-text/85">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a
                href={plan.href}
                className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Contact us
              </a>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-6 text-sf-text/70">{employeePricingNote}</p>
        <ActionLink
          item={employeePricingLink}
          className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
        />
      </section>

      <section className="border-t border-sf-navy/10">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            {employeePartners.title}
          </h2>
          <ul className="mt-8 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {employeePartners.logos.map((logo) => (
              <li key={logo.name} className="flex justify-center rounded-xl border border-sf-navy/10 p-4">
                <SafeImage src={logo.src} alt={`${logo.name} logo`} className="h-10 w-auto max-w-full" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Get IT Service customer use cases, analyst reports, and more.
          </h2>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Resource filters">
            {employeeResourceFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={resourceFilter === filter.id}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  resourceFilter === filter.id ? 'bg-sf-navy text-white' : 'border border-sf-navy/15 bg-white text-sf-navy'
                }`}
                onClick={() => setResourceFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {visibleResources.map((item) => (
              <article key={item.id} className="flex flex-col overflow-hidden rounded-2xl bg-white">
                <SafeImage src={item.image} alt="" className="h-auto w-full" />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{item.eyebrow}</p>
                  <h3 className="mt-2 flex-1 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                  <ActionLink item={item} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Extend the power of IT Service Cloud with these related products.
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {employeeRelated.map((item) => (
            <article key={item.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-5">
              <h3 className="font-display text-lg font-semibold text-sf-navy">{item.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <ActionLink item={item} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
        <Link to="/products" className="mt-6 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline">
          View all products
        </Link>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold md:text-4xl">
            Ready to take the next step with the service solution built on the world’s #1 CRM?
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {employeeNextSteps.map((item) => (
              <article key={item.id} className="rounded-2xl bg-white p-5 text-sf-navy">
                <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <ActionLink item={item} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-sf-navy/10">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">IT Service Cloud FAQ</h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {employeeFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `employee-faq-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-sf-navy"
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
                    <p id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85">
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
