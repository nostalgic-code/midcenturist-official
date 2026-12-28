'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { useCursor } from '@/context/CursorProvider'
import { Media } from '@/components/ui/Media'
import { RollText } from '@/components/ui/RollText'
import type { Product } from '@/lib/api'

type Props = {
  product: Product
  height?: number
  /** Second copy inside a looping row: hidden from assistive tech and the tab order. */
  duplicate?: boolean
  /** Off inside the draggable row, which shows its own cursor label. */
  viewCursor?: boolean
  className?: string
}

/** Homepage product tile, fed by the live catalogue. */
export function PieceCard({ product: p, height = 400, duplicate, viewCursor = true, className = '' }: Props) {
  const { addItem } = useCart()
  const { setHoverLabel } = useCursor()
  const [state, setState] = useState<'idle' | 'adding' | 'failed'>('idle')

  const variant = p.variants[0]
  const sold = p.status === 'sold' || p.status === 'archived'
  const canBuy = !sold && !!variant?.is_available
  const badge = sold ? 'Sold' : p.badge
  const tab = duplicate ? -1 : 0

  const add = async () => {
    if (!variant) return
    setState('adding')
    try {
      await addItem(variant.id, 1)
      setState('idle')
    } catch {
      setState('failed')
    }
  }

  return (
    <div className={`card ${className}`.trim()} aria-hidden={duplicate || undefined}>
      <Link
        href={`/products/${p.slug}`}
        className="card__img"
        aria-label={p.name}
        tabIndex={tab}
        onMouseEnter={viewCursor ? () => setHoverLabel('View') : undefined}
        onMouseLeave={viewCursor ? () => setHoverLabel(null) : undefined}
        onClick={() => setHoverLabel(null)}
      >
        <Media src={p.primary_image?.url || p.images[0]?.url} alt={p.name} label={p.name} style={{ height }} sizes="(max-width: 900px) 78vw, 400px" />
        {badge && <span className={`badge ${sold ? 'badge--light' : ''}`}>{badge}</span>}
      </Link>
      <div className="card__meta meta">
        <span>{p.category?.name}</span>
        <span>{p.year ?? p.era}</span>
      </div>
      <div className="card__title">
        <span>{p.name}</span>
        {variant && !sold && <span>R {variant.effective_price.toLocaleString('en-ZA')}</span>}
      </div>
      <button className="atc" tabIndex={tab} disabled={!canBuy || state === 'adding'} onClick={add}>
        <RollText>
          {sold ? 'Sold' : !canBuy ? 'Unavailable' : state === 'adding' ? 'Adding…' : state === 'failed' ? 'Try again' : 'Add to cart'}
        </RollText>
      </button>
    </div>
  )
}
