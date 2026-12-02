import { useState } from "react"
import { cn } from "@/lib/utils"

const steps = [
  {
    id: "open",
    kicker: "Step 1",
    title: "Start a five-minute video call",
    body: "Describe what is acting up in a quick note, and connect on video with a licensed Utah HVAC, plumbing, or electrical tech matched to the issue.",
  },
  {
    id: "look",
    kicker: "Step 2",
    title: "Diagnose before anyone drives over",
    body: "Point your phone camera at the breaker panel, filter, thermostat, or furnace while the tech walks you through what to check. About 30% of pilot issues are solved on the call with no dispatch and no service fee.",
  },
  {
    id: "roll",
    kicker: "Step 3",
    title: "Or send the right van with the right part",
    body: "If the job needs hands-on work, our tech already knows the exact failure and leaves with the right part on board. That means fewer repeat visits and faster repairs.",
  },
] as const

const issues = [
  {
    id: "thermo",
    label: "Thermostat is blank",
    resolved: true,
    outcome: "Fresh batteries in, switched back to heat, and the house is already warming up. Problem solved with no visit and no service fee.",
  },
  {
    id: "filter",
    label: "Furnace short-cycles",
    resolved: true,
    outcome: "The air filter is clogged solid. You swap in a clean one on camera, and a maintenance plan can handle the next four.",
  },
  {
    id: "breaker",
    label: "Half the kitchen is dark",
    resolved: true,
    outcome: "A tripped GFCI outlet and one breaker. You reset both while the tech walks you through it, and power is back on.",
  },
  {
    id: "inducer",
    label: "Furnace clicks, no flame",
    resolved: false,
    outcome: "Failed inducer motor, confirmed on video. Van 04 heads out from Draper with the replacement part already loaded.",
  },
] as const

type IssueId = (typeof issues)[number]["id"]

export function VideoTriage() {
  const [step, setStep] = useState(0)
  const [issueId, setIssueId] = useState<IssueId>("filter")
  const issue = issues.find((item) => item.id === issueId) ?? issues[1]

  return (
    <section id="triage" className="scroll-mt-24 bg-parchment py-20 sm:py-24" aria-labelledby="triage-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-deep uppercase">
            03 · Video triage
          </p>
          <h2
            id="triage-heading"
            className="mt-3 font-display text-4xl leading-[1.05] text-forest sm:text-5xl"
          >
            Telehealth for your home.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            Hop on a five-minute video call with a licensed Utah tech. About a
            third of the time, we solve the issue right there with no house
            call needed.
          </p>

          <ol className="mt-8 space-y-3">
            {steps.map((item, index) => {
              const active = step === index
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setStep(index)}
                    aria-current={active ? "step" : undefined}
                    className={cn(
                      "w-full cursor-pointer rounded-2xl border px-4 py-4 text-left transition-colors",
                      active
                        ? "border-forest bg-white shadow-[0_16px_40px_-28px_rgba(19,38,28,0.7)]"
                        : "border-transparent bg-parchment-deep/70 hover:border-forest/15",
                    )}
                  >
                    <span className="text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
                      {item.kicker}
                    </span>
                    <span className="mt-1 block font-display text-2xl text-forest">
                      {item.title}
                    </span>
                    {active && (
                      <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                        {item.body}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="mt-5 flex gap-3">
            <button
              type="button"
              className="cursor-pointer text-sm font-semibold text-forest underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-40"
              onClick={() => setStep((value) => Math.max(0, value - 1))}
              disabled={step === 0}
            >
              Back
            </button>
            <button
              type="button"
              className="cursor-pointer text-sm font-semibold text-forest underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-40"
              onClick={() => setStep((value) => Math.min(steps.length - 1, value + 1))}
              disabled={step === steps.length - 1}
            >
              Next step
            </button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm">
          <div className="rounded-[2rem] bg-forest p-3 text-parchment shadow-[0_30px_70px_-36px_rgba(19,38,28,0.8)] ring-1 ring-gold/30">
            <div className="rounded-[1.4rem] bg-forest-deep px-4 pt-5 pb-4">
              <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-parchment/20" />
              <p className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
                Brohirium · Live triage
              </p>
              {step === 0 && <PhoneOpen />}
              {step === 1 && (
                <PhoneDiagnose issueId={issueId} onPick={setIssueId} />
              )}
              {step === 2 && <PhoneOutcome issue={issue} />}
            </div>
          </div>
          <p className="mt-4 text-center text-sm text-ink-soft">
            Click a symptom above to preview how triage works. Three can be
            solved over video, and one needs a tech on site. In our pilot,
            about 30% of requests wrap up on the call.
          </p>
        </div>
      </div>
    </section>
  )
}

function PhoneOpen() {
  return (
    <div className="mt-4">
      <p className="font-display text-3xl leading-tight">
        Mara is ready for your five-minute call.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-parchment/75">
        Licensed HVAC tech · Salt Lake County
      </p>
      <div className="mt-5 rounded-2xl bg-parchment px-4 py-4 text-ink">
        <p className="text-xs font-semibold tracking-wide text-gold-deep uppercase">
          Your note
        </p>
        <p className="mt-1 text-sm">
          “Furnace keeps turning on and off every few minutes.”
        </p>
      </div>
      <div className="mt-4 rounded-full bg-gold py-3 text-center text-sm font-semibold text-ink">
        Join video call
      </div>
    </div>
  )
}

function PhoneDiagnose({
  issueId,
  onPick,
}: {
  issueId: IssueId
  onPick: (id: IssueId) => void
}) {
  return (
    <div className="mt-4">
      <p className="font-display text-2xl leading-tight">Show us what’s going on.</p>
      <p className="mt-2 text-sm text-parchment/75">
        Select a symptom below to see how triage handles it.
      </p>
      <div className="mt-4 grid gap-2">
        {issues.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onPick(item.id)}
            className={cn(
              "cursor-pointer rounded-xl border px-3 py-2.5 text-left text-sm",
              issueId === item.id
                ? "border-gold bg-gold text-ink"
                : "border-parchment/15 text-parchment hover:border-gold/50",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function PhoneOutcome({
  issue,
}: {
  issue: (typeof issues)[number]
}) {
  return (
    <div className="mt-4">
      <p
        className={cn(
          "inline-flex rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase",
          issue.resolved ? "bg-moss text-parchment" : "bg-gold text-ink",
        )}
      >
        {issue.resolved ? "Resolved on the call" : "Van dispatched"}
      </p>
      <p className="mt-3 font-display text-3xl leading-tight">{issue.label}</p>
      <p className="mt-3 text-sm leading-relaxed text-parchment/80">{issue.outcome}</p>
      {!issue.resolved && (
        <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-xl bg-parchment/10 px-3 py-2">
            <dt className="text-[11px] tracking-wide text-gold uppercase">Crew</dt>
            <dd>Van 04 · electric</dd>
          </div>
          <div className="rounded-xl bg-parchment/10 px-3 py-2">
            <dt className="text-[11px] tracking-wide text-gold uppercase">On board</dt>
            <dd>Inducer motor</dd>
          </div>
        </dl>
      )}
    </div>
  )
}
