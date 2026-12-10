import { Link } from 'react-router-dom';

function MenuLink({ item, onNavigate }) {
  const isExternal = item.external || /^https?:\/\//i.test(item.href || '');
  if (isExternal) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sf-navy hover:text-sf-blue-bright block py-1.5 text-sm no-underline"
        onClick={onNavigate}
      >
        {item.label}
        <span className="text-muted ml-1 text-xs">(external)</span>
      </a>
    );
  }

  return (
    <Link
      to={item.href}
      className="text-sf-navy hover:text-sf-blue-bright block py-1.5 text-sm no-underline"
      onClick={onNavigate}
    >
      {item.label}
    </Link>
  );
}

function MegaMenuPanel({ item, onNavigate }) {
  if (item.type === 'dropdown') {
    return (
      <div className="mega-panel w-full">
        <div className="container-page py-6">
          <ul className="m-0 grid max-w-md list-none gap-1 p-0">
            {item.links.map((link) => (
              <li key={link.label}>
                <MenuLink item={link} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="mega-panel w-full">
      <div className="container-page py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {item.columns.map((column) => (
            <div key={column.id}>
              <h3 className="font-display text-sf-navy mb-1 text-base font-semibold">
                {column.title}
              </h3>
              {column.description ? (
                <p className="text-muted mb-3 text-sm">{column.description}</p>
              ) : null}
              <ul className="m-0 list-none p-0">
                {column.links.map((link) => (
                  <li key={`${column.id}-${link.label}`}>
                    <MenuLink item={link} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MegaMenuPanel;
