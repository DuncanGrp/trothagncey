import { useState } from 'react'
import { ArrowUpRight, Mail, Plus } from 'lucide-react'
import { contactEmail, faqs } from '../../data/content'
import { cx } from '../../lib/utils'
import { Reveal, SectionLabel, Sparkle } from '../ui'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative overflow-hidden bg-paper-deep py-20 sm:py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute -bottom-10 right-0 h-64 w-64 opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]"
      />
      <Sparkle
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute right-[8%] top-12 hidden h-12 w-12 text-coral lg:block"
      />

      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionLabel>07 — Good questions</SectionLabel>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="display mt-5 text-[clamp(2.6rem,4.6vw,4.1rem)] text-ink">
                  You&apos;ve got questions.{' '}
                  <span className="serif-accent block">Good.</span>
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-6 max-w-sm text-[1.04rem] leading-relaxed text-ink-soft">
                  Applying should feel easy, not like a sales trap. Here&apos;s everything
                  creators usually ask us before they hit send.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <div className="shadow-hard-sm mt-8 rounded-2xl border-2 border-ink bg-cream p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/10 bg-lime text-ink">
                      <Mail className="h-[18px] w-[18px]" strokeWidth={2.1} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-base font-bold leading-tight tracking-[-0.02em] text-ink">
                        Prefer email?
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-ink-soft">
                        A real human replies within one business day.
                      </p>
                    </div>
                  </div>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-ink/15 bg-paper/70 px-4 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-paper"
                  >
                    {contactEmail}
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.4} aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Accordion */}
          <div className="lg:col-span-8">
            <Reveal delay={100}>
              <div className="border-t border-ink/15">
                {faqs.map((faq, index) => {
                  const open = openIndex === index
                  return (
                    <div key={faq.question} className="border-b border-ink/15">
                      <h3>
                        <button
                          type="button"
                          id={`faq-button-${index}`}
                          aria-expanded={open}
                          aria-controls={`faq-panel-${index}`}
                          onClick={() => setOpenIndex(open ? null : index)}
                          className="group flex w-full items-center justify-between gap-5 py-6 text-left sm:py-7"
                        >
                          <span className="font-display text-[1.2rem] font-bold leading-snug tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-coral-deep sm:text-[1.45rem]">
                            {faq.question}
                          </span>
                          <span
                            className={cx(
                              'grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink transition-all duration-300',
                              open
                                ? 'rotate-45 bg-ink text-lime'
                                : 'bg-transparent text-ink group-hover:bg-ink group-hover:text-lime',
                            )}
                          >
                            <Plus className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
                          </span>
                        </button>
                      </h3>

                      <div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-button-${index}`}
                        inert={!open}
                        className={cx(
                          'grid transition-[grid-template-rows] duration-300 ease-out',
                          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-[42rem] pb-7 pr-2 text-[15px] leading-relaxed text-ink-soft sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 text-sm text-ink-soft">
                Ready when you are.{' '}
                <a
                  href="#apply"
                  className="link-underline font-semibold text-ink"
                  data-active="true"
                >
                  Start your free application
                </a>{' '}
                — it takes about two minutes.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
