import { Check, Sparkles, X } from 'lucide-react'
import { soloProblems, trothWins } from '../../data/content'
import { Reveal, SectionLabel, Sparkle } from '../ui'

export function Why() {
  return (
    <section id="why" className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel>01 — Why TROTH</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display mt-5 text-[clamp(2.4rem,4.8vw,4.15rem)] text-ink">
                Talent gets views.
                <span className="mt-1 block">
                  Strategy gets <span className="serif-accent">followers.</span>
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={150} className="lg:col-span-4">
            <p className="text-[1.05rem] leading-relaxed text-ink-soft">
              You don&apos;t need a bigger camera, a louder personality or a million followers.
              You need a system that turns your talent into something the For You Page
              can&apos;t ignore.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-12 grid gap-5 lg:mt-16 lg:grid-cols-2 lg:gap-6">
          {/* VS badge */}
          <div
            aria-hidden="true"
            className="shadow-hard-sm absolute left-1/2 top-1/2 z-10 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] place-items-center rounded-full border-2 border-ink bg-coral font-display text-lg font-extrabold tracking-tight text-ink lg:grid"
          >
            VS
          </div>

          {/* Solo card */}
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-[28px] border border-ink/15 bg-cream/55 p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ink/[0.06] text-ink/55">
                  <X className="h-4 w-4" strokeWidth={2.4} />
                </span>
                <span className="eyebrow text-ink-soft">Posting solo</span>
              </div>

              <h3 className="mt-5 font-display text-[1.9rem] font-bold leading-tight tracking-[-0.035em] text-ink sm:text-[2.15rem]">
                The hamster wheel.
              </h3>

              <ul className="mt-6 space-y-4">
                {soloProblems.map((problem) => (
                  <li
                    key={problem}
                    className="flex gap-3 text-[15px] leading-relaxed text-ink-soft sm:text-base"
                  >
                    <X
                      className="mt-1 h-4 w-4 shrink-0 text-coral-deep"
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 border-t border-ink/10 pt-5 font-serif text-[1.35rem] italic leading-snug text-ink-soft sm:mt-auto sm:pt-6">
                Result: effort without momentum.
              </p>
            </article>
          </Reveal>

          {/* TROTH card */}
          <Reveal delay={140} className="h-full">
            <article className="shadow-hard-lime relative flex h-full flex-col overflow-hidden rounded-[28px] border-2 border-ink bg-ink p-7 text-cream sm:p-9">
              <Sparkle
                className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 text-lime/[0.07]"
                aria-hidden="true"
              />
              <div className="relative flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-ink">
                  <Sparkles className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <span className="eyebrow text-lime">With TROTH</span>
              </div>

              <h3 className="relative mt-5 font-display text-[1.9rem] font-bold leading-tight tracking-[-0.035em] text-cream sm:text-[2.15rem]">
                The momentum machine.
              </h3>

              <ul className="relative mt-6 space-y-4">
                {trothWins.map((win) => (
                  <li
                    key={win}
                    className="flex gap-3 text-[15px] leading-relaxed text-cream/80 sm:text-base"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime text-ink">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{win}</span>
                  </li>
                ))}
              </ul>

              <p className="relative mt-8 border-t border-cream/10 pt-5 font-serif text-[1.35rem] italic leading-snug text-lime sm:mt-auto sm:pt-6">
                Result: a channel that grows while you&apos;re living your life.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
