import { Crest } from "@/components/Crest"

const links = [
  { href: "#plans", label: "Plans" },
  { href: "#triage", label: "Video Triage" },
  { href: "#maintenance", label: "Maintenance" },
  { href: "#partners", label: "For Agents" },
  { href: "#faq", label: "FAQ" },
]

export function Footer() {
  return (
    <footer className="bg-ink pb-28 text-parchment lg:pb-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
        <div>
          <a href="#top" className="inline-flex items-center gap-2.5" aria-label="Brohirium home">
            <Crest className="size-10" />
            <span className="font-display text-2xl">Brohirium</span>
          </a>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-parchment/70">
            Modern home protection for Utah. Coverage when systems break,
            scheduled upkeep to prevent failures, and a five-minute video call
            before we dispatch a van.
          </p>
          <p className="mt-4 text-sm text-parchment/70">
            Summer pilot: Salt Lake, Davis, Utah, Weber, and Summit counties.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-parchment/80 hover:text-gold">
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-parchment/10 px-4 py-6 sm:px-6 lg:px-8">
        <p className="max-w-4xl text-xs leading-relaxed text-parchment/55">
          Brohirium plans are home service contracts, not insurance. Full
          coverage details, caps, and exclusions are set out in your written
          agreement. Published pilot rates cover Hearth, Warden, and Citadel
          plans with a Standard $100 service fee or a Zero-Deductible $0
          service fee, plus optional maintenance. Quotes built on this page
          stay in your browser; nothing is billed and no account is created.
          American Home Shield, First American, and Choice are competitor
          trademarks used solely for comparison and imply no affiliation.
        </p>
      </div>
    </footer>
  )
}
