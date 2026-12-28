'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductGrid from '@/components/ProductGrid'
import { Dropdown } from '@/components/ui/Dropdown'
import { CATEGORIES } from '@/lib/constants'
import { pad } from '@/lib/gsap'
import type { Product } from '@/lib/api'

type SortKey = 'newest' | 'low' | 'high' | 'az' | 'za'

const SORTS: { value: SortKey; label: string }[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'low', label: 'Lowest price first' },
  { value: 'high', label: 'Highest price first' },
  { value: 'az', label: 'A–Z' },
  { value: 'za', label: 'Z–A' },
]
const BADGES = ['New In', 'Last One', 'Sale']
const PILLS = CATEGORIES.map((c) => ({ slug: c.href.split('/').pop()!, label: c.label }))
const PAGE = 24
const TITLES = { live: 'All Pieces', sold: 'Sold Pieces', archived: 'The Archive' }

const price = (p: Product) => p.variants[0]?.effective_price

function sortProducts(list: Product[], sort: SortKey) {
  const out = [...list]
  if (sort === 'az') out.sort((a, b) => a.name.localeCompare(b.name))
  if (sort === 'za') out.sort((a, b) => b.name.localeCompare(a.name))
  // pieces without a price sort last
  if (sort === 'low') out.sort((a, b) => (price(a) ?? Infinity) - (price(b) ?? Infinity))
  if (sort === 'high') out.sort((a, b) => (price(b) ?? -1) - (price(a) ?? -1))
  return out // 'newest' is the order the API returns
}

/** The shop page: category and badge filters (kept in the URL), sort and search. */
export default function ShopView({ products, status }: { products: Product[]; status: 'live' | 'sold' | 'archived' }) {
  const params = useSearchParams()
  const category = PILLS.find((c) => c.slug === params.get('category'))
  const badge = BADGES.find((b) => b === params.get('badge'))
  const [sort, setSort] = useState<SortKey>('newest')
  const [searching, setSearching] = useState(false)
  const [query, setQuery] = useState('')
  const [shown, setShown] = useState(PAGE)

  const setParam = (key: 'category' | 'badge', value?: string) => {
    const next = new URLSearchParams(params.toString())
    if (value) next.set(key, value)
    else next.delete(key)
    const qs = next.toString()
    window.history.replaceState(null, '', qs ? `/shop?${qs}` : '/shop')
    setShown(PAGE)
  }

  // category counts reflect the badge and search in use
  const matching = useMemo(() => {
    const term = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (!badge || p.badge === badge) &&
        (!term ||
          [p.name, p.description, p.material, p.era, p.year, p.category?.name].join(' ').toLowerCase().includes(term)),
    )
  }, [products, badge, query])
  const inCategory = (slug: string) => matching.filter((p) => p.category?.slug === slug)
  const list = sortProducts(category ? inCategory(category.slug) : matching, sort)

  return (
    <div className="min-h-screen bg-brand-white">
      {/* Header */}
      <div className="bg-brand-off border-b border-brand-rule relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 md:px-12 py-20 md:py-28 relative z-10">
          <span className="label-caps text-brand-muted mb-3 block">The Collection</span>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-light text-brand-black leading-[1.05] mb-3">
            {category?.label ?? badge ?? TITLES[status]}
          </h1>
          <div className="rule w-12 my-5" aria-hidden="true" />
          <p className="text-brand-muted uppercase tracking-widest-2 text-[0.6rem] font-light" role="status">
            {list.length} piece{list.length !== 1 ? 's' : ''}
            {category || badge || query || status !== 'live' ? '' : ' in the collection'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 md:px-12 pt-10 pb-14">
        <div className="controls">
          <div className="controls__pills" role="group" aria-label="Filter by category">
            <button className={`pill ${category ? '' : 'on'}`} aria-pressed={!category} onClick={() => setParam('category')}>
              all ({pad(matching.length)})
            </button>
            {PILLS.map((c) => {
              const on = c.slug === category?.slug
              return (
                <button key={c.slug} className={`pill ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => setParam('category', c.slug)}>
                  {c.label.toLowerCase()} ({pad(inCategory(c.slug).length)})
                </button>
              )
            })}
          </div>
          <div className="controls__pills" role="group" aria-label="Filter by tag">
            {BADGES.map((b) => (
              <button key={b} className={`pill ${b === badge ? 'on' : ''}`} aria-pressed={b === badge} onClick={() => setParam('badge', b === badge ? undefined : b)}>
                {b.toLowerCase()}
              </button>
            ))}
          </div>
          <div className="controls__right">
            <span className="controls__label">Sort by</span>
            <Dropdown label="Sort by" value={sort} options={SORTS} onChange={setSort} />
            {searching && (
              <input
                type="search"
                className="search"
                aria-label="Search pieces"
                placeholder="Search pieces"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setShown(PAGE)
                }}
              />
            )}
            <button
              className={`pill ${searching ? 'on' : ''}`}
              aria-expanded={searching}
              onClick={() => {
                setSearching(!searching)
                setQuery('')
              }}
            >
              {searching ? 'Close' : 'Search'}
            </button>
          </div>
        </div>

        <div className="pt-12">
          {list.length > 0 ? (
            <>
              <ProductGrid products={list.slice(0, shown)} />
              {list.length > shown && (
                <div className="text-center mt-16">
                  <button className="pill" onClick={() => setShown(shown + PAGE)}>
                    Show more pieces
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-28">
              <p className="font-serif text-2xl text-brand-black/50 mb-3">
                {products.length === 0 ? (status === 'live' ? 'New pieces are on their way' : 'Nothing here yet') : 'No pieces found'}
              </p>
              <p className="text-brand-muted uppercase tracking-widest-2 text-[0.6rem] font-light">
                {products.length === 0 ? 'Please check back soon' : 'Try another category or search'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
