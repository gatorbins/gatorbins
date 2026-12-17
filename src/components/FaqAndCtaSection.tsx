import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, OFFICIAL_URLS } from '../data/gatorBinsData';

export function FaqAndCtaSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-[#A45300]">Frequently Asked Questions</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#003544] [text-wrap:balance]">
              Common Questions About Florida Dumpster Rentals &amp; Gator Bins
            </h2>
            <p className="mt-3 text-base text-[#526375]">
              Essential answers on container selection, permits, fee clarity, and how Gator Bins
              operates as an independent directory.
            </p>
          </div>

          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#A45300] cursor-pointer"
                  >
                    <span className="font-display text-base font-bold text-[#003544] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#526375] transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#003544]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-[#526375] sm:text-base">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Conversion & Directory Routing CTA */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#003544] px-6 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#F18D17]">Ready to Compare Providers?</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                Find the Right Florida Dumpster Rental Company for Your Project
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                Browse current local company profiles, compare container options, or submit your
                project requirements directly on Gator Bins. Local waste haulers can also claim or
                feature their business profile.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col lg:shrink-0">
              <a
                href={OFFICIAL_URLS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F18D17] px-6 py-3.5 text-sm font-semibold text-[#003544] transition-colors hover:bg-[#df7e0e] whitespace-nowrap"
              >
                <span>Open Gator Bins Directory</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="flex flex-wrap gap-3">
                <a
                  href={OFFICIAL_URLS.contact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={OFFICIAL_URLS.claim}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
                >
                  <span>Claim Listing</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
