import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertTriangle, Ban } from 'lucide-react';
import {
  CONTAINER_SIZES,
  COST_FACTORS,
  MATERIAL_GUIDANCE,
  OFFICIAL_URLS,
} from '../data/gatorBinsData';

interface SizeAndMaterialsSectionProps {
  selectedYards: number;
  onSelectYards: (yards: number) => void;
}

export function SizeAndMaterialsSection({
  selectedYards,
  onSelectYards,
}: SizeAndMaterialsSectionProps) {
  const [materialTab, setMaterialTab] = useState<'accepted' | 'special' | 'restricted'>('accepted');

  const activeSize =
    CONTAINER_SIZES.find((item) => item.yards === selectedYards) ?? CONTAINER_SIZES[2];
  const activeMaterial =
    MATERIAL_GUIDANCE.find((item) => item.key === materialTab) ?? MATERIAL_GUIDANCE[0];

  return (
    <section id="sizes" className="border-b border-slate-200 bg-[#F5F6F8] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Interactive Container Size Guide */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A45300]">Dumpster Sizes &amp; Capacity Guide</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#003544] [text-wrap:balance]">
              Compare Common Container Sizes Before Requesting Quotes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526375]">
              Exact outer dimensions and weight allowances vary by local Florida hauler. Select a
              container volume below to inspect relative scale and typical project fits.
            </p>
          </div>

          <a
            href={OFFICIAL_URLS.sizes}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003544] underline decoration-slate-300 underline-offset-4 hover:text-[#A45300] hover:decoration-[#A45300] whitespace-nowrap shrink-0"
          >
            <span>Explore full size guide</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          {/* Interactive Size Selector Tabs */}
          <div
            role="tablist"
            aria-label="Select dumpster capacity in cubic yards"
            className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-6"
          >
            {CONTAINER_SIZES.map((size) => {
              const isSelected = size.yards === selectedYards;
              return (
                <button
                  key={size.yards}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectYards(size.yards)}
                  className={`rounded-md px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#003544] text-white'
                      : 'bg-[#F5F6F8] text-[#003544] hover:bg-slate-200'
                  }`}
                >
                  <span className="font-mono-spec">{size.yards}</span> Yard
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            {/* Scaled Architectural SVG Container Diagram */}
            <div className="rounded-lg border border-slate-200 bg-[#F5F6F8] p-6 lg:col-span-5">
              <div className="flex items-center justify-between text-xs font-medium text-[#526375]">
                <span>Relative container scale</span>
                <span className="font-mono-spec font-semibold text-[#003544]">
                  {activeSize.yards} cubic yards
                </span>
              </div>

              <div className="mt-6 flex h-44 items-end justify-center">
                <svg
                  viewBox="0 0 320 140"
                  className="h-full w-full max-w-[300px]"
                  aria-label={`${activeSize.label} schematic illustration`}
                >
                  {/* Ground line */}
                  <line x1="16" y1="124" x2="304" y2="124" stroke="#CBD5E1" strokeWidth="2" />
                  {/* Dynamic roll-off body scaled cleanly */}
                  {(() => {
                    const width = 120 + activeSize.scaleRatio * 140;
                    const height = 42 + activeSize.scaleRatio * 46;
                    const x = (320 - width) / 2;
                    const y = 120 - height;
                    return (
                      <g>
                        <rect
                          x={x}
                          y={y}
                          width={width}
                          height={height}
                          rx="3"
                          fill="#003544"
                        />
                        <rect
                          x={x + 8}
                          y={y + 8}
                          width={width - 16}
                          height={height - 16}
                          fill="none"
                          stroke="#F18D17"
                          strokeOpacity="0.55"
                          strokeWidth="1.5"
                        />
                        {/* Vertical reinforcement ribs */}
                        <line
                          x1={x + width * 0.25}
                          y1={y}
                          x2={x + width * 0.25}
                          y2={y + height}
                          stroke="#023B55"
                          strokeWidth="3"
                        />
                        <line
                          x1={x + width * 0.5}
                          y1={y}
                          x2={x + width * 0.5}
                          y2={y + height}
                          stroke="#023B55"
                          strokeWidth="3"
                        />
                        <line
                          x1={x + width * 0.75}
                          y1={y}
                          x2={x + width * 0.75}
                          y2={y + height}
                          stroke="#023B55"
                          strokeWidth="3"
                        />
                        {/* Rollers */}
                        <circle cx={x + 18} cy="121" r="4" fill="#F18D17" />
                        <circle cx={x + width - 18} cy="121" r="4" fill="#F18D17" />
                        <text
                          x="160"
                          y={y + height / 2 + 5}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="14"
                          fontFamily="IBM Plex Mono, monospace"
                          fontWeight="600"
                        >
                          {activeSize.yards} yd³
                        </text>
                      </g>
                    );
                  })()}
                </svg>
              </div>

              <p className="mt-4 text-center text-xs text-[#526375]">{activeSize.footprintNote}</p>
            </div>

            {/* Size Guidance Details */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#A45300]">Selected Capacity · {activeSize.idealFor}</p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#003544]">{activeSize.label}</h3>
              <p className="mt-3 text-base leading-relaxed text-[#526375]">{activeSize.summary}</p>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-xs font-semibold text-[#003544]">Common Florida Project Matches</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#526375]">
                  {activeSize.projects.map((proj, index) => (
                    <span key={proj} className="inline-flex items-center gap-3">
                      <span>{proj}</span>
                      {index < activeSize.projects.length - 1 && (
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <a
                  href={activeSize.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#003544] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#023B55]"
                >
                  <span>Read {activeSize.yards}-Yard Sizing Details</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Materials Acceptance + Cost Factors */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Materials Acceptance Reference */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6">
            <p className="text-sm font-semibold text-[#A45300]">Debris &amp; Materials Rules</p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-[#003544]">
              What Can You Load Into a Rental Dumpster?
            </h3>

            <div className="mt-5 flex flex-wrap gap-1.5 rounded-lg bg-[#F5F6F8] p-1">
              {MATERIAL_GUIDANCE.map((tab) => {
                const active = tab.key === materialTab;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setMaterialTab(tab.key)}
                    className={`flex-1 rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-[#003544] shadow-xs'
                        : 'text-[#526375] hover:text-[#003544]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-2">
                {activeMaterial.key === 'accepted' && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                )}
                {activeMaterial.key === 'special' && (
                  <AlertTriangle className="h-5 w-5 shrink-0 text-[#A45300]" aria-hidden="true" />
                )}
                {activeMaterial.key === 'restricted' && (
                  <Ban className="h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                )}
                <h4 className="font-display text-base font-bold text-[#003544]">
                  {activeMaterial.headline}
                </h4>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#526375]">{activeMaterial.guidance}</p>

              <ul className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-sm text-[#003544]">
                {activeMaterial.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Evergreen Rental Cost Factors */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6">
            <p className="text-sm font-semibold text-[#A45300]">Quote Transparency</p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-[#003544]">
              What Shapes Dumpster Rental Quotes in Florida
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#526375]">
              Independent haulers calculate quotes using local disposal rates and logistics. Review
              these six cost drivers when comparing written estimates.
            </p>

            <div className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
              {COST_FACTORS.map((factor) => (
                <div key={factor.title} className="py-3.5 first:pt-4 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-[#003544]">{factor.title}</h4>
                    <span className="text-xs text-[#526375]">{factor.aspect}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#526375]">{factor.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
