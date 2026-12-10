import { useState } from 'react';
import { Link } from 'react-router-dom';
import { languageMenu, loginMenu } from '../../data/headerMenus.js';
import Button from '../ui/Button.jsx';
import { headerUtility } from '../../data/navigation.js';
import { clearSession, useSession } from '../../lib/session.js';
import { useTranslation } from '../../lib/i18n.js';

function MobileLink({ item, onNavigate }) {
  const isExternal = item.external || /^https?:\/\//i.test(item.href || '');
  if (isExternal) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sf-navy block py-2 text-base no-underline"
        onClick={onNavigate}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link
      to={item.href}
      className="text-sf-navy block py-2 text-base no-underline"
      onClick={onNavigate}
    >
      {item.label}
    </Link>
  );
}

function MobileGroup({ item, onNavigate }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const panelId = `mobile-panel-${item.id}`;

  const groups =
    item.type === 'flyout' || item.type === 'products'
      ? item.items.map((entry) =>
          entry.links
            ? {
                heading: entry.label,
                links: [
                  { label: entry.cta, href: entry.href, external: entry.external },
                  ...entry.links,
                ],
              }
            : { heading: null, links: [entry] },
        )
      : item.type === 'mega'
        ? item.columns.map((column) => ({
            heading: column.title,
            links: column.links,
          }))
        : [{ heading: null, links: item.links }];

  return (
    <div className="border-sf-border border-b">
      <button
        type="button"
        className="font-display text-sf-navy flex w-full items-center justify-between py-3 text-left text-base font-medium"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {t.nav[item.id] || item.label}
        <span aria-hidden="true" className="text-sf-text-secondary">
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div id={panelId} className="pb-3">
          {groups.map((group) => (
            <div key={group.heading ?? 'links'} className="mb-3">
              {group.heading ? (
                <p className="text-muted mb-1 text-xs font-semibold tracking-wide uppercase">
                  {group.heading}
                </p>
              ) : null}
              <ul className="m-0 list-none p-0">
                {group.links.map((link) => (
                  <li key={`${item.id}-${group.heading}-${link.label}`}>
                    <MobileLink item={link} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function MobileUtility({ onClose }) {
  const [openId, setOpenId] = useState(null);
  const session = useSession();
  const { t, locale, setLocale } = useTranslation();

  return (
    <div className="mt-4 space-y-2 pb-6">
      <Link to={headerUtility.contact.href} className="text-sf-navy block py-2 no-underline" onClick={onClose}>
        {t.nav.contactUs}
      </Link>
      <button
        type="button"
        className="text-sf-navy flex w-full items-center justify-between py-2 text-left"
        aria-expanded={openId === 'locale'}
        onClick={() => setOpenId((current) => (current === 'locale' ? null : 'locale'))}
      >
        {t.nav.chooseLanguage}
        <span aria-hidden="true">{openId === 'locale' ? '▾' : '▸'}</span>
      </button>
      {openId === 'locale' ? (
        <div className="space-y-3 pl-2">
          {languageMenu.map((group) => (
            <div key={group.id}>
              <p className="text-xs font-semibold tracking-wide text-[#706e6b] uppercase">{group.label}</p>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="block w-full py-1 text-left text-sm"
                  style={{ color: '#032d60' }}
                  onClick={() => {
                    setLocale(item.id);
                    onClose();
                  }}
                >
                  {item.id === locale ? '✓ ' : ''}
                  {item.label} · {item.language}
                </button>
              ))}
            </div>
          ))}
        </div>
      ) : null}
      <button
        type="button"
        className="text-sf-navy flex w-full items-center justify-between py-2 text-left"
        aria-expanded={openId === 'login'}
        onClick={() => setOpenId((current) => (current === 'login' ? null : 'login'))}
      >
        {session?.firstName || session?.email || t.nav.login}
        <span aria-hidden="true">{openId === 'login' ? '▾' : '▸'}</span>
      </button>
      {openId === 'login' ? (
        <div className="pl-2">
          {session ? (
            <>
              <Link
                to="/account"
                className="block py-2 text-sm font-semibold no-underline"
                style={{ color: '#032d60' }}
                onClick={onClose}
              >
                {t.nav.myAccount}
              </Link>
              <button
                type="button"
                className="block py-2 text-sm"
                style={{ color: '#032d60' }}
                onClick={() => {
                  clearSession();
                  onClose();
                }}
              >
                {t.nav.signOut}
              </button>
            </>
          ) : (
            loginMenu.map((item) => (
              <Link key={item.href} to={item.href} className="block py-2 text-sm no-underline" style={{ color: '#032d60' }} onClick={onClose}>
                {item.label}
              </Link>
            ))
          )}
        </div>
      ) : null}
      <Button as={Link} to={headerUtility.cta.href} variant="secondary" size="sm" className="mt-2 w-full" onClick={onClose}>
        {t.nav.getStarted}
      </Button>
    </div>
  );
}

function MobileNav({ open, items, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        aria-label="Close menu overlay"
        onClick={onClose}
      />
      <div className="absolute inset-y-0 left-0 flex w-[min(100%,24rem)] flex-col bg-white shadow-xl">
        <div className="border-sf-border flex items-center justify-between border-b px-4 py-3">
          <p className="font-display text-sf-navy m-0 text-lg font-semibold">Menu</p>
          <button
            type="button"
            className="text-sf-navy rounded-md px-2 py-1 text-xl"
            aria-label="Close menu"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-2">
          {items.map((item) => (
            <MobileGroup key={item.id} item={item} onNavigate={onClose} />
          ))}

          <MobileUtility onClose={onClose} />
        </div>
      </div>
    </div>
  );
}

export default MobileNav;
