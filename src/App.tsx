import { Comparison } from "@/components/Comparison"
import { Faq } from "@/components/Faq"
import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { Maintenance } from "@/components/Maintenance"
import { Nav } from "@/components/Nav"
import { Partners } from "@/components/Partners"
import { PlanBuilder } from "@/components/PlanBuilder"
import { QuoteModal } from "@/components/QuoteModal"
import { VideoTriage } from "@/components/VideoTriage"
import { QuoteProvider } from "@/context/quote"

export default function App() {
  return (
    <QuoteProvider>
      <div id="top" className="min-h-svh bg-parchment text-ink">
        <a
          href="#plans"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2"
        >
          Skip to plans
        </a>
        <Nav />
        <main>
          <Hero />
          <Comparison />
          <PlanBuilder />
          <VideoTriage />
          <Maintenance />
          <Partners />
          <Faq />
        </main>
        <Footer />
        <QuoteModal />
      </div>
    </QuoteProvider>
  )
}
