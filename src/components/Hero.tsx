import {
  ArrowDown,
  ArrowUpRight,
  Bookmark,
  Handshake,
  Heart,
  MessageCircle,
  Music2,
  Share2,
  TrendingUp,
} from 'lucide-react'
import { heroStats } from '../data/content'
import { asset, cx } from '../lib/utils'
import { Counter, Reveal, Sparkle, Stars } from './ui'

const avatars = [
  { src: asset('images/maya.webp'), position: '50% 28%' },
  { src: asset('images/zoe.webp'), position: '50% 27%' },
  { src: asset('images/andre.webp'), position: '50% 30%' },
  { src: asset('images/nia.webp'), position: '50% 30%' },
]

function PhoneMockup({
  src,
  handle,
  caption,
  likes,
  comments,
  shares,
  priority = false,
}: {
  src: string
  handle: string
  caption: string
  likes: string
  comments: string
  shares: string
  priority?: boolean
}) {
  return (
    <div aria-hidden="true" className="phone-frame relative">
      <div className="relative aspect-[9/17.4] overflow-hidden rounded-[1.8rem] bg-ink">
        <img
          src={src}
          alt=""
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          draggable={false}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        {/* For You tabs */}
        <div className="absolute inset-x-0 top-2.5 flex justify-center gap-3.5 text-[9px] font-semibold text-white/60 sm:text-[10px]">
          <span>Following</span>
          <span className="relative text-white">
            For You
            <span className="absolute -bottom-1 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-white" />
          </span>
        </div>

        {/* Action rail */}
        <div className="absolute bottom-[86px] right-2 flex flex-col items-center gap-3 text-white sm:bottom-[104px] sm:right-2.5 sm:gap-3.5">
          <div className="flex flex-col items-center gap-0.5">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 backdrop-blur-[2px] sm:h-8 sm:w-8">
              <Heart className="h-[17px] w-[17px] text-coral" fill="currentColor" strokeWidth={0} />
            </span>
            <span className="text-[8px] font-semibold sm:text-[9px]">{likes}</span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 backdrop-blur-[2px] sm:h-8 sm:w-8">
              <MessageCircle className="h-[16px] w-[16px]" strokeWidth={2} />
            </span>
            <span className="text-[8px] font-semibold sm:text-[9px]">{comments}</span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 backdrop-blur-[2px] sm:h-8 sm:w-8">
              <Bookmark className="h-[15px] w-[15px]" strokeWidth={2} />
            </span>
            <span className="text-[8px] font-semibold sm:text-[9px]">{shares}</span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 backdrop-blur-[2px] sm:h-8 sm:w-8">
              <Share2 className="h-[15px] w-[15px]" strokeWidth={2} />
            </span>
            <span className="text-[8px] font-semibold sm:text-[9px]">Share</span>
          </div>
        </div>

        {/* Caption */}
        <div className="absolute bottom-3.5 left-3 right-11 text-white">
          <p className="text-[10px] font-bold sm:text-[11px]">{handle}</p>
          <p className="mt-0.5 line-clamp-2 text-[9px] leading-snug text-white/90 sm:text-[10px]">
            {caption}
          </p>
          <div className="mt-2 flex items-center gap-1.5 text-[8px] text-white/80 sm:text-[9px]">
            <Music2 className="h-3 w-3 shrink-0" />
            <span className="truncate">original sound — {handle}</span>
          </div>
        </div>

        {/* Playback bar */}
        <div className="absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-white/25">
          <span className="block h-full w-2/3 rounded-full bg-white/85" />
        </div>
      </div>
    </div>
  )
}

function CircularSticker({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        'grid place-items-center rounded-full border-2 border-ink bg-lime text-ink shadow-hard-sm',
        className,
      )}
    >
      <svg viewBox="0 0 120 120" className="animate-spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path
            id="sticker-path"
            d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text
          className="fill-ink font-sans text-[10px] font-bold uppercase"
          style={{ letterSpacing: '2px' }}
        >
          <textPath href="#sticker-path" startOffset="0">
            Small creators • Big energy •
          </textPath>
        </text>
      </svg>
      <Sparkle className="h-7 w-7" />
    </div>
  )
}

const statCellClasses = [
  'lg:pr-8',
  'border-l border-ink/15 pl-5 sm:pl-7 lg:pl-8 lg:pr-8',
  'lg:border-l lg:border-ink/15 lg:pl-8 lg:pr-8',
  'border-l border-ink/15 pl-5 sm:pl-7 lg:pl-8',
]

export function Hero({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <section id="top" className="relative overflow-hidden bg-paper">
      {/* Ambient decoration */}
      <div aria-hidden="true" className="bg-grid-lines pointer-events-none absolute inset-0 opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-lime/45 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-44 h-[420px] w-[420px] rounded-full bg-coral/20 blur-[130px]"
      />

      <div className="container-x relative pb-16 pt-10 sm:pt-14 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-5">
          {/* Copy */}
          <div className="relative z-10 lg:col-span-7 lg:pr-2 xl:pr-6">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-cream/75 py-1.5 pl-1.5 pr-3.5 backdrop-blur-sm sm:pr-4">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-ink">
                  <Sparkle className="h-3 w-3" />
                </span>
                <span className="text-[0.6rem] font-bold uppercase leading-snug tracking-[0.13em] text-ink sm:text-[0.67rem] sm:tracking-[0.17em]">
                  The TikTok growth partner for small creators
                </span>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <h1 className="display mt-6 text-[clamp(2.9rem,7.4vw,6.15rem)] text-ink">
                Small channel.
                <span className="mt-0.5 block sm:mt-1">
                  Big{' '}
                  <span className="relative inline-block whitespace-nowrap">
                    <span className="serif-accent">momentum.</span>
                    <svg
                      viewBox="0 0 300 20"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute -bottom-[0.1em] left-0 h-[0.16em] w-full overflow-visible"
                    >
                      <path
                        d="M6 13C72 5 178 3 294 9"
                        fill="none"
                        stroke="var(--color-coral)"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-7 max-w-[34rem] text-[1.04rem] leading-[1.65] text-ink-soft sm:mt-8 sm:text-lg">
                TROTH is the TikTok agency built for creators with{' '}
                <strong className="font-semibold text-ink">1K–50K followers</strong>. We bring the
                strategy, editing and deal-making muscle — so you can stop posting into the void
                and start being impossible to ignore.
              </p>
            </Reveal>

            <Reveal delay={210}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#apply"
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate('apply')
                  }}
                  className="btn btn-lime w-full sm:w-auto"
                >
                  Apply for creator management
                  <span className="btn-arrow bg-ink text-lime">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.6} />
                  </span>
                </a>
                <a
                  href="#process"
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate('process')
                  }}
                  className="btn btn-outline w-full sm:w-auto"
                >
                  See how it works
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-cream">
                    <ArrowDown className="h-3.5 w-3.5" strokeWidth={2.4} />
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
                <div className="flex -space-x-3">
                  {avatars.map((avatar) => (
                    <img
                      key={avatar.src}
                      src={avatar.src}
                      alt=""
                      loading="eager"
                      className="h-10 w-10 rounded-full border-2 border-paper object-cover"
                      style={{ objectPosition: avatar.position }}
                    />
                  ))}
                  <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-paper bg-ink text-[10px] font-bold text-lime">
                    120+
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <Stars className="text-coral" />
                    <span className="text-sm font-bold text-ink">4.9/5</span>
                  </div>
                  <p className="mt-0.5 text-xs text-ink-soft">Loved by 120+ rising creators</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Visual */}
          <div className="relative lg:col-span-5">
            <Reveal delay={160}>
              <div className="relative mx-auto h-[505px] w-full max-w-[440px] sm:h-[575px] lg:h-[595px]">
                {/* Lime sun */}
                <div
                  aria-hidden="true"
                  className="absolute right-[1%] top-[3%] aspect-square h-[68%] rounded-full bg-lime sm:right-[2%]"
                >
                  <div className="bg-dots absolute inset-0 rounded-full opacity-35" />
                </div>

                {/* Loose sparkles */}
                <Sparkle className="animate-drift absolute -top-1 right-[5%] h-8 w-8 text-coral sm:h-10 sm:w-10" />
                <Sparkle className="absolute left-[3%] top-[36%] h-4 w-4 text-ink/35" />

                {/* Secondary phone */}
                <div className="absolute left-0 top-[62px] z-10 w-[42%] rotate-[-7deg] sm:left-[4px] sm:top-[72px]">
                  <PhoneMockup
                    src={asset('images/andre.webp')}
                    handle="@andre.eats"
                    caption="15-minute high-protein bowl 🍅"
                    likes="96.2K"
                    comments="1,204"
                    shares="8,310"
                    priority
                  />
                </div>

                {/* Main phone */}
                <div className="absolute right-0 top-0 z-20 w-[59%] rotate-[3deg] sm:right-[12px]">
                  <PhoneMockup
                    src={asset('images/maya.webp')}
                    handle="@maya.mornings"
                    caption="the 5am reset that actually stuck 🌿"
                    likes="284K"
                    comments="3,812"
                    shares="19.4K"
                    priority
                  />
                </div>

                {/* Followers card */}
                <div className="absolute left-[-4px] top-[128px] z-30 rotate-[-3deg] sm:left-[-8px] sm:top-[138px]">
                  <div className="animate-float w-[164px] rounded-2xl border border-ink/10 bg-cream p-3.5 shadow-[0_22px_45px_-22px_rgba(17,17,16,0.45)] sm:w-[198px] sm:p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[0.56rem] font-bold uppercase tracking-[0.15em] text-ink-soft sm:text-[0.6rem]">
                        Followers · 30 days
                      </span>
                      <TrendingUp className="h-3.5 w-3.5 shrink-0 text-ink" strokeWidth={2.4} />
                    </div>
                    <p className="mt-1.5 font-display text-[1.75rem] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[2.1rem]">
                      +24.8K
                    </p>
                    <div className="mt-2.5 flex items-end justify-between gap-2">
                      <svg
                        viewBox="0 0 120 34"
                        className="h-7 w-[88px] overflow-visible sm:h-8 sm:w-[104px]"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#bfe82c" stopOpacity="0.8" />
                            <stop offset="100%" stopColor="#bfe82c" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M2 28 C14 26 20 20 32 22 S52 18 62 12 S84 14 96 6 S112 6 118 2 L118 34 L2 34Z"
                          fill="url(#spark-fill)"
                        />
                        <path
                          d="M2 28 C14 26 20 20 32 22 S52 18 62 12 S84 14 96 6 S112 6 118 2"
                          fill="none"
                          stroke="var(--color-ink)"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="rounded-full bg-lime px-2 py-0.5 text-[9px] font-bold text-ink sm:text-[10px]">
                        +412%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Rotating sticker */}
                <CircularSticker className="absolute bottom-[12px] left-[7%] z-30 h-[86px] w-[86px] sm:bottom-[20px] sm:left-[6%] sm:h-[108px] sm:w-[108px]" />

                {/* Brand deal card */}
                <div className="absolute bottom-[4px] right-[-2px] z-30 rotate-[2.5deg] sm:bottom-[12px] sm:right-[-12px]">
                  <div className="animate-float-delayed w-[165px] rounded-2xl border border-ink/10 bg-cream p-3.5 shadow-[0_22px_45px_-22px_rgba(17,17,16,0.45)] sm:w-[200px] sm:p-4">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-coral text-ink sm:h-9 sm:w-9">
                        <Handshake className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                      <div>
                        <p className="text-[0.52rem] font-bold uppercase tracking-[0.14em] text-ink-soft sm:text-[0.58rem]">
                          Brand deal unlocked
                        </p>
                        <p className="font-display text-[1.45rem] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[1.6rem]">
                          $1,500
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-1.5 border-t border-ink/10 pt-2.5 text-[9px] font-medium text-ink-soft sm:text-[10px]">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime-deep ring-2 ring-lime/60" />
                      Paid partnership · Glow Co.
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-14 border-t border-ink/15 pt-8 sm:mt-18 lg:mt-20">
          <div className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
            {heroStats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 80} className={statCellClasses[index]}>
                <p className="font-display text-[2.3rem] font-extrabold leading-none tracking-[-0.045em] text-ink sm:text-5xl">
                  <Counter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                </p>
                <p className="mt-2.5 max-w-[190px] text-sm leading-snug text-ink-soft">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
