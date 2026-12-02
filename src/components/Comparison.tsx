const columns = [
  {
    id: "brohirium",
    name: "Brohirium",
    highlight: true,
  },
  { id: "ahs", name: "American Home Shield", highlight: false },
  { id: "firstam", name: "First American", highlight: false },
  { id: "choice", name: "Choice", highlight: false },
] as const

const rows = [
  {
    label: "How claims work",
    cells: {
      brohirium:
        "We start with prevention. When something breaks, a licensed Utah tech checks it on video and your agreement covers the repair without a back-office fight.",
      ahs: "Breakdown-only contract. A contractor inspects on site, and the claim is approved or denied afterward against policy terms.",
      firstam:
        "Breakdown-only contract. Coverage is determined after you file a service request, based on the written plan.",
      choice:
        "Breakdown-only contract. You file after a failure, and claims are reviewed afterward against the written plan.",
    },
  },
  {
    label: "Service fees",
    cells: {
      brohirium:
        "You pick at signup: $100 per visit on Standard, or $0 on Zero-Deductible. Both rates are published right here.",
      ahs: "Per-claim service fee, typically $100 or $125, set in the contract with no $0 option alongside it.",
      firstam:
        "Per-claim service fee, typically $100 or $125, listed in the contract.",
      choice:
        "Per-claim service fee, typically around $100, listed in the contract.",
    },
  },
  {
    label: "Video triage",
    cells: {
      brohirium:
        "Included. A five-minute call with a licensed Utah tech before dispatching anyone. About 30% of issues are fixed on the call.",
      ahs: "Not standard. Most requests go straight to contractor dispatch.",
      firstam: "Not standard. Most requests go straight to contractor dispatch.",
      choice: "Not standard. Most requests go straight to contractor dispatch.",
    },
  },
  {
    label: "Preventive maintenance",
    cells: {
      brohirium:
        "Optional scheduled visits: furnace filters, touch-ups, windows, carpets, car detailing, and seasonal HVAC checks.",
      ahs: "Routine maintenance is normally excluded. Plans cover breakdowns only.",
      firstam: "Routine maintenance is normally excluded. Plans cover breakdowns only.",
      choice: "Routine maintenance is normally excluded. Plans cover breakdowns only.",
    },
  },
]

export function Comparison() {
  return (
    <section className="bg-parchment py-20 sm:py-24" aria-labelledby="compare-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-gold-deep uppercase">
          01 · How we compare
        </p>
        <h2
          id="compare-heading"
          className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] text-forest sm:text-5xl"
        >
          What traditional home warranties get wrong.
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          American Home Shield, First American, and Choice wait for something
          to break before they get involved. Brohirium starts earlier: clear
          fees up front, regular upkeep on the calendar, and a quick video
          check with a licensed tech before a van heads over.
        </p>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-forest/10 bg-white shadow-[0_20px_50px_-32px_rgba(19,38,28,0.45)]">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Brohirium compared with American Home Shield, First American, and Choice Home Warranty
            </caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className="sticky left-0 z-10 w-[18%] bg-parchment-deep px-4 py-4 font-medium text-ink-soft"
                >
                  &nbsp;
                </th>
                {columns.map((column) => (
                  <th
                    key={column.id}
                    scope="col"
                    className={
                      column.highlight
                        ? "bg-forest px-4 py-4 font-display text-lg font-semibold text-gold"
                        : "bg-parchment-deep px-4 py-4 font-semibold text-ink"
                    }
                  >
                    {column.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-t border-forest/10">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-white px-4 py-4 align-top font-semibold text-forest"
                  >
                    {row.label}
                  </th>
                  {columns.map((column) => (
                    <td
                      key={column.id}
                      className={
                        column.highlight
                          ? "bg-forest/95 px-4 py-4 align-top leading-relaxed text-parchment"
                          : "px-4 py-4 align-top leading-relaxed text-ink-soft"
                      }
                    >
                      {row.cells[column.id]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-ink-soft">
          Competitor columns summarize how these national home warranties
          generally operate based on public plan terms: per-claim service fees,
          breakdown-only coverage, and excluded routine maintenance. Brohirium
          is not affiliated with these companies. Verify current pricing and
          terms directly with each provider.
        </p>
      </div>
    </section>
  )
}
