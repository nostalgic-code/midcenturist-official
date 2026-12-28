import { Suspense } from 'react'
import { getProducts, type Product } from '@/lib/api'
import ShopView from '@/components/ShopView'

export const revalidate = 60

type ShopStatus = 'live' | 'sold' | 'archived'

/** Every piece with this status, newest first. The API returns at most 48 per request. */
async function getCatalogue(status: ShopStatus): Promise<Product[]> {
  const first = await getProducts({ status, page: 1, limit: 48 })
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, (first.pages ?? 1) - 1) }, (_, i) => getProducts({ status, page: i + 2, limit: 48 })),
  )
  return [first, ...rest].flatMap((r) => r.products)
}

export default async function ShopPage({ searchParams }: { searchParams: { status?: string } }) {
  const status: ShopStatus =
    searchParams.status === 'sold' || searchParams.status === 'archived' ? searchParams.status : 'live'
  let products: Product[] = []
  try {
    products = await getCatalogue(status)
  } catch (e) {
    console.error('Failed to fetch products', e)
  }
  return (
    <Suspense>
      <ShopView key={status} products={products} status={status} />
    </Suspense>
  )
}
