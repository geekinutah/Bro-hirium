import {
  calculateQuote,
  type AddonId,
  type FeeId,
  type QuoteIntent,
  type QuoteTotals,
  type TierId,
} from "@/data/plans"
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"

type OpenQuoteOptions = {
  intent?: QuoteIntent
  tier?: TierId
}

type QuoteContextValue = {
  tier: TierId
  fee: FeeId
  club: boolean
  addons: AddonId[]
  setTier: (tier: TierId) => void
  setFee: (fee: FeeId) => void
  setClub: (club: boolean) => void
  toggleAddon: (id: AddonId) => void
  totals: QuoteTotals
  quoteOpen: boolean
  intent: QuoteIntent
  openQuote: (options?: OpenQuoteOptions) => void
  setQuoteOpen: (open: boolean) => void
}

const QuoteContext = createContext<QuoteContextValue | null>(null)

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [tier, setTier] = useState<TierId>("warden")
  const [fee, setFee] = useState<FeeId>("standard")
  const [club, setClub] = useState(false)
  const [addons, setAddons] = useState<AddonId[]>([])
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [intent, setIntent] = useState<QuoteIntent>("homeowner")

  const totals = useMemo(
    () => calculateQuote({ tier, fee, club, addons }),
    [tier, fee, club, addons],
  )

  function toggleAddon(id: AddonId) {
    setAddons((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }

  function openQuote(options?: OpenQuoteOptions) {
    if (options?.tier) setTier(options.tier)
    setIntent(options?.intent ?? "homeowner")
    setQuoteOpen(true)
  }

  const value: QuoteContextValue = {
    tier,
    fee,
    club,
    addons,
    setTier,
    setFee,
    setClub,
    toggleAddon,
    totals,
    quoteOpen,
    intent,
    openQuote,
    setQuoteOpen,
  }

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const context = useContext(QuoteContext)
  if (!context) {
    throw new Error("useQuote must be used within QuoteProvider")
  }
  return context
}
