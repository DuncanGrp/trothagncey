import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import { plans, type Plan } from '../../data/content'
import { cx } from '../../lib/utils'
import { Reveal, SectionLabel } from '../ui'

const planTheme: Record<
  Plan['theme'],
  {
    card: string
    tagline: string
    note: string
    pill: string
    label: string
    check: string
    feature: string
    divider: string
    footnote: string
    cta: string
  }
> = {
  cream: {
    card: 'bg-cream text-ink',
    tagline: 'text-ink-soft',
    note: 'text-ink-soft',
    pill: 'border-ink/15 bg-paper text-ink/80',
    label: 'text-ink-soft',
    check: 'bg-coral text-ink',
    feature: 'text-ink/85',
    divider: 'border-ink/10',
    footnote: 'text-ink-soft',
    cta: 'btn-primary',
  },
  ink: {
    card: 'bg-ink text-cream shadow-hard-lime',
    tagline: 'text-cream/70',
    note: 'text-cream/55',
    pill: 'border-cream/20 bg-cream/[0.08] text-cream/85',
    label: 'text-cream/50',
    check: 'bg-lime text-ink',
    feature: 'text-cream/85',
    divider: 'border-cream/[0.12]',
    footnote: 'text-cream/55',
    cta: 'btn-lime',
  },
  lime: {
    card: 'bg-lime text-ink shadow-hard',
    tagline: 'text-ink/75',
    note: 'text-ink/55',
    pill: 'border-ink/20 bg-cream/35 text-ink/85',
    label: 'text-ink/55',
    check: 'bg-ink text-lime',
    feature: 'text-ink/85',
    divider: 'border-ink/15',
    footnote: 'text-ink/60',
    cta: 'btn-primary',
  },
}

const includedNotes = [
  'Free channel audit included',
  'No long-term contracts',
  'Brand deal income is 100% yours',
]

export function Pricing({ onSelectPlan }: { onSelectPlan: (plan: string) => void }) {
  return (
    <section id="pricing" className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute -left-12 top-24 h-64 w-64 opacity-45 [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]"
      />

      <div className="container-x relative">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal className="flex justify-center">
            <SectionLabel>06 — Plans</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display mt-5 text-[clamp(2.4rem,4.9vw,4.25rem)] text-ink">
              Built for your size.
              <span className="mt-1 block">
                Priced for your <span className="serif-accent">stage.</span>
              </span>
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mx-auto mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft">
              No five-figure retainers and no &ldquo;let&apos;s circle back.&rdquo; Just clear
              plans that make sense while you&apos;re still building — with a real team in your
              corner from day one.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {plans.map((plan, index) => {
            const theme = planTheme[plan.theme]
            return (
              <Reveal key={plan.name} delay={index * 100} className="h-full">
                <article
                  className={cx(
                    'relative flex h-full flex-col rounded-[28px] border-2 border-ink p-7 sm:p-8',
                    theme.card,
                  )}
                >
                  {plan.featured && (
                    <span className="shadow-hard-sm absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-lime px-3.5 py-1.5 text-[0.62rem] font-bold uppercase leading-none tracking-[0.16em] text-ink">
                      Most popular
                    </span>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <h3 className="font-display text-[1.6rem] font-bold leading-none tracking-[-0.035em]">
                      {plan.name}
                    </h3>
                    <span
                      className={cx(
                        'whitespace-nowrap rounded-full border px-3 py-1.5 text-[0.68rem] font-semibold leading-none',
                        theme.pill,
                      )}
                    >
                      {plan.bestFor}
                    </span>
                  </div>

                  <p className={cx('mt-3 min-h-[3rem] text-[0.95rem] leading-relaxed', theme.tagline)}>
                    {plan.tagline}
                  </p>

                  <div className="mt-5 flex items-end gap-2">
                    <span className="font-display text-[3.35rem] font-extrabold leading-[0.82] tracking-[-0.055em] sm:text-[3.7rem]">
                      {plan.price}
                    </span>
                    <span className={cx('whitespace-nowrap pb-1 text-sm font-medium', theme.note)}>
                      {plan.priceNote}
                    </span>
                  </div>

                  <div className={cx('my-7 border-t', theme.divider)} />

                  <p className={cx('text-[0.65rem] font-bold uppercase tracking-[0.2em]', theme.label)}>
                    What&apos;s included
                  </p>

                  <ul className="mt-4 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={cx('flex items-start gap-2.5 text-[0.925rem] leading-snug', theme.feature)}
                      >
                        <span
                          className={cx(
                            'mt-px grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full',
                            theme.check,
                          )}
                        >
                          <Check className="h-2.5 w-2.5" strokeWidth={3.2} aria-hidden="true" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.name)}
                      className={cx('btn w-full', theme.cta)}
                    >
                      {plan.cta}
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                    </button>
                    <p className={cx('mt-3 text-center text-xs', theme.footnote)}>
                      Rolling monthly · cancel anytime
                    </p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-ink" strokeWidth={2} aria-hidden="true" />
              Every plan starts with a free channel audit
            </span>
            {includedNotes.slice(1).map((note) => (
              <span key={note} className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                {note}
              </span>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-ink-soft/75">
            Prices in USD. Rolling monthly plans — cancel anytime with 30 days&apos; notice.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
