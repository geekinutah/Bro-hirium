const visits = [
  {
    title: "Quarterly filter swaps",
    body: "We bring the exact MERV-11 size your furnace takes, install it cleanly, and haul the dusty one away.",
  },
  {
    title: "Twice-yearly touch-ups",
    body: "Paint chips, nicked cabinets, and scuffed trim fixed twice a year before small wear turns into a big project.",
  },
  {
    title: "Seasonal HVAC tune-ups",
    body: "A fall furnace check before winter cold hits and a spring AC tune-up before 95-degree weather arrives. Swamp coolers are included.",
  },
  {
    title: "Windows, carpets, and your car",
    body: "Exterior windows washed spring and fall, carpets cleaned once a year, and your car detailed right in your driveway.",
  },
]

export function Maintenance() {
  return (
    <section
      id="maintenance"
      className="scroll-mt-24 bg-forest-deep py-20 text-parchment sm:py-24"
      aria-labelledby="maintenance-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              04 · Preventive maintenance
            </p>
            <h2
              id="maintenance-heading"
              className="mt-3 font-display text-4xl leading-[1.05] sm:text-5xl"
            >
              Preventive care from a local crew.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-parchment/78">
              Most warranties only show up after something breaks. Brohirium
              keeps a local crew on your calendar for filters, touch-ups,
              seasonal HVAC checks, and even car detailing. Our electric vans
              run dedicated Wasatch Front routes out of our Utah shop.
            </p>
          </div>
          <FleetCard />
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {visits.map((visit, index) => (
            <li key={visit.title} className="rounded-3xl border border-parchment/10 bg-forest px-5 py-6">
              <p className="font-display text-sm text-gold">0{index + 1}</p>
              <h3 className="mt-2 font-display text-2xl">{visit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment/75">{visit.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function FleetCard() {
  return (
    <div className="rounded-3xl border border-gold/30 bg-forest p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
            Electric truck & van fleet
          </p>
          <p className="mt-2 font-display text-2xl leading-tight">
            All-electric vans running local Wasatch Front routes.
          </p>
        </div>
      </div>
      <VanArt />
      <dl className="mt-2 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-forest-deep px-2 py-3">
          <dt className="text-[11px] tracking-wide text-parchment/60 uppercase">Video first</dt>
          <dd className="mt-1 font-display text-xl text-gold">5 min</dd>
        </div>
        <div className="rounded-2xl bg-forest-deep px-2 py-3">
          <dt className="text-[11px] tracking-wide text-parchment/60 uppercase">No visit</dt>
          <dd className="mt-1 font-display text-xl text-gold">~30%</dd>
        </div>
        <div className="rounded-2xl bg-forest-deep px-2 py-3">
          <dt className="text-[11px] tracking-wide text-parchment/60 uppercase">Crew</dt>
          <dd className="mt-1 font-display text-xl text-gold">Local</dd>
        </div>
      </dl>
    </div>
  )
}

function VanArt() {
  return (
    <svg viewBox="0 0 520 168" className="mt-3 w-full" role="img" aria-label="Brohirium electric van">
      <path d="M24 142h472" stroke="#C89B3C" strokeWidth="2" opacity="0.4" />
      <path
        d="M78 132V86c0-16 12-26 28-26h168c6 0 12 2 16 7l46 48h96c16 0 28 12 28 28v9H78Z"
        fill="#1B3A28"
        stroke="#E2C16A"
        strokeWidth="2.5"
      />
      <path d="M292 68h22l40 40h-62V68Z" fill="#F4E7C8" />
      <path d="M118 78h78c3 0 5 2 5 5v22c0 3-2 5-5 5h-78c-3 0-5-2-5-5V83c0-3 2-5 5-5Z" fill="#FAF7F2" opacity="0.16" />
      <path d="M108 112h292" stroke="#C89B3C" strokeWidth="5" />
      <circle cx="168" cy="134" r="20" fill="#0C1812" stroke="#E2C16A" strokeWidth="4" />
      <circle cx="392" cy="134" r="20" fill="#0C1812" stroke="#E2C16A" strokeWidth="4" />
      <circle cx="168" cy="134" r="6" fill="#E2C16A" />
      <circle cx="392" cy="134" r="6" fill="#E2C16A" />
      <path d="M430 92l-10 14h8l-9 16 16-18h-8l3-12Z" fill="#E2C16A" />
      <text x="124" y="104" fill="#E2C16A" fontFamily="Georgia, serif" fontSize="18">
        Brohirium
      </text>
    </svg>
  )
}
