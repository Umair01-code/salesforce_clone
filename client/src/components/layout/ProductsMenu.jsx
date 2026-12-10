import { useState } from 'react';
import { Link } from 'react-router-dom';

function RowChevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
      <path
        d="M5 3l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuAnchor({ item, className, style, onNavigate, children }) {
  const isExternal = item.external || /^https?:\/\//i.test(item.href || '');
  if (isExternal) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={style}
        onClick={onNavigate}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={item.href} className={className} style={style} onClick={onNavigate}>
      {children}
    </Link>
  );
}

function ProductsMenu({ item, onNavigate }) {
  const [activeId, setActiveId] = useState(null);
  const active = item.items.find((entry) => entry.id === activeId && entry.links) ?? null;

  return (
    <div className="absolute top-full left-0 z-50 w-full">
      <div className="container-page flex items-start">
        <div className="flex items-start overflow-hidden rounded-b-md bg-white shadow-[0_16px_40px_rgb(3_45_96/0.16)]">
          <div className="w-[17.75rem] max-h-[min(38rem,calc(100vh-4.5rem))] overflow-y-auto bg-white py-5">
            <h2
              className="m-0 px-6 pb-3 text-[1.75rem] leading-tight font-semibold"
              style={{ color: '#032d60' }}
            >
              {item.label}
            </h2>
            <ul className="m-0 list-none p-0" aria-label={item.label}>
              {item.items.map((entry) => {
                const selected = active?.id === entry.id;
                const rowClass =
                  'flex w-full cursor-pointer items-center justify-between gap-3 px-6 py-2.5 text-left text-[0.95rem] no-underline';
                const rowStyle = {
                  color: '#032d60',
                  backgroundColor: selected ? '#e7f3fe' : 'transparent',
                  fontWeight: selected ? 600 : 500,
                };

                if (!entry.links) {
                  return (
                    <li
                      key={entry.id}
                      className={entry.isFooterLink ? 'mt-2 border-t border-[#d8dee6] pt-2' : undefined}
                      onMouseEnter={() => setActiveId(null)}
                    >
                      <MenuAnchor
                        item={entry}
                        className={
                          entry.isFooterLink
                            ? 'flex w-full cursor-pointer items-center justify-between gap-3 px-6 py-2.5 text-left text-[0.95rem] font-semibold underline underline-offset-2'
                            : rowClass
                        }
                        style={entry.isFooterLink ? { color: '#0b5cab' } : rowStyle}
                        onNavigate={onNavigate}
                      >
                        {entry.label}
                      </MenuAnchor>
                    </li>
                  );
                }

                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      className={rowClass}
                      style={rowStyle}
                      aria-expanded={selected}
                      onMouseEnter={() => setActiveId(entry.id)}
                      onFocus={() => setActiveId(entry.id)}
                    >
                      {entry.label}
                      <RowChevron />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {active ? (
            <div
              className="flex w-[22.5rem] max-h-[min(38rem,calc(100vh-4.5rem))] flex-col justify-between self-stretch overflow-y-auto"
              style={{ backgroundColor: '#eef6fc' }}
              onMouseEnter={() => setActiveId(active.id)}
            >
              <div className="px-8 py-8">
                {active.icon ? (
                  <img src={active.icon} alt="" className="mb-4 h-10 w-10 object-contain" />
                ) : null}
                <h3 className="m-0 text-xl font-semibold" style={{ color: '#032d60' }}>
                  {active.title}
                </h3>
                <p className="mt-2 mb-4 text-sm leading-6" style={{ color: '#032d60' }}>
                  {active.description}
                </p>
                <MenuAnchor
                  item={active}
                  className="text-sm font-semibold underline underline-offset-2"
                  style={{ color: '#0b5fff' }}
                  onNavigate={onNavigate}
                >
                  {active.cta}
                </MenuAnchor>
                {active.links.length ? (
                  <ul className="m-0 mt-6 list-none space-y-3.5 p-0">
                    {active.links.map((link) => (
                      <li key={`${active.id}-${link.label}`}>
                        <MenuAnchor
                          item={link}
                          className="block text-[0.95rem] font-semibold no-underline hover:underline"
                          style={{ color: '#032d60' }}
                          onNavigate={onNavigate}
                        >
                          {link.label}
                        </MenuAnchor>
                        {link.description ? (
                          <p className="mt-1 text-xs leading-5 text-[#444]">
                            {link.description}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              {active.bottomImage ? (
                <img
                  src={active.bottomImage}
                  alt=""
                  className="mt-2 w-full shrink-0 object-cover"
                  loading="lazy"
                />
              ) : null}
            </div>
          ) : item.promo ? (
            <div
              className={`flex w-[22.5rem] max-h-[min(38rem,calc(100vh-4.5rem))] flex-col self-stretch overflow-hidden ${
                item.promo.centered ? 'items-center justify-center text-center' : 'justify-between'
              }`}
              style={{ backgroundColor: '#EAF5FE' }}
            >
              {item.promo.topImage ? (
                <img src={item.promo.topImage} alt="" className="w-full object-cover" />
              ) : null}
              <div className={item.promo.centered ? 'px-8 py-10' : 'px-8 py-4'}>
                <h3
                  className="font-display m-0 text-2xl leading-tight font-medium"
                  style={{ color: '#032d60' }}
                >
                  {item.promo.title}
                </h3>
                <p className="mt-2 text-sm leading-6" style={{ color: '#181818' }}>
                  {item.promo.body}
                </p>
                <Link
                  to={item.promo.ctaHref}
                  onClick={onNavigate}
                  className={
                    item.promo.centered
                      ? 'mt-5 inline-flex items-center justify-center rounded-full bg-[#0176D3] px-6 py-2.5 text-sm font-bold text-white no-underline transition-colors hover:bg-[#032D60]'
                      : 'mt-4 inline-flex text-sm font-semibold underline underline-offset-2'
                  }
                  style={item.promo.centered ? { color: '#ffffff' } : { color: '#0b5cab' }}
                >
                  {item.promo.ctaLabel}
                </Link>
              </div>
              {item.promo.bottomImage ? (
                <img src={item.promo.bottomImage} alt="" className="w-full object-cover" />
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default ProductsMenu;
