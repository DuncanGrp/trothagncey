import { ArrowUpRight, Check } from 'lucide-react'
import { steps } from '../../data/content'
import { Reveal, SectionLabel, Sparkle } from '../ui'

const promises = [
  'No long-term contracts — stay because it works',
  'You keep 100% of your brand deal income',
  'Real humans reviewing your channel, not a chatbot',
]

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-y-2 border-ink bg-ink py-20 text-cream sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-[420px] w-[420px] rounded-full bg-lime/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="bg-dots-light pointer-events-none absolute right-8 top-10 h-48 w-48 opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]"
      />
      <Sparkle
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-20 h-[360px] w-[360px] text-cream/[0.035]"
      />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Sticky intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionLabel tone="light">03 — How it works</SectionLabel>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="display mt-5 text-[clamp(2.5rem,4.8vw,4.3rem)] text-cream">
                  From overlooked to{' '}
                  <span className="serif-accent text-lime">unmissable</span> in 90 days.
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-6 max-w-md text-[1.04rem] leading-relaxed text-cream/70">
                  No 12-month lock-ins and no vague &ldquo;content calendars.&rdquo; Just a clear
                  four-step system that turns your raw talent into predictable momentum.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <a href="#apply" className="btn btn-lime mt-8">
                  Get my free channel audit
                  <span className="btn-arrow bg-ink text-lime">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.6} />
                  </span>
                </a>
              </Reveal>
              <Reveal delay={260}>
                <ul className="mt-9 space-y-3.5 border-t border-cream/10 pt-7">
                  {promises.map((promise) => (
                    <li key={promise} className="flex items-start gap-3 text-[15px] text-cream/75">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime text-ink">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {promise}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>

          {/* Steps */}
          <div className="lg:col-span-7">
            {steps.map((step, index) => (
              <Reveal key={step.index} delay={index * 60}>
                <article className="group grid grid-cols-[auto_1fr] gap-5 border-t border-cream/[0.13] py-8 last:border-b sm:gap-8 sm:py-9">
                  <span
                    aria-hidden="true"
                    className="grid h-12 w-12 place-items-center rounded-2xl border border-cream/20 bg-cream/[0.04] font-display text-[1.1rem] font-extrabold text-lime transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink sm:h-14 sm:w-14 sm:text-xl"
                  >
                    {step.index}
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-cream/55">
                      {step.phase}
                    </p>
                    <h3 className="mt-2 font-display text-[1.55rem] font-bold leading-tight tracking-[-0.03em] text-cream transition-colors duration-300 group-hover:text-lime sm:text-[1.9rem]">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[36rem] text-[15px] leading-relaxed text-cream/65 sm:text-base">
                      {step.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {step.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-cream/15 px-3 py-1.5 text-xs leading-none text-cream/70"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
