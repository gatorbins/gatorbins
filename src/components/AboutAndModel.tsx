import { ArrowUpRight } from 'lucide-react';
import { OFFICIAL_URLS } from '../data/gatorBinsData';

const DIRECTORY_SCOPE = [
  'Organizes local Florida dumpster rental companies by city, region, and service type.',
  'Surfaces customer ratings, review themes, and publicly available business details.',
  'Publishes evergreen planning guides on container sizes, permits, and weight allowances.',
  'Routes project quote inquiries to relevant local providers without acting as a broker.',
];

const PROVIDER_SCOPE = [
  'Owns, maintains, and delivers roll-off containers to your driveway or jobsite.',
  'Sets exact rental pricing, included tonnage caps, rental windows, and fee schedules.',
  'Confirms accepted materials, hazardous item rules, and protective driveway planking.',
  'Executes container swaps, pickup scheduling, and licensed local waste disposal.',
];

export function AboutAndModel() {
  return (
    <section id="about" className="border-b border-slate-200 bg-[#F5F6F8] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#A45300]">About Gator Bins</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#003544] [text-wrap:balance]">
              Built to Make Florida Dumpster Rental Decisions Clearer
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#526375]">
              Choosing a waste container shouldn&apos;t mean guessing at hidden weight surcharges,
              wondering whether a truck fits your driveway, or calling dozens of numbers blindly.
              Gator Bins brings local business profiles, customer feedback, and practical planning
              guidance together in one statewide directory.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#526375]">
              Gator Bins operates strictly as an informational directory—not a waste hauler or
              dispatch broker—so you stay in direct control of choosing and confirming terms with a
              local company.
            </p>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
              <a
                href={OFFICIAL_URLS.about}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#003544] underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#A45300] hover:decoration-[#A45300]"
              >
                <span>About Gator Bins</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_URLS.howWeMakeMoney}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#003544] underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#A45300] hover:decoration-[#A45300]"
              >
                <span>How Gator Bins Makes Money</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Split: Directory Role vs Independent Provider Role */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#A45300]">Directory Platform Role</p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#003544]">
                What Gator Bins Provides
              </h3>
              <ul className="mt-5 space-y-3.5 border-t border-slate-100 pt-5 text-sm leading-relaxed text-[#526375]">
                {DIRECTORY_SCOPE.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#003544]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#526375]">Independent Haulers</p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#003544]">
                What Listed Companies Handle
              </h3>
              <ul className="mt-5 space-y-3.5 border-t border-slate-100 pt-5 text-sm leading-relaxed text-[#526375]">
                {PROVIDER_SCOPE.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F18D17]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
