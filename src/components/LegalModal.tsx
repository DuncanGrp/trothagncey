import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { contactEmail } from '../data/content'

export type LegalKind = 'privacy' | 'terms'

const privacySections = [
  {
    heading: 'What we collect',
    body: 'When you apply or email us, we collect the details you choose to share: your name, email address, TikTok handle or profile link, follower range, niche, goals, plan interest and any optional notes. We may also collect basic, aggregated usage data (such as pages viewed) if analytics are enabled on this site.',
  },
  {
    heading: 'How we use it',
    body: 'We use your information to review your application, reply to your questions, recommend a plan and deliver our services if we work together. We do not sell your personal information, and we do not send marketing emails you did not ask for.',
  },
  {
    heading: 'Where it is stored',
    body: 'Applications are handled by the form or email provider we use to run this website and our inbox. We keep application details only as long as needed to evaluate and respond to your request, or as required by law.',
  },
  {
    heading: 'Cookies and tracking',
    body: 'This site does not set advertising cookies by default. If we add privacy-friendly analytics or embedded media in the future, this policy will be updated to describe what is used and why.',
  },
  {
    heading: 'Your choices',
    body: `You can ask us to access, correct or delete the personal information you have shared with us at any time. Email ${contactEmail} and we will action your request within a reasonable timeframe.`,
  },
]

const termsSections = [
  {
    heading: 'Using this website',
    body: 'This website is provided for general information about TROTH Agency and our services. Submitting an application does not create a client relationship, guarantee a place on our roster, or lock either side into an agreement.',
  },
  {
    heading: 'Plans and payments',
    body: 'Plans are rolling month-to-month unless stated otherwise in your individual service agreement. Prices are shown in US dollars and may change with reasonable notice. Either side can cancel with 30 days’ written notice. Specific deliverables, timelines and payment terms are confirmed in your agreement before any work begins.',
  },
  {
    heading: 'Results and examples',
    body: 'Growth depends on many factors, including your niche, consistency, content quality and platform changes. Follower counts, view counts, brand deals and quotes shown on this site are illustrative examples and are not a promise of specific results. We do not guarantee virality, follower totals, income or brand partnerships.',
  },
  {
    heading: 'Your content and our work',
    body: 'You keep ownership of the content you create. Where we edit, post or manage content on your behalf, you give us permission to do so for the purpose of delivering the services. Our strategies, templates, playbooks and the design of this website remain the property of TROTH Agency.',
  },
  {
    heading: 'Brand partnerships',
    body: 'Under our current plans, creators keep 100% of brand deal income. We may help you prepare pitches, negotiate terms or review agreements, but any partnership you enter into is between you and the brand. We are not responsible for a brand’s products, payment or conduct.',
  },
  {
    heading: 'Contact',
    body: `Questions about these terms? Email ${contactEmail} and we will get back to you within one business day.`,
  },
]

const content: Record<
  LegalKind,
  { title: string; intro: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    intro:
      'Your trust matters to us. This policy explains what we collect through this website, how we use it and the choices you have.',
    sections: privacySections,
  },
  terms: {
    title: 'Terms of Service',
    intro:
      'The short version: we’re here to help you grow, and we want working together to feel straightforward and fair. Here are the details.',
    sections: termsSections,
  },
}

export function LegalModal({
  kind,
  onClose,
}: {
  kind: LegalKind | null
  onClose: () => void
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!kind) return

    previousFocus.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      previousFocus.current?.focus()
    }
  }, [kind, onClose])

  if (!kind) return null
  const data = content[kind]

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/65 p-4 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-title"
        className="animate-menu-in shadow-hard-lg relative max-h-[86dvh] w-full max-w-2xl overflow-y-auto rounded-[28px] border-2 border-ink bg-paper p-6 text-ink sm:p-10"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-paper text-ink transition-colors duration-200 hover:bg-ink hover:text-lime sm:right-6 sm:top-6"
        >
          <X className="h-[18px] w-[18px]" strokeWidth={2.4} aria-hidden="true" />
        </button>

        <div className="pr-10">
          <p className="eyebrow text-ink-soft">
            <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
            TROTH Agency
          </p>
          <h2
            id="legal-title"
            className="display mt-3 text-[2rem] text-ink sm:text-[2.6rem]"
          >
            {data.title}
          </h2>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">
            Last updated: December 2026
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">{data.intro}</p>
        </div>

        <div className="mt-7 space-y-6">
          {data.sections.map((section, index) => (
            <section key={section.heading}>
              <h3 className="font-display text-[1.1rem] font-bold tracking-[-0.02em] text-ink">
                {index + 1}. {section.heading}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-soft">
            Questions?{' '}
            <a
              href={`mailto:${contactEmail}`}
              className="font-semibold text-ink underline underline-offset-2"
            >
              {contactEmail}
            </a>
          </p>
          <button type="button" onClick={onClose} className="btn btn-primary btn-sm">
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}
