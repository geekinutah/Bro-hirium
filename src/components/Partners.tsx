import { Button } from "@/components/ui/button"
import { useQuote } from "@/context/quote"
import { forestButtonClass } from "@/lib/styles"

const offers = [
  {
    index: "01",
    title: "A closing gift they’ll use",
    body: "Purchase any published plan in your client’s name at the exact rates shown on this page. They get seasonal upkeep and video support from day one.",
  },
  {
    index: "02",
    title: "Co-branded Utah homeowner guide",
    body: "A practical first-year guide tailored to Utah homes, covering hard water, swamp coolers, winterizing, and seasonal checklists, with your contact info on the cover.",
  },
  {
    index: "03",
    title: "A smoother handoff at closing",
    body: "Give buyers one local Utah contact from contract to move-in, so inspection questions get answered and they know who to call if the furnace acts up in February.",
  },
]

export function Partners() {
  const { openQuote } = useQuote()

  return (
    <section id="partners" className="scroll-mt-24 bg-parchment py-20 sm:py-24" aria-labelledby="partners-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-gold-deep uppercase">
          05 · Real estate, title & lending
        </p>
        <h2
          id="partners-heading"
          className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] text-forest sm:text-5xl"
        >
          For the people who hand over the keys.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Give buyers a closing gift they’ll use all year, backed by published
          pricing and clean, compliant paperwork.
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
          <h3 className="font-display text-2xl text-forest">Simple, compliant partner terms</h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">
            Brohirium never pays referral fees, volume bonuses, or marketing
            kickbacks tied to closings. Plans and guides are purchased in the
            client’s name at our published rates. We also provide a clear
            one-page summary ready for your compliance team.
          </p>
          <Button
            type="button"
            className={`${forestButtonClass} mt-5`}
            onClick={() => openQuote({ intent: "partner" })}
          >
            Request Partner Kit
          </Button>
        </div>
      </div>
    </section>
  )
}
