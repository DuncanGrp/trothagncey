import type { CSSProperties } from 'react'
import { marqueeItems } from '../data/content'
import { Sparkle } from './ui'

export function MarqueeBand() {
  return (
    <div className="relative overflow-hidden border-y-2 border-ink bg-ink py-4 text-cream sm:py-5">
      <p className="sr-only">What we do: {marqueeItems.join(', ')}.</p>
      <div aria-hidden="true" className="marquee-paused flex overflow-hidden">
        <div
          className="marquee-track items-center"
          style={{ '--marquee-duration': '36s' } as CSSProperties}
        >
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center">
              {[...marqueeItems, ...marqueeItems].map((item, index) => (
                <span
                  key={`${half}-${index}`}
                  className="flex shrink-0 items-center gap-5 px-5 sm:gap-7 sm:px-7"
                >
                  <span className="whitespace-nowrap font-display text-[1.75rem] font-extrabold uppercase leading-none tracking-[-0.04em] text-cream sm:text-4xl lg:text-[2.65rem]">
                    {item}
                  </span>
                  <Sparkle className="h-4 w-4 shrink-0 text-lime sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
