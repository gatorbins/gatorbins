import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { FLORIDA_REGIONS, OFFICIAL_URLS, PLANNING_GUIDES } from '../data/gatorBinsData';

export function CoverageAndGuidesSection() {
  const [selectedRegion, setSelectedRegion] = useState<string>('north');

  const activeRegion =
    FLORIDA_REGIONS.find((region) => region.id === selectedRegion) ?? FLORIDA_REGIONS[0];

  return (
    <>
      {/* Geographical Coverage Section */}
      <section id="coverage" className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#A45300]">Florida Service Coverage</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#003544] [text-wrap:balance]">
                Discover Local Providers Across Florida Communities
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#526375]">
                Gator Bins covers local dumpster rental companies operating across major Florida
                metros, coastal counties, and surrounding towns. The cities indexed in the
                directory reflect where listed haulers deliver—not physical Gator Bins offices.
              </p>

              <div className="mt-7">
                <a
                  href={OFFICIAL_URLS.locations}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#003544] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#023B55]"
                >
                  <span>Browse All Florida Locations</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F5F6F8] p-6 sm:p-8 lg:col-span-7">
              <div
                role="tablist"
                aria-label="Filter Florida geographic regions"
                className="flex flex-wrap gap-2 border-b border-slate-200 pb-5"
              >
                {FLORIDA_REGIONS.map((region) => {
                  const isActive = region.id === selectedRegion;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedRegion(region.id)}
                      className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[#003544] text-white'
                          : 'bg-white text-[#003544] hover:bg-slate-200'
                      }`}
                    >
                      {region.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <h3 className="font-display text-xl font-bold text-[#003544]">{activeRegion.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526375]">{activeRegion.summary}</p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {activeRegion.cities.map((city) => (
                    <a
                      key={city.url}
                      href={city.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#003544] transition-colors hover:border-[#003544] hover:text-[#A45300]"
                    >
                      <span className="inline-flex items-center gap-2 truncate">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A45300]" aria-hidden="true" />
                        <span className="truncate">{city.name}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-[#A45300]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Guides & Planning Resources Section */}
      <section id="guides" className="border-b border-slate-200 bg-[#F5F6F8] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#A45300]">Educational Planning Guides</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#003544] [text-wrap:balance]">
                Practical Dumpster Rental Guidance for Florida Projects
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#526375]">
                Read step-by-step planning articles on container sizing, fee clarity, site access,
                yard waste rules, and property protection on Gator Bins.
              </p>
            </div>

            <div className="whitespace-nowrap shrink-0">
              <a
                href={OFFICIAL_URLS.guides}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003544] underline decoration-slate-300 underline-offset-4 hover:text-[#A45300] hover:decoration-[#A45300]"
              >
                <span>All Rental Guides on Gator Bins</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLANNING_GUIDES.map((guide) => (
              <a
                key={guide.url}
                href={guide.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#003544]"
              >
                <div>
                  <p className="text-xs font-medium text-[#A45300]">{guide.topic}</p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#003544] group-hover:text-[#A45300] transition-colors">
                    {guide.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#526375]">{guide.summary}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#003544]">
                  <span>Read guide on Gator Bins</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
