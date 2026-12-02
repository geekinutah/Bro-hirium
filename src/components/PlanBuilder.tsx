import { useEffect, useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { FeeToggle } from "@/components/FeeToggle"
import { useQuote } from "@/context/quote"
import {
  addons,
  clubSavings,
  maintenanceClub,
  tiers,
  TIER_IDS,
  usd,
  type TierId,
} from "@/data/plans"
import { goldButtonClass } from "@/lib/styles"
import { cn } from "@/lib/utils"

export function PlanBuilder() {
  const {
    tier,
    fee,
    club,
    addons: selected,
    setTier,
    setFee,
    setClub,
    toggleAddon,
    totals,
    openQuote,
  } = useQuote()
  const [showBar, setShowBar] = useState(false)

  useEffect(() => {
    const plans = document.getElementById("plans")
    if (!plans) return
    const observer = new IntersectionObserver(
      ([entry]) => setShowBar(entry.isIntersecting),
      { rootMargin: "0px 0px -35% 0px", threshold: 0 },
    )
    observer.observe(plans)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="plans"
      className="grain scroll-mt-24 bg-forest py-20 text-parchment sm:py-24"
      aria-labelledby="plans-heading"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
          02 · Plans & pricing
        </p>
        <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="plans-heading"
              className="font-display text-4xl leading-[1.05] sm:text-5xl"
            >
              Three plans. Clear pricing.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-parchment/80">
              Choose Hearth, Warden, or Citadel, then pick a $100 Standard
              service fee or $0 Zero-Deductible. Add any maintenance services
              you want below and see your monthly and annual totals update live.
            </p>
          </div>
          <FeeToggle fee={fee} onChange={setFee} tone="dark" />
        </div>

        <div
          role="radiogroup"
          aria-label="Protection tier"
          className="mt-10 grid gap-4 lg:grid-cols-3"
        >
          {TIER_IDS.map((id) => (
            <TierCard
              key={id}
              id={id}
              selected={tier === id}
              fee={fee}
              onSelect={() => setTier(id)}
              onStart={() => openQuote({ intent: "homeowner", tier: id })}
            />
          ))}
        </div>

        <div className="mt-8 grid items-start gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
          <div className="rounded-3xl bg-parchment p-5 text-ink sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-3xl text-forest">
                  Optional home maintenance
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
                  Your protection plan handles breakdowns. Add scheduled
                  maintenance visits below to keep things running before they
                  wear out.
                </p>
              </div>
            </div>

            <label
              className={cn(
                "mt-6 flex cursor-pointer gap-4 rounded-2xl border p-4 transition-colors",
                club
                  ? "border-gold bg-gold/10"
                  : "border-forest/10 bg-white hover:border-gold/60",
              )}
            >
              <Checkbox
                checked={club}
                onCheckedChange={(checked) => setClub(checked === true)}
                aria-label={maintenanceClub.name}
                data-testid="addon-club"
                className="mt-1 size-5"
              />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display text-xl text-forest">
                    {maintenanceClub.name}
                  </span>
                  <span className="text-sm font-semibold text-forest">
                    {usd(maintenanceClub.monthly)}/mo · {usd(maintenanceClub.annual)}/yr
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                  {maintenanceClub.detail} Saves {usd(clubSavings.monthly)}/month
                  compared to adding each service separately.
                </span>
              </span>
            </label>

            <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
              Or pick individual services
            </p>
            <ul className="mt-3 space-y-2">
              {addons.map((addon) => {
                const checked = club || selected.includes(addon.id)
                return (
                  <li key={addon.id}>
                    <label
                      className={cn(
                        "flex gap-4 rounded-2xl border px-4 py-3 transition-colors",
                        club
                          ? "cursor-not-allowed border-forest/5 bg-parchment-deep"
                          : checked
                            ? "cursor-pointer border-forest bg-white"
                            : "cursor-pointer border-forest/10 bg-white hover:border-forest/30",
                      )}
                    >
                      <Checkbox
                        checked={checked}
                        disabled={club}
                        onCheckedChange={() => toggleAddon(addon.id)}
                        aria-label={addon.name}
                        data-testid={`addon-${addon.id}`}
                        className="mt-0.5 size-5"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <span className="font-medium text-forest">{addon.name}</span>
                          <span className="text-sm text-ink-soft">
                            {club ? (
                              <span className="font-semibold text-gold-deep">Included</span>
                            ) : (
                              <>
                                {usd(addon.monthly)}/mo · {usd(addon.annual)}/yr
                              </>
                            )}
                          </span>
                        </span>
                        <span className="mt-0.5 block text-sm text-ink-soft">
                          {addon.detail}
                        </span>
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </div>

          <aside className="rounded-3xl bg-parchment p-5 text-ink sm:p-7 lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
              Your pilot quote
            </p>
            <h3 className="mt-2 font-display text-3xl text-forest">
              {tiers[tier].name}
              <span className="mt-1 block text-base font-sans font-medium tracking-normal text-ink-soft">
                {fee === "standard" ? "Standard · $100 service fee" : "Zero-Deductible · $0 service fee"}
              </span>
            </h3>

            <dl className="mt-5 space-y-3 border-t border-forest/10 pt-5 text-sm">
              {totals.lines.map((line) => (
                <div key={line.label} className="flex items-baseline justify-between gap-3">
                  <dt className="text-ink-soft">{line.label}</dt>
                  <dd className="shrink-0 font-medium text-forest">
                    {usd(line.monthly)}/mo
                  </dd>
                </div>
              ))}
              {totals.lines.length === 1 && (
                <p className="text-ink-soft">No maintenance add-ons selected.</p>
              )}
            </dl>

            <div className="mt-6 rounded-2xl bg-forest px-4 py-4 text-parchment">
              <p className="text-xs tracking-[0.16em] text-gold uppercase">Monthly</p>
              <p
                className="font-display text-5xl leading-none"
                data-testid="monthly-total"
                aria-live="polite"
              >
                {usd(totals.monthly)}
              </p>
              <p className="mt-3 text-xs tracking-[0.16em] text-gold uppercase">
                Annual (paid in full)
              </p>
              <p className="font-display text-3xl" data-testid="annual-total">
                {usd(totals.annual)}
              </p>
              <p className="mt-3 text-sm text-parchment/75">
                Paying annually saves {usd(totals.payInFullSavings)} compared
                to twelve monthly payments. Your service fee stays{" "}
                {usd(totals.serviceFee)} per visit.
              </p>
            </div>

            <Button
              type="button"
              className={cn(goldButtonClass, "mt-5 w-full")}
              onClick={() => openQuote({ intent: "homeowner" })}
            >
              Get Started
            </Button>
            <p className="mt-3 text-center text-xs leading-relaxed text-ink-soft">
              No payment is collected here. You’ll review the written agreement before anything is billed.
            </p>
          </aside>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 border-t border-gold/40 bg-forest/95 px-4 py-3 backdrop-blur transition-transform lg:hidden",
          showBar ? "translate-y-0" : "pointer-events-none translate-y-full",
        )}
      >
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-gold uppercase">
              {tiers[tier].name} · {fee === "standard" ? "$100 fee" : "$0 fee"}
            </p>
            <p className="font-display text-2xl leading-none text-parchment">
              {usd(totals.monthly)}
              <span className="ml-1 font-sans text-sm text-parchment/70">/mo</span>
            </p>
            <p className="text-xs text-parchment/70">{usd(totals.annual)} / year</p>
          </div>
          <Button
            type="button"
            className={goldButtonClass}
            onClick={() => openQuote({ intent: "homeowner" })}
          >
            Get Started
          </Button>
        </div>
      </div>
    </section>
  )
}

function TierCard({
  id,
  selected,
  fee,
  onSelect,
  onStart,
}: {
  id: TierId
  selected: boolean
  fee: "standard" | "zero"
  onSelect: () => void
  onStart: () => void
}) {
  const plan = tiers[id]
  const price = plan.prices[fee]

  return (
    <article
      className={cn(
        "relative flex flex-col rounded-3xl bg-parchment p-5 text-ink ring-1 ring-transparent sm:p-6",
        selected && "ring-2 ring-gold",
      )}
    >
      {plan.badge && (
        <p className="absolute -top-3 left-5 rounded-full bg-gold px-3 py-1 text-[11px] font-semibold tracking-wide text-ink uppercase">
          {plan.badge}
        </p>
      )}
      <button
        type="button"
        role="radio"
        aria-checked={selected}
        onClick={onSelect}
        className="cursor-pointer text-left"
      >
        <h3 className="font-display text-4xl text-forest">{plan.name}</h3>
        <p className="mt-1 text-sm font-medium text-gold-deep">{plan.epithet}</p>
        <p className="mt-4 font-display text-4xl leading-none text-ink">
          {usd(price.monthly)}
          <span className="font-sans text-base font-medium text-ink-soft"> /mo</span>
        </p>
        <p className="mt-1 text-sm text-ink-soft">{usd(price.annual)} per year</p>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">{plan.summary}</p>
        <ul className="mt-4 space-y-2 text-sm leading-snug text-forest">
          {plan.includes.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-ink-soft">{plan.note}</p>
      </button>
      <div className="mt-5 flex gap-2">
        <Button
          type="button"
          variant="outline"
          className="h-11 flex-1 cursor-pointer rounded-full border-forest/20 bg-transparent text-forest hover:bg-forest hover:text-parchment"
          onClick={onSelect}
        >
          {selected ? "Selected" : "Select"}
        </Button>
        <Button
          type="button"
          className={cn(goldButtonClass, "h-11 flex-1")}
          onClick={onStart}
        >
          Get Started
        </Button>
      </div>
    </article>
  )
}
