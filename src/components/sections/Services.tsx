import {
  ArrowUpRight,
  CalendarCheck,
  Compass,
  Handshake,
  Radar,
  Scissors,
  type LucideIcon,
} from 'lucide-react'
import { niches, services, type Service, type ServiceIcon } from '../../data/content'
import { cx } from '../../lib/utils'
import { Reveal, SectionLabel } from '../ui'

const icons: Record<ServiceIcon, LucideIcon> = {
  compass: Compass,
  scissors: Scissors,
  calendar: CalendarCheck,
  radar: Radar,
  handshake: Handshake,
}

const themes: Record<
  Service['theme'],
  { card: string; icon: string; tag: string; desc: string; meta: string; ghost: string }
> = {
  lime: {
    card: 'border-2 border-ink bg-lime text-ink shadow-hard lift',
    icon: 'bg-ink text-lime',
    tag: 'border-ink/20 bg-cream/40 text-ink/80',
    desc: 'text-ink/80',
    meta: 'text-ink/45',
    ghost: 'text-ink/[0.07]',
  },
  ink: {
    card: 'border-2 border-ink bg-ink text-cream shadow-hard-coral lift',
    icon: 'bg-lime text-ink',
    tag: 'border-cream/15 bg-cream/[0.07] text-cream/85',
    desc: 'text-cream/70',
    meta: 'text-cream/40',
    ghost: 'text-cream/[0.055]',
  },
  cream: {
    card: 'border-2 border-ink bg-cream text-ink shadow-hard lift',
    icon: 'bg-coral text-ink',
    tag: 'border-ink/15 bg-paper/70 text-ink/75',
    desc: 'text-ink-soft',
    meta: 'text-ink/40',
    ghost: 'text-ink/[0.055]',
  },
  coral: {
    card: 'border-2 border-ink bg-coral text-ink shadow-hard lift',
    icon: 'bg-ink text-lime',
    tag: 'border-ink/20 bg-cream/30 text-ink/85',
    desc: 'text-ink/80',
    meta: 'text-ink/50',
    ghost: 'text-ink/[0.09]',
  },
}

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute -right-10 top-10 h-56 w-56 opacity-50 [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]"
      />
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel>02 — What we do</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display mt-5 text-[clamp(2.4rem,4.9vw,4.25rem)] text-ink">
                Everything you need to stop <span className="serif-accent">guessing.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={150} className="lg:col-span-5">
            <p className="text-[1.05rem] leading-relaxed text-ink-soft">
              One team behind your next post, your next thousand followers and your next paid
              partnership. Pick a plan and we plug in — or start with a free audit and
              we&apos;ll point you in the right direction.
            </p>
            <a
              href="#apply"
              className="link-underline mt-4 inline-flex items-center gap-1.5 text-[0.925rem] font-semibold text-ink"
            >
              Not sure where to start? Get a free channel audit
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          {services.map((service, index) => {
            const Icon = icons[service.icon]
            const theme = themes[service.theme]
            return (
              <Reveal
                key={service.id}
                delay={(index % 3) * 90}
                className={cx('h-full', service.span)}
              >
                <article
                  className={cx(
                    'relative flex h-full flex-col overflow-hidden rounded-[28px] p-6 sm:p-8',
                    theme.card,
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cx(
                      'pointer-events-none absolute -bottom-8 -right-3 select-none font-display text-[8.5rem] font-extrabold leading-none tracking-[-0.06em] sm:text-[10rem]',
                      theme.ghost,
                    )}
                  >
                    {service.index}
                  </span>

                  <div className="relative flex items-start justify-between gap-4">
                    <span
                      className={cx(
                        'grid h-12 w-12 place-items-center rounded-2xl',
                        theme.icon,
                      )}
                    >
                      <Icon className="h-[22px] w-[22px]" strokeWidth={2.1} aria-hidden="true" />
                    </span>
                    <span
                      className={cx(
                        'pt-1 text-[0.65rem] font-bold uppercase tracking-[0.2em]',
                        theme.meta,
                      )}
                    >
                      {service.index} / 05
                    </span>
                  </div>

                  <h3 className="relative mt-6 max-w-[27rem] font-display text-[1.65rem] font-bold leading-[1.1] tracking-[-0.035em] sm:text-[1.95rem]">
                    {service.titleLead}
                    <span className="serif-accent">{service.titleAccent}</span>
                  </h3>

                  <p
                    className={cx(
                      'relative mt-3.5 max-w-[32rem] text-[15px] leading-relaxed sm:text-base',
                      theme.desc,
                    )}
                  >
                    {service.description}
                  </p>

                  <div className="relative mt-7 flex flex-wrap gap-2 sm:mt-auto sm:pt-8">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className={cx(
                          'rounded-full border px-3 py-1.5 text-xs font-medium leading-none',
                          theme.tag,
                        )}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        {/* Niches */}
        <Reveal className="mt-10 flex flex-col gap-4 border-t border-ink/15 pt-7 lg:flex-row lg:items-center lg:gap-6">
          <p className="shrink-0 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ink-soft">
            You&apos;ll fit right in if you&apos;re into
          </p>
          <ul className="flex flex-wrap gap-2">
            {niches.map((niche) => (
              <li
                key={niche}
                className="rounded-full border border-ink/15 bg-cream/65 px-3.5 py-1.5 text-[0.8rem] font-medium leading-none text-ink/80"
              >
                {niche}
              </li>
            ))}
            <li className="rounded-full border border-ink/15 bg-coral px-3.5 py-1.5 text-[0.8rem] font-semibold leading-none text-ink">
              …or something totally new
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
