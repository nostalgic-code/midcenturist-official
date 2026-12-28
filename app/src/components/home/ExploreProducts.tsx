'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { useCursor } from '@/context/CursorProvider'
import { SectionHead } from '@/components/ui/SectionHead'
import { PieceCard } from '@/components/home/PieceCard'
import { useDragLoop } from '@/lib/useDragLoop'
import { pad } from '@/lib/gsap'
import type { Product } from '@/lib/api'

/** "explore our products.": a row that drifts, can be dragged, and moves with the page scroll. */
export function ExploreProducts({ products }: { products: Product[] }) {
  return (
    <section className="wrap section">
      <SectionHead
        ruled
        title={
          <>
            explore our <span className="light">products.</span> {products.length > 0 && <sup>({pad(products.length)})</sup>}
          </>
        }
        aside={
          <Link href="/shop" className="text-link">
            <span className="ul">Shop catalogue &rarr;</span>
          </Link>
        }
      />
      {products.length > 0 ? <Row products={products} /> : <p className="empty">New pieces are on their way.</p>}
    </section>
  )
}

function Row({ products }: { products: Product[] }) {
  const row = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const { setHoverLabel } = useCursor()
  // with fewer than four pieces, looping would repeat them on screen
  const loop = products.length >= 4
  const list = loop ? [...products, ...products] : products

  useDragLoop(row, track, { loop, pin: true, pauseOnHover: true }, [products.map((p) => p.id).join(',')])

  return (
    <div ref={row} className="dragrow" onMouseEnter={() => setHoverLabel('Drag')} onMouseLeave={() => setHoverLabel(null)}>
      <div ref={track} className="dragrow__track" style={{ gap: 24 }}>
        {list.map((p, i) => (
          <PieceCard key={`${p.id}-${i}`} product={p} height={420} duplicate={i >= products.length} viewCursor={false} className="card--row" />
        ))}
      </div>
    </div>
  )
}
