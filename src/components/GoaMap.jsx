import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { GOA_MAP_PINS } from '../data/site';

export function GoaMap() {
  const [activePin, setActivePin] = useState(GOA_MAP_PINS[2]); // Default Assagao

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-forest-950/10 bg-forest-950 p-5 text-ivory-50 shadow-soft sm:p-8 lg:p-10">
      {/* Decorative grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(#E3C98A 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Copy + Location Chips */}
        <div className="lg:col-span-5">
          <span className="eyebrow-label inline-flex items-center gap-2 text-gold-300">
            <span className="h-2 w-2 rounded-full bg-gold-500" />
            Service Coverage
          </span>
          <h2 className="section-heading mt-3 text-ivory-50">Goa</h2>
          <p className="mt-3 text-sm leading-relaxed text-ivory-100/75">
            Active across North Goa’s signature villa villages, Panaji and Dona
            Paula’s urban riverfront, and Margao’s commercial corridors in South
            Goa. Select a micro-market to explore curated listings.
          </p>

          {/* Interactive Location Selector Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {GOA_MAP_PINS.map((pin) => {
              const isSelected = activePin.name === pin.name;
              return (
                <button
                  key={pin.name}
                  type="button"
                  onClick={() => setActivePin(pin)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-gold-500 text-forest-950 shadow-sm'
                      : 'border border-white/15 bg-white/5 text-ivory-100/80 hover:border-gold-300/50 hover:text-gold-300'
                  }`}
                >
                  {pin.name}
                </button>
              );
            })}
          </div>

          {/* Active Pin Card */}
          <div className="mt-6 rounded-2xl border border-gold-500/30 bg-forest-800/80 p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                  {activePin.region}
                </p>
                <p className="mt-0.5 font-serif text-xl font-semibold text-ivory-50">
                  {activePin.name}
                </p>
                <p className="mt-0.5 text-xs text-ivory-100/70">
                  Featured focus: {activePin.countLabel}
                </p>
              </div>
              <Link
                to={`/properties?location=${encodeURIComponent(activePin.name)}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold-500 px-4 py-2 text-xs font-bold text-forest-950 transition hover:bg-gold-300"
              >
                <span>View</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Architectural Stylised Map of Goa */}
        <div className="relative lg:col-span-7">
          <div className="relative w-full overflow-hidden rounded-[22px] border border-gold-500/25 bg-[#0D2B20] py-3 sm:py-0">
            {/* Arabian Sea Label */}
            <span className="pointer-events-none absolute left-1.5 top-1/2 z-10 -translate-y-1/2 -rotate-90 whitespace-nowrap font-serif text-[9px] uppercase tracking-[0.26em] text-gold-300/35 sm:left-5 sm:text-xs sm:tracking-[0.35em]">
              Arabian Sea
            </span>

            {/* Locked 600:420 Coordinate Stage (zoomed slightly on mobile to crop empty side margins) */}
            <div className="relative -ml-[13%] aspect-[600/420] w-[130%] sm:ml-0 sm:w-full">
              {/* Stylised Goa Coastline & River Estuaries SVG */}
              <svg
                viewBox="0 0 600 420"
                fill="none"
                aria-label="Stylised brand map of Goa showing MGB Realty key locations"
                className="h-full w-full"
              >
                {/* Soft Coastline Water Ripples */}
                <path
                  d="M150 20C140 90 155 150 185 210C215 270 250 330 285 405"
                  stroke="#C9A24B"
                  strokeOpacity="0.14"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                />
                <path
                  d="M125 30C115 100 132 162 162 224C194 286 228 340 260 405"
                  stroke="#C9A24B"
                  strokeOpacity="0.08"
                  strokeWidth="1.2"
                  strokeDasharray="4 8"
                />

                {/* Goa Landmass Silhouette */}
                <path
                  d="M192 28C228 24 282 34 328 56C364 74 398 110 422 152C448 198 468 250 456 306C444 358 398 386 350 398C316 404 294 378 278 348C262 316 248 282 228 250C212 224 196 208 188 182C176 146 168 106 174 68C178 46 184 32 192 28Z"
                  fill="#143D2D"
                  stroke="#C9A24B"
                  strokeOpacity="0.45"
                  strokeWidth="1.6"
                />

                {/* Mandovi & Zuari River Accent Lines */}
                <path
                  d="M210 198C262 192 318 182 388 164"
                  stroke="#0A2219"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeOpacity="0.65"
                />
                <path
                  d="M222 232C278 238 338 236 410 218"
                  stroke="#0A2219"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeOpacity="0.55"
                />

                {/* Subtle North / South Region Labels */}
                <text
                  x="338"
                  y="114"
                  fill="#E3C98A"
                  fillOpacity="0.45"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="3"
                >
                  NORTH GOA
                </text>
                <text
                  x="348"
                  y="314"
                  fill="#E3C98A"
                  fillOpacity="0.45"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="3"
                >
                  SOUTH GOA
                </text>
              </svg>

              {/* Interactive Pins Positioned Over Landmass */}
              {GOA_MAP_PINS.map((pin) => {
                const isSelected = activePin.name === pin.name;
                return (
                  <button
                    key={pin.name}
                    type="button"
                    onClick={() => setActivePin(pin)}
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    aria-label={`Select ${pin.name}, ${pin.region}`}
                    aria-pressed={isSelected}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 p-1 focus-visible:outline-gold-500 ${
                      isSelected ? 'z-30' : 'z-10 hover:z-20 focus-visible:z-20'
                    }`}
                  >
                    <span
                      className={`relative flex items-center justify-center rounded-full transition-all duration-200 ${
                        isSelected
                          ? 'h-6 w-6 scale-110 bg-gold-500 text-forest-950 shadow-gold ring-4 ring-gold-500/30 sm:h-7 sm:w-7 sm:scale-125'
                          : 'h-5 w-5 bg-forest-950/90 text-gold-300 ring-1 ring-gold-500/60 hover:scale-110 hover:bg-gold-500 hover:text-forest-950 sm:h-6 sm:w-6'
                      }`}
                    >
                      <MapPin className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    </span>
                    <span
                      className={`pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide shadow-sm transition-opacity duration-150 ${
                        isSelected
                          ? 'bg-gold-500 text-forest-950 opacity-100'
                          : 'bg-forest-950/95 text-ivory-50 opacity-0 ring-1 ring-gold-500/35 md:group-hover:opacity-100 md:group-focus-visible:opacity-100'
                      }`}
                    >
                      {pin.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
