import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { contactEmail } from '../data/content'
import { InstagramIcon, TikTokIcon, YouTubeIcon } from './BrandIcons'
import { Logo } from './ui'

const exploreLinks = [
  { label: 'Why TROTH', id: 'why' },
  { label: 'Services', id: 'services' },
  { label: 'How it works', id: 'process' },
  { label: 'Creator snapshots', id: 'results' },
  { label: 'Plans', id: 'pricing' },
  { label: 'FAQ', id: 'faq' },
]

const serviceLinks = [
  'Content strategy',
  'Short-form editing',
  'Account management',
  'Trend reporting',
  'Brand partnerships',
]

const socials = [
  { label: 'TikTok', href: 'https://www.tiktok.com/', icon: TikTokIcon, external: true },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: InstagramIcon, external: true },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: YouTubeIcon, external: true },
  { label: 'Email', href: `mailto:${contactEmail}`, icon: Mail, external: false },
]

export function Footer({
  onNavigate,
  onOpenLegal,
}: {
  onNavigate: (id: string) => void
  onOpenLegal: (kind: 'privacy' | 'terms') => void
}) {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="container-x relative pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Logo tone="light" onNavigate={onNavigate} />
            <p className="mt-6 max-w-sm text-[1.04rem] leading-relaxed text-cream/65">
              The TikTok growth partner for creators who were told to wait their turn. Small
              channel, big momentum — that&apos;s the whole point.
            </p>

            <div className="mt-7 flex items-center gap-2.5">
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    {...(social.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition-colors duration-200 hover:border-lime hover:bg-lime hover:text-ink focus-visible:outline-lime"
                  >
                    <Icon className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden="true" />
                  </a>
                )
              })}
            </div>

            <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-cream/15 bg-cream/[0.04] px-4 py-2 text-xs font-medium text-cream/70">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              Reviewing applications for the January cohort
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <p className="eyebrow text-cream/40">Explore</p>
                <ul className="mt-5 space-y-3">
                  {exploreLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={(event) => {
                          event.preventDefault()
                          onNavigate(link.id)
                        }}
                        className="link-underline inline-block -my-1.5 py-1.5 text-[0.95rem] text-cream/70 transition-colors duration-200 hover:text-lime focus-visible:outline-lime"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="eyebrow text-cream/40">Services</p>
                <ul className="mt-5 space-y-3 text-[0.95rem] text-cream/65">
                  {serviceLinks.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="eyebrow text-cream/40">Get in touch</p>
                <ul className="mt-5 space-y-3 text-[0.95rem]">
                  <li>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="link-underline -my-1.5 inline-block py-1.5 text-cream/80 transition-colors duration-200 hover:text-lime focus-visible:outline-lime"
                    >
                      {contactEmail}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#apply"
                      onClick={(event) => {
                        event.preventDefault()
                        onNavigate('apply')
                      }}
                      className="link-underline -my-1.5 inline-flex items-center gap-1.5 py-1.5 text-cream/80 transition-colors duration-200 hover:text-lime focus-visible:outline-lime"
                    >
                      Apply for creator management
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                    </a>
                  </li>
                  <li className="text-cream/50">Mon–Fri · 9am–6pm GMT</li>
                  <li className="text-cream/50">Replies within 1 business day</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="mt-14 select-none overflow-hidden sm:mt-20" aria-hidden="true">
          <p className="display whitespace-nowrap text-center text-[clamp(5.8rem,21.5vw,19rem)] leading-[0.7] tracking-[-0.065em] text-cream/[0.08]">
            TROTH<span className="text-lime/25">.</span>
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-cream/10 py-6 text-xs text-cream/45 sm:flex-row sm:gap-6">
          <p>© {new Date().getFullYear()} TROTH Agency. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="-my-1.5 py-1.5 transition-colors duration-200 hover:text-cream focus-visible:outline-lime"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="-my-1.5 py-1.5 transition-colors duration-200 hover:text-cream focus-visible:outline-lime"
            >
              Terms of Service
            </button>
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('top')
              }}
              className="-my-1.5 inline-flex items-center gap-1.5 py-1.5 font-semibold text-cream/70 transition-colors duration-200 hover:text-lime focus-visible:outline-lime"
            >
              Back to top
              <span className="grid h-6 w-6 place-items-center rounded-full border border-cream/20">
                <ArrowUp className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        <p className="pb-8 text-center font-serif text-base italic text-cream/35 sm:text-left">
          Made for the creators who were told to wait their turn.
        </p>
      </div>
    </footer>
  )
}
