import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Crest } from "@/components/Crest"
import { goldButtonClass } from "@/lib/styles"
import { cn } from "@/lib/utils"

const links = [
  { href: "#plans", label: "Plans" },
  { href: "#triage", label: "Video Triage" },
  { href: "#maintenance", label: "Maintenance" },
  { href: "#partners", label: "For Agents" },
  { href: "#faq", label: "FAQ" },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-parchment/90 backdrop-blur-md">
      <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Brohirium home">
          <Crest className="size-9 shrink-0" />
          <span className="font-display text-[1.35rem] leading-none tracking-tight text-forest">
            Brohirium
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-forest"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button asChild className={goldButtonClass}>
            <a href="#plans">Build Your Plan</a>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-forest/15 text-forest lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span
              className={cn(
                "absolute left-0 h-0.5 w-5 bg-forest transition-transform",
                open ? "top-1.5 rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute top-1.5 left-0 h-0.5 w-5 bg-forest transition-opacity",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-0.5 w-5 bg-forest transition-transform",
                open ? "top-1.5 -rotate-45" : "top-3",
              )}
            />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-forest/10 bg-parchment lg:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-forest hover:bg-parchment-deep"
              >
                {link.label}
              </a>
            ))}
            <Button asChild className={cn(goldButtonClass, "mt-2 w-full")}>
              <a href="#plans" onClick={() => setOpen(false)}>
                Build Your Plan
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
