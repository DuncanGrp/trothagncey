import {
  useEffect,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { Star } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { cx, prefersReducedMotion } from '../lib/utils'

export function Sparkle({ className, ...rest }: ComponentProps<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
      <path
        d="M12 1.5c.55 5.6 4.9 9.95 10.5 10.5-5.6.55-9.95 4.9-10.5 10.5C11.45 16.9 7.1 12.55 1.5 12 7.1 11.45 11.45 7.1 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Logo({
  tone = 'dark',
  className,
  onNavigate,
}: {
  tone?: 'dark' | 'light'
  className?: string
  onNavigate?: (id: string) => void
}) {
  const light = tone === 'light'
  return (
    <a
      href="#top"
      aria-label="TROTH Agency — back to top"
      onClick={(event) => {
        if (onNavigate) {
          event.preventDefault()
          onNavigate('top')
        }
      }}
      className={cx(
        'group inline-flex shrink-0 items-center gap-2.5 rounded-lg',
        className,
      )}
    >
      <span
        className={cx(
          'grid h-9 w-9 place-items-center rounded-[11px] transition-transform duration-300 group-hover:rotate-90',
          light ? 'bg-lime text-ink' : 'bg-ink text-lime',
        )}
      >
        <Sparkle className="h-[18px] w-[18px]" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cx(
            'font-display text-[1.55rem] font-extrabold leading-[0.85] tracking-[-0.055em]',
            light ? 'text-cream' : 'text-ink',
          )}
        >
          TROTH
        </span>
        <span
          className={cx(
            'mt-1 text-[0.56rem] font-bold uppercase leading-none tracking-[0.37em]',
            light ? 'text-cream/55' : 'text-ink-soft',
          )}
        >
          Agency
        </span>
      </span>
    </a>
  )
}

export function SectionLabel({
  children,
  tone = 'dark',
  sparkleClassName,
  className,
}: {
  children: ReactNode
  tone?: 'dark' | 'light'
  sparkleClassName?: string
  className?: string
}) {
  return (
    <p className={cx('eyebrow', tone === 'light' ? 'text-lime' : 'text-ink', className)}>
      <Sparkle
        className={cx(
          'h-3 w-3 shrink-0',
          sparkleClassName ?? (tone === 'light' ? 'text-lime' : 'text-coral'),
        )}
      />
      {children}
    </p>
  )
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={cx('reveal', inView && 'is-visible', className)}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}

export function Counter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className,
}: {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}) {
  const { ref, inView } = useInView<HTMLSpanElement>('0px 0px -5% 0px', 0.35)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) {
      setDisplay(value)
      return
    }

    let frame = 0
    const duration = 1500
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(value * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  const formatted = display.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span
      ref={ref}
      className={className}
      aria-label={`${prefix}${value.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}${suffix}`}
    >
      <span aria-hidden="true">
        {prefix}
        {formatted}
        {suffix}
      </span>
    </span>
  )
}

export function Stars({
  className,
  count = 5,
}: {
  className?: string
  count?: number
}) {
  return (
    <span className={cx('inline-flex items-center gap-0.5', className)} aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <Star key={index} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  )
}
