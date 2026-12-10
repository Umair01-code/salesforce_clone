import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  footerBrand,
  footerColumns,
  footerCopyright,
  footerLegal,
  footerSocial,
} from '../../data/footer.js';
import { languageMenu } from '../../data/headerMenus.js';
import { useTranslation } from '../../lib/i18n.js';

const CPRA_ICON =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/11/icon-cpra.svg';

function FooterLink({ item, className = '' }) {
  const classes = `text-sm no-underline transition-colors ${className}`;
  const isExternal = item.external || /^https?:\/\//i.test(item.href || '');

  if (isExternal) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {item.label}
        {item.showIcon ? (
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="ml-1 inline h-3.5 w-3.5 align-text-bottom"
          >
            <path
              d="M4 4h8v8M12 4 4 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        ) : null}
      </a>
    );
  }

  return (
    <Link to={item.href} className={classes}>
      {item.label}
    </Link>
  );
}

function SocialIcon({ name }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    'aria-hidden': true,
  };

  switch (name) {
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.2l.8-3H13V9c0-.6.4-1 1-1z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg {...common}>
          <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.2 22H3l7.3-8.3L1 2h6.4l4.4 5.8L18.9 2zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...common}>
          <path d="M6.5 9H3.7v11.3h2.8V9zM5.1 3.5C4.1 3.5 3.3 4.3 3.3 5.3s.8 1.8 1.8 1.8 1.8-.8 1.8-1.8-.8-1.8-1.8-1.8zM20.3 13.2c0-3.1-1.7-4.5-3.9-4.5-1.8 0-2.6 1-3.1 1.7V9H10.5c0 .9 0 11.3 0 11.3h2.8v-6.3c0-.3 0-.7.1-1 .3-.7.9-1.5 2-1.5 1.4 0 2 1.1 2 2.6v6.2h2.8v-6.1z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...common}>
          <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm11 1.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM12 7.5A4.5 4.5 0 1 1 12 16.5 4.5 4.5 0 0 1 12 7.5zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...common}>
          <path d="M23 12.2s0-3.2-.4-4.7c-.2-1-1-1.8-2-2C18.8 5 12 5 12 5s-6.8 0-8.6.5c-1 .2-1.8 1-2 2C1 9 1 12.2 1 12.2s0 3.2.4 4.7c.2 1 1 1.8 2 2C5.2 19.4 12 19.4 12 19.4s6.8 0 8.6-.5c1-.2 1.8-1 2-2 .4-1.5.4-4.7.4-4.7zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg {...common}>
          <path d="M19.6 7.2a5.7 5.7 0 0 1-3.4-1.1v7.2a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.8a2.8 2.8 0 1 0 2 2.7V2h2.8c.2 1.7 1.3 3.2 2.8 4 .7.4 1.5.7 2.3.8v2.4c-.6 0-1.2-.1-1.8-.2z" />
        </svg>
      );
    default:
      return null;
  }
}

function GlobeIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

function ChevronIcon({ open }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
      className={`transition-transform ${open ? 'rotate-180' : ''}`}
    >
      <path d="M2.1 4.2 6 8.1l3.9-3.9-.9-.9L6 6.3 3 3.3l-.9.9z" />
    </svg>
  );
}

function Footer() {
  const regionId = useId();
  const [regionsOpen, setRegionsOpen] = useState(false);
  const { t, locale, setLocale } = useTranslation();

  const columnTitleMap = {
    'New to Salesforce?': t.footer.newToSalesforce,
    'About Salesforce': t.footer.aboutSalesforce,
    'Popular Links': t.footer.popularLinks,
  };
  const legalLabelMap = {
    Legal: t.footer.legal,
    'Terms of Service': t.footer.terms,
    'Privacy Information': t.footer.privacy,
    'Responsible Disclosure': t.footer.disclosure,
    Trust: t.footer.trust,
    Contact: t.footer.contact,
    'Cookie Preferences': t.footer.cookies,
    'Your Privacy Choices': t.footer.privacyChoices,
  };

  return (
    <footer className="w-full bg-white" aria-label="Site footer">
      {/* Upper footer: logo, social, phone, link columns */}
      <div className="border-sf-border border-t">
        <div className="container-page py-10 md:py-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <Link to={footerBrand.homeHref} className="inline-block">
                <img
                  src={footerBrand.logoSrc}
                  alt={footerBrand.logoAlt}
                  width={92}
                  height={64}
                  className="h-12 w-auto md:h-14"
                />
              </Link>

              <ul className="mt-5 flex list-none flex-wrap items-center gap-3 p-0">
                {footerSocial.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className="text-sf-navy hover:text-sf-blue-bright inline-flex size-9 items-center justify-center rounded-full bg-[#f0f3f7] transition-colors"
                    >
                      <SocialIcon name={item.icon} />
                    </a>
                  </li>
                ))}
              </ul>

              <p className="text-sf-text mt-5 text-sm font-semibold">
                <a
                  href={footerBrand.phoneHref}
                  className="text-sf-text hover:text-sf-blue-bright no-underline"
                >
                  {t.footer.callUs} 1800-420-7332
                </a>
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex text-sm font-semibold underline underline-offset-2"
                style={{ color: '#0b5fff' }}
              >
                {t.footer.seeAllWays}
              </Link>
            </div>

            {footerColumns.map((column) => (
              <div key={column.title} className="lg:col-span-3">
                <h2 className="font-display text-sf-navy m-0 mb-3 text-sm font-bold">
                  {columnTitleMap[column.title] || column.title}
                </h2>
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <FooterLink
                        item={link}
                        className="text-[#0b5fff] underline underline-offset-2 hover:text-sf-navy"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="bg-sf-navy text-white">
        <div className="container-page py-6 md:py-8">
          <div className="relative mb-5 flex justify-center md:mb-6">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded px-2 py-1 text-sm font-semibold text-white outline-none hover:underline focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-sf-navy"
              aria-expanded={regionsOpen}
              aria-controls={regionId}
              onClick={() => setRegionsOpen((open) => !open)}
            >
              <GlobeIcon />
              <span>{t.footer.worldwide}</span>
              <ChevronIcon open={regionsOpen} />
            </button>

            {regionsOpen ? (
              <div
                id={regionId}
                className="border-sf-border absolute bottom-full z-20 mb-3 max-h-80 w-[min(100%,24rem)] overflow-y-auto rounded-lg border bg-white p-4 text-left shadow-xl md:w-[34rem]"
              >
                <p className="text-sf-navy m-0 mb-3 text-sm font-bold">
                  Worldwide
                </p>
                <div className="grid gap-4 sm:grid-cols-3">
                  {languageMenu.map((group) => (
                    <div key={group.id}>
                      <h3 className="text-sf-navy m-0 mb-2 text-xs font-bold tracking-wide uppercase">
                        {group.label}
                      </h3>
                      <ul className="m-0 flex list-none flex-col gap-1 p-0">
                        {group.items.map((item) => {
                          const selected = item.id === locale;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                aria-current={selected ? 'true' : undefined}
                                onClick={() => {
                                  setLocale(item.id);
                                  setRegionsOpen(false);
                                }}
                                className="flex w-full items-center justify-between gap-1 rounded px-1.5 py-1 text-left text-xs hover:bg-[#f3f6f9]"
                                style={{ color: '#032d60' }}
                              >
                                <span>
                                  {item.label}
                                  <span className="text-[#706e6b]"> ({item.language})</span>
                                </span>
                                {selected ? <span aria-hidden="true">✓</span> : null}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-4 gap-y-2 p-0">
            {footerLegal.map((item) => (
              <li key={item.label} className="inline-flex items-center gap-1.5">
                {item.showPrivacyIcon ? (
                  <img src={CPRA_ICON} alt="" className="h-3.5 w-auto shrink-0" />
                ) : null}
                <FooterLink
                  item={{ ...item, label: legalLabelMap[item.label] || item.label }}
                  className="text-white underline underline-offset-2 hover:text-white/90"
                />
              </li>
            ))}
          </ul>

          <p className="mt-5 text-center text-xs leading-relaxed text-white/90 md:text-sm">
            © Copyright 2026 Salesforce, Inc.{' '}
            <Link
              to={footerCopyright.rightsHref}
              className="text-white underline underline-offset-2"
            >
              All rights reserved
            </Link>
            {footerCopyright.textAfterRights}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
