import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { OFFICIAL_URLS } from '../data/gatorBinsData';

const CATEGORY_LINKS = [
  { label: 'All Directory Categories', href: '#categories' },
  { label: 'Roll-Off & Residential', href: '#categories' },
  { label: 'Construction & Roofing', href: '#categories' },
  { label: 'Yard Waste & Heavy Debris', href: '#categories' },
  { label: 'Commercial & Recycling', href: '#categories' },
];

const SIZE_OPTIONS = [
  { label: 'Compare All Container Sizes', yards: null },
  { label: '10-Yard Dumpster', yards: 10 },
  { label: '15-Yard Dumpster', yards: 15 },
  { label: '20-Yard Dumpster', yards: 20 },
  { label: '30-Yard Dumpster', yards: 30 },
  { label: '40-Yard Dumpster', yards: 40 },
];

const RESOURCE_LINKS = [
  { label: 'About Gator Bins', href: '#about' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Educational Guides', href: '#guides' },
  { label: 'For Florida Providers', href: '#providers' },
  { label: 'Transparency & Terms', href: '#transparency' },
  { label: 'Frequently Asked Questions', href: '#faq' },
];

export function BrandLogo({ className = 'h-10 w-auto', onDark = false }: { className?: string; onDark?: boolean }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        className={`font-display text-xl font-extrabold tracking-tight whitespace-nowrap ${
          onDark ? 'text-white' : 'text-[#003544]'
        }`}
      >
        Gator Bins
      </span>
    );
  }

  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`${OFFICIAL_URLS.logoAvifPhone} 360w, ${OFFICIAL_URLS.logoAvif} 580w`}
        sizes="170px"
      />
      <img
        src={OFFICIAL_URLS.logoWebp}
        alt="Gator Bins Florida Dumpster Rental Directory"
        width={580}
        height={160}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} ${onDark ? 'brightness-0 invert' : ''}`}
      />
    </picture>
  );
}

interface HeaderProps {
  onSelectYards: (yards: number) => void;
}

export function Header({ onSelectYards }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<'categories' | 'sizes' | 'resources' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'categories' | 'sizes' | 'resources' | null>(
    null
  );
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSizeClick = (yards: number | null) => {
    if (yards !== null) {
      onSelectYards(yards);
    }
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div
        ref={navRef}
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8"
      >
        {/* Zone 1: Brand Wordmark / Logo */}
        <a
          href="#top"
          aria-label="Gator Bins Home"
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003544]"
        >
          <BrandLogo className="h-10 w-auto sm:h-11" />
        </a>

        {/* Zone 2: Single-Line Desktop Navigation Linked Strictly to Homepage Sections */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'categories'}
              onClick={() => setOpenDropdown(openDropdown === 'categories' ? null : 'categories')}
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#003544] transition-colors hover:text-[#A45300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003544] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Categories</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  openDropdown === 'categories' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'categories' && (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-lg border border-slate-200 bg-white py-2 shadow-lg">
                {CATEGORY_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-sm text-[#003544] transition-colors hover:bg-[#F5F6F8] hover:text-[#A45300]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'sizes'}
              onClick={() => setOpenDropdown(openDropdown === 'sizes' ? null : 'sizes')}
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#003544] transition-colors hover:text-[#A45300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003544] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Dumpster Sizes</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  openDropdown === 'sizes' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'sizes' && (
              <div className="absolute left-0 top-full mt-2 w-60 rounded-lg border border-slate-200 bg-white py-2 shadow-lg">
                {SIZE_OPTIONS.map((item) => (
                  <a
                    key={item.label}
                    href="#sizes"
                    onClick={() => handleSizeClick(item.yards)}
                    className="block px-4 py-2 text-sm text-[#003544] transition-colors hover:bg-[#F5F6F8] hover:text-[#A45300]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#coverage"
            onClick={() => setOpenDropdown(null)}
            className="py-2 text-sm font-medium text-[#003544] transition-colors hover:text-[#A45300] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
          >
            Florida Coverage
          </a>

          <a
            href="#guides"
            onClick={() => setOpenDropdown(null)}
            className="py-2 text-sm font-medium text-[#003544] transition-colors hover:text-[#A45300] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
          >
            Rental Guides
          </a>

          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'resources'}
              onClick={() => setOpenDropdown(openDropdown === 'resources' ? null : 'resources')}
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#003544] transition-colors hover:text-[#A45300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003544] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Directory Info</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  openDropdown === 'resources' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === 'resources' && (
              <div className="absolute right-0 top-full mt-2 w-60 rounded-lg border border-slate-200 bg-white py-2 shadow-lg">
                {RESOURCE_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-sm text-[#003544] transition-colors hover:bg-[#F5F6F8] hover:text-[#A45300]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Primary Action Linked to Contact & Quote Section */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#F18D17] px-4 py-2.5 text-sm font-semibold text-[#003544] transition-colors hover:bg-[#df7e0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003544] whitespace-nowrap shrink-0"
          >
            Request a Quote
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-[#003544] hover:bg-slate-50 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav aria-label="Mobile navigation" className="space-y-1">
            <div>
              <button
                type="button"
                aria-expanded={mobileAccordion === 'categories'}
                onClick={() => setMobileAccordion(mobileAccordion === 'categories' ? null : 'categories')}
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-semibold text-[#003544] hover:bg-[#F5F6F8]"
              >
                <span>Directory Categories</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileAccordion === 'categories' ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileAccordion === 'categories' && (
                <div className="ml-3 space-y-1 border-l border-slate-200 py-1 pl-3">
                  {CATEGORY_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-sm text-slate-700 hover:text-[#003544]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                aria-expanded={mobileAccordion === 'sizes'}
                onClick={() => setMobileAccordion(mobileAccordion === 'sizes' ? null : 'sizes')}
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-semibold text-[#003544] hover:bg-[#F5F6F8]"
              >
                <span>Dumpster Sizes</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileAccordion === 'sizes' ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileAccordion === 'sizes' && (
                <div className="ml-3 space-y-1 border-l border-slate-200 py-1 pl-3">
                  {SIZE_OPTIONS.map((item) => (
                    <a
                      key={item.label}
                      href="#sizes"
                      onClick={() => handleSizeClick(item.yards)}
                      className="block py-1.5 text-sm text-slate-700 hover:text-[#003544]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#coverage"
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-3 py-2.5 text-sm font-semibold text-[#003544] hover:bg-[#F5F6F8]"
            >
              Florida Coverage
            </a>
            <a
              href="#guides"
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-3 py-2.5 text-sm font-semibold text-[#003544] hover:bg-[#F5F6F8]"
            >
              Rental Guides
            </a>

            <div>
              <button
                type="button"
                aria-expanded={mobileAccordion === 'resources'}
                onClick={() => setMobileAccordion(mobileAccordion === 'resources' ? null : 'resources')}
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-semibold text-[#003544] hover:bg-[#F5F6F8]"
              >
                <span>Directory Info</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileAccordion === 'resources' ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileAccordion === 'resources' && (
                <div className="ml-3 space-y-1 border-l border-slate-200 py-1 pl-3">
                  {RESOURCE_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-sm text-slate-700 hover:text-[#003544]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-md bg-[#F18D17] px-4 py-3 text-sm font-semibold text-[#003544]"
              >
                Request a Quote
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
