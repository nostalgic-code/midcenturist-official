import { Button } from '@/components/ui/Button'
import { SectionHead } from '@/components/ui/SectionHead'
import { Reveal } from '@/components/motion/Reveal'
import { PieceCard } from '@/components/home/PieceCard'
import type { Product } from '@/lib/api'

/** "our best sellers.": hidden until there are pieces to show. */
export function BestSellers({ products }: { products: Product[] }) {
  if (products.length === 0) return null
  return (
    <section className="band">
      <div className="wrap section">
        <SectionHead
          title={
            <>
              our best <span className="light">sellers.</span>
            </>
          }
          aside={<Button href="/shop">Shop catalogue</Button>}
        />
        <Reveal className="g4 grid-products">
          {products.map((p) => (
            <PieceCard key={p.id} product={p} height={360} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
