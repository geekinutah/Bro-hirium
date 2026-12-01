import { Button } from "@/components/ui/button"
import { useQuote } from "@/context/quote"
import { goldButtonClass, lightGhostClass } from "@/lib/styles"

export function Hero() {
  return (
    <section className="bg-forest text-parchment" aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-6 sm:gap-8 sm:px-6 sm:py-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12 lg:px-8 lg:py-16">
        <HeroCopy />
        <figure className="order-first lg:order-last">
          <img
            src="/images/brohirium-hero.jpg"
            alt="Three horse-lord guardians in green and bronze armor stand before a modern Utah home and the Wasatch mountains, holding a pipe wrench, a furnace filter, and a home-diagnostics tablet."
            className="aspect-video w-full rounded-2xl object-cover object-[center_22%] shadow-[0_30px_80px_-36px_rgba(0,0,0,0.8)] ring-1 ring-gold/50"
            width={1280}
            height={720}
            fetchPriority="high"
          />
          <figcaption className="mt-3 text-xs tracking-[0.16em] text-gold uppercase">
            Wasatch Front · summer pilot
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function HeroCopy() {
  const { openQuote } = useQuote()

  return (
    <div className="max-w-xl">
      <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
        Wasatch Front · Home protection
      </p>
      <h1
        id="hero-heading"
        className="mt-3 font-display text-[2.45rem] leading-[0.98] font-semibold text-parchment sm:mt-4 sm:text-6xl lg:text-[4.15rem]"
      >
        Guardians of the Hearth.
        <span className="mt-1 block font-medium text-gold-bright italic">
          Built for Utah Homes.
        </span>
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-parchment/85 sm:mt-6 sm:text-lg">
        Zero-surprise protection, real preventive maintenance, and a
        five-minute video call with a licensed Utah tech before anyone rolls
        a truck.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row">
        <Button asChild className={goldButtonClass}>
          <a href="#plans">Build Your Plan</a>
        </Button>
        <Button
          type="button"
          className={lightGhostClass}
          onClick={() => openQuote({ intent: "homeowner" })}
        >
          Lock In Summer Pilot
        </Button>
      </div>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-parchment/70">
        The furnace does not care about the group text. We care that it lights
        on the first morning under twenty degrees — and that you knew the
        service fee before winter did.
      </p>
    </div>
  )
}
