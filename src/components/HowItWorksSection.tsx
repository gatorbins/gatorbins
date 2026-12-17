import { ArrowRight } from 'lucide-react';
import { OFFICIAL_URLS } from '../data/gatorBinsData';

const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Find and Compare Local Providers',
    description:
      'Search Gator Bins by Florida city or service category to review local haulers, customer feedback, and reported communication standards.',
  },
  {
    number: '02.',
    title: 'Choose a Size and Confirm Your Quote',
    description:
      'Share your debris type, estimated volume, rental timeframe, and placement surface. Confirm the complete itemized quote and weight allowance in writing.',
  },
  {
    number: '03.',
    title: 'Prepare Your Site for Delivery',
    description:
      'Clear driveway access, check overhead clearance for roll-off trucks, confirm protective wood planking if needed, and verify HOA or street permit rules.',
  },
  {
    number: '04.',
    title: 'Load Approved Materials and Schedule Pickup',
    description:
      'Load only accepted materials below the container rim and weight cap, keep the drop zone clear, and coordinate pickup or swaps directly with your hauler.',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-b border-slate-200 bg-[#003544] py-16 text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F18D17]">How the Directory Works</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              From Comparing Florida Providers to Final Pickup
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              Understanding each stage of the rental process helps prevent delivery delays, blocked
              pickups, and unexpected disposal charges.
            </p>
          </div>

          <a
            href={OFFICIAL_URLS.home}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#F18D17] px-5 py-3 text-sm font-semibold text-[#003544] transition-colors hover:bg-[#df7e0e] whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>Start Comparing Providers</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="flex flex-col border-t border-white/20 pt-6">
              <span className="font-mono-spec text-lg font-semibold text-[#F18D17]">{step.number}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
