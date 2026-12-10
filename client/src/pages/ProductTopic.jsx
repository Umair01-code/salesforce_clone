import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import { productFamilies } from '../data/productFamilies.js';

function Action({ item, variant = 'primary' }) {
  if (!item?.href) return null;
  if (item.href.startsWith('/')) {
    return (
      <Button as={Link} to={item.href} variant={variant}>
        {item.label}
      </Button>
    );
  }
  return (
    <Button as="a" href={item.href} target="_blank" rel="noreferrer" variant={variant}>
      {item.label}
    </Button>
  );
}

function Film({ uuid, title }) {
  const [playing, setPlaying] = useState(false);
  if (!uuid) return null;
  if (playing) {
    return (
      <iframe
        title={title}
        src={`https://play.vidyard.com/${uuid}.html?autoplay=1`}
        className="aspect-video w-full rounded-2xl bg-[#032d60]"
        allow="autoplay; fullscreen"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" className="relative block w-full" aria-label={`Play ${title}`} onClick={() => setPlaying(true)}>
      <img src={`https://play.vidyard.com/${uuid}.jpg`} alt="" className="aspect-video w-full rounded-2xl object-cover" />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-black/70 text-2xl text-white">▶</span>
      </span>
    </button>
  );
}

export default function ProductTopic({ family, topic: topicProp }) {
  const params = useParams();
  const topic = topicProp || params.topic;
  const group = productFamilies[family];
  const page = group?.pages[topic];

  if (!page) {
    return (
      <div className="product-page container-page py-20">
        <h1 className="text-4xl" style={{ color: '#032d60' }}>
          This page is not in the menu
        </h1>
        <Link to={group?.overview.href || '/'} className="mt-6 inline-flex font-semibold">
          Back to {group?.overview.label || 'overview'}
        </Link>
      </div>
    );
  }

  const pageLinks = Object.entries(group.pages).map(([slug, item]) => ({
    label: item.eyebrow,
    href: item.href || `${group.base}/${slug}`,
  }));
  const rawLinks = [
    ...(pageLinks.some((link) => link.href === group.overview.href) ? [] : [group.overview]),
    ...pageLinks,
    ...(group.extraLinks || []),
    ...(group.pricing === false ? [] : [{ label: 'Pricing', href: '/pricing' }]),
  ];
  const seenHrefs = new Set();
  const links = rawLinks.filter((link) => {
    if (!link?.href || seenHrefs.has(link.href)) return false;
    seenHrefs.add(link.href);
    return true;
  });
  const currentHref = page.href || `${group.base}/${topic}`;

  return (
    <div className="product-page bg-white text-[#032d60]">
      <nav aria-label={family} className="border-b border-[#d5dde8] bg-white">
        <div className="container-page flex gap-2 overflow-x-auto py-3">
          {links.map((link) => {
            const current = link.href === currentHref;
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

      <section
        className="bg-[#eaf5fe] bg-cover bg-center"
        style={page.background ? { backgroundImage: `url(${page.background})` } : undefined}
      >
        <div className="container-page grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#022ac0]">{page.eyebrow}</p>
            <h1 className="mt-3 max-w-xl text-4xl tracking-tight md:text-5xl" style={{ color: '#001e5b' }}>
              {page.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 md:text-lg">{page.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Action item={page.primary} />
              <Button as={Link} to="/contact" variant="outline">
                Contact us
              </Button>
            </div>
          </div>
          {page.image ? <img src={page.image} alt="" className="h-auto w-full rounded-2xl bg-white/70 shadow-sm" /> : null}
        </div>
      </section>

      {page.video ? (
        <section className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl text-3xl md:text-4xl" style={{ color: '#032d60' }}>
            See {page.eyebrow} in action
          </h2>
          <div className="mt-8 max-w-4xl">
            <Film uuid={page.video} title={`${page.title} demo`} />
          </div>
        </section>
      ) : null}

      {page.blocks.map((block, index) => (
        <section key={block.title} className={index % 2 ? 'bg-[#eaf5fe]' : 'bg-white'}>
          <div className="container-page grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
            {block.image ? (
              <img
                src={block.image}
                alt=""
                className={`w-full rounded-2xl bg-white shadow-sm ${index % 2 ? 'md:order-2' : ''}`}
              />
            ) : null}
            <div>
              <h2 className="text-3xl md:text-4xl" style={{ color: '#032d60' }}>
                {block.title}
              </h2>
              <p className="mt-4 text-base leading-7">{block.body}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-[#032d60] py-16 text-white">
        <div className="container-page flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-xl text-3xl" style={{ color: '#ffffff' }}>
            Take the next step with {page.eyebrow}
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button as={Link} to="/contact" variant="light">
              Contact us
            </Button>
            <Button as={Link} to="/pricing" variant="secondary">
              See pricing
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
