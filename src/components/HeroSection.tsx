import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { OFFICIAL_URLS } from '../data/gatorBinsData';

const HERO_PILLARS = [
  {
    label: 'Independent Directory',
    detail: 'Compare local Florida haulers side by side without middleman markups.',
  },
  {
    label: 'Statewide Coverage',
    detail: 'Browse providers serving metro corridors and local towns across Florida.',
  },
  {
    label: '10–40 yd³ Planning',
    detail: 'Match project volume, weight limits, and driveway space before calling.',
  },
  {
    label: 'Direct Quote Routing',
    detail: 'Confirm pricing, delivery windows, and pickup terms directly with providers.',
  },
];

export function HeroSection() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#A45300]">
              Florida Dumpster Rental Directory · Independent Provider Guide
            </p>

            <h1 className="mt-3 max-w-xl font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-[#003544] [text-wrap:balance]">
              Find Local Dumpster Rental Companies Across Florida
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#526375] sm:text-lg">
              Gator Bins is an independent Florida directory built to help homeowners, contractors, and
              property managers compare local dumpster rental companies, review container sizes, and
              understand rental terms before requesting a quote.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={OFFICIAL_URLS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#003544] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#023B55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003544] whitespace-nowrap shrink-0"
              >
                <span>Browse Florida Providers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#sizes"
                className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#003544] transition-colors hover:border-[#003544] hover:bg-[#F5F6F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003544] whitespace-nowrap shrink-0"
              >
                Compare Dumpster Sizes
              </a>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#526375]">
              Directory disclosure: Gator Bins connects visitors with independent hauling companies and does
              not deliver containers or operate disposal trucks directly.
            </p>
          </div>

          {/* Right Column: Official Lakeside Roll-Off Visual with Resilient Fallback */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-[#003544]">
              {!heroImgError ? (
                <img
                  src={OFFICIAL_URLS.heroWebp}
                  alt="Roll-off dumpster truck parked near a Florida lakeside residential neighborhood"
                  width={800}
                  height={450}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col justify-between p-8 text-white">
                  <div className="text-sm font-medium text-[#F18D17]">Florida Service Directory</div>
                  <svg
                    viewBox="0 0 400 180"
                    className="my-4 w-full max-w-md self-center"
                    aria-label="Illustration of a Florida roll-off dumpster container"
                  >
                    <rect x="24" y="136" width="352" height="8" rx="4" fill="#023B55" />
                    <polygon points="60,54 320,54 340,132 45,132" fill="#023B55" stroke="#F18D17" strokeWidth="3" />
                    <line x1="115" y1="54" x2="110" y2="132" stroke="#F18D17" strokeOpacity="0.45" strokeWidth="2" />
                    <line x1="190" y1="54" x2="190" y2="132" stroke="#F18D17" strokeOpacity="0.45" strokeWidth="2" />
                    <line x1="265" y1="54" x2="270" y2="132" stroke="#F18D17" strokeOpacity="0.45" strokeWidth="2" />
                    <circle cx="80" cy="134" r="7" fill="#F18D17" />
                    <circle cx="306" cy="134" r="7" fill="#F18D17" />
                  </svg>
                  <p className="text-sm text-slate-200">
                    Compare residential, construction, roofing, and yard-waste haulers across Florida.
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#003544]/70 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-medium text-white">
                <span>Residential · Construction · Commercial</span>
                <span className="font-mono-spec text-[#F18D17]">10 – 40 yd³</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip Below Hero Split */}
        <div className="mt-12 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <h2 className="font-display text-sm font-bold text-[#003544]">{item.label}</h2>
              <p className="text-sm leading-relaxed text-[#526375]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
