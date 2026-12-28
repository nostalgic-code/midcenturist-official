'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { useCursor } from '@/context/CursorProvider'
import { gsap, useGSAP, prefersReducedMotion, pad } from '@/lib/gsap'
import { SectionHead } from '@/components/ui/SectionHead'
import { Media } from '@/components/ui/Media'
import { CATEGORIES } from '@/lib/constants'

/** "shop by category.": cards held in place while the page scroll moves them sideways. */
export function CategoryScroller() {
  const hold = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const { setHoverLabel } = useCursor()

  useGSAP(() => {
    const h = hold.current
    const t = track.current
    if (!h || !t) return
    if (prefersReducedMotion()) {
      h.style.overflowX = 'auto'
      return
    }
    const dist = () => Math.max(0, t.scrollWidth - h.clientWidth)
    gsap.to(t, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: h,
        pin: true,
        anticipatePin: 1,
        scrub: 0.8,
        invalidateOnRefresh: true,
        start: () => (h.offsetHeight + 130 < window.innerHeight ? 'center center' : 'top 92px'),
        end: () => '+=' + (dist() + 300),
      },
    })
  })

  return (
    <section id="categories" className="wrap section section--flush-top">
      <SectionHead
        ruled
        title={
          <>
            shop by <span className="light">category.</span>
          </>
        }
        aside={<span className="label label--inline">({pad(CATEGORIES.length)} categories)</span>}
      />
      <div ref={hold}>
        <div ref={track} className="cats">
          {CATEGORIES.map((c, i) => (
            <Link
              key={c.href}
              href={c.href}
              className="cat"
              onMouseEnter={() => setHoverLabel('View')}
              onMouseLeave={() => setHoverLabel(null)}
              onClick={() => setHoverLabel(null)}
            >
              <div className="cat__img">
                <Media src={c.image} alt={c.label} label={c.label} sizes="360px" />
              </div>
              <div className="cat__body">
                <span className="label label--inline">
                  {pad(i + 1)} / {pad(CATEGORIES.length)}
                </span>
                <div>
                  <h3>{c.label.toLowerCase()}</h3>
                  <p>{c.blurb}</p>
                </div>
                <span className="text-link">
                  <span className="ul">shop {c.label.toLowerCase()} &rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
