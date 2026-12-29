import { ArrowUpRight } from 'lucide-react'
import { caseStudies } from '../../data/content'
import { Reveal, SectionLabel } from '../ui'

export function Results() {
  return (
    <section id="results" className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel>04 — Creator snapshots</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display mt-5 text-[clamp(2.4rem,4.9vw,4.25rem)] text-ink">
                Small follows.
                <span className="mt-1 block">
                  Serious <span className="serif-accent">glow-ups.</span>
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={150} className="lg:col-span-5">
            <p className="text-[1.05rem] leading-relaxed text-ink-soft">
              A glimpse of what a focused 90-day sprint can do — in the creators&apos; own words.
              Different niches, different starting points, the same simple idea: post with a plan.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ink-soft/80">
              Sample snapshots. Results vary by niche, starting point and consistency.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {caseStudies.map((study, index) => (
            <Reveal key={study.handle} delay={index * 100} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border-2 border-ink bg-cream shadow-hard transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[10px_10px_0_0_var(--color-ink)]">
                <div className="relative m-2.5 mb-0 overflow-hidden rounded-[20px] bg-paper-deep">
                  <div className="aspect-[4/4.5] overflow-hidden">
                    <img
                      src={study.image}
                      alt={study.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-[50%_28%] transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-ink/15" />

                  <span className="absolute left-3.5 top-3.5 rounded-full border border-cream/20 bg-ink/80 px-3 py-1.5 text-[0.64rem] font-semibold uppercase leading-none tracking-[0.14em] text-cream backdrop-blur-sm">
                    {study.niche}
                  </span>

                  <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3 text-cream">
                    <div>
                      <p className="font-display text-[1.45rem] font-bold leading-none tracking-[-0.03em]">
                        {study.name}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-cream/75">{study.handle}</p>
                    </div>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 pt-5 sm:p-7 sm:pt-6">
                  <p className="text-[0.64rem] font-bold uppercase tracking-[0.18em] text-ink-soft">
                    In their words
                  </p>
                  <blockquote className="mt-2.5 font-display text-[1.18rem] font-semibold leading-[1.32] tracking-[-0.02em] text-ink sm:text-[1.28rem]">
                    &ldquo;{study.quote}&rdquo;
                  </blockquote>

                  <div className="mt-6 grid grid-cols-[1.15fr_0.9fr_0.85fr] gap-3 border-t border-ink/10 pt-5 sm:mt-auto sm:pt-6">
                    <div>
                      <p className="font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[1.85rem]">
                        {study.followersTo}
                      </p>
                      <p className="mt-1.5 text-[0.72rem] font-medium leading-snug text-ink-soft">
                        followers in {study.period}
                        <span className="block text-ink/45">from {study.followersFrom}</span>
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[1.85rem]">
                        {study.views}
                      </p>
                      <p className="mt-1.5 text-[0.72rem] font-medium leading-snug text-ink-soft">
                        views
                        <span className="block text-ink/45">in {study.period}</span>
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[1.85rem]">
                        {study.deals}
                      </p>
                      <p className="mt-1.5 text-[0.72rem] font-medium leading-snug text-ink-soft">
                        brand deals
                        <span className="block text-ink/45">signed</span>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
