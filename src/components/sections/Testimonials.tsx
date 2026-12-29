import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, TrendingUp } from 'lucide-react'
import { testimonials } from '../../data/content'
import { prefersReducedMotion } from '../../lib/utils'
import { Reveal, SectionLabel, Sparkle, Stars } from '../ui'

const AUTOPLAY_MS = 7000

export function Testimonials() {
  const [index, setIndex] = useState(0)
  // Starts paused when the visitor prefers reduced motion; they can opt back in.
  const [autoPlayOff, setAutoPlayOff] = useState(() => prefersReducedMotion())
  const [interactionPaused, setInteractionPaused] = useState(false)
  const isPaused = autoPlayOff || interactionPaused
  const count = testimonials.length
  const current = testimonials[index]

  const go = useCallback(
    (direction: number) => {
      setIndex((prev) => (prev + direction + count) % count)
    },
    [count],
  )

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [isPaused, count, index])

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-y-2 border-ink bg-coral py-20 text-ink sm:py-24 lg:py-28"
    >
      <Sparkle
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute -right-14 top-10 h-64 w-64 text-ink/[0.06] sm:h-80 sm:w-80"
      />
      <Sparkle
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 left-[-30px] h-56 w-56 text-cream/[0.14]"
      />

      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel sparkleClassName="h-3 w-3 shrink-0 text-ink">
                05 — Creator love
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="testimonials-heading"
                className="display mt-5 text-[clamp(2.6rem,5vw,4.4rem)] text-ink"
              >
                Don&apos;t take our <span className="serif-accent">word</span> for it.
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-ink/80">
                Hear it from creators who were small enough to be overlooked — and stubborn
                enough not to stay that way.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-7 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border-2 border-ink bg-cream px-4 py-2.5 sm:rounded-full">
                <Stars className="text-coral-deep" />
                <span className="text-sm font-bold text-ink">4.9/5</span>
                <span className="text-sm text-ink-soft">from 80+ creator reviews</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:col-span-7">
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Creator testimonials"
              onMouseEnter={() => setInteractionPaused(true)}
              onMouseLeave={() => setInteractionPaused(false)}
              onFocusCapture={() => setInteractionPaused(true)}
              onBlurCapture={() => setInteractionPaused(false)}
            >
              <div className="relative flex min-h-[470px] flex-col rounded-[28px] border-2 border-ink bg-cream p-6 shadow-[10px_10px_0_0_var(--color-ink)] sm:min-h-[460px] sm:p-10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-7 top-3 select-none font-serif text-[7rem] leading-none text-coral/25 sm:text-[8.5rem]"
                >
                  &rdquo;
                </span>

                <div key={index} className="animate-quote-in relative pr-6 sm:pr-14">
                  <Stars className="text-coral-deep" />
                  <blockquote className="mt-5 font-display text-[1.45rem] font-semibold leading-[1.27] tracking-[-0.03em] text-ink sm:text-[1.9rem]">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-auto pt-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
                    <div key={`person-${index}`} className="animate-quote-in flex items-center gap-3.5">
                      <img
                        src={current.avatar}
                        alt=""
                        loading="lazy"
                        className="h-14 w-14 shrink-0 rounded-full border-2 border-ink object-cover"
                        style={{ objectPosition: current.avatarPosition }}
                      />
                      <div>
                        <p className="font-display text-lg font-bold leading-tight tracking-[-0.02em] text-ink">
                          {current.name}
                        </p>
                        <p className="mt-0.5 text-sm text-ink-soft">{current.handle}</p>
                      </div>
                      <span className="ml-2 hidden rounded-full border border-ink/15 bg-paper px-3 py-1.5 text-xs font-semibold leading-none text-ink lg:inline-block">
                        {current.niche}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous testimonial"
                        onClick={() => go(-1)}
                        className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink text-ink transition-colors duration-200 hover:bg-ink hover:text-lime focus-visible:outline-ink"
                      >
                        <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={2.3} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next testimonial"
                        onClick={() => go(1)}
                        className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink text-ink transition-colors duration-200 hover:bg-ink hover:text-lime focus-visible:outline-ink"
                      >
                        <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.3} />
                      </button>
                      <button
                        type="button"
                        aria-label={autoPlayOff ? 'Resume automatic rotation' : 'Pause automatic rotation'}
                        aria-pressed={autoPlayOff}
                        onClick={() => setAutoPlayOff((prev) => !prev)}
                        className="ml-1 grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-transparent text-ink transition-colors duration-200 hover:bg-ink hover:text-lime focus-visible:outline-ink"
                      >
                        {autoPlayOff ? (
                          <Play className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                        ) : (
                          <Pause className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-lime px-3.5 py-1.5 text-xs font-bold leading-none text-ink">
                      <TrendingUp className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                      {current.result}
                    </span>

                    <div className="flex items-center" role="group" aria-label="Choose testimonial">
                      {testimonials.map((item, dotIndex) => (
                        <button
                          key={item.handle}
                          type="button"
                          aria-current={dotIndex === index ? 'true' : undefined}
                          aria-label={`Show testimonial from ${item.name}`}
                          onClick={() => setIndex(dotIndex)}
                          className="group grid h-8 place-items-center px-2 focus-visible:outline-ink"
                        >
                          <span
                            className={
                              dotIndex === index
                                ? 'block h-2.5 w-7 rounded-full bg-ink transition-all duration-300'
                                : 'block h-2.5 w-2.5 rounded-full bg-ink/20 transition-all duration-300 group-hover:bg-ink/45'
                            }
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <p className="sr-only" aria-live={isPaused ? 'polite' : 'off'}>
                Testimonial {index + 1} of {count}: {current.quote} — {current.name},{' '}
                {current.handle}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
