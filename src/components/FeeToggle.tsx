import { serviceFees, type FeeId } from "@/data/plans"
import { cn } from "@/lib/utils"

export function FeeToggle({
  fee,
  onChange,
  tone = "light",
}: {
  fee: FeeId
  onChange: (fee: FeeId) => void
  tone?: "light" | "dark"
}) {
  const dark = tone === "dark"

  return (
    <div
      role="radiogroup"
      aria-label="Service fee"
      className={cn(
        "grid w-full max-w-xl grid-cols-2 gap-1 rounded-full p-1",
        dark ? "bg-forest-deep/80 ring-1 ring-parchment/15" : "bg-parchment-deep ring-1 ring-forest/10",
      )}
    >
      {(["standard", "zero"] as const).map((id) => {
        const selected = fee === id
        const option = serviceFees[id]
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={selected}
            data-testid={`fee-${id}`}
            onClick={() => onChange(id)}
            className={cn(
              "cursor-pointer rounded-full px-3 py-2.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
              selected
                ? "bg-gold text-ink"
                : dark
                  ? "text-parchment/80 hover:text-parchment"
                  : "text-ink-soft hover:text-ink",
            )}
          >
            <span className="block text-sm font-semibold">{option.label}</span>
            <span className={cn("block text-xs", selected ? "text-ink/75" : "opacity-80")}>
              {option.detail}
            </span>
          </button>
        )
      })}
    </div>
  )
}
