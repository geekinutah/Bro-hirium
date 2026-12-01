import { Button } from "@/components/ui/button"
import { useQuote } from "@/context/quote"
import { forestButtonClass } from "@/lib/styles"

const offers = [
  {
    index: "01",
    title: "A client gift you can explain",
    body: "Buy the published plan in your client’s name, at the price on this page. It is a gift they can use — filters, a video call, a furnace that has already been looked at — not a thank-you routed back to you.",
  },
  {
    index: "02",
    title: "A guide with your name on it",
    body: "Co-branded first-year homeownership guides for Utah houses: hard water, swamp coolers, the first freeze, and who to call in January. Your name on the cover. Our calendar inside.",
  },
  {
    index: "03",
    title: "A quieter closing",
    body: "The inspection note about the furnace, the “what if it dies in February” question, the number on the fridge magnet. One Utah contact between contract and keys, instead of a thread of strangers.",
  },
]

export function Partners() {
  const { openQuote } = useQuote()

  return (
    <section id="partners" className="scroll-mt-24 bg-parchment py-20 sm:py-24" aria-labelledby="partners-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-gold-deep uppercase">
          05 — Real estate, title & lending
        </p>
        <h2
          id="partners-heading"
          className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] text-forest sm:text-5xl"
        >
          For the people who hand over the keys.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Agents, title teams, and lenders can put a real homeownership benefit
          in a client’s hands. The price is the price. The paperwork is boring
          on purpose.
        </p>

        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {offers.map((offer) => (
            <li key={offer.index} className="rounded-3xl border border-forest/10 bg-white p-6">
              <p className="font-display text-sm text-gold-deep">{offer.index}</p>
              <h3 className="mt-3 font-display text-2xl text-forest">{offer.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{offer.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-3xl border-l-4 border-gold bg-parchment-deep px-5 py-5 sm:px-7">
          <h3 className="font-display text-2xl text-forest">How the money is allowed to move</h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">
            Brohirium does not pay for referrals. There is no fee split, no
            volume bonus, and no marketing payment tied to a closing. If you
            give a client a plan or a guide, you purchase it at the published
            rate, in the client’s name. Ask for the one-page version your
            compliance officer will actually read.
          </p>
          <Button
            type="button"
            className={`${forestButtonClass} mt-5`}
            onClick={() => openQuote({ intent: "partner" })}
          >
            Request the partner kit
          </Button>
        </div>
      </div>
    </section>
  )
}
