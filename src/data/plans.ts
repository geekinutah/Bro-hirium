export const TIER_IDS = ["hearth", "warden", "citadel"] as const
export type TierId = (typeof TIER_IDS)[number]

export const FEE_IDS = ["standard", "zero"] as const
export type FeeId = (typeof FEE_IDS)[number]

export const ADDON_IDS = [
  "filters",
  "touchups",
  "windows",
  "carpet",
  "detailing",
] as const
export type AddonId = (typeof ADDON_IDS)[number]

export type QuoteIntent = "homeowner" | "partner"

export type MoneyPair = {
  monthly: number
  annual: number
}

export type Tier = {
  id: TierId
  name: string
  epithet: string
  summary: string
  badge?: string
  includes: string[]
  note: string
  prices: Record<FeeId, MoneyPair>
}

export const serviceFees: Record<FeeId, { label: string; detail: string; amount: number }> = {
  standard: {
    label: "Standard",
    detail: "$100 service fee",
    amount: 100,
  },
  zero: {
    label: "Zero-Deductible",
    detail: "$0 service fee",
    amount: 0,
  },
}

export const tiers: Record<TierId, Tier> = {
  hearth: {
    id: "hearth",
    name: "Hearth",
    epithet: "Core home systems",
    summary:
      "Covers the main systems and kitchen appliances you rely on every day. A practical fit for condos, starter homes, or anyone who wants straightforward protection with clear pricing.",
    includes: [
      "Furnace, air conditioning, and swamp cooler",
      "Water heater",
      "Plumbing leaks and stoppages",
      "Electrical panel, wiring, and outlets",
      "Fridge, range, dishwasher, disposal, built-in microwave",
      "Video triage on every service request",
      "One seasonal HVAC check",
      "$2,500 per covered item · $8,000 a year",
    ],
    note: "Washer, dryer, and garage door opener are covered starting on Warden.",
    prices: {
      standard: { monthly: 49, annual: 499 },
      zero: { monthly: 64, annual: 649 },
    },
  },
  warden: {
    id: "warden",
    name: "Warden",
    epithet: "Full single-family coverage",
    summary:
      "Everything in Hearth, plus laundry, garage door coverage, and two seasonal HVAC tune-ups before summer heat and winter freezes hit.",
    badge: "Most popular",
    includes: [
      "Everything in Hearth",
      "Washer and dryer",
      "Garage door opener",
      "Ductwork, thermostat, ceiling and exhaust fans",
      "Same-day weekday video triage",
      "Spring AC check and fall furnace check",
      "$5,000 per covered item · $15,000 a year",
    ],
    note: "Built for most single-family homes along the Wasatch Front.",
    prices: {
      standard: { monthly: 79, annual: 799 },
      zero: { monthly: 99, annual: 999 },
    },
  },
  citadel: {
    id: "citadel",
    name: "Citadel",
    epithet: "Whole-property protection",
    summary:
      "Everything in Warden, plus limited roof-leak repair, ADU coverage, quarterly walk-throughs, and priority scheduling. Built for larger homes and busy owners.",
    includes: [
      "Everything in Warden",
      "Limited roof-leak repair",
      "Sump pump and central vacuum",
      "Lock re-keying at enrollment",
      "Guest unit or ADU coverage",
      "Quarterly home walk-through",
      "Priority electric-van scheduling",
      "$8,000 per covered item · $25,000 a year",
      "$500 code-upgrade allowance on a covered repair",
    ],
    note: "Pools, wells, and septic systems are excluded during the summer pilot.",
    prices: {
      standard: { monthly: 119, annual: 1199 },
      zero: { monthly: 149, annual: 1499 },
    },
  },
}

export type Addon = {
  id: AddonId
  name: string
  detail: string
  monthly: number
  annual: number
}

export const addons: Addon[] = [
  {
    id: "filters",
    name: "Quarterly furnace filters",
    detail: "Four MERV-11 filters delivered and installed each year by our crew.",
    monthly: 10,
    annual: 100,
  },
  {
    id: "touchups",
    name: "Paint, cabinet & floor touch-ups",
    detail: "Twice a year for wall scuffs, chipped paint, and minor cabinet or floor wear.",
    monthly: 25,
    annual: 250,
  },
  {
    id: "windows",
    name: "Window washing",
    detail: "Spring and fall exterior glass cleaning, with window tracks wiped down.",
    monthly: 20,
    annual: 200,
  },
  {
    id: "carpet",
    name: "Carpet cleaning",
    detail: "Once a year for main living areas, scheduled around your calendar.",
    monthly: 15,
    annual: 150,
  },
  {
    id: "detailing",
    name: "Quarterly car detailing",
    detail: "Interior and exterior detailing right in your driveway while our crew is already there.",
    monthly: 40,
    annual: 400,
  },
]

export const maintenanceClub = {
  name: "Monthly Maintenance Club",
  detail:
    "Bundle all five services under one local crew and one bill: filters, touch-ups, windows, carpets, and car detailing.",
  monthly: 89,
  annual: 890,
}

const alaCarteMonthly = addons.reduce((sum, addon) => sum + addon.monthly, 0)
const alaCarteAnnual = addons.reduce((sum, addon) => sum + addon.annual, 0)

export const clubSavings = {
  monthly: alaCarteMonthly - maintenanceClub.monthly,
  annual: alaCarteAnnual - maintenanceClub.annual,
}

export type QuoteInput = {
  tier: TierId
  fee: FeeId
  club: boolean
  addons: readonly AddonId[]
}

export type QuoteTotals = {
  planMonthly: number
  planAnnual: number
  addonMonthly: number
  addonAnnual: number
  monthly: number
  annual: number
  payInFullSavings: number
  serviceFee: number
  lines: { label: string; monthly: number; annual: number }[]
}

export function calculateQuote(input: QuoteInput): QuoteTotals {
  const plan = tiers[input.tier].prices[input.fee]
  const selected = input.club
    ? []
    : addons.filter((addon) => input.addons.includes(addon.id))

  const addonMonthly = input.club
    ? maintenanceClub.monthly
    : selected.reduce((sum, addon) => sum + addon.monthly, 0)
  const addonAnnual = input.club
    ? maintenanceClub.annual
    : selected.reduce((sum, addon) => sum + addon.annual, 0)

  const monthly = plan.monthly + addonMonthly
  const annual = plan.annual + addonAnnual

  const lines = [
    {
      label: `${tiers[input.tier].name} · ${serviceFees[input.fee].label}`,
      monthly: plan.monthly,
      annual: plan.annual,
    },
  ]

  if (input.club) {
    lines.push({
      label: maintenanceClub.name,
      monthly: maintenanceClub.monthly,
      annual: maintenanceClub.annual,
    })
  } else {
    for (const addon of selected) {
      lines.push({
        label: addon.name,
        monthly: addon.monthly,
        annual: addon.annual,
      })
    }
  }

  return {
    planMonthly: plan.monthly,
    planAnnual: plan.annual,
    addonMonthly,
    addonAnnual,
    monthly,
    annual,
    payInFullSavings: monthly * 12 - annual,
    serviceFee: serviceFees[input.fee].amount,
    lines,
  }
}

export function usd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount)
}
