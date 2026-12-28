import { Suspense } from 'react'
import { getProducts, type Product } from '@/lib/api'
import ShopView from '@/components/ShopView'

export const revalidate = 60

/** Every live piece, newest first. The API returns at most 48 per request. */
async function getCatalogue(): Promise<Product[]> {
  const first = await getProducts({ page: 1, limit: 48 })
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, (first.pages ?? 1) - 1) }, (_, i) => getProducts({ page: i + 2, limit: 48 })),
  )
  return [first, ...rest].flatMap((r) => r.products)
}

export default async function ShopPage() {
  let products: Product[] = []
  try {
    products = await getCatalogue()
  } catch (e) {
    console.error('Failed to fetch products', e)
  }
  return (
    <Suspense>
      <ShopView products={products} />
    </Suspense>
  )
}
