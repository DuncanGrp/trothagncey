import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import { cx } from '../lib/utils'
import { Logo, Sparkle } from './ui'

const sectionIds = ['services', 'process', 'results', 'pricing', 'faq'] as const

const announcements = [
  'Applications open — January creator cohort',
  '6 spots left',
  'Free channel audit with every application',
  'Small creators welcome',
]

export function Header({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    let ticking = false

    const update = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setScrolled(window.scrollY > 12)
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const go = (id: string) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <>
      {/* Announcement ticker */}
      <div className="relative overflow-hidden bg-ink text-lime">
        <p className="sr-only">
          Applications are open for our January creator cohort. Six spots left. Every
          application includes a free channel audit.
        </p>
        <div className="marquee-paused flex h-9 items-center overflow-hidden" aria-hidden="true">
          <div
            className="marquee-track"
            style={{ '--marquee-duration': '38s' } as CSSProperties}
          >
            {[0, 1].map((half) => (
              <div key={half} className="flex shrink-0 items-center">
                {[...announcements, ...announcements].map((item, index) => (
                  <span
                    key={`${half}-${index}`}
                    className="flex shrink-0 items-center gap-5 px-5 text-[0.65rem] font-semibold uppercase tracking-[0.2em]"
                  >
                    {item}
                    <Sparkle className="h-2.5 w-2.5 text-coral" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <header
        className={cx(
          'sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300',
          scrolled
            ? 'border-b border-ink/10 bg-paper/90 shadow-[0_18px_40px_-32px_rgba(17,17,16,0.55)] backdrop-blur-xl'
            : 'border-b border-transparent bg-paper/80 backdrop-blur-sm',
        )}
      >
        <div className="container-x flex h-[70px] items-center justify-between gap-3">
          <Logo onNavigate={onNavigate} />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((link) => {
              const id = link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate(id)
                  }}
                  data-active={active === id}
                  aria-current={active === id ? 'location' : undefined}
                  className="link-underline text-[0.925rem] font-medium text-ink/75 transition-colors duration-200 hover:text-ink data-[active=true]:text-ink"
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#apply"
              onClick={(event) => {
                event.preventDefault()
                go('apply')
              }}
              className="btn btn-primary btn-sm"
            >
              Apply now
              <span className="btn-arrow bg-lime text-ink">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.6} />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-ink/20 text-ink transition-colors duration-200 hover:border-ink hover:bg-cream lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={2.2} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2.2} />
              )}
            </button>
          </div>
        </div>

        {/* Reading progress */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2.5px] rounded-r-full bg-coral transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%`, opacity: scrolled ? 1 : 0 }}
        />

        {menuOpen && (
          <div
            id="mobile-menu"
            className="animate-menu-in max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-ink/10 bg-paper/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col pb-7 pt-2">
              {navLinks.map((link, index) => {
                const id = link.href.slice(1)
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault()
                      go(id)
                    }}
                    className="group flex items-center justify-between border-b border-ink/10 py-4"
                  >
                    <span className="font-display text-[1.7rem] font-bold tracking-[-0.035em] text-ink transition-transform duration-200 group-hover:translate-x-1">
                      {link.label}
                    </span>
                    <span className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-ink-soft">
                      0{index + 1}
                    </span>
                  </a>
                )
              })}

              <a
                href="#apply"
                onClick={(event) => {
                  event.preventDefault()
                  go('apply')
                }}
                className="btn btn-lime mt-6 w-full"
              >
                Apply for creator management
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
              </a>
              <p className="mt-4 text-center text-sm text-ink-soft">
                Free channel audit with every application.
              </p>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
