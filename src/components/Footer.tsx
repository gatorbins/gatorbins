import { BrandLogo } from './Header';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-[#003544]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <a href="#top" aria-label="Return to top of Gator Bins overview" className="inline-block">
              <BrandLogo className="h-10 w-auto" />
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#526375]">
              Gator Bins is an independent Florida dumpster rental directory helping homeowners,
              contractors, and businesses compare local haulers, review container sizes, and request
              project quotes directly.
            </p>
          </div>

          {/* Directory & Planning (Homepage Sections) */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-[#003544]">Directory &amp; Planning</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#526375]">
              <li>
                <a href="#top" className="hover:text-[#A45300] hover:underline">
                  Overview
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#A45300] hover:underline">
                  About Gator Bins
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-[#A45300] hover:underline">
                  Service Categories
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#A45300] hover:underline">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#sizes" className="hover:text-[#A45300] hover:underline">
                  Dumpster Sizes &amp; Materials
                </a>
              </li>
            </ul>
          </div>

          {/* Coverage & Resources (Homepage Sections) */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#003544]">Coverage &amp; Guides</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#526375]">
              <li>
                <a href="#coverage" className="hover:text-[#A45300] hover:underline">
                  Florida Coverage
                </a>
              </li>
              <li>
                <a href="#guides" className="hover:text-[#A45300] hover:underline">
                  Rental Guides
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#A45300] hover:underline">
                  Rental FAQs
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#A45300] hover:underline">
                  Contact &amp; Quotes
                </a>
              </li>
            </ul>
          </div>

          {/* Providers & Transparency (Homepage Sections) */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#003544]">Providers &amp; Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#526375]">
              <li>
                <a href="#providers" className="hover:text-[#A45300] hover:underline">
                  Claim Your Listing
                </a>
              </li>
              <li>
                <a href="#providers" className="hover:text-[#A45300] hover:underline">
                  Get Featured
                </a>
              </li>
              <li>
                <a href="#transparency" className="hover:text-[#A45300] hover:underline">
                  How We Make Money
                </a>
              </li>
              <li>
                <a href="#transparency" className="hover:text-[#A45300] hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#transparency" className="hover:text-[#A45300] hover:underline">
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-[#526375] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Gator Bins. All rights reserved.</p>
          <p>
            Gator Bins is an online business directory and does not provide dumpster rentals,
            delivery, or waste disposal services directly. Verify all terms directly with providers.
          </p>
        </div>
      </div>
    </footer>
  );
}
