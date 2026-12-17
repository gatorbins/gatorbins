import { ArrowUpRight } from 'lucide-react';
import { DIRECTORY_CATEGORIES, OFFICIAL_URLS } from '../data/gatorBinsData';

export function CategoriesSection() {
  const featuredCategories = DIRECTORY_CATEGORIES.slice(0, 2);
  const standardCategories = DIRECTORY_CATEGORIES.slice(2);

  return (
    <section id="categories" className="border-b border-slate-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A45300]">Directory Categories</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#003544] [text-wrap:balance]">
              Explore Florida Waste &amp; Dumpster Service Categories
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526375]">
              Gator Bins organizes independent providers by project scope and material type. Select
              any category below to open current listings on the official directory.
            </p>
          </div>

          <a
            href={OFFICIAL_URLS.services}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003544] underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#A45300] hover:decoration-[#A45300] whitespace-nowrap shrink-0"
          >
            <span>Browse all service categories</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric Top Row for Marquee Categories */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {featuredCategories.map((cat) => (
            <a
              key={cat.id}
              href={cat.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F5F6F8] p-7 transition-colors hover:border-[#003544] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003544]"
            >
              <div>
                <p className="text-xs font-medium text-[#526375]">{cat.scope}</p>
                <div className="mt-2 flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl font-bold text-[#003544] group-hover:text-[#A45300] transition-colors">
                    {cat.title}
                  </h3>
                  <ArrowUpRight
                    className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A45300]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#526375]">{cat.description}</p>
              </div>
              <span className="mt-6 inline-block text-xs font-semibold text-[#003544]">
                View category on Gator Bins
              </span>
            </a>
          ))}
        </div>

        {/* Remaining 9 Categories in Clean Structured Grid */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {standardCategories.map((cat) => (
            <a
              key={cat.id}
              href={cat.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#003544] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003544]"
            >
              <div>
                <p className="text-xs font-medium text-[#526375]">{cat.scope}</p>
                <div className="mt-2 flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold text-[#003544] group-hover:text-[#A45300] transition-colors">
                    {cat.title}
                  </h3>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A45300]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526375]">{cat.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
