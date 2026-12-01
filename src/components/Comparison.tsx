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
    label: "Claim approval philosophy",
    cells: {
      brohirium:
        "Prevent first. A licensed Utah tech looks on video, then the agreement covers the failure. No mystery committee.",
      ahs: "Breakdown contract. A contractor diagnoses on site, then the claim is accepted or denied against the policy.",
      firstam:
        "Breakdown contract. Coverage is decided after a service request, against the written plan.",
      choice:
        "Breakdown contract. Failure first, adjudication second, against the written plan.",
    },
  },
  {
    label: "Deductible transparency",
    cells: {
      brohirium:
        "Chosen at enrollment. Standard is a $100 service fee. Zero-Deductible is $0. Both prices sit on this page.",
      ahs: "A per-claim service fee, often $100 or $125, set in the contract rather than a $0 option beside it.",
      firstam:
        "A per-claim service fee, commonly $100 or $125, disclosed in the contract.",
      choice:
        "A per-claim service fee, commonly around $100, disclosed in the contract.",
    },
  },
  {
    label: "Video triage",
    cells: {
      brohirium:
        "Included. Five minutes with a licensed Utah tech before a truck rolls. About 30% of issues end on the call.",
      ahs: "Not a standard step. The usual path is to dispatch a contractor.",
      firstam: "Not a standard step. The usual path is to dispatch a contractor.",
      choice: "Not a standard step. The usual path is to dispatch a contractor.",
    },
  },
  {
    label: "Bundled real maintenance",
    cells: {
      brohirium:
        "Real visits you can add today: filters, touch-ups, windows, carpets, car detailing, and seasonal HVAC.",
      ahs: "Routine maintenance is a standard exclusion. The plan pays for breakdowns.",
      firstam: "Routine maintenance is a standard exclusion. The plan pays for breakdowns.",
      choice: "Routine maintenance is a standard exclusion. The plan pays for breakdowns.",
    },
  },
]

export function Comparison() {
  return (
    <section className="bg-parchment py-20 sm:py-24" aria-labelledby="compare-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-gold-deep uppercase">
          01 — The old model
        </p>
        <h2
          id="compare-heading"
          className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] text-forest sm:text-5xl"
        >
          The problem with legacy warranties.
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          American Home Shield, First American, and Choice sell a contract that
          starts when something dies. Brohirium is built the other way around:
          publish the fee, maintain the house, and only roll a truck after a
          licensed tech has already looked.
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
          Legacy columns describe how those national home-warranty contracts
          generally work in public plan materials: a service fee per claim,
          coverage after a breakdown, and routine maintenance excluded. They
          are competitors, not partners. Confirm any other company’s quote
          with that company.
        </p>
      </div>
    </section>
  )
}
