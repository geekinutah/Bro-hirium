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
      "Both. Your plan is a home service contract covering breakdowns across heating, cooling, plumbing, electrical, and covered appliances. Maintenance is an optional schedule for filters, touch-ups, windows, carpets, car detailing, and seasonal HVAC checks. Most warranties exclude routine upkeep, but well-maintained homes break down far less often.",
  },
  {
    id: "fee",
    question: "How does the service fee work?",
    answer:
      "It’s what you pay when a covered repair requires an in-person visit, and you choose it at enrollment. Standard plans carry a $100 fee per service request, while Zero-Deductible plans carry a $0 fee at a higher monthly or annual rate. Video triage calls that fix the issue have no service fee, and the fee you select here is locked into your agreement.",
  },
  {
    id: "video",
    question: "How does video triage work, and where does 30% come from?",
    answer:
      "You join a five-minute video call with a licensed Utah technician matched to your issue. Many common breakdowns turn out to be a dirty filter, dead thermostat battery, tripped GFCI, or wrong setting. In our summer pilot, about 30% of requests are resolved on the call with no dispatch and no service fee. When a visit is needed, the right trade heads out with the right part.",
  },
  {
    id: "where",
    question: "Which Utah homes qualify for the summer pilot?",
    answer:
      "Single-family homes, townhomes, and condos in Salt Lake, Davis, Utah, Weber, and Summit counties. Pilot members lock in today’s published rates, receive a written agreement before any billing starts, and work directly with our local crew. Pools, wells, and septic systems are excluded from the pilot.",
  },
  {
    id: "not",
    question: "What is not covered?",
    answer:
      "Exclusions include undisclosed pre-existing defects, prior improper installations, acts of nature, cosmetic damage (unless you add touch-ups), and routine upkeep (unless you add maintenance). Citadel includes a $500 code-upgrade allowance on covered repairs, though full home code updates are not included. Per-item and annual coverage caps are listed on each plan card.",
  },
  {
    id: "respa",
    question: "Can my real estate agent or lender gift a plan?",
    answer:
      "Yes. They can purchase any published plan or homeowner guide directly in your name. Brohirium never pays referral fees, fee splits, or volume bonuses to agents, title companies, or lenders.",
  },
  {
    id: "car",
    question: "Do you really detail the car?",
    answer:
      "Yes, once a quarter when you add detailing or join the Monthly Maintenance Club. We clean the interior and exterior right in your driveway while our crew is already there servicing your home.",
  },
  {
    id: "lock",
    question: "How do I lock in a pilot rate?",
    answer:
      "Build your plan above, click Get Started or Lock In Summer Pilot, and submit your details. You’ll get a reference number right away, and our coordinator will follow up with a written agreement confirming your exact tier, service fee, and add-ons before anything is billed.",
  },
]

export function Faq() {
  const { openQuote } = useQuote()

  return (
    <section id="faq" className="scroll-mt-24 bg-parchment pb-8" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.22em] text-gold-deep uppercase">
          06 · Common questions
        </p>
        <h2 id="faq-heading" className="mt-3 font-display text-4xl text-forest sm:text-5xl">
          Frequently asked questions.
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
              Lock in your summer pilot rate.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-parchment/80">
              Pick your tier, service fee, and optional maintenance visits. Your
              quote carries straight into your written agreement with no
              surprises.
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
