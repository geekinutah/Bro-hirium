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
    epithet: "Essentials, kept honest",
    summary:
      "The systems and kitchen that actually stop a Tuesday. Built for a first Utah home, a condo, or anyone who wants the loud failures covered and the fee printed in advance.",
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
    note: "Washer, dryer, and the garage door live on Warden.",
    prices: {
      standard: { monthly: 49, annual: 499 },
      zero: { monthly: 64, annual: 649 },
    },
  },
  warden: {
    id: "warden",
    name: "Warden",
    epithet: "The Wasatch default",
    summary:
      "Everything in Hearth, plus the appliances a real house owns and two seasonal visits before the weather does something dramatic.",
    badge: "Most chosen on the Front",
    includes: [
      "Everything in Hearth",
      "Washer and dryer",
      "Garage door opener",
      "Ductwork, thermostat, ceiling and exhaust fans",
      "Weekday same-day video windows",
      "Spring AC check and fall furnace check",
      "$5,000 per covered item · $15,000 a year",
    ],
    note: "The plan most single-family homes on the pilot actually need.",
    prices: {
      standard: { monthly: 79, annual: 799 },
      zero: { monthly: 99, annual: 999 },
    },
  },
  citadel: {
    id: "citadel",
    name: "Citadel",
    epithet: "The whole property",
    summary:
      "Warden, plus the roof-leak, the ADU, a quarterly walk-through, and first claim on the electric van. For larger homes and people who want the calendar handled.",
    includes: [
      "Everything in Warden",
      "Limited roof-leak repair",
      "Sump pump and central vacuum",
      "Re-key when you enroll",
      "Guest unit or ADU rider",
      "Quarterly home walk-through",
      "Priority electric-van scheduling",
      "$8,000 per covered item · $25,000 a year",
      "$500 code-upgrade allowance on a covered repair",
    ],
    note: "Pools, wells, and septic stay outside the summer pilot.",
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
    detail: "Four MERV-11 filters, swapped by a person. Not a mailer.",
    monthly: 10,
    annual: 100,
  },
  {
    id: "touchups",
    name: "Paint, cabinet & floor touch-ups",
    detail: "Twice a year. Scuffs, chips, and the corner the dog owns.",
    monthly: 25,
    annual: 250,
  },
  {
    id: "windows",
    name: "Window washing",
    detail: "Spring and fall exterior. Tracks wiped, glass you can see the mountains through.",
    monthly: 20,
    annual: 200,
  },
  {
    id: "carpet",
    name: "Carpet cleaning",
    detail: "Main living areas, once a year. Ask and we’ll land it before the holidays.",
    monthly: 15,
    annual: 150,
  },
  {
    id: "detailing",
    name: "Quarterly car detailing",
    detail: "While we’re already in the driveway. Interior, exterior, the Wasatch dust.",
    monthly: 40,
    annual: 400,
  },
]

export const maintenanceClub = {
  name: "Monthly Maintenance Club",
  detail:
    "All five visits, one crew, one invoice. Filters, touch-ups, windows, carpets, and the car.",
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
