import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { demoSection, demoSparks, demoTabs } from '../../data/homeDemo.js';
import { useTranslation } from '../../lib/i18n.js';

function DemoExperience() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [failedTabIds, setFailedTabIds] = useState({});
  const baseId = useId();
  const railRef = useRef(null);
  const tabRefs = useRef([]);
  const videoRef = useRef(null);

  const active = demoTabs[activeIndex];
  const videoFailed = Boolean(failedTabIds[active.id]);

  function selectIndex(index, { keepDetails = false } = {}) {
    const next = (index + demoTabs.length) % demoTabs.length;
    setActiveIndex(next);
    if (!keepDetails) setDetailsOpen(false);
    const chip = tabRefs.current[next];
    if (chip && railRef.current) {
      chip.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying && !detailsOpen) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay may be blocked by browser settings
        });
      }
    } else {
      video.pause();
    }
  }, [isPlaying, detailsOpen, active.id]);

  function togglePlayback() {
    setIsPlaying((current) => !current);
  }

  function onTabKeyDown(event, index) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectIndex(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectIndex(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectIndex(demoTabs.length - 1);
    }
  }

  function handleVideoEnded() {
    if (isPlaying && !detailsOpen) {
      selectIndex(activeIndex + 1);
    }
  }

  return (
    <section
      id="home-demo-experience"
      className="relative w-full overflow-x-clip px-4 pt-4 pb-16 sm:px-6 md:px-10"
      aria-labelledby={`${baseId}-heading`}
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id={`${baseId}-heading`}
          className="font-display mx-auto mb-8 max-w-6xl text-center text-2xl leading-tight font-normal tracking-[-0.2px] text-white md:text-[2rem] md:leading-10"
          style={{ color: '#ffffff' }}
        >
          {t.home.demoHeading || demoSection.heading}
        </h2>

        <div className="relative">
          {demoSparks.map((spark) => (
            <img
              key={spark.id}
              src={spark.src}
              alt=""
              aria-hidden="true"
              style={{ animationDelay: spark.delay }}
              className={`glassframe-spark pointer-events-none absolute z-10 hidden md:block ${spark.className}`}
            />
          ))}

          <div className="glassframe-frame relative rounded-3xl border-[1.5px] border-white/40 px-4 pb-4 backdrop-blur-[24px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl"
              style={{
                background: 'linear-gradient(rgba(255, 255, 255, 0.35), transparent 16%)',
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-3 py-4">
              <div
                ref={railRef}
                role="tablist"
                aria-label="Salesforce product demos"
                className="glassframe-rail flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1 pr-10 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {demoTabs.map((tab, index) => {
                  const selected = index === activeIndex;
                  return (
                    <button
                      key={tab.id}
                      ref={(node) => {
                        tabRefs.current[index] = node;
                      }}
                      id={`${baseId}-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="glassframe-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => selectIndex(index)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                      className="glassframe-chip relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 overflow-hidden rounded-full py-2.5 pr-4 pl-3 text-left backdrop-blur-2xl transition-all duration-200 outline outline-[0.5px] outline-white/40 hover:outline-2 hover:outline-[#0176D3] md:gap-2 md:py-3 md:pr-5 md:pl-4"
                      style={
                        selected
                          ? {
                              backgroundColor: 'rgba(255, 255, 255, 0.94)',
                              boxShadow: `rgba(${tab.accentRgb}, 0.3) 0px 4px 8px, rgb(${tab.accentRgb}) 0px 0px 0px 2px inset`,
                            }
                          : {
                              backgroundColor: 'rgba(255, 255, 255, 0.55)',
                            }
                      }
                    >
                      {selected ? (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background: `linear-gradient(rgba(${tab.accentRgb}, 0.18) 0%, rgba(${tab.accentRgb}, 0.05) 55%, transparent 100%)`,
                          }}
                        />
                      ) : null}
                      <img
                        src={tab.icon}
                        alt=""
                        width={24}
                        height={24}
                        className="relative z-10 h-4 w-4 rounded-md object-contain md:h-6 md:w-6"
                      />
                      <span className="font-display relative z-10 text-sm whitespace-nowrap text-[#001E5B] md:text-base">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  className="glassframe-step flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/50 bg-white/60 text-[#001E5B] backdrop-blur-[7px] hover:bg-white/80 sm:h-12 sm:w-12"
                  aria-label="Previous demo"
                  onClick={() => selectIndex(activeIndex - 1)}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M15 5l-7 7 7 7"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  className="glassframe-step flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/50 bg-white/60 text-[#001E5B] backdrop-blur-[7px] hover:bg-white/80 sm:h-12 sm:w-12"
                  aria-label="Next demo"
                  onClick={() => selectIndex(activeIndex + 1)}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M9 5l7 7-7 7"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  className="glassframe-step flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/50 bg-white/60 text-[#001E5B] backdrop-blur-[7px] hover:bg-white/80 sm:h-12 sm:w-12"
                  aria-label={isPlaying ? 'Pause demo playback' : 'Play demo playback'}
                  aria-pressed={!isPlaying}
                  onClick={togglePlayback}
                >
                  {isPlaying ? (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <rect x="6" y="5" width="4" height="14" rx="1" />
                      <rect x="14" y="5" width="4" height="14" rx="1" />
                    </svg>
                  ) : (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M8 5.5v13l11-6.5-11-6.5z" />
                    </svg>
                  )}
                </button>
                <Link
                  to={demoSection.watchAllHref}
                  className="font-display hidden h-12 items-center justify-center rounded-full border border-white/15 bg-[#066AFE] px-5 py-3 text-base whitespace-nowrap tracking-[-0.4px] text-white no-underline backdrop-blur-[8px] transition-colors duration-200 hover:bg-[#022AC0] hover:text-white md:inline-flex"
                  style={{ color: '#ffffff' }}
                >
                  {t.home.watchAllDemos || demoSection.watchAllLabel}
                </Link>
              </div>
            </div>

            <div
              id="glassframe-panel"
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${active.id}`}
              className="relative z-10 overflow-hidden rounded-2xl bg-white/50 p-[6px]"
            >
              <div
                className="relative aspect-video overflow-hidden rounded-xl transition-colors duration-300"
                style={{ backgroundColor: active.stageBg }}
              >
                {videoFailed ? (
                  <img
                    src={active.poster}
                    alt={`${active.label} product demo preview`}
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                ) : (
                  <video
                    key={active.id}
                    ref={videoRef}
                    className="absolute inset-0 h-full w-full object-contain"
                    poster={active.poster}
                    autoPlay={isPlaying && !detailsOpen}
                    muted
                    playsInline
                    preload="auto"
                    aria-label={`${active.label} product demo`}
                    onEnded={handleVideoEnded}
                    onError={() =>
                      setFailedTabIds((prev) => ({
                        ...prev,
                        [active.id]: true,
                      }))
                    }
                  >
                    <source src={active.webm} type="video/webm" />
                    <source src={active.mp4} type="video/mp4" />
                  </video>
                )}

                <button
                  type="button"
                  aria-expanded={detailsOpen}
                  aria-controls="glassframe-panel-content"
                  aria-label={detailsOpen ? 'Hide product details' : 'Show product details'}
                  onClick={() => setDetailsOpen((open) => !open)}
                  className="absolute bottom-3 left-3 z-30 hidden cursor-pointer rounded-full border border-black/30 bg-black/80 text-white backdrop-blur-xl transition-all duration-200 hover:bg-black md:inline-flex"
                >
                  {detailsOpen ? (
                    <span className="flex items-center justify-center p-2">
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M6 6l12 12M18 6L6 18"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  ) : (
                    <span className="font-display flex items-center justify-center gap-1 px-4 py-2 text-sm">
                      Details
                    </span>
                  )}
                </button>

                {detailsOpen ? (
                  <div
                    id="glassframe-panel-content"
                    className="absolute inset-0 z-20 hidden flex-col items-center justify-center rounded-xl px-6 py-12 text-center backdrop-blur-[16px] md:flex md:px-[8%]"
                    style={{ background: active.overlayGradient }}
                  >
                    <div className="glassframe-details-slide-x flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-2 shadow-sm">
                        <img
                          src={active.icon}
                          alt=""
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <span className="font-display text-2xl tracking-[-0.2px] text-white">
                        {active.label}
                      </span>
                    </div>

                    <h3
                      className="glassframe-details-slide-y font-display mt-5 max-w-lg text-3xl leading-[1.12] font-normal tracking-[-0.7px] text-white md:text-[clamp(24px,2.6vw,38px)]"
                      style={{ color: '#ffffff', animationDelay: '70ms' }}
                    >
                      {active.headline}
                    </h3>

                    <Link
                      to={active.fullDemoHref}
                      className="glassframe-details-slide-y font-display mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-base tracking-[-0.4px] text-[#023248] no-underline transition-colors duration-200 hover:bg-[#ECEFF3] hover:text-[#023248]"
                      style={{ color: '#023248', animationDelay: '130ms' }}
                    >
                      {t.home.watchFullDemo || 'Watch full demo'}
                    </Link>
                  </div>
                ) : null}
              </div>

              <div
                className="mt-3 flex flex-col items-center rounded-xl px-5 py-6 text-center md:hidden"
                style={{ background: active.overlayGradient }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white p-1.5">
                    <img src={active.icon} alt="" className="h-full w-full object-contain" />
                  </span>
                  <span className="font-display text-lg text-white">{active.label}</span>
                </div>
                <p className="font-display mt-3 text-xl leading-snug text-white">
                  {active.headline}
                </p>
                <Link
                  to={active.fullDemoHref}
                  className="font-display mt-4 inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm text-[#023248] no-underline hover:bg-[#ECEFF3]"
                  style={{ color: '#023248' }}
                >
                  {t.home.watchFullDemo || 'Watch full demo'}
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-center md:hidden">
            <Link
              to={demoSection.watchAllHref}
              className="font-display inline-flex items-center justify-center rounded-full border border-white/15 bg-white/20 px-6 py-3.5 text-base tracking-[-0.4px] text-white no-underline backdrop-blur-[8px] transition-colors hover:bg-white/30"
              style={{ color: '#ffffff' }}
            >
              {t.home.watchAllDemos || demoSection.watchAllLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DemoExperience;
