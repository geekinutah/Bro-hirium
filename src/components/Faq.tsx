import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { useQuote } from "@/context/quote"
import { goldButtonClass, lightGhostClass } from "@/lib/styles"

const faqs = [
  {
    id: "what",
    question: "Is Brohirium a warranty or a maintenance company?",
    answer:
      "Both, on purpose. The plan is a home service contract for covered breakdowns — furnace, cooling, plumbing, electrical, and the appliances on your tier. Maintenance is the separate calendar: filters, touch-ups, windows, carpets, detailing, and seasonal HVAC checks. Legacy warranties generally exclude that second half. We sell it because a cared-for house fails less.",
  },
  {
    id: "fee",
    question: "What does the service fee actually mean?",
    answer:
      "It is the amount due when a covered repair needs a visit, chosen when you enroll. Standard is $100 per service request. Zero-Deductible is $0 per service request, and the monthly and annual rates are higher to match. Video calls that solve the problem do not bill a service fee. The number you toggle on this page is the number in the agreement.",
  },
  {
    id: "video",
    question: "How does video triage work, and what is the 30%?",
    answer:
      "You join a five-minute video call with a Utah-licensed trade tech matched to the symptom. A lot of “it’s broken” is a filter, a battery, a GFCI, or a setting. In the summer pilot, about 30% of issues are solved on that call, so no truck is rolled and no service fee is charged. The rest leave with the right part and the right trade already named.",
  },
  {
    id: "where",
    question: "Which homes are in the summer pilot?",
    answer:
      "Single-family homes, townhomes, and condos in Salt Lake, Davis, Utah, Weber, and Summit counties. The summer pilot is the founding cohort: today’s published rates, a written agreement before anything is billed, and a local crew rather than a national call queue. Pools, wells, and septic are outside the pilot.",
  },
  {
    id: "not",
    question: "What is not covered?",
    answer:
      "Known pre-existing defects you don’t disclose. Cosmetic damage, unless you added touch-ups. Improper installation from before enrollment. Routine maintenance, unless you added it. Acts of nature. Citadel adds a $500 code-upgrade allowance on a covered repair; it does not turn an old house into a new code book. Caps are on the plan card: per item, and per year.",
  },
  {
    id: "respa",
    question: "Can my agent or lender give this to me?",
    answer:
      "Yes, if they buy the published plan or the homeownership guide in your name. Brohirium does not pay agents, title companies, or lenders for the introduction. There is no fee split and no volume bonus. If someone offers you a side arrangement, that is not our program — send it back.",
  },
  {
    id: "car",
    question: "Do you really detail the car?",
    answer:
      "Quarterly, if you add it or join the Monthly Maintenance Club. Interior, exterior, and the red dust the canyon puts on everything. It happens while the crew is already in the driveway for the house. It is not a metaphor.",
  },
  {
    id: "lock",
    question: "How do I lock a pilot rate?",
    answer:
      "Build the plan, open Get Started or Lock In Summer Pilot, and send the quote. You get a reference on this device immediately. A coordinator confirms the written agreement before any billing. The rate you built — tier, service fee, and add-ons — is the rate that confirmation names.",
  },
]

export function Faq() {
  const { openQuote } = useQuote()

  return (
    <section id="faq" className="scroll-mt-24 bg-parchment pb-8" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.22em] text-gold-deep uppercase">
          06 — Straight answers
        </p>
        <h2 id="faq-heading" className="mt-3 font-display text-4xl text-forest sm:text-5xl">
          Questions, without a riddle.
        </h2>
        <Accordion type="single" collapsible defaultValue="what" className="mt-8">
          {faqs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id} className="border-forest/10">
              <AccordionTrigger className="py-5 font-display text-xl text-forest hover:no-underline sm:text-2xl">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-ink-soft">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grain overflow-hidden rounded-[2rem] bg-forest px-6 py-12 text-parchment sm:px-12">
          <div className="relative z-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Summer pilot
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] sm:text-5xl">
              Lock the rate before the weather votes.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-parchment/80">
              Hearth, Warden, or Citadel. Standard or Zero-Deductible. The
              maintenance you actually want. The quote you built is the one
              that travels into the agreement.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                className={goldButtonClass}
                onClick={() => openQuote({ intent: "homeowner" })}
              >
                Lock In Summer Pilot
              </Button>
              <Button
                type="button"
                className={lightGhostClass}
                onClick={() => openQuote({ intent: "homeowner" })}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
