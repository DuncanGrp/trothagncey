import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  LoaderCircle,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react'
import {
  contactEmail,
  followerOptions,
  goalOptions,
  nicheOptions,
  planOptions,
} from '../data/content'
import { cx } from '../lib/utils'
import { Reveal, SectionLabel, Sparkle } from './ui'

export type PlanRequest = { plan: string; id: number }

type FormState = {
  name: string
  email: string
  handle: string
  followers: string
  niche: string
  goal: string
  plan: string
  notes: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

type ResultState =
  | { type: 'draft'; firstName: string; mailto: string; text: string }
  | { type: 'received'; firstName: string; email: string }

const initialForm: FormState = {
  name: '',
  email: '',
  handle: '',
  followers: '',
  niche: '',
  goal: '',
  plan: 'Not sure yet',
  notes: '',
}

const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim()

const promises = [
  'A free channel audit within 3 business days',
  'One dedicated strategist from day one',
  "Honest feedback — even if we're not the right fit",
]

async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Clipboard API can be blocked — fall back to execCommand below.
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

function SelectField({
  id,
  label,
  value,
  options,
  placeholder,
  error,
  onChange,
}: {
  id: string
  label: string
  value: string
  options: string[]
  placeholder?: string
  error?: string
  onChange: (value: string) => void
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        <span aria-hidden="true" className="text-coral-deep">
          *
        </span>
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cx('field', !value && 'is-placeholder')}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/50"
        />
      </div>
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function EmailContact() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const ok = await copyText(contactEmail)
    if (!ok) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <div className="mt-9 flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${contactEmail}`}
        className="inline-flex items-center gap-2.5 rounded-full border border-cream/20 bg-cream/[0.06] py-2 pl-2.5 pr-4 text-sm font-semibold text-cream transition-colors duration-200 hover:border-lime hover:text-lime focus-visible:outline-lime"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-ink">
          <Mail className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
        </span>
        {contactEmail}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 px-3.5 py-2.5 text-xs font-semibold text-cream/75 transition-colors duration-200 hover:border-cream/50 hover:text-cream focus-visible:outline-lime"
      >
        <span aria-live="polite" className="inline-flex items-center gap-1.5">
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-lime" strokeWidth={2.6} aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
              Copy
            </>
          )}
        </span>
      </button>
    </div>
  )
}

export function Apply({ planRequest }: { planRequest: PlanRequest | null }) {
  const [step, setStep] = useState<1 | 2>(1)
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [result, setResult] = useState<ResultState | null>(null)
  const [copied, setCopied] = useState(false)
  const successRef = useRef<HTMLDivElement>(null)

  // Selecting a plan from the pricing table prefills the form.
  useEffect(() => {
    if (!planRequest) return
    setForm((prev) => ({ ...prev, plan: planRequest.plan }))
    setResult(null)
    setSubmitError('')
  }, [planRequest])

  useEffect(() => {
    if (result) successRef.current?.focus()
  }, [result])

  const update =
    (field: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target
      setForm((prev) => ({ ...prev, [field]: value }))
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }))
      }
    }

  const updateSelect = (field: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const focusField = (id: string) => {
    window.setTimeout(() => document.getElementById(id)?.focus(), 80)
  }

  const validateStepOne = () => {
    const next: FormErrors = {}
    if (form.name.trim().length < 2) next.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Enter a valid email so we can reply.'
    }
    if (form.handle.trim().length < 2) {
      next.handle = 'Add your TikTok @handle or profile link.'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) {
      focusField(`apply-${Object.keys(next)[0]}`)
      return false
    }
    return true
  }

  const validateStepTwo = () => {
    const next: FormErrors = {}
    if (!form.followers) next.followers = 'Pick your current follower range.'
    if (!form.niche) next.niche = 'Pick the niche that fits you best.'
    if (!form.goal) next.goal = 'Choose your #1 goal right now.'
    if (!planOptions.includes(form.plan)) next.plan = 'Pick a plan or "Not sure yet".'
    setErrors(next)
    if (Object.keys(next).length > 0) {
      focusField(`apply-${Object.keys(next)[0]}`)
      return false
    }
    return true
  }

  const buildSummary = () =>
    [
      'TROTH Agency — Creator application',
      '',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `TikTok: ${form.handle.trim()}`,
      `Followers: ${form.followers}`,
      `Niche: ${form.niche}`,
      `Main goal: ${form.goal}`,
      `Plan interest: ${form.plan}`,
      `Anything else: ${form.notes.trim() || '—'}`,
    ].join('\n')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitError('')

    if (step === 1) {
      if (validateStepOne()) {
        setStep(2)
        focusField('apply-followers')
      }
      return
    }

    if (!validateStepTwo()) return

    const summary = buildSummary()
    const firstName = form.name.trim().split(/\s+/)[0] || 'creator'
    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(
      `Creator application — ${form.name.trim()}`,
    )}&body=${encodeURIComponent(summary)}`

    if (formEndpoint) {
      setSubmitting(true)
      try {
        const response = await fetch(formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...form,
            summary,
            source: 'troth.agency',
            submittedAt: new Date().toISOString(),
          }),
        })
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
        setResult({ type: 'received', firstName, email: form.email.trim() })
      } catch {
        setSubmitError(
          `Something went wrong sending your application. Please try again, or email us at ${contactEmail}.`,
        )
      } finally {
        setSubmitting(false)
      }
      return
    }

    // No form endpoint configured: keep a local backup and prepare an email draft.
    try {
      const raw = window.localStorage.getItem('troth_applications')
      const stored = raw ? (JSON.parse(raw) as unknown[]) : []
      const entry = { ...form, summary, submittedAt: new Date().toISOString() }
      window.localStorage.setItem(
        'troth_applications',
        JSON.stringify(Array.isArray(stored) ? [...stored, entry] : [entry]),
      )
    } catch {
      // Storage can be unavailable in private mode — the email draft still works.
    }

    setResult({ type: 'draft', firstName, mailto, text: summary })
  }

  const handleCopyDraft = async () => {
    if (!result || result.type !== 'draft') return
    const ok = await copyText(result.text)
    if (!ok) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  const resetForm = () => {
    setForm(initialForm)
    setErrors({})
    setSubmitError('')
    setStep(1)
    setResult(null)
    setCopied(false)
    focusField('apply-name')
  }

  const goBack = () => {
    setSubmitError('')
    setErrors({})
    setStep(1)
    focusField('apply-name')
  }

  return (
    <section
      id="apply"
      className="relative overflow-hidden border-t-2 border-ink bg-ink py-20 text-cream sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[440px] w-[440px] rounded-full bg-lime/[0.14] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="bg-dots-light pointer-events-none absolute right-6 top-10 h-52 w-52 opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]"
      />
      <Sparkle
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-[-40px] h-[300px] w-[300px] text-cream/[0.035]"
      />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Intro */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel tone="light">08 — Let&apos;s talk</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display mt-5 text-[clamp(2.6rem,4.8vw,4.3rem)] text-cream">
                Your next chapter starts with a{' '}
                <span className="serif-accent text-lime">hello.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-cream/70">
                Tell us a little about your channel and where you want to take it. Every
                application gets a real human review — not a bot, not a template.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <ul className="mt-8 space-y-3.5">
                {promises.map((promise) => (
                  <li key={promise} className="flex items-start gap-3 text-[15px] text-cream/80">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime text-ink">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {promise}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={260}>
              <p className="mt-9 text-sm font-medium text-cream/55">Prefer email? We get it.</p>
              <EmailContact />
            </Reveal>
          </div>

          {/* Form card */}
          <div className="lg:col-span-7">
            <Reveal delay={140}>
              <div className="rounded-[28px] border-2 border-ink bg-paper p-6 text-ink shadow-[10px_10px_0_0_var(--color-lime)] sm:p-9">
                {result ? (
                  <div ref={successRef} tabIndex={-1} className="outline-none">
                    <span className="animate-pop-in grid h-16 w-16 place-items-center rounded-full border-2 border-ink bg-lime text-ink shadow-hard-sm">
                      <Check className="h-7 w-7" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <p className="eyebrow mt-6 text-ink-soft">
                      <Sparkle className="h-3 w-3 text-coral" />
                      {result.type === 'draft' ? 'Application ready' : 'Application received'}
                    </p>
                    <h3 className="mt-3 font-display text-[2rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-ink sm:text-[2.5rem]">
                      {result.type === 'draft' ? (
                        <>
                          One tap left,{' '}
                          <span className="serif-accent">{result.firstName}.</span>
                        </>
                      ) : (
                        <>
                          You&apos;re in the pile,{' '}
                          <span className="serif-accent">{result.firstName}.</span>
                        </>
                      )}
                    </h3>

                    {result.type === 'draft' ? (
                      <>
                        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft sm:text-base">
                          Your application is packed and ready. Open it in your email app and
                          hit send — it goes straight to our creator team at{' '}
                          <span className="font-semibold text-ink">{contactEmail}</span>.
                        </p>
                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                          <a href={result.mailto} className="btn btn-lime w-full sm:w-auto">
                            Open email draft
                            <span className="btn-arrow bg-ink text-lime">
                              <Mail className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                            </span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyDraft}
                            className="btn btn-outline w-full sm:w-auto"
                          >
                            {copied ? (
                              <>
                                <Check className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                                Copy application
                              </>
                            )}
                          </button>
                        </div>
                        <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                          No email app popping up? Copy your application and send it to{' '}
                          <a
                            href={`mailto:${contactEmail}`}
                            className="font-semibold text-ink underline underline-offset-2"
                          >
                            {contactEmail}
                          </a>
                          .
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft sm:text-base">
                          We&apos;ve got your application. A TROTH strategist will review your
                          channel and reply to{' '}
                          <span className="font-semibold text-ink">{result.email}</span> within
                          3 business days.
                        </p>
                        <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-soft sm:text-base">
                          Keep posting in the meantime — we&apos;ll be watching.
                        </p>
                      </>
                    )}

                    <dl className="mt-7 grid gap-x-6 gap-y-3 rounded-2xl border border-ink/10 bg-cream/70 p-5 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-soft">
                          TikTok
                        </dt>
                        <dd className="mt-0.5 break-words font-semibold text-ink">
                          {form.handle.trim()}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-soft">
                          Followers
                        </dt>
                        <dd className="mt-0.5 font-semibold text-ink">{form.followers}</dd>
                      </div>
                      <div>
                        <dt className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-soft">
                          Niche
                        </dt>
                        <dd className="mt-0.5 font-semibold text-ink">{form.niche}</dd>
                      </div>
                      <div>
                        <dt className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-soft">
                          Plan interest
                        </dt>
                        <dd className="mt-0.5 font-semibold text-ink">{form.plan}</dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-6 text-sm font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      Submit another application
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-lime">
                          <Sparkles className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                        </span>
                        <p className="font-display text-lg font-bold tracking-[-0.02em] text-ink">
                          Creator application
                        </p>
                      </div>
                      <span className="rounded-full border border-ink/15 bg-cream px-3 py-1.5 text-[0.62rem] font-bold uppercase leading-none tracking-[0.14em] text-ink-soft">
                        Takes ~2 min
                      </span>
                    </div>

                    {/* Progress */}
                    <div className="mt-6">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className={step === 1 ? 'text-ink' : 'text-ink-soft'}>
                          1. About you
                        </span>
                        <span className={step === 2 ? 'text-ink' : 'text-ink-soft'}>
                          2. Your channel
                        </span>
                      </div>
                      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-ink/10">
                        <div
                          className="h-full rounded-full bg-ink transition-[width] duration-500 ease-out"
                          style={{ width: step === 1 ? '50%' : '100%' }}
                        />
                      </div>
                      {step === 1 && form.plan !== 'Not sure yet' && (
                        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-lime px-3 py-1.5 text-xs font-semibold text-ink">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.8} aria-hidden="true" />
                          Applying for: {form.plan}
                          <span className="font-normal text-ink/65">· change it in step 2</span>
                        </p>
                      )}
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="mt-7">
                      {step === 1 ? (
                        <div className="space-y-5">
                          <div>
                            <label htmlFor="apply-name" className="field-label">
                              Full name
                              <span aria-hidden="true" className="text-coral-deep">
                                *
                              </span>
                            </label>
                            <input
                              id="apply-name"
                              name="name"
                              type="text"
                              autoComplete="name"
                              className="field"
                              placeholder="Maya Rivera"
                              value={form.name}
                              onChange={update('name')}
                              aria-invalid={Boolean(errors.name)}
                              aria-describedby={errors.name ? 'apply-name-error' : undefined}
                            />
                            {errors.name && (
                              <p id="apply-name-error" className="field-error" role="alert">
                                {errors.name}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="apply-email" className="field-label">
                              Email address
                              <span aria-hidden="true" className="text-coral-deep">
                                *
                              </span>
                            </label>
                            <input
                              id="apply-email"
                              name="email"
                              type="email"
                              inputMode="email"
                              autoComplete="email"
                              className="field"
                              placeholder="maya@example.com"
                              value={form.email}
                              onChange={update('email')}
                              aria-invalid={Boolean(errors.email)}
                              aria-describedby={errors.email ? 'apply-email-error' : undefined}
                            />
                            {errors.email && (
                              <p id="apply-email-error" className="field-error" role="alert">
                                {errors.email}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="apply-handle" className="field-label">
                              TikTok handle or profile link
                              <span aria-hidden="true" className="text-coral-deep">
                                *
                              </span>
                            </label>
                            <input
                              id="apply-handle"
                              name="handle"
                              type="text"
                              autoComplete="off"
                              className="field"
                              placeholder="@mayamornings"
                              value={form.handle}
                              onChange={update('handle')}
                              aria-invalid={Boolean(errors.handle)}
                              aria-describedby={
                                errors.handle ? 'apply-handle-error' : 'apply-handle-hint'
                              }
                            />
                            {errors.handle ? (
                              <p id="apply-handle-error" className="field-error" role="alert">
                                {errors.handle}
                              </p>
                            ) : (
                              <p id="apply-handle-hint" className="mt-1.5 text-xs text-ink-soft">
                                No follower minimum — we just want to see your vibe.
                              </p>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-5">
                          <div className="grid gap-5 sm:grid-cols-2">
                            <SelectField
                              id="apply-followers"
                              label="Current followers"
                              value={form.followers}
                              options={followerOptions}
                              placeholder="Select range"
                              error={errors.followers}
                              onChange={updateSelect('followers')}
                            />
                            <SelectField
                              id="apply-niche"
                              label="Primary niche"
                              value={form.niche}
                              options={nicheOptions}
                              placeholder="Select niche"
                              error={errors.niche}
                              onChange={updateSelect('niche')}
                            />
                          </div>

                          <div className="grid gap-5 sm:grid-cols-2">
                            <SelectField
                              id="apply-goal"
                              label="Your #1 goal right now"
                              value={form.goal}
                              options={goalOptions}
                              placeholder="Select goal"
                              error={errors.goal}
                              onChange={updateSelect('goal')}
                            />
                            <SelectField
                              id="apply-plan"
                              label="Plan you're interested in"
                              value={form.plan}
                              options={planOptions}
                              error={errors.plan}
                              onChange={updateSelect('plan')}
                            />
                          </div>

                          <div>
                            <label htmlFor="apply-notes" className="field-label">
                              Anything we should know?{' '}
                              <span className="font-normal text-ink-soft">(optional)</span>
                            </label>
                            <textarea
                              id="apply-notes"
                              name="notes"
                              rows={3}
                              maxLength={600}
                              className="field resize-y"
                              placeholder="Your biggest blocker, a link to your best video, or just say hi…"
                              value={form.notes}
                              onChange={update('notes')}
                            />
                          </div>

                          {submitError && (
                            <p
                              role="alert"
                              className="rounded-xl border border-error/30 bg-error/[0.06] px-4 py-3 text-sm leading-relaxed text-error"
                            >
                              {submitError}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                        {step === 1 ? (
                          <>
                            <p className="max-w-[15rem] text-xs leading-relaxed text-ink-soft">
                              No spam, ever. We only use these details to review your
                              application.
                            </p>
                            <button type="submit" className="btn btn-primary w-full sm:w-auto">
                              Continue
                              <span className="btn-arrow bg-lime text-ink">
                                <ArrowRight
                                  className="h-3.5 w-3.5"
                                  strokeWidth={2.6}
                                  aria-hidden="true"
                                />
                              </span>
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={goBack}
                              className="btn btn-outline w-full sm:w-auto"
                            >
                              <ArrowLeft className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                              Back
                            </button>
                            <button
                              type="submit"
                              disabled={submitting}
                              className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto"
                            >
                              {submitting ? (
                                <>
                                  <LoaderCircle
                                    className="h-4 w-4 animate-spin"
                                    strokeWidth={2.4}
                                    aria-hidden="true"
                                  />
                                  Sending…
                                </>
                              ) : (
                                <>
                                  Send application
                                  <span className="btn-arrow bg-lime text-ink">
                                    <Send
                                      className="h-3.5 w-3.5"
                                      strokeWidth={2.4}
                                      aria-hidden="true"
                                    />
                                  </span>
                                </>
                              )}
                            </button>
                          </>
                        )}
                      </div>
                    </form>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
