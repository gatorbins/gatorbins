import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { OFFICIAL_URLS } from '../data/gatorBinsData';

const QUOTE_CHECKLIST = [
  'Florida city, ZIP code, and property type (residential driveway or commercial jobsite)',
  'Estimated container size (10, 15, 20, 30, or 40 cubic yards)',
  'Primary debris type (household junk, renovation debris, roofing, yard waste, or heavy masonry)',
  'Target delivery window, preferred rental duration, and any gate or alley clearance notes',
];

const TRANSPARENCY_CARDS = [
  {
    label: 'Revenue Model',
    title: 'How Gator Bins Makes Money',
    description:
      'Review how the directory sustains free consumer browsing through optional provider featured placements and business listing tools without marking up local hauler quotes.',
    cta: 'Read Revenue Disclosure',
    url: OFFICIAL_URLS.howWeMakeMoney,
  },
  {
    label: 'Data Handling',
    title: 'Privacy Policy',
    description:
      'Understand what project details are collected when you submit a quote request or message, how inquiry data is used, and your privacy protections.',
    cta: 'Read Privacy Policy',
    url: OFFICIAL_URLS.privacy,
  },
  {
    label: 'Platform Rules',
    title: 'Terms of Use',
    description:
      'Review the terms governing directory usage, confirmation that Gator Bins does not operate trucks or haul waste, and provider-direct rental agreements.',
    cta: 'Read Terms of Use',
    url: OFFICIAL_URLS.terms,
  },
];

export function ProvidersContactTransparencySection() {
  return (
    <>
      {/* For Florida Providers: Claim & Featured Listings */}
      <section id="providers" className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A45300]">For Florida Dumpster Companies</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#003544] [text-wrap:balance]">
              Manage or Highlight Your Business on Gator Bins
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526375]">
              Independent Florida hauling and waste management businesses can verify company
              details, update service areas, or expand local visibility on the official directory.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F5F6F8] p-7">
              <div>
                <p className="text-xs font-semibold text-[#A45300]">Profile Ownership</p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#003544]">
                  Claim Your Existing Listing
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#526375]">
                  Keep your company&apos;s Florida service areas, accepted materials, container sizes,
                  and contact information accurate so local customers reach your team with clear
                  expectations.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={OFFICIAL_URLS.claim}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#003544] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#023B55]"
                >
                  <span>Claim Your Listing on Gator Bins</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F5F6F8] p-7">
              <div>
                <p className="text-xs font-semibold text-[#A45300]">Directory Visibility</p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#003544]">
                  Get Featured Across Local Markets
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#526375]">
                  Highlight your dumpster rental services for homeowners, roofers, and general
                  contractors searching active Florida city and service-category pages.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={OFFICIAL_URLS.getFeatured}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F18D17] px-5 py-3 text-sm font-semibold text-[#003544] transition-colors hover:bg-[#df7e0e]"
                >
                  <span>Explore Featured Placement</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Quote Preparation Section */}
      <section id="contact" className="border-b border-slate-200 bg-[#F5F6F8] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#A45300]">Contact &amp; Quote Requests</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#003544] [text-wrap:balance]">
                Share Your Project Requirements or Contact Gator Bins
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#526375]">
                Whether you are ready to request local dumpster rental quotes in Florida, report
                outdated listing details, or ask a question about the directory, use the official
                Gator Bins contact and quote request page.
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <a
                  href={OFFICIAL_URLS.contact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F18D17] px-6 py-3.5 text-sm font-semibold text-[#003544] transition-colors hover:bg-[#df7e0e]"
                >
                  <span>Go to Contact &amp; Quote Form</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F5F6F8] p-6 lg:col-span-6">
              <h3 className="font-display text-base font-bold text-[#003544]">
                Helpful Details to Prepare Before Requesting a Quote
              </h3>
              <ul className="mt-4 space-y-3 border-t border-slate-200 pt-4 text-sm leading-relaxed text-[#526375]">
                {QUOTE_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#003544]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency, Revenue & Legal Policies */}
      <section id="transparency" className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A45300]">Legal &amp; Transparency</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#003544] [text-wrap:balance]">
              How Gator Bins Operates, Protects Data, and Sets Directory Terms
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526375]">
              Clear policies explain how the directory is funded, how quote inquiries are handled,
              and why rental agreements remain strictly between customers and chosen local providers.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TRANSPARENCY_CARDS.map((card) => (
              <a
                key={card.url}
                href={card.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F5F6F8] p-6 transition-colors hover:border-[#003544] hover:bg-white"
              >
                <div>
                  <p className="text-xs font-medium text-[#A45300]">{card.label}</p>
                  <div className="mt-2 flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-[#003544] group-hover:text-[#A45300] transition-colors">
                      {card.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#A45300]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#526375]">{card.description}</p>
                </div>

                <span className="mt-5 inline-block text-xs font-semibold text-[#003544]">
                  {card.cta}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
