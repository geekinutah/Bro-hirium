import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FeeToggle } from "@/components/FeeToggle"
import { useQuote } from "@/context/quote"
import {
  addons,
  maintenanceClub,
  tiers,
  TIER_IDS,
  usd,
} from "@/data/plans"
import { forestButtonClass, goldButtonClass } from "@/lib/styles"
import { cn } from "@/lib/utils"

type FormState = {
  name: string
  email: string
  phone: string
  zip: string
  company: string
  role: string
  note: string
}

type FieldErrors = Partial<Record<"name" | "email" | "phone" | "zip" | "company", string>>

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  zip: "",
  company: "",
  role: "Real estate agent",
  note: "",
}

export function QuoteModal() {
  const quote = useQuote()
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [reference, setReference] = useState<string | null>(null)

  function update(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function onOpenChange(open: boolean) {
    quote.setQuoteOpen(open)
    if (!open) {
      setReference(null)
      setErrors({})
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const next = validate(form, quote.intent)
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      document.getElementById(`quote-${first}`)?.focus()
      return
    }
    const number = 1000 + Math.floor(Math.random() * 9000)
    setReference(`BH-${number}`)
  }

  const selectedAddons = quote.club
    ? [maintenanceClub.name]
    : addons.filter((addon) => quote.addons.includes(addon.id)).map((addon) => addon.name)

  return (
    <Dialog open={quote.quoteOpen} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[min(92svh,860px)] overflow-y-auto bg-parchment p-6 sm:max-w-xl sm:p-8"
        data-testid="quote-modal"
      >
        {reference ? (
          <Confirmation
            reference={reference}
            intent={quote.intent}
            tierName={tiers[quote.tier].name}
            feeLabel={
              quote.fee === "standard" ? "Standard · $100 service fee" : "Zero-Deductible · $0 service fee"
            }
            addons={selectedAddons}
            monthly={quote.totals.monthly}
            annual={quote.totals.annual}
            onClose={() => onOpenChange(false)}
          />
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="pr-8 font-display text-3xl text-forest">
                {quote.intent === "partner" ? "Request Partner Kit" : "Lock in your summer pilot rate"}
              </DialogTitle>
              <DialogDescription className="text-base leading-relaxed text-ink-soft">
                {quote.intent === "partner"
                  ? "We’ll send partner details using the plan you configured, priced at our published rates in your client’s name."
                  : "Your selected tier, service fee, and maintenance add-ons are prefilled below. Feel free to adjust them here and your quote will update automatically."}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={onSubmit} className="mt-2 grid gap-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  id="quote-name"
                  label="Name"
                  error={errors.name}
                  value={form.name}
                  autoComplete="name"
                  onChange={(value) => update("name", value)}
                />
                <Field
                  id="quote-email"
                  label="Email"
                  type="email"
                  error={errors.email}
                  value={form.email}
                  autoComplete="email"
                  onChange={(value) => update("email", value)}
                />
                <Field
                  id="quote-phone"
                  label="Mobile"
                  type="tel"
                  error={errors.phone}
                  value={form.phone}
                  autoComplete="tel"
                  onChange={(value) => update("phone", value)}
                />
                <Field
                  id="quote-zip"
                  label="Utah ZIP"
                  inputMode="numeric"
                  error={errors.zip}
                  value={form.zip}
                  autoComplete="postal-code"
                  onChange={(value) => update("zip", value)}
                />
              </div>

              {quote.intent === "partner" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    id="quote-company"
                    label="Brokerage, title, or lender"
                    error={errors.company}
                    value={form.company}
                    onChange={(value) => update("company", value)}
                  />
                  <div className="grid gap-1.5">
                    <Label htmlFor="quote-role">Role</Label>
                    <select
                      id="quote-role"
                      value={form.role}
                      onChange={(event) => update("role", event.target.value)}
                      className="h-11 rounded-lg border border-input bg-white px-3 text-sm text-ink"
                    >
                      <option>Real estate agent</option>
                      <option>Title team</option>
                      <option>Lender</option>
                      <option>Other settlement partner</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="grid gap-1.5">
                <Label htmlFor="quote-tier">Plan</Label>
                <select
                  id="quote-tier"
                  value={quote.tier}
                  onChange={(event) => quote.setTier(event.target.value as typeof quote.tier)}
                  className="h-11 rounded-lg border border-input bg-white px-3 text-sm text-ink"
                >
                  {TIER_IDS.map((id) => (
                    <option key={id} value={id}>
                      {tiers[id].name}: {tiers[id].epithet}
                    </option>
                  ))}
                </select>
              </div>

              <FeeToggle fee={quote.fee} onChange={quote.setFee} />

              <div className="rounded-2xl bg-white px-4 py-4 ring-1 ring-forest/10">
                <p className="text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
                  Quote summary
                </p>
                <ul className="mt-2 space-y-1 text-sm text-ink">
                  {quote.totals.lines.map((line) => (
                    <li key={line.label} className="flex justify-between gap-3">
                      <span>{line.label}</span>
                      <span className="shrink-0">{usd(line.monthly)}/mo</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-display text-2xl text-forest">
                  {usd(quote.totals.monthly)}
                  <span className="font-sans text-sm font-medium text-ink-soft"> / month</span>
                  <span className="mt-1 block font-sans text-sm font-medium text-ink-soft">
                    {usd(quote.totals.annual)} per year · {usd(quote.totals.serviceFee)} service fee
                  </span>
                </p>
                {selectedAddons.length === 0 && (
                  <p className="mt-2 text-sm text-ink-soft">No maintenance add-ons selected.</p>
                )}
              </div>

              <div className="grid gap-1.5">
                <Label htmlFor="quote-note">Notes about your home (optional)</Label>
                <textarea
                  id="quote-note"
                  value={form.note}
                  onChange={(event) => update("note", event.target.value)}
                  rows={3}
                  className="rounded-lg border border-input bg-white px-3 py-2 text-sm text-ink outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  placeholder="Furnace age, swamp cooler, guest unit, or any questions…"
                />
              </div>

              <Button type="submit" className={cn(goldButtonClass, "w-full")} data-testid="quote-submit">
                {quote.intent === "partner" ? "Request Partner Kit" : "Lock In Summer Pilot"}
              </Button>
              <p className="text-center text-xs text-ink-soft">
                <button
                  type="button"
                  className="cursor-pointer underline-offset-4 hover:underline"
                  onClick={() =>
                    quote.openQuote({
                      intent: quote.intent === "partner" ? "homeowner" : "partner",
                    })
                  }
                >
                  {quote.intent === "partner"
                    ? "Switch to a homeowner quote"
                    : "Switch to a partner kit request"}
                </button>
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  inputMode,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  type?: string
  autoComplete?: string
  inputMode?: "numeric" | "text" | "email" | "tel"
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 bg-white px-3 text-base md:text-sm"
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

function Confirmation({
  reference,
  intent,
  tierName,
  feeLabel,
  addons: addonNames,
  monthly,
  annual,
  onClose,
}: {
  reference: string
  intent: "homeowner" | "partner"
  tierName: string
  feeLabel: string
  addons: string[]
  monthly: number
  annual: number
  onClose: () => void
}) {
  return (
    <div data-testid="quote-confirm">
      <DialogHeader>
        <p className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
          Reference {reference}
        </p>
        <DialogTitle className="font-display text-4xl text-forest">
          {intent === "partner" ? "Partner kit request saved." : "Your pilot quote is saved."}
        </DialogTitle>
        <DialogDescription className="text-base leading-relaxed text-ink-soft">
          Saved locally in your browser. No card was charged and no account was created.
          A coordinator will confirm these details in writing before any billing begins.
        </DialogDescription>
      </DialogHeader>
      <dl className="mt-5 space-y-2 rounded-2xl bg-forest px-5 py-5 text-parchment">
        <div className="flex justify-between gap-3 text-sm">
          <dt className="text-parchment/70">Plan</dt>
          <dd>{tierName}</dd>
        </div>
        <div className="flex justify-between gap-3 text-sm">
          <dt className="text-parchment/70">Service fee</dt>
          <dd className="text-right">{feeLabel}</dd>
        </div>
        <div className="flex justify-between gap-3 text-sm">
          <dt className="text-parchment/70">Maintenance</dt>
          <dd className="max-w-[16rem] text-right">
            {addonNames.length > 0 ? addonNames.join(", ") : "None"}
          </dd>
        </div>
        <div className="border-t border-parchment/15 pt-3">
          <dt className="text-xs tracking-[0.16em] text-gold uppercase">Monthly</dt>
          <dd className="font-display text-4xl">{usd(monthly)}</dd>
          <dt className="mt-2 text-xs tracking-[0.16em] text-gold uppercase">Annual</dt>
          <dd className="font-display text-2xl">{usd(annual)}</dd>
        </div>
      </dl>
      <Button type="button" className={cn(forestButtonClass, "mt-5 w-full")} onClick={onClose}>
        Back to site
      </Button>
    </div>
  )
}

function validate(form: FormState, intent: "homeowner" | "partner"): FieldErrors {
  const errors: FieldErrors = {}
  if (form.name.trim().length < 2) errors.name = "Please enter your name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address."
  }
  const digits = form.phone.replace(/\D/g, "")
  if (digits.length < 10) errors.phone = "Please enter a 10-digit mobile number."
  if (!/^84\d{3}$/.test(form.zip.trim())) {
    errors.zip = "The summer pilot is Utah only. Enter a ZIP code starting with 84."
  }
  if (intent === "partner" && form.company.trim().length < 2) {
    errors.company = "Please enter your company name."
  }
  return errors
}
