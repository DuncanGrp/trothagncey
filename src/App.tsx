import { useCallback, useState } from 'react'
import { Apply, type PlanRequest } from './components/Apply'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { LegalModal, type LegalKind } from './components/LegalModal'
import { MarqueeBand } from './components/MarqueeBand'
import { FAQ } from './components/sections/FAQ'
import { Pricing } from './components/sections/Pricing'
import { Process } from './components/sections/Process'
import { Results } from './components/sections/Results'
import { Services } from './components/sections/Services'
import { Testimonials } from './components/sections/Testimonials'
import { Why } from './components/sections/Why'
import { scrollToId } from './lib/utils'

export default function App() {
  const [planRequest, setPlanRequest] = useState<PlanRequest | null>(null)
  const [legal, setLegal] = useState<LegalKind | null>(null)

  const navigate = useCallback((id: string) => {
    scrollToId(id)
  }, [])

  const selectPlan = useCallback((plan: string) => {
    setPlanRequest({ plan, id: Date.now() })
    scrollToId('apply')
  }, [])

  const closeLegal = useCallback(() => setLegal(null), [])

  return (
    <div className="relative min-h-screen bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-lime"
      >
        Skip to content
      </a>

      <Header onNavigate={navigate} />

      <main id="main">
        <Hero onNavigate={navigate} />
        <MarqueeBand />
        <Why />
        <Services />
        <Process />
        <Results />
        <Testimonials />
        <Pricing onSelectPlan={selectPlan} />
        <FAQ />
        <Apply planRequest={planRequest} />
      </main>

      <Footer onNavigate={navigate} onOpenLegal={setLegal} />

      <div className="grain-overlay" aria-hidden="true" />
      <LegalModal kind={legal} onClose={closeLegal} />
    </div>
  )
}
